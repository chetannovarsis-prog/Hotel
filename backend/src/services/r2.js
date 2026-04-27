const { S3Client } = require('@aws-sdk/client-s3');

const requiredEnv = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
};

const getR2Client = () => {
  const endpoint = requiredEnv('R2_S3_ENDPOINT'); // e.g. https://<accountid>.r2.cloudflarestorage.com
  const accessKeyId = requiredEnv('R2_ACCESS_KEY_ID');
  const secretAccessKey = requiredEnv('R2_SECRET_ACCESS_KEY');

  return new S3Client({
    region: process.env.R2_REGION || 'auto',
    endpoint,
    credentials: { accessKeyId, secretAccessKey }
  });
};

const getR2Bucket = () => requiredEnv('R2_BUCKET');

const getR2PublicBaseUrl = () => {
  const base = requiredEnv('R2_PUBLIC_BASE_URL'); // e.g. https://media.hotelgreen.com
  return base.replace(/\/+$/, '');
};

module.exports = { getR2Client, getR2Bucket, getR2PublicBaseUrl };

