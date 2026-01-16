import Item from "./Todoitem"
function Todoitems({ todos,handlebydelete }){
    return(
        <>
        {todos.map((items)=><Item todoname={items.name} tododate={items.duedate} handlebydelete={handlebydelete}/>)}
        </>
    )
}
export default Todoitems