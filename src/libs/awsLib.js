import { getUrl, remove, uploadData } from 'aws-amplify/storage';

/** Attachments live under `private/<identity id>/`, the only prefix a user's IAM role can touch. */
const privatePath =
  (key) =>
  ({ identityId }) =>
    `private/${identityId}/${key}`;

export async function s3Upload(file) {
  const filename = `${Date.now()}-${file.name}`;
  await uploadData({
    path: privatePath(filename),
    data: file,
    options: { contentType: file.type },
  }).result;
  return filename;
}

export async function s3Url(key) {
  const { url } = await getUrl({ path: privatePath(key) });
  return url.toString();
}

export async function s3Remove(key) {
  if (key) await remove({ path: privatePath(key) });
}
