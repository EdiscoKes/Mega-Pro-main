// // import React from 'react';
// // import { Navigate, Outlet } from 'react-router-dom';
// // import Layout from './Layout';


// // const useAuth = (expectedRole) => {
// //   const user = JSON.parse(localStorage.getItem('user')) || { role: null };
// //   const isAuthenticated = user.role === expectedRole;
// //   return { isAuthenticated, userRole: user.role };
// // };

// // const RoleBasedLayout = ({ role }) => { 
// //   const { isAuthenticated, userRole } = useAuth(role);
  
// //   // Redirect to login if not authenticated for the role
// //   if (!isAuthenticated) {
// //     // Redirect to login or a different dashboard if logged in as another role
// //     // For simplicity, redirecting to login.
// //     return <Navigate to="/login" replace />;
// //   }
  
// //   return (
// //     <Layout userRole={userRole}>
// //       <Outlet />
// //     </Layout>
// //   );
// // };



// ///////////////////////////////////////////////////////////////////////////////////////////////////////////


// // import React, { useContext } from "react";
// // import { Navigate, Outlet } from "react-router-dom";
// // import Layout from "./Layout";
// // import { AuthContext } from "../../pages/Auth/AuthContext.jsx";

// // const RoleBasedLayout = ({ role }) => {
// //   const { user, loading } = useContext(AuthContext);

// //   // Show nothing while verifying session
// //   if (loading) return <div>Loading...</div>;

// //   // If no user, redirect
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   }

// //   // If logged in but wrong role, redirect to that user's dashboard
// //   if (user.role !== role) {
// //     return <Navigate to={`/${user.role}/dashboard`} replace />;
// //   }

// //   return (
// //     <Layout userRole={user.role}>
// //       <Outlet />
// //     </Layout>
// //   );
// // };

// // export default RoleBasedLayout;



// // export const AdminLayout = () => <RoleBasedLayout role="admin" />;
// // export const TeacherLayout = () => <RoleBasedLayout role="teacher" />;
// // export const ParentLayout = () => <RoleBasedLayout role="parent" />;





// // src/components/Layout/RoleBasedLayout.jsx
// import React, { useContext } from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import Layout from "./Layout";
// import { AuthContext } from "../../pages/Auth/AuthContext.jsx";

// const RoleBasedLayout = ({ role }) => {
//   const { user, loading } = useContext(AuthContext);

//   if (loading) return (
//     <div style={{
//       display: 'flex', alignItems: 'center', justifyContent: 'center',
//       minHeight: '100vh',
//       background: 'var(--app-bg, #080f1e)',
//       fontFamily: "'Sora', sans-serif",
//       color: 'var(--app-primary, #00e5a0)',
//       fontSize: 14, gap: 12,
//     }}>
//       <div style={{
//         width: 20, height: 20, borderRadius: '50%',
//         border: '2px solid var(--app-primary, #00e5a0)',
//         borderTopColor: 'transparent',
//         animation: 'sb-rotate 0.7s linear infinite',
//       }} />
//       Loading…
//     </div>
//   );

//   if (!user) return <Navigate to="/login" replace />;

//   if (user.role !== role) return <Navigate to={`/${user.role}/dashboard`} replace />;

//   return (
//     <Layout userRole={user.role}>
//       <Outlet />
//     </Layout>
//   );
// };

// export default RoleBasedLayout;

// export const AdminLayout   = () => <RoleBasedLayout role="admin"   />;
// export const TeacherLayout = () => <RoleBasedLayout role="teacher" />;
// export const ParentLayout  = () => <RoleBasedLayout role="parent"  />;



// src/components/Layout/RoleBasedLayout.jsx
import React, { useContext, useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Layout from "./Layout";
import { AuthContext } from "../../pages/Auth/AuthContext.jsx";

const RoleBasedLayout = ({ role }) => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  // ----------------------------
  // HARD PROTECTION (FIX BACK BUTTON ISSUE)
  // ----------------------------
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login", { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (user.role !== role) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  return (
    <Layout userRole={user.role}>
      <Outlet />
    </Layout>
  );
};

export default RoleBasedLayout;

export const AdminLayout = () => <RoleBasedLayout role="admin" />;
export const TeacherLayout = () => <RoleBasedLayout role="teacher" />;
export const ParentLayout = () => <RoleBasedLayout role="parent" />;