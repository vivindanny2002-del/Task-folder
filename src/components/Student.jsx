import React, { createContext, useReducer } from 'react';
import Schild1 from './Schild1';
import Schild2 from './Schild2';

export const dataContext = createContext();

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];

    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case 'EDIT_TASK':
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, text: action.payload.text }
          : task
      );

    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);

    default:
      return state;
  }
}

function Student() {
  const [tasks, dispatch] = useReducer(todoReducer, []);

  return (
    <dataContext.Provider value={{ tasks, dispatch }}>
      <div>
        <h2>To-Do List</h2>
        <Schild1 />
        <Schild2 />
      </div>
    </dataContext.Provider>
  );
}

export default Student;
