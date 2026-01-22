import React from 'react';
import { Trash2, Edit3, List, RefreshCw } from 'lucide-react';

interface RulesListProps {
  permissions: any[];
  onDelete: (id: string) => void;
  onEdit: (perm: any) => void;
  onRefresh: () => void;
}

const RulesList: React.FC<RulesListProps> = ({ permissions, onDelete, onEdit, onRefresh }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 h-fit">
      <div className="p-4 border-b bg-indigo-50 flex items-center justify-between">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <List className="h-5 w-5 text-indigo-600"/> Active Rules
          </h3>
          <button onClick={onRefresh} className="text-indigo-600 hover:bg-indigo-100 p-1 rounded transition">
            <RefreshCw className="h-4 w-4"/>
          </button>
      </div>
      <div className="max-h-[600px] overflow-y-auto divide-y divide-slate-100">
        {permissions.length === 0 && <p className="p-6 text-center text-slate-400 text-sm">No active rules.</p>}
        
        {permissions.map((p) => (
          <div key={p._id} className="p-4 hover:bg-slate-50 transition group">
             <div className="flex justify-between items-start mb-1">
                <div>
                   <span className="font-bold text-slate-800 block text-sm">{p.course}</span>
                   <span className="text-xs text-slate-500">{p.program} • Sem {p.semester} • Sec {p.section} • Academic Year: {p.yearofadmission}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${p.isAllowed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {p.isAllowed ? 'Open' : 'Closed'}
                </span>
             </div>
             
             <div className="flex justify-between items-center mt-2">
                <span className="text-[10px] text-slate-400">Date: {p.forDate}</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                   <button onClick={() => onEdit(p)} title="Edit" className="p-1.5 text-blue-600 bg-blue-50 rounded hover:bg-blue-100">
                     <Edit3 size={12}/>
                   </button>
                   <button onClick={() => onDelete(p._id)} title="Delete" className="p-1.5 text-red-600 bg-red-50 rounded hover:bg-red-100">
                     <Trash2 size={12}/>
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default RulesList;