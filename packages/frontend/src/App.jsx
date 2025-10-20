import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./features/Layout.jsx";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";

function App() {
  //const [count, setCount] = useState(0)
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Layout/>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
