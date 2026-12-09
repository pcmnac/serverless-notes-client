import { del, get, post, put } from 'aws-amplify/api';

const API_NAME = 'notes';

/** Turns an Amplify REST error into an Error with the API's own `{ error }` message when there is one. */
export function toApiError(error) {
  const body = error?.response?.body;
  if (typeof body === 'string') {
    try {
      const message = JSON.parse(body).error;
      if (typeof message === 'string') return new Error(message);
    } catch {
      // not JSON: fall through
    }
  }
  return error instanceof Error ? error : new Error(String(error));
}

async function request(operation, path, body) {
  try {
    const { body: response } = await operation({
      apiName: API_NAME,
      path,
      options: body === undefined ? undefined : { body },
    }).response;
    return await response.json();
  } catch (error) {
    throw toApiError(error);
  }
}

export const listNotes = () => request(get, '/notes');
export const getNote = (id) => request(get, `/notes/${encodeURIComponent(id)}`);
export const createNote = (note) => request(post, '/notes', note);
export const updateNote = (id, note) =>
  request(put, `/notes/${encodeURIComponent(id)}`, note);
export const deleteNote = (id) =>
  request(del, `/notes/${encodeURIComponent(id)}`);
export const billUser = (details) => request(post, '/billing', details);
