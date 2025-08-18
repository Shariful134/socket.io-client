import { useEffect, useState } from "react";
import { io } from "socket.io-client";


const socket = io("http://localhost:5000");

const App =()=>{

  const [todo, setTodo]= useState<string | null>(null)

useEffect(()=>{
 socket.on("addTodo", (data)=>{
  console.log(data)
 })
}, [])

const handleTodo =()=>{
  socket.emit("addTodo",todo)
}
  return (
    <div>
      <h2>Hello</h2>
      <input onChange={(e)=>setTodo(e.target.value)} type="text" placeholder="task" />
      <button onClick={handleTodo}>Add Todo</button>
    </div>
  )
}

export default App