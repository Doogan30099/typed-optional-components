import "bootstrap/dist/css/bootstrap.min.css";
import {Container, Stack} from "react-bootstrap";
import TaskList from "./components/TaskList";
import type { Task } from "./models/Task.model";



function App() {

  const tasks: Task[] = [
    {id: '1', title: 'Task 1', description: 'This is task 1', status: 'Pending'},
    {id: '2', title: 'Task 2', status: 'In-Progress'},
    {id: '3', title: 'Task 3', description: 'This is task 3', status: 'Completed'},
  ];



  return (
    <Container>
      <h1>Task List</h1>
      <Stack direction='horizontal'>
        {tasks.map((task) => (
          <TaskList {...task} />
        ))}
      </Stack>
    </Container>
  );
}

export default App;
