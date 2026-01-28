// // // src/components/ProtectedRoute.jsx
// // import React, { useContext } from "react";
// // import { AuthContext } from "../pages/Auth/AuthContext.jsx";
// // import { Navigate, Outlet } from "react-router-dom";

// // export const ProtectedRoute = ({ redirectTo = "/login" }) => {
// //   const { user, loading } = useContext(AuthContext);
// //   if (loading) return null; // or a spinner
// //   return user ? <Outlet /> : <Navigate to={redirectTo} />;
// // };

// // // RoleRoute: only allow certain role(s)
// // // usage: <Route element={<RoleRoute allowedRoles={['teacher']} />}>...
// // export const RoleRoute = ({ allowedRoles = [], redirectTo = "/login" }) => {
// //   const { user, loading } = useContext(AuthContext);
// //   if (loading) return null;
// //   if (!user) return <Navigate to={redirectTo} />;
// //   return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauthorized" />;
// // };





// // src/components/ProtectedRoute.jsx
// import React, { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { Navigate, Outlet } from "react-router-dom";

// export const ProtectedRoute = ({ redirectTo = "/login" }) => {
//   const { user, loading } = useContext(AuthContext);
//   if (loading) return null; // or a spinner
//   return user ? <Outlet /> : <Navigate to={redirectTo} />;
// };  

// // RoleRoute: only allow certain role(s)
// // usage: <Route element={<RoleRoute allowedRoles={['teacher']} />}>...
// export const RoleRoute = ({ allowedRoles = [], redirectTo = "/login" }) => {
//   const { user, loading } = useContext(AuthContext);
//   if (loading) return null;
//   if (!user) return <Navigate to={redirectTo} />;
//   return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauthorized" />;
// };




import React, { useContext } from "react";
import { AuthContext } from "../pages/Auth/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

// Simple spinner component
const Spinner = () => (
  <div style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh"
  }}>
    <div className="spinner" style={{
      border: "4px solid rgba(0,0,0,0.1)",
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      borderTopColor: "#3498db",
      animation: "spin 1s linear infinite"
    }} />
    <style>
      {`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}
    </style>
  </div>
);

export const ProtectedRoute = ({ redirectTo = "/login" }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <Spinner />; // show spinner while checking
  return user ? <Outlet /> : <Navigate to={redirectTo} />;
};

export const RoleRoute = ({ allowedRoles = [], redirectTo = "/login" }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <Spinner />; // show spinner while checking
  if (!user) return <Navigate to={redirectTo} />;
  return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauthorized" />;
};
