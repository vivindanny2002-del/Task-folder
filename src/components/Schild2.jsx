import React, { useState, useContext } from 'react';
import { dataContext } from './Student';

function Schild2() {
  const { tasks, dispatch } = useContext(dataContext); 
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const handleSaveEdit = (id) => {
    if (!editText.trim()) return;
    dispatch({ type: 'EDIT_TASK', payload: { id, text: editText.trim() } });
    setEditingId(null);
    setEditText('');
  };

  if (tasks.length === 0) {
    return <p>No tasks yet. Add one above!</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {editingId === task.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(task.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                  dispatch({ type: 'TOGGLE_TASK', payload: task.id })
                }
              />
              <span>
                {task.completed ? <s>{task.text}</s> : task.text}
              </span>
              <button onClick={() => startEditing(task)}>Edit</button>
              <button
                onClick={() =>
                  dispatch({ type: 'DELETE_TASK', payload: task.id })
                }
              >
                Delete
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default Schild2;
