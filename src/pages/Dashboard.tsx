import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const courses = [
    { id: 1, title: "React Mastery 2026", category: "Web", color: "from-blue-500 to-cyan-400" },
    { id: 2, title: "UI/UX Design Essentials", category: "Design", color: "from-purple-500 to-pink-400" },
    { id: 3, title: "Python for Data Science", category: "Data", color: "from-orange-500 to-yellow-400" },
    { id: 4, title: "Digital Marketing Strategy", category: "Business", color: "from-green-500 to-emerald-400" }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Mes Cours</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className={`h-32 rounded-xl bg-gradient-to-br ${course.color} mb-4`}></div>
            <div className="mb-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{course.category}</span>
              <h3 className="font-bold text-lg text-gray-800 mt-1">{course.title}</h3>
            </div>
            
            <button 
              onClick={() => navigate(`/course/${course.id}`)}
              className="w-full py-2.5 bg-gray-900 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              Reprendre le cours
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;