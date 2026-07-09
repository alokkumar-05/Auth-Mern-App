import './App.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import RefreshHandler from './RefreshHandler';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const PrivateRoute =({element})=>{
    if(isAuthenticated){
      return element;
    }else{
      return <Navigate to="/login"/>;
    }
  }
  return (
    <div className="App">
    <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
    <Routes>
      <Route path = "/" element= {<Navigate to="/login"/>}/>
      <Route path = "/login" element= {<Login setIsAuthenticated={setIsAuthenticated}/>}/>
      <Route path = "/signup" element= {<Signup/>}/>
      <Route path = "/home" element= {<PrivateRoute element={<Home setIsAuthenticated={setIsAuthenticated}/>}/>}/>
    </Routes>
  </div>
  );
}

export default App;
