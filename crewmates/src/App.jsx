import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import CreateCrewmate from "./pages/CreateCrewmate";
import Gallery from "./pages/Gallery";
import Detail from "./pages/Detail";
import EditCrewmate from "./pages/EditCrewmate";
import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Sidebar />

        <div className="page-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateCrewmate />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/crewmate/:id" element={<Detail />} />
            <Route path="/edit/:id" element={<EditCrewmate />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
