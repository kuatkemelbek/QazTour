
import React, { useState } from 'react';
import './App.css'; 
import { useEffect } from 'react';

function Notes_app() {
  const [notes, setNotes] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [newNote, setNewNote] = useState('');

 
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  

  const addNote = () => {
    if (newNote.trim() === '') return;
    const note = {
      id: Date.now(),
      title: newNote,
      date: new Date().toLocaleDateString(),
    };
    localStorage.setItem('notes', JSON.stringify(notes))
    setNotes([note, ...notes]);
    setNewNote('');
    setIsEditing(false);
  };

  return (
    <div className="container">
      <h2 className="title">Your Notes</h2>
      {isEditing ? (
        <div className="editor">
          <input className = "inp"
            type="text"
            placeholder="Title of your note..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
          <div className="editor-buttons">
            <button onClick={() => setIsEditing(false)}>Cancel</button>
            <button onClick={addNote} className="publish">Publish now</button>
          </div>
        </div>
      ) : (
        <>
          <div className="note-list">
            {notes.map((note) => (
              <div key={note.id} className="note-item">
                <h3>{note.title}</h3>
                <p>{note.date}</p>
              </div>
            ))}
          </div>
          <button className="add-btn" onClick={() => setIsEditing(true)}>＋</button>
        </>
        
      )}
      <>
    <div className = "note1">
      <p>Today 15.06.2025 •</p>
      <h1>Мен Бүгін бассейнге баруым қажет</h1>
    </div>
    </>
    <>
    <div className = "note2">
      <p>Today 15.06.2025 •</p>
      <h1>Пароль:Almaty_2025</h1>
    </div>
    </>
    <>
    <div className = "note3">
      <p>Today 15.06.2025 •</p>
      <h1>Ертен тренировка</h1>
    </div>
    </>
    <>
    <div className = "note4">
      <p>Today 15.06.2025 •</p>
      <h1>ИИН:201339394</h1>
    </div>
    </>
    </div>
  );
  
}
export default Notes_app