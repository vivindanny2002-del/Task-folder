import React, { useState, useContext } from 'react';
import { dataContext } from './Student';

function Schild1() {
  const [input, setInput] = useState('');
  const { dispatch } = useContext(dataContext); 


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    dispatch({ type: 'ADD_TASK', payload: input.trim() });
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default Schild1;
