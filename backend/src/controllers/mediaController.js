const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');

const { PutObjectCommand, GetObjectCommand, HeadObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const prisma = require('../config/db');
const { getR2Client, getR2Bucket } = require('../services/r2');
const { publicUrlForKey } = require('../utils/mediaUrls');
const { streamToFile } = require('../utils/streams');
const { transcodeToMp4H264, transcodeToWebmVp9, generatePosterJpeg } = require('../services/ffmpeg');

const isAllowedVideoContentType = (ct) =>
  ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-matroska', 'video/avi', 'application/octet-stream'].includes(
    String(ct || '').toLowerCase()
  );

const getExtensionForContentType = (ct) => {
  const lower = String(ct || '').toLowerCase();
  if (lower.includes('mp4')) return '.mp4';
  if (lower.includes('webm')) return '.webm';
  if (lower.includes('quicktime')) return '.mov';
  if (lower.includes('matroska')) return '.mkv';
  if (lower.includes('avi')) return '.avi';
  return '';
};

// POST /api/media/gallery-videos/presign
// body: { contentType, sizeBytes }
const presignGalleryVideoUpload = async (req, res) => {
  try {
    const { contentType, sizeBytes } = req.body || {};

    if (!isAllowedVideoContentType(contentType)) {
      return res.status(400).json({ message: 'Unsupported contentType' });
    }

    const maxBytes = Number(process.env.GALLERY_VIDEO_MAX_BYTES || 50 * 1024 * 1024);
    if (sizeBytes && Number(sizeBytes) > maxBytes) {
      return res.status(400).json({ message: `File too large (max ${maxBytes} bytes)` });
    }

    const id = crypto.randomUUID();
    const ext = getExtensionForContentType(contentType);
    const key = `gallery/uploads/${id}/original${ext}`;

    const client = getR2Client();
    const bucket = getR2Bucket();

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
      CacheControl: 'private, max-age=0'
    });

    const uploadUrl = await getSignedUrl(client, command, { expiresIn: 60 * 5 });

    res.json({
      id,
      key,
      uploadUrl,
      expiresInSeconds: 300
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/media/gallery-videos/complete
// body: { key, category, label? }
const completeGalleryVideoUpload = async (req, res) => {
  const { key, category, label } = req.body || {};

  if (!key || !category) return res.status(400).json({ message: 'key and category are required' });

  const client = getR2Client();
  const bucket = getR2Bucket();

  const idMatch = String(key).match(/^gallery\/uploads\/([^/]+)\//);
  const id = idMatch?.[1];
  if (!id) return res.status(400).json({ message: 'Invalid key' });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hotel-gallery-'));
  const inputPath = path.join(tmpDir, path.basename(key));
  const mp4Path = path.join(tmpDir, 'video.mp4');
  const webmPath = path.join(tmpDir, 'video.webm');
  const posterPath = path.join(tmpDir, 'poster.jpg');

  try {
    // Ensure object exists (and fetch its ContentType if possible)
    let contentType = 'application/octet-stream';
    try {
      const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      if (head.ContentType) contentType = head.ContentType;
    } catch (_) {}

    if (!isAllowedVideoContentType(contentType)) {
      return res.status(400).json({ message: 'Uploaded object contentType not allowed' });
    }

    const getObj = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    if (!getObj.Body) return res.status(500).json({ message: 'Failed to download uploaded video' });
    await streamToFile(getObj.Body, inputPath);

    // Convert + poster
    await Promise.all([
      transcodeToMp4H264({ inputPath, outputPath: mp4Path }),
      transcodeToWebmVp9({ inputPath, outputPath: webmPath }),
      generatePosterJpeg({ inputPath, outputPath: posterPath })
    ]);

    const outBase = `gallery/videos/${id}`;
    const mp4Key = `${outBase}/video.mp4`;
    const webmKey = `${outBase}/video.webm`;
    const posterKey = `${outBase}/video.jpg`;

    const cache = 'public, max-age=31536000, immutable';

    await Promise.all([
      client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: mp4Key,
          Body: fs.createReadStream(mp4Path),
          ContentType: 'video/mp4',
          CacheControl: cache
        })
      ),
      client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: webmKey,
          Body: fs.createReadStream(webmPath),
          ContentType: 'video/webm',
          CacheControl: cache
        })
      ),
      client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: posterKey,
          Body: fs.createReadStream(posterPath),
          ContentType: 'image/jpeg',
          CacheControl: cache
        })
      )
    ]);

    const mp4Url = publicUrlForKey(mp4Key);

    const created = await prisma.galleryItem.create({
      data: {
        url: mp4Url,
        type: 'video',
        category,
        label: label || null
      }
    });

    res.status(201).json({
      item: created,
      urls: {
        mp4: mp4Url,
        webm: publicUrlForKey(webmKey),
        poster: publicUrlForKey(posterKey)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch (_) {}
  }
};

module.exports = { presignGalleryVideoUpload, completeGalleryVideoUpload };
