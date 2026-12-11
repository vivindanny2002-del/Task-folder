import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import Student from './components/Student';
// import Task from './components/Task';
// import FormValidation from './components/Formvalidaton';
import Newform from './components/Newform';
import Formv from './components/Formv';
import GoogleAuth from './components/GoogleAuth';
// import Studentmanagement from './components/Studentmanagement';
// import Teas from './components/Teas';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path='/student' element={<Student />} />
          <Route path='/task' element={<Task />} />
          <Route path='/studentmanage' element={<Studentmanagement />}></Route> */}
          {/* <Route path='/test' element={<Teas />}></Route> */}
          {/* <Route path='/Validation' element={<FormValidation/>}></Route> */}
          <Route path='/Newform' element={<Newform />}></Route>
          <Route path='/formv' element={<Formv />}></Route>
          <Route path='/auth' element={<GoogleAuth />}></Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
