import "./App.css"
import { Route, Routes } from "react-router-dom"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import Homepage from "./Components/Homepage"
import Navbar from "./Components/Nabvar"
// import Admin1 from "./Components/Admin1"

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/admin" element={<Admin1 />} /> */}
      </Routes>
    </>
  );
}

export default App;
