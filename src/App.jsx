import { useState } from "react"
import TodoHeader from "./components/TodoHeader";
import TodoInput from "./components/TododInput";
import TodoList from "./components/TodoList";

// localstorage의 key 값을 배열로 만들기
function fetchTodos(){
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const value = localStorage.key(i);
    result.push(value);
  }
  return result;
}

function App() {

  // state 생성
  const [todos, setTodos] = useState(fetchTodos());

  const addTodo = (todo) => {
    setTodos((currentTodos) => {
      const newTodos = [...currentTodos, todo];
      localStorage.setItem(todo, todo);
      return newTodos;
    })
  }

  const removeTodo = (todo) => {
    const result = todos.filter(todoItem => {
      if(todoItem !== todo ){
        return true;
      }
    })
    setTodos(result);
    localStorage.removeItem(todo);
  }

  return (
    <div>
      <TodoHeader></TodoHeader>

      <TodoInput onTodoAdd={addTodo}></TodoInput>

      <TodoList todos={todos} onTodoRemove={removeTodo}></TodoList>
    </div>
  )
}

export default App