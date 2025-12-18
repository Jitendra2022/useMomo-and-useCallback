import React, { useState, useMemo, useCallback } from "react";
import Todos from "./Todos";
// useMemo → memoizes and caches a computed value
// useCallback → memoizes and caches a function
const App = () => {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);

  // Expensive calculation (pretend)
  const expensiveCalculation = (num) => {
    console.log("Calculating...");
    // Loop runs 1,000,000,000 times (100 crore iterations)
    for (let i = 0; i < 1_000_000_000; i++) {}
    return num * 2;
  };

  // useMemo prevents recalculation unless `count` changes
  const calculatedValue = useMemo(() => {
    return expensiveCalculation(count);
  }, [count]);

  //  useCallback prevents function recreation
  const addTodo = useCallback(() => {
    setTodos((prev) => [...prev, "New Todo"]);
  }, []);

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <h3>Calculated Value: {calculatedValue}</h3>

      <Todos todos={todos} addTodo={addTodo} />
    </>
  );
};

export default App;
