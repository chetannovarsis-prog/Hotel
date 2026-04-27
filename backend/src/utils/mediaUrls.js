const { getR2PublicBaseUrl } = require('../services/r2');

const joinUrl = (base, path) => `${base.replace(/\/+$/, '')}/${String(path).replace(/^\/+/, '')}`;

const publicUrlForKey = (key) => joinUrl(getR2PublicBaseUrl(), key);

const deriveWebmUrlFromMp4 = (mp4Url) => mp4Url.replace(/\.mp4(\?.*)?$/i, '.webm$1');
const derivePosterUrlFromMp4 = (mp4Url) => mp4Url.replace(/\.mp4(\?.*)?$/i, '.jpg$1');

module.exports = { joinUrl, publicUrlForKey, deriveWebmUrlFromMp4, derivePosterUrlFromMp4 };

