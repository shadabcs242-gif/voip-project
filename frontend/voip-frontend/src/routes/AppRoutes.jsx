import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Call from "../pages/Call";
import CallHistory from "../pages/CallHistory";
import Settings from "../pages/Settings";
import Agents from "../pages/Agents";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"          element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/call"      element={<Call />} />
      <Route path="/logs"      element={<CallHistory />} />
      <Route path="/settings"  element={<Settings />} />
      <Route path="/agents"    element={<Agents />} />
    </Routes>
  );
}
