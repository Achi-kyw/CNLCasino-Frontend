import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Home from "./home";
import CreateRoom from "./create-room";
import JoinRoom from "./join-room";
import { UserProvider } from "@/context/user-context";
import PokerCardTest from "./pokercard_test";
import EllipseTable from "./ovaltable";
import Login from "./login";
import GamePreparationPage from "./gameprepare";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateRoom />} />
          <Route path="/join" element={<JoinRoom />} />
          <Route path="/pokercard_test" element={<PokerCardTest />} />
          <Route
            path="/gameTable/:roomId"
            element={<EllipseTable />}
          />
          <Route
            path="/gamePrepare/:roomId"
            element={<GamePreparationPage />}
          />
        </Routes>
        <Toaster />
      </UserProvider>
    </BrowserRouter>
  </StrictMode>
);
