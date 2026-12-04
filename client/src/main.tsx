import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./styles.css";
import { HubProvider } from "./lib/hub";
import { CallProvider } from "./lib/call";
import Layout from "./components/Layout";
import Team from "./pages/Team";
import MemberPage from "./pages/MemberPage";
import Roadmap from "./pages/Roadmap";
import Requirements from "./pages/Requirements";
import How from "./pages/How";
import { Login, Register } from "./pages/Auth";
import Meetings from "./pages/Meetings";
import Meet from "./pages/Meet";
import Chat from "./pages/Chat";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HubProvider>
      <BrowserRouter>
        <CallProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Team />} />
            <Route path="team" element={<Team />} />
            <Route path="roadmap" element={<Roadmap />} />
            <Route path="requirements" element={<Requirements />} />
            <Route path="how" element={<How />} />
            <Route path="designs" element={<Navigate to="/how" replace />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="meetings" element={<Meetings />} />
            <Route path="chat" element={<Chat />} />
            <Route path="meet" element={<Meet />} />
            <Route path="meet/:room" element={<Meet />} />
            <Route path=":slug" element={<MemberPage />} />
            <Route path="*" element={<Navigate to="/team" replace />} />
          </Route>
        </Routes>
        </CallProvider>
      </BrowserRouter>
    </HubProvider>
  </StrictMode>
);
