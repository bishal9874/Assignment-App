import React, { useState } from 'react';
import { browseAssignments } from '../services/api';
import { Search, RefreshCw, Eye, Download, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Props {
    onPreview: (path: string) => void;
}

const SubmissionsTable: React.FC<Props> = ({ onPreview }) => {
    const [assignments, setAssignments] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState({ course: '', date: '' });

    const fetchAssignments = async () => {
        setLoading(true);
        try {
            const res = await browseAssignments(filter);
            setAssignments(res.data.data);
            if(res.data.data.length === 0) toast("No results found");
        } catch(err) { 
            toast.error("Failed to load submissions"); 
        } finally { 
            setLoading(false); 
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100">
            <div className="p-6 border-b flex flex-col sm:flex-row justify-between items-center bg-slate-50 gap-4">
                <h2 className="font-bold flex gap-2 text-slate-700"><Search className="text-indigo-600"/> Submissions</h2>
                <div className="flex gap-2 w-full sm:w-auto">
                    <input 
                        placeholder="Course (e.g. CS101)" 
                        onChange={e=>setFilter({...filter, course: e.target.value})} 
                        className="border p-2 rounded text-sm w-full sm:w-32"
                    />
                    <button onClick={fetchAssignments} disabled={loading} className="bg-white border text-indigo-600 p-2 rounded hover:bg-indigo-50 transition">
                        {loading ? <Loader2 className="animate-spin h-4 w-4"/> : <RefreshCw className="h-4 w-4"/>}
                    </button>
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-100 font-bold text-xs uppercase text-slate-500">
                        <tr>
                            <th className="p-4">Roll Number</th>
                            <th className="p-4">Student Name</th>
                            <th className="p-4">Course</th>
                            <th className="p-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {assignments.length === 0 && (
                            <tr><td colSpan={4} className="p-8 text-center text-slate-400">No data loaded. Use filter to search.</td></tr>
                        )}
                        {assignments.map(a => (
                            <tr key={a._id} className="hover:bg-slate-50 transition">
                                <td className="p-4 font-bold text-slate-800">{a.rollNumber}</td>
                                <td className="p-4">{a.studentName}</td>
                                <td className="p-4"><span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-bold">{a.course}</span></td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    <button onClick={() => onPreview(a.filePath)} className="text-slate-500 hover:text-indigo-600 p-1 rounded hover:bg-indigo-50" title="Preview">
                                        <Eye size={16}/>
                                    </button>
                                    <a href={`http://localhost:5001/${a.filePath}`} download target="_blank" rel="noreferrer" className="text-slate-500 hover:text-indigo-600 p-1 rounded hover:bg-indigo-50" title="Download">
                                        <Download size={16}/>
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default SubmissionsTable;