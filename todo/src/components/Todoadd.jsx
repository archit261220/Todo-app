import { useRef, useState } from "react";
import { IoMdAddCircle } from "react-icons/io";
import styles from "./todo.module.css"
function Add({handlebyadd}){

    let [todoname,settodoname]=useState()
    let [duedate,setduedate]=useState()

//       const handlenamechange=(event)=>{
//         settodoname(event.target.value)
//         console.log(event.target.value)
// }
const newvalue=(event)=>useRef(event.target.value)
const newdate=useRef()
//    const handlenamechange=(event)=>{
//       newvalue =event.target.value
       
// }
//   const handledatechange=(event)=>{
//     newdate=event.target.value
     
//    }

 
  //  const handledatechange=(event)=>{
  //   setduedate(event.target.value)
  //     console.log(event.target.value)
  //  }

    return(
        <>
        <div className="row kg-row">
            <div className="col-6">
                 <input type="text" placeholder="enter the data"
                 onChange={(event)=>newvalue(event)}
                      />
            </div>
            <div className="col-4">  <input type="date"
               onChange={newdate}/></div>
            <div className="col-2">
                <button className={`${styles.addButton} btn btn-success`}
                onClick={()=>handlebyadd({newvalue,newdate})}
                ><IoMdAddCircle /></button>
            </div>
        </div>
        </>
  
     
    )
}
export default 


/*ques:kya mujhe need hain android stdio ki kyuki main react native use karna hian   */