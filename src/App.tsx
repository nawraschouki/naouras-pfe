import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navabar'
import Login from './pages/login'
import Dashboard from './pages/Dashboard'
import CourseDetails from './pages/CourseDetails'
function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <div className="flex flex-col items-center justify-center text-center py-24 px-6">
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
              Apprenez sans limites avec <span className="text-blue-600">LMS Platform</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
              Accédez à des centaines de cours en ligne créés par des experts. 
              Développez vos compétences en programmation, design et business dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg">
                Commencer maintenant
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:border-blue-600 hover:text-blue-600 transition-all">
                Voir les cours
              </button>
            </div>
          </div>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
     <Route element={<CourseDetails />} path="/course/:id" /> </Routes>
    </div>
  )
}

export default App