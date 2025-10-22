import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate, useNavigate } from "react-router-dom";
import UploadForm from "./pages/UploadForm";
import InvoiceList from "./pages/InvoiceList";
import InvoiceDetail from "./pages/InvoiceDetail";
import InvoiceView from "./pages/InvoiceView";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { isAuthenticated, removeToken } from "./utils/auth";

// --- Protected Route ---
const ProtectedRoute = ({ children }) => (isAuthenticated() ? children : <Navigate to="/login" />);

// --- Reusable NavLink Component ---
const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  const baseClasses = "px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out";
  const activeClasses = "bg-indigo-700 text-white shadow-lg";
  const inactiveClasses = "text-indigo-100 hover:bg-indigo-500 hover:bg-opacity-75";

  return (
    <Link to={to} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
      {children}
    </Link>
  );
};

// --- Header Component ---
const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken(); // Remove JWT token
    navigate("/login");
  };

  return (
    <header className="bg-indigo-600 shadow-xl sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white text-2xl font-extrabold tracking-tight">
              📦 Invoice Manager
            </div>
          </div>
          <nav className="flex space-x-4">
            {isAuthenticated() ? (
              <>
                <NavLink to="/upload">Upload Invoice</NavLink>
                <NavLink to="/invoices">List Invoices</NavLink>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-red-100 hover:text-white hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

// --- App Component ---
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header />

        <main className="py-8">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/upload"
              element={
                <ProtectedRoute>
                  <UploadForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/invoices"
              element={
                <ProtectedRoute>
                  <InvoiceList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/invoice/:id"
              element={
                <ProtectedRoute>
                  <InvoiceDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/invoice/:id/view"
              element={
                <ProtectedRoute>
                  <InvoiceView />
                </ProtectedRoute>
              }
            />

            {/* Redirect default */}
            <Route path="/" element={<Navigate to={isAuthenticated() ? "/upload" : "/login"} />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-200 mt-10 p-4 text-center text-sm text-gray-500">
          © 2025 Invoice Management System.
        </footer>
      </div>
    </Router>
  );
}

export default App;
