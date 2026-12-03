function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-8 py-5 shadow">

      <h1 className="text-2xl font-bold text-blue-700">
        CentreHub
      </h1>

      <div className="flex items-center gap-6">
        <a href="#" className="text-gray-600">Home</a>
        <a href="#" className="text-gray-600">About</a>
        <a href="#" className="text-gray-600">Features</a>

        <button className="rounded-lg bg-blue-700 px-5 py-2 text-white">
          Login
        </button>
      </div>

    </nav>
  )
}
export default Navbar
