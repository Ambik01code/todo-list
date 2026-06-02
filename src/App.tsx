import  {useState} from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";
import type { TodoType } from "./types";
const todosData =[

{
    id: "1",
    title: "todo title 1",
},

{
    id: "2",
    title: "todo title 2",
},

{
    id: "3",
    title: "todo title 3",
},

{
    id: "4",
    title: "todo title 4",
},

{
    id: "5",
    title: "todo title 5",
},



];

const App = () => {
  const [todos, setTodos] = useState<TodoType[]>(todosData);

  const handleAddTodo = (title: string) => {
    const newTodo: TodoType = {
      id: crypto.randomUUID(), 
      title: title,
    };
    setTodos([...todos, newTodo]);
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <AddTodo onAddTodo={handleAddTodo} />
      <Todos todos={todos} handleDeleteTodo={handleDeleteTodo} />
    </div>
  );
};

export default App;