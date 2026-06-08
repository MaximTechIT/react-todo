import TodoItem  from "./TodoItem"


function TodoList({todos , onDelete , onToggle}) {

    return (

        <>
            {todos.length === 0 ? (
                <div className='todo__empty'>
                    <p>В списке нет задач</p>
                </div>
            ) : (
                <ul className='todo__list'>
                    {todos.map((todo) => (
                        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle = {onToggle}/>
                    ))}
                </ul>
            )}
        </>

    )

}

export default TodoList