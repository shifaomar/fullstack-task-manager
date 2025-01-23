import React, { useEffect, useState } from 'react';
import { getAllNotes, updateNoteProgress } from '../services/noteService';
import { Note } from '../types/Note';

interface NoteListProps {
  filter: string; // Prop for filtering tasks
}

const NoteList: React.FC<NoteListProps> = ({ filter }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const fetchedNotes = await getAllNotes();
        if (Array.isArray(fetchedNotes)) {
          setNotes(fetchedNotes);
        } else {
          setError('Failed to fetch notes');
        }
      } catch (err) {
        console.error('Error fetching notes:', err);
        setError('Failed to fetch notes');
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  const handleProgressUpdate = async (id: number, progress: string) => {
    try {
      await updateNoteProgress(id, progress);
      const updatedNotes = notes.map((note) =>
        note.id === id ? { ...note, progress } : note
      );
      setNotes(updatedNotes);
    } catch (err) {
      console.error('Error updating progress:', err);
      setError('Failed to update progress');
    }
  };

  // Filter notes based on the selected filter
  const filteredNotes =
    filter === 'all' ? notes : notes.filter((note) => note.progress === filter);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>All Notes</h2>
      <ul>
        {filteredNotes.map(note => (
          <li key={note.id}>
            <p>{note.text}</p>
            <p>Progress: {note.progress}</p>
            <div>
              <button onClick={() => handleProgressUpdate(note.id, 'not started')}>Not Started</button>
              <button onClick={() => handleProgressUpdate(note.id, 'in progress')}>In Progress</button>
              <button onClick={() => handleProgressUpdate(note.id, 'done')}>Done</button>
            </div>
          </li>
        ))}
        {filteredNotes.length === 0 && (
          <p style={{ textAlign: "center" }}>No tasks match the selected filter.</p>
        )}
      </ul>
    </div>
  );
};

export default NoteList;
