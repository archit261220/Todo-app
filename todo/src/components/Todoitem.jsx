import styles from "./todo.module.css"
import { HiMiniArchiveBoxXMark } from "react-icons/hi2";
function Item({ todoname, tododate,handlebydelete}){
    return(
        <>
        <div className="row kg-row">
            <div className="col-6">{todoname}</div>
            <div className="col-4">{tododate}</div>
            <div className="col-2">
                <button className={`${styles.deleteButton} btn btn-danger`}
                onClick={()=>handlebydelete(todoname)}
                ><HiMiniArchiveBoxXMark /></button>
            </div>
        </div>
        </>
    )
}
export default Item