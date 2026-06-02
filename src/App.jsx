import { useContext } from "react";
import { Login } from "./components/Login";
import { AuthContext } from "./AuthContext";
import AdminDashboard from "./components/AdminDashboard";
import EmployeeDashboard from "./components/EmployeeDashboard";

function App() {
  const { login, user } = useContext(AuthContext);

  const getData = (email, password) => {
    const success = login(email, password);

    if (!success) {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user ? (
        <Login loginData={getData} />
      ) : user.role === "admin" ? (
        <AdminDashboard />
      ) : (
        <EmployeeDashboard />
      )}
    </>
  );
}

export default App;