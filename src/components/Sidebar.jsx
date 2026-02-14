import { NavLink } from "react-router-dom";
import leads from "../data/leads";

function Icon({ children }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30">
      {children}
    </span>
  );
}

function CountPill({ n }) {
  return (
    <span className="ml-auto inline-flex min-w-[2rem] items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-2.5 py-1 text-xs font-bold text-white shadow-md">
      {n}
    </span>
  );
}

function SidebarLink({ to, label, icon, end = false, collapsed = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        "group flex items-center rounded-2xl py-2.5 text-sm font-medium transition-all duration-200 " +
        (collapsed ? "px-2 justify-center" : "px-4") +
        " " +
        (isActive
          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105"
          : "text-slate-300 hover:bg-slate-800/80 hover:text-white hover:scale-105")
      }
      title={collapsed ? label : undefined}
    >
      <span className={"transition-transform group-hover:scale-110 " + (collapsed ? "" : "mr-3")}>{icon}</span>
      {!collapsed && <span className="truncate">{label}</span>}
    </NavLink>
  );
}

function Sidebar({ collapsed = false, onToggle = () => {} }) {
  const total = leads.length;
  const counts = leads.reduce((acc, l) => {
    acc[l.status] = (acc[l.status] || 0) + 1;
    return acc;
  }, {});

  // Mapeo simple para "alertas" en el menú (tipo CRM)
  const pendientes = counts["Prospecto"] || 0; // aún sin contacto
  const enSeguimiento = counts["Contactado"] || 0;
  const avanzados = (counts["Confirmado"] || 0) + (counts["Inscrito"] || 0);

  return (
    <aside
      className={
        "relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white min-h-screen p-4 sm:p-6 flex flex-col border-r border-slate-700/50 transition-all duration-300 shadow-2xl " +
        (collapsed ? "w-20" : "w-72")
      }
    >
      {/* Brand + Toggle */}
      <div className={"flex items-center gap-3 mb-10 " + (collapsed ? "justify-center" : "")}> 
        <Icon>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 20V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M12 20V4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M20 20V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Icon>
        {!collapsed && (
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold leading-tight truncate bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              CRM Universitario
            </h2>
            <p className="text-slate-400 text-xs truncate font-medium">Captación · Seguimiento</p>
          </div>
        )}

        <button
          type="button"
          onClick={onToggle}
          className={
            "absolute right-3 top-4 sm:top-6 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-slate-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white hover:border-transparent transition-all duration-200 hover:scale-110 shadow-lg"
          }
          aria-label={collapsed ? "Expandir sidebar" : "Colapsar sidebar"}
          title={collapsed ? "Expandir" : "Colapsar"}
        >
          {collapsed ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Sitio */}
      <div className="mb-8">
        {!collapsed && (
          <p className="text-slate-500 text-xs mb-3 uppercase tracking-widest font-bold">Sitio</p>
        )}
        <nav className="flex flex-col gap-2">
          <SidebarLink
            to="/"
            end
            label="Inicio"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 10.5L12 3l9 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M5 10v11h14V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <SidebarLink
            to="/about"
            label="Acerca de"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12v7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 9h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
          />
          <SidebarLink
            to="/contact"
            label="Contacto"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4h16v16H4V4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
        </nav>
      </div>

      {/* Separador visual */}
      <div className="border-t border-slate-700/50 my-4"></div>

      {/* Administración */}
      <div className="mb-8">
        {!collapsed && (
          <p className="text-slate-500 text-xs mb-3 uppercase tracking-widest font-bold">Administración</p>
        )}
        <nav className="flex flex-col gap-2">
          <SidebarLink
            to="/dashboard"
            label="Dashboard"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 13h6v7H4v-7Z" stroke="currentColor" strokeWidth="2" />
                <path d="M14 4h6v16h-6V4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M4 4h6v7H4V4Z" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
          />
          <SidebarLink
            to="/leads"
            label="Leads"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 7a4 4 0 1 0 0.001-8.001A4 4 0 0 0 8 7Z" stroke="currentColor" strokeWidth="2" />
                <path d="M16 11a4 4 0 1 0 0.001-8.001A4 4 0 0 0 16 11Z" stroke="currentColor" strokeWidth="2" />
                <path d="M2 22c0-4 2-7 6-7s6 3 6 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 22c0-3 1.5-5.5 4-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <SidebarLink
            to="/teachers"
            label="Asesores"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l9 4-9 4-9-4 9-4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M3 10v6c0 3.314 4.03 6 9 6s9-2.686 9-6v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <SidebarLink
            to="/reports"
            label="Reportes"
            collapsed={collapsed}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 2h9l3 3v17H6V2Z" stroke="currentColor" strokeWidth="2" />
                <path d="M9 10h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M9 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M9 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
        </nav>
      </div>

      {/* Indicadores rápidos (tipo CRM con badges) */}
      {!collapsed ? (
        <div className="rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
              <p className="text-slate-300 text-xs uppercase tracking-wider font-bold">Centro de alertas</p>
            </div>
            <span className="text-xs text-slate-400 font-semibold bg-slate-800/50 px-2 py-1 rounded-lg">
              {total}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-slate-900/70 border border-slate-700/30 hover:border-blue-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-yellow-400 flex-shrink-0">
                <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">Pendientes</span>
              <CountPill n={pendientes} />
            </div>
            
            <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-slate-900/70 border border-slate-700/30 hover:border-blue-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-400 flex-shrink-0">
                <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 3v18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">Seguimiento</span>
              <CountPill n={enSeguimiento} />
            </div>
            
            <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-slate-900/70 border border-slate-700/30 hover:border-blue-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-green-400 flex-shrink-0">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">Avanzados</span>
              <CountPill n={avanzados} />
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-2 flex flex-col items-center gap-3">
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-xs font-bold text-yellow-400 hover:scale-110 transition-transform shadow-lg"
            title={`Pendientes: ${pendientes}`}
          >
            {pendientes}
          </div>
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-xs font-bold text-blue-400 hover:scale-110 transition-transform shadow-lg"
            title={`Seguimiento: ${enSeguimiento}`}
          >
            {enSeguimiento}
          </div>
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-xs font-bold text-green-400 hover:scale-110 transition-transform shadow-lg"
            title={`Avanzados: ${avanzados}`}
          >
            {avanzados}
          </div>
        </div>
      )}

      <div className="flex-1" />

      {!collapsed && (
        <div className="mt-8 pt-4 border-t border-slate-700/50">
          <div className="text-slate-500 text-xs font-semibold tracking-wide">
            Universidad · Captación
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;