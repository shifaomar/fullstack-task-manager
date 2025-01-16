import React, { useState } from 'react';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import NoteCount from './components/NoteCount';

const App: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  // Define the callback to refresh the notes
  const refreshNotes = () => setRefreshKey((prev) => prev + 1);

  return (
    <div className="App">
      <h1>TODO Notes Application</h1>
      {/* Pass the callback as a prop */}
      <AddNote onNoteAdded={refreshNotes} />
      <NoteList key={refreshKey} />
    </div>
  );
};


// const App: React.FC = () => {
//   return (
//     <div className="App">
//       <h1>TODO Notes Application</h1>
//     </div>
//   );
// };

export default App;