import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/notes')
      .then(response => {
        setNotes(response.data.notes);
      })
      .catch(error => {
        console.error('Error fetching notes:', error);
      });
  }, []);
  console.log("Notes from API:", notes);

  return (
    <>
      <div className="notes">
        {notes.map((note) => (
          <div className="note" key={note._id}>
            <h1>{note.title}</h1>
            <p>{note.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;