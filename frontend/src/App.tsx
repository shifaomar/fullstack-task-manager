import React from "react";
import AddNote from "./components/AddNote";
import NoteList from "./components/NoteList";

const App: React.FC = () => {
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
      {" "}
      {/* On Display Instructions */}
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
          <li>To add a task, type it in the textbox and click enter.</li>
          <li>
            The number of pending and completed tasks is displayed on the page.
          </li>
        </ul>
      </section>
      <AddNote />
      <NoteList />
    </div>
  );
};

export default App;
