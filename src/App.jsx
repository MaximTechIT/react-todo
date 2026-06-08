import { useEffect, useState } from 'react'

import TodoTitle from './components/TodoTitle'

import TodoItem  from './components/TodoItem'

import TodoForm from './components/TodoForm'

import TodoList from './components/TodoList'

import './index.css'

import './App.css'







function App() {




  const [text, setText] = useState('')

  const [todos, setTodos] = useState(() => {
    
    const savedTodos = localStorage.getItem('my_todos')
    
    if (savedTodos) {
      return JSON.parse(savedTodos)
    }
      return []
    

  })

    




  useEffect(() => {

    localStorage.setItem('my_todos' , JSON.stringify(todos));
    console.log('Список задач обновился! Я сохранил его в LocalStorage')

  } , [todos])

  function addTodo() {

    if (text.trim() === '') return;

    const newTodo = {

      id: Date.now(),

      title: text.trim(),

      completed: false, 

    }

    setTodos([...todos , newTodo])

    setText('')

  }


  function toggleTodo(targetId) {
    
    const updatedTodos = todos.map(todo => {

      if (todo.id === targetId) {

        return { ...todo , completed: !todo.completed}

      }

      return todo

    })

    setTodos(updatedTodos)
  

  }


  function deleteTodo(id) {

    const filtredTodos = todos.filter(todo => todo.id != id)

    setTodos(filtredTodos)

  }


  return (

    <div className='todo__app'>

      <div className="todo__container">

        

        <TodoTitle/>

      
        <TodoForm text={text} setText={setText} addTodo={addTodo}/>


        <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo}/>



        
      </div>

    </div>

  )



}



export default App
