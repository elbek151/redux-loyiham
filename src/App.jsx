import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import CreateUser from "./pages/createUser/CreateUser";
import AllUser from "./pages/allUser/AllUser";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="create-user" element={<CreateUser />} />
        <Route path="all-user" element={<AllUser />} />
      </Routes>
    </div>
  );
}

export default App;
