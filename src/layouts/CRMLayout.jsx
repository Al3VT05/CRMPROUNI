import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function CRMLayout({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Persistencia simple (UX: recuerda preferencia)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("crm.sidebarCollapsed");
      if (saved === "1") setSidebarCollapsed(true);
    } catch {
      // noop
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("crm.sidebarCollapsed", sidebarCollapsed ? "1" : "0");
    } catch {
      // noop
    }
  }, [sidebarCollapsed]);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />
      <main className="flex-1 p-6 sm:p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default CRMLayout;
