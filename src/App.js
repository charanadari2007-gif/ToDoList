import { useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";

function App(){

  const [todos,setTodos] = useState([]);

  const addTodo = (task)=>{
    setTodos([...todos,task]);
  }

  return(
    <div>
      <h1>Todo App</h1>

      <TodoInput addTodo={addTodo}/>

      <ul>
        {todos.map((todo,index)=>(
          <li key={index}>{todo}</li>
        ))}
      </ul>

    </div>
  )
}

export default App;