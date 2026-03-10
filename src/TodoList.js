import { useContext } from "react";
import { TodoContext } from "./TodoProvider";

export default function TodoList() {
    const {state, dispatch} = useContext(TodoContext);
    
    return (
        <ul className="todo-list">
            {state.map(todo => (
                <li className="todo-list__item" key={todo.id}>
                    <button
                        className={`todo-list__check ${todo.done ? 'is-done' : ''}`}
                        onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                        aria-label={todo.done ? 'Mark as incomplete' : 'Mark as complete'}
                    />
                    <span
                    className={`todo-list__text ${todo.done ? 'is-done' : ''}`}
                    onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                    >
                    {todo.text}
                    </span>
                    <button
                    className="todo-list__delete"
                    onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
                    aria-label={`Delete ${todo.text}`}
                    >
                    ×
                    </button>
                </li>
            ))}
        </ul>
    );
}