function Dashboard() {
  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-gray-800">
        Admin Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome back to CentreHub.
        Here's an overview of your centre.
      </p>

      <div className="grid grid-cols-4 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Students</h3>
          <p className="text-3xl font-bold mt-3">250</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Teachers</h3>
          <p className="text-3xl font-bold mt-3">18</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Active Courses</h3>
          <p className="text-3xl font-bold mt-3">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Payments</h3>
          <p className="text-3xl font-bold mt-3">₦2.5M</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
