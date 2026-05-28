


// src/components/Layout/RoleBasedLayout.jsx
import React, { useContext, useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Layout from "./Layout.jsx";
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