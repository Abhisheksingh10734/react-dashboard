import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const users = [
  {
    id: 1,
    name: "Admin",
    email: "admin@dash.com",
    password: "123",
    role: "admin"
  },
  {
    id: 2,
    name: "John",
    email: "john@dash.com",
    password: "456",
    role: "employee"
  },
  {
    id: 3,
    name: "Alex",
    email: "alex@dash.com",
    password: "456",
    role: "employee"
  }
];

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  const login = (email, password) => {
    const foundUser = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (foundUser) {
      setUser(foundUser);

      // Save to localStorage
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(foundUser)
      );

      return true;
    }

    return false;
  };


  const logout = () => {
    setUser(null);

    // Remove from localStorage
    localStorage.removeItem("loggedInUser");
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};