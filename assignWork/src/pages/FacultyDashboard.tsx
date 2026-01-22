import React, { useState, useEffect } from 'react';
import { facultyLogin, getAllPermissions, deletePermission } from '../services/api';
import PermissionForm from '../components/PermissionForm';
import RulesList from '../components/RulesList';
import SubmissionsTable from '../components/SubmissionsTables';
import PreviewModal from '../components/PreviewModel';
import { LogOut, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const FacultyDashboard = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [creds, setCreds] = useState({ username: '', password: '' });
    const [permissions, setPermissions] = useState([]);
    const [editingRule, setEditingRule] = useState<any>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // Session Check
    useEffect(() => {
        const saved = localStorage.getItem('faculty');
        if (saved) { setCreds(JSON.parse(saved)); setIsLoggedIn(true); }
    }, []);

    // Load Rules when logged in
    useEffect(() => {
        if(isLoggedIn) loadRules();
    }, [isLoggedIn]);

    const loadRules = async () => {
        try {
            const res = await getAllPermissions();
            setPermissions(res.data.data);
        } catch(err) { console.error(err); }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await facultyLogin(creds);
            localStorage.setItem('faculty', JSON.stringify(creds));
            setIsLoggedIn(true);
            toast.success("Welcome");
        } catch(err) { toast.error("Invalid Credentials"); }
    };

    const handleDeleteRule = async (id: string) => {
        if(confirm("Delete rule?")) {
            await deletePermission(id);
            loadRules();
            toast.success("Deleted");
        }
    };

    if (!isLoggedIn) return (
        <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm space-y-6">
                <div className="text-center">
                    <ShieldCheck size={50} className="mx-auto text-indigo-600 mb-2"/>
                    <h2 className="text-2xl font-bold text-slate-800">Faculty Portal</h2>
                </div>
                <div className="space-y-4">
                    <input placeholder="Username" onChange={e=>setCreds({...creds, username: e.target.value})} className="border w-full p-3 rounded-lg"/>
                    <input type="password" placeholder="Password" onChange={e=>setCreds({...creds, password: e.target.value})} className="border w-full p-3 rounded-lg"/>
                </div>
                <button className="bg-indigo-600 text-white w-full p-3 rounded-lg font-bold hover:bg-indigo-700 transition">Login</button>
            </form>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto p-4 space-y-6 pb-20">
            {/* Header */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
                <button onClick={() => { localStorage.removeItem('faculty'); setIsLoggedIn(false); }} className="text-red-600 flex gap-2 items-center hover:bg-red-50 px-3 py-2 rounded-lg transition">
                    <LogOut size={18}/> Logout
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Forms & Tables */}
                <div className="lg:col-span-2 space-y-6">
                    <PermissionForm onSuccess={loadRules} initialData={editingRule} />
                 
<SubmissionsTable 
    onPreview={(path) => {
       
        const cleanPath = path.replace(/\\/g, '/'); 
        setPreviewUrl(`http://localhost:5001/${cleanPath}`);
    }} 
/>
                </div>
                
                {/* Right Column: History */}
                <div>
                    <RulesList permissions={permissions} onDelete={handleDeleteRule} onEdit={setEditingRule} onRefresh={loadRules} />
                </div>
            </div>

            {/* Modal */}
            {previewUrl && <PreviewModal fileUrl={previewUrl} onClose={() => setPreviewUrl(null)} />}
        </div>
    );
};

export default FacultyDashboard;