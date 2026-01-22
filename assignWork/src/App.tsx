import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import StudentHome from './pages/StudentHome';
import FacultyDashboard from './pages/FacultyDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<StudentHome />} />
          <Route path="/faculty" element={<FacultyDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;