import Badge  from './Badge';

function LeadsTable({ leads }) {
   return(
     <div className='overflow-x-auto rounded-xl border border-slate-200 bg-white'>
        <table className="min-w-full">
            <thead className="bg-slate-50 text-slate-600">
                <tr>
                    <th className='p-4 text-left'>Nombre</th>
                    <th className='p-4 text-left'>Correo</th>
                    <th className='p-4 text-left'>Estatus</th>
                </tr>
            </thead>
	            <tbody>
	                {leads.map((lead) => (
	                <tr
	                    key={lead.id}
	                    className="border-t even:bg-slate-50/40 hover:bg-sky-50/60 transition-colors"
	                >
	                    <td className='p-4 font-medium text-slate-900'>{lead.name}</td>
	                    <td className='p-4 text-slate-600'>{lead.email}</td>
	                    <td className='p-4'>
	                        <Badge text={lead.status} />
	                    </td>
	                </tr>
	                ))}
	            </tbody>
        </table>
     </div>
   )
}

export  default LeadsTable