
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">

      <h2 className="text-2xl font-bold mb-10">
        CentreHub
      </h2>

      <nav className="space-y-1">

        <a href="#" className="block p-3 rounded bg-blue-600">
          Dashboard
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Students
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Teachers
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Courses
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Payments
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Attendance
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Reports
        </a>

        <a href="#" className="block p-3 hover:bg-slate-700 rounded">
          Settings
        </a>

      </nav>
    </aside>
  );
}

export default Sidebar;
