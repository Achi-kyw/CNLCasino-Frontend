import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Lobby from "./pages/Lobby";
import GameTable from "./pages/GameTable";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Lobby />} />
        <Route path="/table" element={<GameTable />} />
      </Routes>
    </Router>
  );
}

export default App;