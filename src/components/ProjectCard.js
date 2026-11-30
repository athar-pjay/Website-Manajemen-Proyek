export default function ProjectCard({ title, manager, progress, deadline, status }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-lg text-slate-800">{title}</h3>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            status === 'Selesai'
              ? 'bg-green-100 text-green-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {status}
        </span>
      </div>

      <p className="text-sm text-slate-500 mb-4">
        Project Manager: <span className="font-medium text-slate-700">{manager}</span>
      </p>

      <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2">
        <div
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500">
        <span>Progres: {progress}%</span>
        <span>Deadline: {deadline}</span>
      </div>
    </div>
  );
}