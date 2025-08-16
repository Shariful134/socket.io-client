import { useEffect } from "react";
import { io } from "socket.io-client";

 const socket = io("http://localhost:5000");

const App =()=>{

useEffect(()=>{
 socket.on("task", (data)=>{
  console.log(data)
 })
}, [])
  return (
    <div>
      <h2>Hello</h2>
      <input type="text" placeholder="task" />
      <input type="button" placeholder="Submit" />
    </div>
  )
}

export default App