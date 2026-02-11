import { useState, useEffect, } from "react"
import { AnimatePresence } from "framer-motion"
import type { Todo } from "./types"
import TodoItem from "./components/todoItem"

function App() {
  // useStates
  const [text, setText] = useState("")

    const [todos, setTodos] = useState<Todo[]>(() => {
      const saved = localStorage.getItem("todos")
      return saved ? JSON.parse(saved) : []
    })
    const [filter, setFilter] = useState<"all" | "active" | "completed">("all")

    const [dark, setDark] = useState(false)

// useEfects
    useEffect(() => {
      localStorage.setItem("todos", JSON.stringify(todos))

    }, [todos])



    useEffect(() => {
  const theme = localStorage.getItem("theme")

  if (theme === "dark") {
    document.documentElement.classList.add("dark")
  }
}, [])

const toggleDark = () => {
  document.documentElement.classList.toggle("dark")

  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark")
  } else {
    localStorage.setItem("theme", "light")
  }
}

// functions
    const addTodo = () => {
      if (text.trim() === "") return

      const newTodo: Todo = {
        id: Date.now(),
        title: text,
        completed: false,
      }

      setTodos([...todos, newTodo])
      setText("")
    }

    const deleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }

    
const toggleTodo = (id: number) => {
  setTodos(
    todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  )
}

const filteredTodos = todos.filter(todo => {
    if(filter === "active") return !todo.completed
    if(filter === "completed") return todo.completed
    return true
})

  return (
  <div className="min-h-screen bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300">

  <div className="min-h-screen flex justify-center items-center">
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow w-96">

      <h1 className="text-2xl font-bold">Todo App</h1>


      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          />
        

        <button
          className="bg-blue-500 text-white px-4 rounded"
          onClick={addTodo}
          >
          Add
        </button>
        
      </div>
      <div className="flex justify-center gap-2 mb-4">

  <button
  className={`px-3 py-1 rounded ${
    filter === "all" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700"
  }`}
  onClick={() => setFilter("all")}
>
  All
</button>


  <button
  className={`px-3 py-1 rounded ${
    filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"
  }`}
  onClick={() => setFilter("active")}
>
  Active
</button>



  <button
  className={`px-3 py-1 rounded ${
    filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"
  }`}
  onClick={() => setFilter("completed")}
>
  Completed
</button>


</div>


      <ul>
        <AnimatePresence>
        {filteredTodos.map(todo => (
          <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          />
        ))}
        </AnimatePresence>
      </ul>

    </div>

  </div>
        </div>
)

}

export default App