import React from "react";

const Todos = React.memo(({ todos, addTodo }) => {
  console.log("Todos component rendered");

  return (
    <>
      <h3>Todos</h3>
      <button onClick={addTodo}>Add Todo</button>

      {todos.map((todo, index) => (
        <p key={index}>{todo}</p>
      ))}
    </>
  );
});

export default Todos;
