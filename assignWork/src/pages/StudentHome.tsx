import React, { useState, useEffect } from 'react';
import { uploadAssignment } from '../services/api';
import toast from 'react-hot-toast';
import { Upload, FileText, Loader2, ChevronDown } from 'lucide-react';
import courseDataRaw from '../data/course.json'; // 1. Import JSON

// 2. Type Definition for safety
const courseData: Record<string, Record<string, string[]>> = courseDataRaw;

const StudentHome = () => {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    studentName: '', rollNumber: '', regNumber: '',
    program: 'B.Tech', yearofadmission: '2023', semester: '1', section: 'A', course: ''
  });

  const [availableSemesters, setSemesters] = useState<string[]>([]);
  const [availableCourses, setCourses] = useState<string[]>([]);

  // Cascading Dropdown Logic
  useEffect(() => {
    const sems = courseData[formData.program] ? Object.keys(courseData[formData.program]) : [];
    setSemesters(sems);
    // If current semester is invalid for new program, reset to first available
    if (!sems.includes(formData.semester) && sems.length > 0) {
        setFormData(p => ({ ...p, semester: sems[0] }));
    }
  }, [formData.program]);

  useEffect(() => {
    const crs = courseData[formData.program]?.[formData.semester] || [];
    setCourses(crs);
    // If current course is invalid, select the first one automatically
    if (crs.length > 0) {
        setFormData(p => ({ ...p, course: crs[0].split(' - ')[0] }));
    } else {
        setFormData(p => ({ ...p, course: '' }));
    }
  }, [formData.program, formData.semester]);

  const handleChange = (e: React.ChangeEvent<any>) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return toast.error("File required");

    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    data.append('file', file);

    setLoading(true);
    try {
      const res = await uploadAssignment(data);
      toast.success(res.data.message);
      setFile(null);
      // Reset file input visually
      (document.getElementById('file-upload') as HTMLInputElement).value = "";
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-white">
          <h2 className="text-2xl font-bold">Submit Assignment</h2>
          <p className="text-indigo-100 text-sm">Ensure details match what faculty opened.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase">Student Info</h3>
              <input required name="studentName" onChange={handleChange} placeholder="Full Name" className="w-full p-2 border rounded" />
              <input required name="rollNumber" onChange={handleChange} placeholder="Roll Number" className="w-full p-2 border rounded" />
              <input required name="regNumber" onChange={handleChange} placeholder="Reg Number" className="w-full p-2 border rounded" />
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase">Course Info</h3>
              <div className="grid grid-cols-2 gap-2">
                 <div className="relative">
                    <select name="program" value={formData.program} onChange={handleChange} className="w-full p-2 border rounded appearance-none bg-white">
                        {Object.keys(courseData).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2 top-3 h-3 w-3 text-gray-400 pointer-events-none"/>
                 </div>
                 <input name="yearofadmission" type="number" value={formData.yearofadmission} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Year"/>
              </div>

              <div className="grid grid-cols-2 gap-2">
                 <div className="relative">
                    <select name="semester" value={formData.semester} onChange={handleChange} className="w-full p-2 border rounded appearance-none bg-white">
                        {availableSemesters.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2 top-3 h-3 w-3 text-gray-400 pointer-events-none"/>
                 </div>
                 <select name="section" value={formData.section} onChange={handleChange} className="w-full p-2 border rounded bg-white">
                    {['A','B','C','D'].map(s => <option key={s} value={s}>{s}</option>)}
                 </select>
              </div>

              <div className="relative">
                 <select name="course" onChange={e => setFormData({...formData, course: e.target.value.split(' - ')[0]})} value={availableCourses.find(c => c.startsWith(formData.course)) || ""} className="w-full p-2 border rounded bg-white appearance-none truncate pr-8">
                    <option value="" disabled>-- Select Course --</option>
                    {availableCourses.map(c => <option key={c} value={c}>{c}</option>)}
                 </select>
                 <ChevronDown className="absolute right-2 top-3 h-3 w-3 text-gray-400 pointer-events-none"/>
              </div>
            </div>
          </div>

          <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 relative cursor-pointer">
            <input id="file-upload" type="file" required onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer"/>
            {file ? <div className="text-indigo-600 font-bold flex flex-col items-center"><FileText/> {file.name}</div> : <div className="text-slate-400 flex flex-col items-center"><Upload/> Upload PDF</div>}
          </div>

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg flex justify-center items-center gap-2 hover:bg-indigo-700 transition">
            {loading ? <Loader2 className="animate-spin"/> : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};
export default StudentHome;