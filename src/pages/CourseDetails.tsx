import { useParams, Link } from 'react-router-dom';

const CourseDetails = () => {
  const { id } = useParams();

  const lessons = [
    { id: 1, title: "Introduction au cours", duration: "05:20" },
    { id: 2, title: "Installation des outils", duration: "12:45" },
    { id: 3, title: "Premier projet pratique", duration: "25:30" },
    { id: 4, title: "Concepts avancés", duration: "18:15" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="mb-6">
          <Link to="/dashboard" className="text-blue-600 hover:underline flex items-center gap-2 font-medium">
            ← Retour au tableau de bord
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="aspect-video bg-gray-900 rounded-3xl shadow-2xl flex items-center justify-center text-white overflow-hidden border-4 border-gray-100">
              <div className="text-center">
                <div className="text-6xl mb-4 text-blue-500">▶</div>
                <p className="text-xl font-medium">Vidéo de la leçon en cours</p>
              </div>
            </div>

            <div className="mt-8">
              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Bienvenue dans le cours #{id}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">Niveau Intermédiaire</span>
                <span className="text-gray-500 text-sm">Dernière mise à jour : Mai 2026</span>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed border-t pt-6">
                Apprenez les meilleures pratiques et maîtrisez les concepts fondamentaux à travers 
                des exercices pratiques et des études de cas réelles.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 h-fit">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span className="bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded-md text-xs font-mono">15</span>
              Contenu du module
            </h2>
            <div className="space-y-3">
              {lessons.map((lesson) => (
                <button key={lesson.id} className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-400 hover:bg-blue-50 transition-all group shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 font-bold group-hover:text-blue-600">{lesson.id}</span>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-900">{lesson.title}</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400">{lesson.duration}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;