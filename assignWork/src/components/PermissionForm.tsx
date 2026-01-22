import React, { useState, useEffect } from 'react';
import { togglePermission } from '../services/api';
import toast from 'react-hot-toast';
import { Unlock, Loader2, ChevronDown } from 'lucide-react';
import courseDataRaw from '../data/course.json'; 

interface PermissionFormProps {
  onSuccess: () => void;
  initialData?: any;
}

// Ensure the data is typed correctly
const courseData: Record<string, Record<string, string[]>> = courseDataRaw;

const PermissionForm: React.FC<PermissionFormProps> = ({ onSuccess, initialData }) => {
  const [loading, setLoading] = useState(false);
  
  // Generate last 6 years for admission dropdown
  const currentYear = new Date().getFullYear();
  const admissionYears = Array.from({ length: 6 }, (_, i) => (currentYear - i).toString());

  const [permData, setPermData] = useState({
    program: 'B.Tech', 
    yearofadmission: currentYear.toString(), 
    semester: '1', 
    section: 'A', 
    course: '',
    isAllowed: false, 
    allowResubmit: false
  });

  // Load initial data if editing
  useEffect(() => {
    if (initialData) setPermData(initialData);
  }, [initialData]);

  // Handle Course Dropdown logic
  const availableCourses = courseData[permData.program]?.[permData.semester] || [];

  const handleSubmit = async () => {
    if(!permData.course) return toast.error("Please select a course");
    
    setLoading(true);
    try {
      const res = await togglePermission(permData);
      toast.success(res.data.message);
      onSuccess(); // Refresh parent list
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error saving rule");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-600">
      <h2 className="font-bold flex items-center gap-2 mb-4 text-slate-800">
        <Unlock className="h-5 w-5 text-indigo-600"/> Create / Update Rule
      </h2>
      
      {/* Grid Layout for Form Fields */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-5">
          
          {/* 1. Program */}
          <div className="space-y-1">
             <label className="text-xs font-bold text-slate-400 uppercase">Program</label>
             <div className="relative">
                <select value={permData.program} onChange={e=>setPermData({...permData, program: e.target.value})} className="w-full p-2.5 border rounded-md text-sm appearance-none bg-white focus:ring-2 focus:ring-indigo-100 outline-none">
                    {Object.keys(courseData).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-slate-400 pointer-events-none"/>
             </div>
          </div>

          {/* 2. Admission Year (ADDED) */}
          <div className="space-y-1">
             <label className="text-xs font-bold text-slate-400 uppercase">Batch Year</label>
             <div className="relative">
                <select value={permData.yearofadmission} onChange={e=>setPermData({...permData, yearofadmission: e.target.value})} className="w-full p-2.5 border rounded-md text-sm appearance-none bg-white focus:ring-2 focus:ring-indigo-100 outline-none">
                    {admissionYears.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-slate-400 pointer-events-none"/>
             </div>
          </div>
          
          {/* 3. Semester */}
          <div className="space-y-1">
             <label className="text-xs font-bold text-slate-400 uppercase">Semester</label>
             <div className="relative">
                <select value={permData.semester} onChange={e=>setPermData({...permData, semester: e.target.value})} className="w-full p-2.5 border rounded-md text-sm appearance-none bg-white focus:ring-2 focus:ring-indigo-100 outline-none">
                   {["1","2","3","4","5","6","7","8"].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-slate-400 pointer-events-none"/>
             </div>
          </div>

          {/* 4. Section */}
          <div className="space-y-1">
             <label className="text-xs font-bold text-slate-400 uppercase">Section</label>
             <div className="relative">
                <select value={permData.section} onChange={e=>setPermData({...permData, section: e.target.value})} className="w-full p-2.5 border rounded-md text-sm appearance-none bg-white focus:ring-2 focus:ring-indigo-100 outline-none">
                    {['A','B','C','D'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-3 h-4 w-4 text-slate-400 pointer-events-none"/>
             </div>
          </div>

          {/* 5. Course Code (Spans 2 columns on medium screens) */}
          <div className="space-y-1 md:col-span-2">
             <label className="text-xs font-bold text-slate-400 uppercase">Course Code</label>
             <div className="relative">
                <input 
                  list="courses"
                  value={permData.course} 
                  onChange={e=>setPermData({...permData, course: e.target.value.split(' - ')[0]})} 
                  className="w-full p-2.5 border rounded-md text-sm focus:ring-2 focus:ring-indigo-100 outline-none"
                  placeholder="e.g. CS101 (Type to search)"
                />
                <datalist id="courses">
                   {availableCourses.map((c:string) => <option key={c} value={c} />)}
                </datalist>
             </div>
          </div>
      </div>
      
      {/* Toggles & Submit */}
      <div className="flex flex-wrap gap-6 items-center bg-slate-50 p-4 rounded-lg border border-slate-100">
          <label className="flex gap-2 cursor-pointer items-center select-none">
            <input type="checkbox" checked={permData.isAllowed} onChange={e=>setPermData({...permData, isAllowed: e.target.checked})} className="w-5 h-5 accent-indigo-600"/> 
            <span className="text-sm font-bold text-slate-700">Open Submissions</span>
          </label>
          <label className="flex gap-2 cursor-pointer items-center select-none">
            <input type="checkbox" checked={permData.allowResubmit} onChange={e=>setPermData({...permData, allowResubmit: e.target.checked})} className="w-5 h-5 accent-indigo-600"/> 
            <span className="text-sm font-bold text-slate-700">Allow Resubmit</span>
          </label>
          
          <button onClick={handleSubmit} disabled={loading} className="ml-auto bg-slate-900 text-white px-6 py-2.5 rounded-lg flex gap-2 items-center text-sm font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200">
            {loading && <Loader2 className="animate-spin h-4 w-4"/>} Save Rule
          </button>
      </div>
    </div>
  );
};
export default PermissionForm;