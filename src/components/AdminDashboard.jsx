import { useContext } from "react";
import { AuthContext } from "../AuthContext";

function AdminDashboard() {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="min-h-screen bg-slate-950 text-white flex">

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex md:w-64 bg-slate-900 p-6 flex-col border-r border-slate-800">

                <h1 className="text-3xl font-bold text-emerald-400 mb-10">
                    Admin Panel
                </h1>

                <nav className="space-y-3 flex-1">

                    <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
                        Dashboard
                    </div>

                    <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
                        Employees
                    </div>

                    <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
                        Projects
                    </div>

                    <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
                        Attendance
                    </div>

                    <div className="p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
                        Settings
                    </div>

                </nav>

                <button
                    onClick={logout}
                    className="w-full bg-red-500 py-3 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>

            </aside>


            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8">

                {/* Mobile Header */}
                <div className="md:hidden flex justify-between items-center mb-6 bg-slate-900 rounded-xl p-4">

                    <h1 className="text-xl font-bold text-emerald-400">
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
                <div className="bg-slate-900 rounded-xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 border border-slate-800">

                    <div>
                        <h2 className="text-2xl font-bold">
                            Welcome {user?.name} 👋
                        </h2>

                        <p className="text-gray-400">
                            {user?.email}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg outline-none"
                        />

                        {/* Dynamic Avatar */}
                        <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-lg">

                            {user?.name?.charAt(0).toUpperCase()}

                        </div>

                    </div>

                </div>


                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <p className="text-gray-400">
                            Employees
                        </p>

                        <h1 className="text-3xl font-bold mt-3">
                            240
                        </h1>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <p className="text-gray-400">
                            Projects
                        </p>

                        <h1 className="text-3xl font-bold mt-3">
                            18
                        </h1>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <p className="text-gray-400">
                            Revenue
                        </p>

                        <h1 className="text-3xl font-bold mt-3">
                            $24K
                        </h1>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <p className="text-gray-400">
                            Pending Tasks
                        </p>

                        <h1 className="text-3xl font-bold mt-3">
                            12
                        </h1>
                    </div>

                </div>


                {/* Recent Employees */}
                <div className="bg-slate-900 mt-8 rounded-xl p-6 border border-slate-800 overflow-x-auto">

                    <h2 className="text-xl font-bold mb-5">
                        Recent Employees
                    </h2>

                    <table className="w-full min-w-[600px]">

                        <thead>
                            <tr className="border-b border-slate-700 text-left">
                                <th className="py-4">Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr className="border-b border-slate-800">
                                <td className="py-4">John Doe</td>
                                <td>john@gmail.com</td>
                                <td>Development</td>
                                <td>
                                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                                        Active
                                    </span>
                                </td>
                            </tr>

                            <tr className="border-b border-slate-800">
                                <td className="py-4">Sarah</td>
                                <td>sarah@gmail.com</td>
                                <td>Design</td>
                                <td>
                                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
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

export default AdminDashboard;