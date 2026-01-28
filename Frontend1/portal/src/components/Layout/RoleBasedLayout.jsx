// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import Layout from './Layout';


// const useAuth = (expectedRole) => {
//   const user = JSON.parse(localStorage.getItem('user')) || { role: null };
//   const isAuthenticated = user.role === expectedRole;
//   return { isAuthenticated, userRole: user.role };
// };

// const RoleBasedLayout = ({ role }) => { 
//   const { isAuthenticated, userRole } = useAuth(role);
  
//   // Redirect to login if not authenticated for the role
//   if (!isAuthenticated) {
//     // Redirect to login or a different dashboard if logged in as another role
//     // For simplicity, redirecting to login.
//     return <Navigate to="/login" replace />;
//   }
  
//   return (
//     <Layout userRole={userRole}>
//       <Outlet />
//     </Layout>
//   );
// };



///////////////////////////////////////////////////////////////////////////////////////////////////////////


import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Layout from "./Layout";
import { AuthContext } from "../../pages/Auth/AuthContext.jsx";

const RoleBasedLayout = ({ role }) => {
  const { user, loading } = useContext(AuthContext);

  // Show nothing while verifying session
  if (loading) return <div>Loading...</div>;

  // If no user, redirect
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but wrong role, redirect to that user's dashboard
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


// export const AdminLayout = () => <RoleBasedLayout role="admin" />;
// export const TeacherLayout = () => <RoleBasedLayout role="teacher" />;
// export const ParentLayout = () => <RoleBasedLayout role="parent" />;



// import React, { useContext } from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import  {AuthContext} from '../../pages/Auth/AuthContext.jsx';
// import Layout from './Layout';

// const RoleBasedLayout = ({ role }) => {
//   const { user, isLoading } = useContext(AuthContext);

//   if (isLoading) return <div>Loading...</div>;

//   // If not logged in or role doesn't match
//   if (!user || user.role !== role) {
//     return <Navigate to="/login" replace />;
//   }

//   return (
//     <Layout userRole={user.role}>
//       <Outlet />
//     </Layout>
//   );
// };

export const AdminLayout = () => <RoleBasedLayout role="admin" />;
export const TeacherLayout = () => <RoleBasedLayout role="teacher" />;
export const ParentLayout = () => <RoleBasedLayout role="parent" />;
