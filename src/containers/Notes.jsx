import { useEffect, useRef, useState } from 'react';
import { Form } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import LoaderButton from '../components/LoaderButton.jsx';
import { MAX_ATTACHMENT_SIZE } from '../config.js';
import { deleteNote, getNote, updateNote } from '../libs/api.js';
import { s3Remove, s3Upload, s3Url } from '../libs/awsLib.js';
import { onError } from '../libs/errorLib.js';
import './Notes.css';

export default function Notes() {
  const file = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function onLoad() {
      try {
        const note = await getNote(id);
        if (note.attachment) {
          note.attachmentURL = await s3Url(note.attachment);
        }
        setContent(note.content);
        setNote(note);
      } catch (e) {
        onError(e);
      }
    }
    onLoad();
  }, [id]);

  function validateForm() {
    return content.length > 0;
  }

  function formatFilename(str) {
    return str.replace(/^\w+-/, '');
  }

  function handleFileChange(event) {
    file.current = event.target.files[0];
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (file.current && file.current.size > MAX_ATTACHMENT_SIZE) {
      alert(
        `Please pick a file smaller than ${MAX_ATTACHMENT_SIZE / 1000000} MB.`,
      );
      return;
    }
    setIsLoading(true);

    try {
      const attachment = file.current
        ? await s3Upload(file.current)
        : undefined;
      await updateNote(id, {
        content,
        attachment: attachment || note.attachment,
      });
      if (attachment && attachment !== note.attachment) {
        await s3Remove(note.attachment);
      }
      navigate('/');
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  async function handleDelete(event) {
    event.preventDefault();
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    setIsDeleting(true);

    try {
      await deleteNote(id);
      await s3Remove(note.attachment);
      navigate('/');
    } catch (e) {
      onError(e);
      setIsDeleting(false);
    }
  }

  return (
    <div className="Notes">
      {note && (
        <form onSubmit={handleSubmit}>
          <Form.Group controlId="content" className="mb-3">
            <Form.Control
              value={content}
              as="textarea"
              onChange={(e) => setContent(e.target.value)}
            />
          </Form.Group>
          {note.attachment && (
            <Form.Group className="mb-3">
              <Form.Label>Attachment</Form.Label>
              <Form.Text as="div">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={note.attachmentURL}
                >
                  {formatFilename(note.attachment)}
                </a>
              </Form.Text>
            </Form.Group>
          )}
          <Form.Group controlId="file" className="mb-3">
            {!note.attachment && <Form.Label>Attachment</Form.Label>}
            <Form.Control onChange={handleFileChange} type="file" />
          </Form.Group>
          <LoaderButton
            type="submit"
            size="lg"
            variant="primary"
            isLoading={isLoading}
            disabled={!validateForm()}
          >
            Save
          </LoaderButton>
          <LoaderButton
            size="lg"
            variant="danger"
            onClick={handleDelete}
            isLoading={isDeleting}
          >
            Delete
          </LoaderButton>
        </form>
      )}
    </div>
  );
}
