import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Home from "./home";
import CreateRoom from "./create-room";
import JoinRoom from "./join-room";
import { UserProvider } from "@/context/user-context";
import PokerCardTest from './pokercard_test';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateRoom />} />
          <Route path="/join" element={<JoinRoom />} />
          <Route path="/pokercard_test" element={<PokerCardTest />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </UserProvider>
  </StrictMode>
);
