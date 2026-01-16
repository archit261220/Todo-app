import Name from "./components/name";
import Todoitems from "./components/Todoitems";
import Add from "./components/Todoadd";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";
function App() {
    const[todos,newvalue]=useState([
      {
      name:"Buy Milk",
     duedate:"21/12/2002",
    },
  
  {
  name: "Paneer",
  duedate: "12/2/2004",
  },
  {
    name: "Litti",
    duedate: "5/6/2023",
  },
  ])
  const alert=(todoname)=>{
    console.log("pyar nhi jahin ")
    const newitem = todos.filter((item)=>
    item.name!=todoname);
    newvalue(newitem)
  }
  const handlebydelete=(todoname)=>{
    console.log("pyar nhi jahin ")
    const newitem = todos.filter((item)=>
    item.name!=todoname);
    newvalue(newitem)

  }
   
  
  
 
  const handlebyadd =({todoname, duedate})=>{
   let total=[...todos,{name:todoname,duedate:duedate}]
    newvalue(total)
    }
  

  return (
    <>
    <div className="container">
     <Name/>
     <Add handlebyadd={handlebyadd}></Add>
     <Todoitems todos={todos} handlebydelete={handlebydelete}></Todoitems>
     </div>
    </>
  )
}

export default App
