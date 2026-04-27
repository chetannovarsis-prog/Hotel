const { spawn } = require('child_process');

const run = (cmd, args, { cwd } = {}) =>
  new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, windowsHide: true });
    let stderr = '';
    child.stderr.on('data', (d) => {
      stderr += d.toString();
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) return resolve();
      reject(new Error(`${cmd} exited with ${code}\n${stderr}`));
    });
  });

const commonPortraitFilter = (targetWidth = 720, targetHeight = 1280) =>
  [
    `scale=${targetWidth}:${targetHeight}:force_original_aspect_ratio=decrease`,
    `pad=${targetWidth}:${targetHeight}:(ow-iw)/2:(oh-ih)/2`,
    'setsar=1'
  ].join(',');

const transcodeToMp4H264 = async ({ inputPath, outputPath }) => {
  const vf = commonPortraitFilter(720, 1280);
  await run('ffmpeg', [
    '-y',
    '-i',
    inputPath,
    '-an',
    '-vf',
    vf,
    '-c:v',
    'libx264',
    '-profile:v',
    'baseline',
    '-level',
    '3.0',
    '-pix_fmt',
    'yuv420p',
    '-preset',
    'veryfast',
    '-crf',
    '28',
    '-movflags',
    '+faststart',
    outputPath
  ]);
};

const transcodeToWebmVp9 = async ({ inputPath, outputPath }) => {
  const vf = commonPortraitFilter(720, 1280);
  await run('ffmpeg', [
    '-y',
    '-i',
    inputPath,
    '-an',
    '-vf',
    vf,
    '-c:v',
    'libvpx-vp9',
    '-b:v',
    '0',
    '-crf',
    '34',
    '-row-mt',
    '1',
    '-cpu-used',
    '4',
    outputPath
  ]);
};

const generatePosterJpeg = async ({ inputPath, outputPath }) => {
  await run('ffmpeg', [
    '-y',
    '-ss',
    '00:00:01.000',
    '-i',
    inputPath,
    '-frames:v',
    '1',
    '-vf',
    'scale=540:-1',
    outputPath
  ]);
};

module.exports = { transcodeToMp4H264, transcodeToWebmVp9, generatePosterJpeg };

