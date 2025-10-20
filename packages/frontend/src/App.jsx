import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./features/Layout.jsx";

function App() {
  //const [count, setCount] = useState(0)
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Layout/>} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
