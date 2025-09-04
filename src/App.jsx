import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

export default function App() {
  const [page, setPage] = useState("tasks");
  return (
    <div className="flex h-screen">
      <Sidebar setPage={setPage} />
      <div className="flex flex-col flex-1">
        <Header />
        <div className="p-4 overflow-y-auto">
          {page == "tasks" && <Dashboard />}
          {page == "profile" && <Profile />}
        </div>
      </div>
    </div>
  );
}
