import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './Components/login';
import HomePage from './Components/HomePage';
import Chatmsg from './Components/Chatmsg';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/meet" element={<Chatmsg />} />
      </Routes>
    </Router>
  );
}

export default App;
