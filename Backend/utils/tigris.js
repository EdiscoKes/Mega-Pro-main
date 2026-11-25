// // utils/tigris.js — Tigris (S3-compatible) storage helpers using AWS SDK v3
// //
// // Tigris speaks the S3 API, so the same SDK works: just point it at the Tigris
// // endpoint. Function names are provider-neutral (uploadFile / deleteFile) so the
// // controller never needs to know which storage service sits behind them.
// const {
//   S3Client,
//   PutObjectCommand,
//   DeleteObjectCommand,
//   GetObjectCommand,
// } = require('@aws-sdk/client-s3');
// const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
// const { v4: uuidv4 } = require('uuid');

// const BUCKET = process.env.TIGRIS_BUCKET_NAME;

// const tigris = new S3Client({
//   region: 'auto',                                            // Tigris is region-agnostic
//   endpoint: process.env.TIGRIS_ENDPOINT || 'https://t3.storage.dev',
//   credentials: {
//     accessKeyId: process.env.TIGRIS_ACCESS_KEY_ID,
//     secretAccessKey: process.env.TIGRIS_SECRET_ACCESS_KEY,
//   },
//   // Only add request checksums when an operation requires them
//   // (avoids surprises with S3-compatible services on newer SDK versions).
//   requestChecksumCalculation: 'WHEN_REQUIRED',
//   responseChecksumValidation: 'WHEN_REQUIRED',
// });

// // Base URL for public objects. Override with TIGRIS_PUBLIC_URL to use a custom
// // domain (recommended for production), e.g. https://files.yourschool.com
// const PUBLIC_URL = (
//   process.env.TIGRIS_PUBLIC_URL || `https://${BUCKET}.t3.tigrisfiles.io`
// ).replace(/\/$/, '');

// /**
//  * Upload a buffer to Tigris.
//  * @param {Buffer} buffer
//  * @param {string} originalName
//  * @param {string} mimeType
//  * @param {string} folder  e.g. 'lesson-notes' | 'lesson-templates'
//  * @returns {Promise<{ key: string, url: string, size: number }>}
//  */
// const uploadFile = async (buffer, originalName, mimeType, folder = 'lesson-notes') => {
//   const ext = (originalName.split('.').pop() || 'bin')
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, '');
//   const key = `${folder}/${uuidv4()}.${ext || 'bin'}`;

//   await tigris.send(new PutObjectCommand({
//     Bucket: BUCKET,
//     Key: key,
//     Body: buffer,
//     ContentType: mimeType,
//   }));

//   return {
//     key,
//     url: `${PUBLIC_URL}/${key}`,
//     size: buffer.length,
//   };
// };

// /**
//  * Delete an object from Tigris by key.
//  */
// const deleteFile = async (key) => {
//   await tigris.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
// };

// /**
//  * Short-lived signed download URL — use this if you keep the bucket private.
//  */
// const getSignedDownloadUrl = async (key, expiresIn = 3600) => {
//   const cmd = new GetObjectCommand({ Bucket: BUCKET, Key: key });
//   return getSignedUrl(tigris, cmd, { expiresIn });
// };

// module.exports = { uploadFile, deleteFile, getSignedDownloadUrl };



// utils/tigris.js — Tigris (S3-compatible) storage helpers using AWS SDK v3
//
// Tigris speaks the S3 API, so the same SDK works: just point it at the Tigris
// endpoint. Function names are provider-neutral (uploadFile / deleteFile) so the
// controller never needs to know which storage service sits behind them.
const {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { v4: uuidv4 } = require('uuid');

const BUCKET = process.env.TIGRIS_BUCKET_NAME;

const tigris = new S3Client({
  region: 'auto',                                            // Tigris is region-agnostic
  endpoint: process.env.TIGRIS_ENDPOINT || 'https://t3.storage.dev',
  credentials: {
    accessKeyId: process.env.TIGRIS_ACCESS_KEY_ID,
    secretAccessKey: process.env.TIGRIS_SECRET_ACCESS_KEY,
  },
  // Only add request checksums when an operation requires them
  // (avoids surprises with S3-compatible services on newer SDK versions).
  requestChecksumCalculation: 'WHEN_REQUIRED',
  responseChecksumValidation: 'WHEN_REQUIRED',
});

// Base URL for public objects. Only used for the `url` saved at upload time.
// Because the bucket is private, the controller replaces it with a signed URL
// whenever it sends file rows to the client.
const PUBLIC_URL = (
  process.env.TIGRIS_PUBLIC_URL || `https://${BUCKET}.t3.tigrisfiles.io`
).replace(/\/$/, '');

/**
 * Upload a buffer to Tigris.
 * @param {Buffer} buffer
 * @param {string} originalName
 * @param {string} mimeType
 * @param {string} folder  e.g. 'lesson-notes' | 'lesson-templates'
 * @returns {Promise<{ key: string, url: string, size: number }>}
 */
const uploadFile = async (buffer, originalName, mimeType, folder = 'lesson-notes') => {
  const ext = (originalName.split('.').pop() || 'bin')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const key = `${folder}/${uuidv4()}.${ext || 'bin'}`;

  await tigris.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: mimeType,
  }));

  return {
    key,
    url: `${PUBLIC_URL}/${key}`,
    size: buffer.length,
  };
};

/**
 * Delete an object from Tigris by key.
 */
const deleteFile = async (key) => {
  await tigris.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
};

/**
 * Short-lived signed download URL (bucket stays private).
 * @param {string} key        object key stored in the database
 * @param {number} expiresIn  seconds until the link expires (default 1 hour)
 * @param {string} [fileName] original file name, so downloads keep a readable name
 */
const getSignedDownloadUrl = async (key, expiresIn = 3600, fileName) => {
  const cmd = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ...(fileName && {
      ResponseContentDisposition: `inline; filename="${String(fileName).replace(/"/g, '')}"`,
    }),
  });
  return getSignedUrl(tigris, cmd, { expiresIn });
};

module.exports = { uploadFile, deleteFile, getSignedDownloadUrl };