import { useContext } from "react";
import { AuthContext } from "../AuthContext";

function EmployeeDashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-slate-900 p-6 flex-col border-r border-slate-800">

        <h1 className="text-3xl font-bold text-cyan-400 mb-10">
          Employee Hub
        </h1>

        <nav className="space-y-3 flex-1">

          <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
            Dashboard
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
            My Tasks
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
            Attendance
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
            Projects
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
            Profile
          </div>

        </nav>

        <button
          onClick={logout}
          className="bg-red-500 w-full py-3 rounded-lg hover:bg-red-600 transition-all"
        >
          Logout
        </button>

      </aside>


      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">

        {/* Mobile Header */}
        <div className="md:hidden flex justify-between items-center mb-6 bg-slate-900 rounded-xl p-4">

          <h1 className="text-xl font-bold text-cyan-400">
            {user?.name}
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>


        {/* Top Header */}
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h2 className="text-2xl font-bold">
              Welcome {user?.name} 👋
            </h2>

            <p className="text-gray-400">
              {user?.email}
            </p>

          </div>

          {/* Dynamic Profile Circle */}
          <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center font-bold text-lg">

            {user?.name?.charAt(0).toUpperCase()}

          </div>

        </div>


        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-gray-400">
              Tasks Assigned
            </p>
            <h1 className="text-3xl font-bold mt-3">
              12
            </h1>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-gray-400">
              Completed
            </p>
            <h1 className="text-3xl font-bold mt-3">
              8
            </h1>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-gray-400">
              Attendance
            </p>
            <h1 className="text-3xl font-bold mt-3">
              95%
            </h1>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-gray-400">
              Pending
            </p>
            <h1 className="text-3xl font-bold mt-3">
              4
            </h1>
          </div>

        </div>


        {/* Tasks Table */}
        <div className="bg-slate-900 mt-8 rounded-xl p-6 border border-slate-800 overflow-x-auto">

          <h2 className="text-xl font-bold mb-5">
            My Tasks
          </h2>

          <table className="w-full min-w-[650px]">

            <thead>
              <tr className="border-b border-slate-700 text-left">
                <th className="py-4">Task</th>
                <th>Deadline</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b border-slate-800">
                <td className="py-4">Landing Page Design</td>
                <td>Jun 05</td>
                <td>High</td>
                <td>
                  <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
                    In Progress
                  </span>
                </td>
              </tr>

              <tr className="border-b border-slate-800">
                <td className="py-4">API Integration</td>
                <td>Jun 08</td>
                <td>Medium</td>
                <td>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                    Completed
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-4">Testing Module</td>
                <td>Jun 12</td>
                <td>Low</td>
                <td>
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full">
                    Pending
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </main>
    </div>
  );
}

export default EmployeeDashboard;