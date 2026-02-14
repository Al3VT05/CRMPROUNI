import CRMLayout from "../layouts/CRMLayout";
import Card from "../components/Card";

function Dashboard() {
  return (
    <CRMLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard de Captación</h1>
        <p className="text-slate-600 mt-1">
          Vista rápida del embudo de seguimiento.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card
          title="Prospectos"
          subtitle="Pendientes de contacto"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5Z" stroke="currentColor" strokeWidth="2" />
              <path d="M2 22c0-4.418 4.477-8 10-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M20 16v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M17 19h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
        >
          <div className="text-4xl font-extrabold tracking-tight">300</div>
          <p className="text-sm text-slate-500 mt-1">+12% vs. semana pasada</p>
        </Card>

        <Card
          title="Contactados"
          subtitle="En seguimiento"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M17 6v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M13 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M9 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M5 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
        >
          <div className="text-4xl font-extrabold tracking-tight">150</div>
          <p className="text-sm text-slate-500 mt-1">Tasa de respuesta: 38%</p>
        </Card>

        <Card
          title="Inscritos"
          subtitle="Cierre completado"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
        >
          <div className="text-4xl font-extrabold tracking-tight">75</div>
          <p className="text-sm text-slate-500 mt-1">Conversión: 25%</p>
        </Card>

        <Card
          title="Confirmados"
          subtitle="Listos para inscripción"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.65-7 10-7 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          }
        >
          <div className="text-4xl font-extrabold tracking-tight">50</div>
          <p className="text-sm text-slate-500 mt-1">Prioridad alta esta semana</p>
        </Card>
      </div>
    </CRMLayout>
  );
}

export default Dashboard;
