// import React from 'react'
// import Studentcard from '../components/Studentcard'
import { Button } from "@/components/ui/button"
import StudentForm from "../components/StudentForm"
import StudentDetails from "@/components/StudentDetails"
import { useEffect,useState }from "react" 
import socket from "../services/socket"
function Dashboard() {
  // const [students, setStudents] = useState([]);

  // useEffect(() => {
  //   document.title ="Student count"+students.length
  // },[students])
  // const addStudent=(student)=>{
  //   setStudents([...students,student])
  // }
  
  useEffect(()=>{
    //connect to backend
    socket.on("connect",()=>{
      console.log("Connected to server:",socket.id);
    });
    //check connection error
    socket.on("connect error",(error)=>{
      console.log("Connected error:",error.message);
    });
    //cleanup when component closes
    return()=>{
      socket.off("connect");
      socket.off("connect_error");
    };
  },[]);



return(
  <>
  
 <h1>  Student Dashboard  </h1>
<p> Welcome to Student Management System!</p>
<p>Check the browser console for Socket.IO connected</p>
</>
)}

export default Dashboard