import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import Sidebar from "./Component/Sidebar";
import Header from "./Component/Header";
import Dashboard from "./Pages/Dashboard";
import Members from "./Pages/Members";
import MembershipPlans from "./Pages/MembershipPlans";
import Attendance from "./Pages/Attendance";
import Payments from "./Pages/Payments";
import Settings from "./Pages/Settings";
import Trainers from "./Pages/Trainers";
import Classes from "./Pages/Classes";
import Login from "./Pages/Login";

function Layout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar stays fixed on all pages */}
      <Sidebar />

      {/* Right side: Header on top + page content below */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* Dynamic page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Full-screen Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/membership-plans" element={<MembershipPlans />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;