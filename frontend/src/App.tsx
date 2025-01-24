import React, { useState } from 'react';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import NoteCount from './components/NoteCount';

const App: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [filter, setFilter] = useState<string>('all'); // State for the filter

  // Define the callback to refresh the notes
  const refreshNotes = () => setRefreshKey((prev) => prev + 1);

  return (
    <div
      className="App"
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f4f4",
        color: "#333",
        margin: 0,
        padding: 0,
      }}
    >
      {/* Title */}
      <header
        style={{
          backgroundColor: "#8b4513",
          color: "white",
          textAlign: "center",
          padding: "1em 0",
        }}
      >
        <h1>TODO Notes Application</h1>
      </header>

      {/* Note Count */}
      <div
        style={{
          textAlign: "center",
          margin: "1em 0",
          fontSize: "1.2em",
          color: "#444",
        }}
      >
        <NoteCount refreshKey={refreshKey} />
      </div>
      
      {/* Instructions */}
      <section
        id="about"
        style={{
          backgroundColor: "#fff",
          margin: "1em auto",
          padding: "1em",
          borderRadius: "8px",
          maxWidth: "800px",
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2
          style={{ textAlign: "center", fontSize: "1.5em", color: "#000000" }}
        >
          How to use the TODO App
        </h2>
        <ul>
          <li>To add a task, type it in the textbox and click on Add Note.</li>
          <li>
            The number of tasks is displayed on the page, as &quot;Note Count&quot;.
          </li>
        </ul>
      </section>
      
      {/* Filter Dropdown */}
      <div style={{ textAlign: "center", margin: "1em 0" }}>
        <label htmlFor="filter">Filter Tasks: </label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "0.5em",
            borderRadius: "4px",
            border: "1px solid #ccc",
            fontSize: "1em",
          }}
        >
          <option value="all">All</option>
          <option value="not started">Not Started</option>
          <option value="in progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Pass the callback and filter as props */}
      <AddNote onNoteAdded={refreshNotes} />
      <NoteList key={refreshKey} filter={filter} />
    </div>
  );
};

export default App;
