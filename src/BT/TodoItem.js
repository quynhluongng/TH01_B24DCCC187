import React from 'react';

const TodoItem = (props) => {
  const { todo, onDelete } = props;
  return (
    <li className="todo-item">
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Xóa</button>
    </li>
  );
};

export default TodoItem;