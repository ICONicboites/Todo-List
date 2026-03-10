import { useState, useContext } from "react";
import { TodoContext } from "./TodoProvider";

export default function TodoInput() {
    const [text, setText] = useState('');
    const { dispatch } = useContext(TodoContext);
    const handleAdd = () => {
        const trimmedText = text.trim();
        if (!trimmedText) return;
        dispatch({ type: 'ADD_TODO', payload: trimmedText });
        setText('');
    };

return (
    <div className="todo-input">
        <input
              className="todo-input__field"
              value = {text}
              onChange={(e) => setText(e.target.value)} />
              <button className="todo-input__button" onClick={handleAdd}> Add Todo</button>
             </div>
);
}