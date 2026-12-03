import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
function App() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">

        <h1 className="text-2xl font-bold text-blue-700">
          CentreHub
        </h1>

        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-600 hover:text-blue-700">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-700">
            About
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-700">
            Features
          </a>

          <button className="rounded-lg bg-blue-700 px-5 py-2 text-white hover:bg-blue-800">
            Login
          </button>
        </div>
      </nav>
      <Sidebar />
      <Dashboard />
      {/* Hero Section */}
      <section className="px-8 py-24 text-center">

        <h2 className="mb-6 text-5xl font-bold text-slate-900">
          Welcome to CentreHub
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
          A smarter way to manage training centres,
          students, instructors and payments in one place.
        </p>

        <button className="rounded-lg bg-blue-700 px-8 py-3 font-semibold text-white hover:bg-blue-800">
          Get Started
        </button>

      </section>

      {/* Features */}
      <section className="px-8 py-16">

        <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">
          Everything Your Centre Needs
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">

          <div className="rounded-xl bg-white p-8 shadow">
            <h3 className="mb-3 text-xl font-bold text-blue-700">
              Student Management
            </h3>
            <p className="text-gray-600">
              Manage student registration, profiles and records.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow">
            <h3 className="mb-3 text-xl font-bold text-blue-700">
              Payment Management
            </h3>
            <p className="text-gray-600">
              Track school fees, payments and outstanding balances.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow">
            <h3 className="mb-3 text-xl font-bold text-blue-700">
              Centre Administration
            </h3>
            <p className="text-gray-600">
              Manage your training centre operations efficiently.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 px-8 py-6 text-center text-white">
        © 2026 CentreHub. All rights reserved.
      </footer>

    </div>
  )
}

export default App
