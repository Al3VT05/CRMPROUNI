import CRMLayout from "../layouts/CRMLayout";
import Card from "../components/Card";
import LeadsTable from "../components/LeadsTable";
import leads from "../data/leads";  

function Leads() {
    return(
        <CRMLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Prospectos</h1>
                <p className="text-slate-600 mt-1">Consulta rápida del estatus de cada lead.</p>
            </div>
            <Card title="Lista de Leads" subtitle="Registros recientes del embudo">
                <LeadsTable leads={leads} />
            </Card>
        </CRMLayout>
    )
}
export default Leads