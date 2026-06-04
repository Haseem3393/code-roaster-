import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Roast from "./pages/Roast";
import Background3D from "./components/Background3D";
import "./App.css";

function App() {
  return (
    <Router>
      <Background3D />
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roast" element={<Roast />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>&copy; 2026 Code Roaster</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
