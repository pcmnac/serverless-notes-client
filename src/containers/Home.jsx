import { useEffect, useState } from 'react';
import { ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAppContext } from '../libs/contextLib.js';
import { onError } from '../libs/errorLib.js';
import { listNotes } from '../libs/api.js';
import './Home.css';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const { isAuthenticated } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function onLoad() {
      if (!isAuthenticated) return;
      try {
        setNotes(await listNotes());
      } catch (e) {
        onError(e);
      }
      setIsLoading(false);
    }
    onLoad();
  }, [isAuthenticated]);

  function renderNotesList(notes) {
    return (
      <>
        <ListGroup.Item action as={Link} to="/notes/new">
          <h4>
            <b>{'＋'}</b> Create a new note
          </h4>
        </ListGroup.Item>
        {notes.map((note) => (
          <ListGroup.Item
            action
            as={Link}
            key={note.noteId}
            to={`/notes/${note.noteId}`}
          >
            <h3>{note.content.trim().split('\n')[0]}</h3>
            {'Created: ' + new Date(note.createdAt).toLocaleString()}
          </ListGroup.Item>
        ))}
      </>
    );
  }

  function renderLander() {
    return (
      <div className="lander">
        <h1>Scratch</h1>
        <p>A simple note taking app</p>
        <div>
          <Link to="/login" className="btn btn-info btn-lg">
            Log In
          </Link>
          <Link to="/signup" className="btn btn-success btn-lg">
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  function renderNotes() {
    return (
      <div className="notes">
        <h1>Your Notes</h1>
        <ListGroup>{!isLoading && renderNotesList(notes)}</ListGroup>
      </div>
    );
  }

  return (
    <div className="Home">
      {isAuthenticated ? renderNotes() : renderLander()}
    </div>
  );
}
