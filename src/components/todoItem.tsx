import type { Todo } from "../types"
import { motion } from "framer-motion"

type Props = {
    todo: Todo
    toggleTodo: (id: number) => void
    deleteTodo: (id: number) => void
}

function TodoItem({ todo, toggleTodo, deleteTodo}:Props){
        return (
           <motion.li
  layout
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.2 }}
  className="flex justify-between p-2 border rounded mb-2"
>

  <div className="flex items-center gap-2">
    <input
      type="checkbox"
      checked={todo.completed}
      onChange={() => toggleTodo(todo.id)}
    />

    <motion.span
  animate={{
    textDecoration: todo.completed ? "line-through" : "none",
    opacity: todo.completed ? 0.5 : 1
  }}
>
  {todo.title}
</motion.span>
  </div>

  <button
    className="text-red-500"
    onClick={() => deleteTodo(todo.id)}
  >
    Delete
  </button>

</motion.li>

        )
}
export default TodoItem