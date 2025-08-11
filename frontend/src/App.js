import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import { Toaster } from "./components/ui/toaster";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Dashboard from "./components/Dashboard/Dashboard";
import Cases from "./components/Cases/Cases";
import Clients from "./components/Clients/Clients"; 
import TimeTracking from "./components/TimeTracking/TimeTracking";
import Invoices from "./components/Invoices/Invoices";
import Calendar from "./components/Calendar/Calendar";
import Reports from "./components/Reports/Reports";
import Settings from "./components/Settings/Settings";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="App">
      <DataProvider>
        <BrowserRouter>
          <div className="flex min-h-screen bg-slate-50">
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
            <div className="flex-1 flex flex-col min-w-0">
              <Header onMenuClick={toggleSidebar} />
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/cases" element={<Cases />} />
                  <Route path="/clients" element={<Clients />} />
                  <Route path="/time-tracking" element={<TimeTracking />} />
                  <Route path="/invoices" element={<Invoices />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </main>
            </div>
          </div>
          <Toaster />
        </BrowserRouter>
      </DataProvider>
    </div>
  );
}

export default App;