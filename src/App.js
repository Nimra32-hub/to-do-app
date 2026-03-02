
import 'bootstrap/dist/css/bootstrap.min.css';
import TopNav from './Components/Includes/TopNav';
import './App.css';
import ToDoForm from './Components/Includes/ToDoForm/ToDoForm';
import FormTable from './Components/FormTable/FormTable';
import "bootstrap-icons/font/bootstrap-icons.css";


function App() {
  return (
  <>
  <TopNav logoName="TODOList"/>
  <ToDoForm/>
  <FormTable/>
  
  </>
  );
}

export default App;
