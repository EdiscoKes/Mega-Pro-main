// // // import React from 'react';
// // // import styled from 'styled-components';
// // // import StatCard from '../../components/Dashboard/StatCard';
// // // import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';
// // // import { FaUserGraduate, FaChalkboardTeacher, FaCalendarCheck, FaMoneyBillWave } from 'react-icons/fa';

// // // // --- Styled Components ---

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
// // //   gap: 20px;
// // //   margin-bottom: 30px;
// // // `;

// // // const ChartSection = styled.div`
// // //   display: grid;
// // //   grid-template-columns: 1fr 1fr;
// // //   gap: 20px;
  
// // //   @media (max-width: 768px) {
// // //     grid-template-columns: 1fr;
// // //   }
// // // `;

// // // const AdminDashboard = () => {
// // //   // Mock Data
// // //   const stats = [
// // //     { title: 'Total Students', value: '1,250', icon: FaUserGraduate, color: '#28A745' },
// // //     { title: 'Total Teachers', value: '75', icon: FaChalkboardTeacher, color: '#007BFF' },
// // //     { title: 'Attendance Rate (Term)', value: '92.5%', icon: FaCalendarCheck, color: '#FFC107' },
// // //     { title: 'Pending Fees', value: '$15,000', icon: FaMoneyBillWave, color: '#DC3545' },
// // //   ];
  
// // //   return (
// // //     <div>
// // //       <h1>👨‍💼 Welcome, Admin</h1>
      
// // //       {/* Statistic Cards */}
// // //       <DashboardGrid>
// // //         {stats.map((stat, index) => (
// // //           <StatCard 
// // //             key={index}
// // //             title={stat.title}
// // //             value={stat.value}
// // //             icon={stat.icon}
// // //             iconColor={stat.color}
// // //           />
// // //         ))}
// // //       </DashboardGrid>
      
// // //       <hr />

// // //       {/* Interactive Charts */}
// // //       <h2>Data Visualization</h2>
// // //       <ChartSection>
// // //         <ChartsPlaceholder title="Student Attendance Over Months" />
// // //         <ChartsPlaceholder title="Fee Collection Distribution (Pie Chart)" />
// // //         <ChartsPlaceholder title="Academic Performance Improvement (Line Graph)" />
// // //         <ChartsPlaceholder title="Teacher-Student Ratio Breakdown (Bar Chart)" />
// // //       </ChartSection>
      
// // //       {/* Additional Features Section */}
// // //       <hr />
// // //       <h2>Quick Actions & Reports</h2>
// // //       <p>This area can be used for quick links to 'Generate Monthly Report', 'Manage User Access', or 'Send School-Wide Alert'.</p>

// // //     </div>
// // //   );
// // // };

// // // export default AdminDashboard;







// // // // src/pages/dashboard/AdminDashboard.jsx
// // // import React, { useState, useEffect, useContext } from "react";
// // // import styled from "styled-components";
// // // import { AuthContext } from '../Auth/AuthContext'
// // // import api from '../../api/api';
// // // import {
// // //   BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
// // //   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
// // // } from "recharts";
// // // import { FaUsers, FaChalkboardTeacher, FaCalendarCheck, FaMoneyBillWave, FaExclamationTriangle, FaFileAlt, FaBell } from "react-icons/fa";
// // // import { Link } from "react-router-dom";

// // // const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
// // //   gap: 24px;
// // //   margin-bottom: 40px;
// // // `;

// // // const ChartSection = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
// // //   gap: 24px;
// // //   margin-bottom: 40px;
// // // `;

// // // const QuickActions = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// // //   gap: 20px;
// // //   margin-bottom: 40px;
// // // `;

// // // const ActivityFeed = styled.div`
// // //   background: white;
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // // `;

// // // const StatCard = styled.div`
// // //   background: white;
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 20px;
// // //   transition: transform 0.2s;
// // //   &:hover { transform: translateY(-5px); }
// // // `;

// // // const StatIcon = styled.div`
// // //   font-size: 2.5rem;
// // //   padding: 16px;
// // //   border-radius: 12px;
// // //   background: ${props => props.color}20;
// // //   color: ${props => props.color};
// // // `;

// // // const StatContent = styled.div`
// // //   h3 { margin: 0; font-size: 1.8rem; color: #1e293b; }
// // //   p { margin: 4px 0 0; color: #64748b; }
// // // `;

// // // const AlertBadge = styled.span`
// // //   background: #ef4444;
// // //   color: white;
// // //   padding: 4px 12px;
// // //   border-radius: 20px;
// // //   font-size: 0.85rem;
// // //   font-weight: bold;
// // // `;

// // // const ActionCard = styled(Link)`
// // //   background: white;
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   text-align: center;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   text-decoration: none;
// // //   color: inherit;
// // //   transition: all 0.2s;
// // //   &:hover {
// // //     transform: translateY(-5px);
// // //     box-shadow: 0 10px 30px rgba(0,0,0,0.12);
// // //   }
// // //   h3 { margin: 12px 0 8px; }
// // //   p { color: #64748b; }
// // // `;

// // // const AdminDashboard = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: "0%",
// // //     pendingFees: "₵0",
// // //     overdueFees: 0,
// // //   });
// // //   const [attendanceData, setAttendanceData] = useState([]);
// // //   const [feeData, setFeeData] = useState([]);
// // //   const [performanceData, setPerformanceData] = useState([]);
// // //   const [ratioData, setRatioData] = useState([]);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //   }, []);

// // //   const fetchDashboardData = async () => {
// // //     setLoading(true);
// // //     try {
// // //       // const [studentsRes, teachersRes, attendanceRes, feesRes, performanceRes, ratioRes] = await Promise.all([
// // //       //   api.get("/api/students"),
// // //       //   api.get("/api/teachers"),
// // //       //   api.get("/api/attendance/summary"),
// // //       //   api.get("/api/fees/summary"),
// // //       //   api.get("/api/grades/performance-trend"),
// // //       //   api.get("/api/classes/teacher-student-ratio"),
// // //       const [studentsRes, teachersRes, attendanceRes, feesRes, performanceRes, ratioRes] = await Promise.all([
// // //   api.get("/api/dashboard/students/count"),
// // //   api.get("/api/dashboard/teachers/count"),
// // //   api.get("/api/dashboard/attendance/summary"),
// // //   api.get("/api/dashboard/fees/summary"),
// // //   api.get("/api/dashboard/grades/performance-trend"),
// // //   api.get("/api/dashboard/classes/teacher-student-ratio"),
// // // ]);
      

// // //       setStats({
// // //         students: studentsRes.data.length,
// // //         teachers: teachersRes.data.length,
// // //         attendanceRate: attendanceRes.data.rate || "92%",
// // //         pendingFees: `₵${feesRes.data.pending?.toLocaleString() || 0}`,
// // //         overdueFees: feesRes.data.overdue || 0,
// // //       });

// // //       setAttendanceData(attendanceRes.data.monthly || []);
// // //       setFeeData(feesRes.data.distribution || []);
// // //       setPerformanceData(performanceRes.data.trend || []);
// // //       setRatioData(ratioRes.data.ratios || []);
// // //     } catch (err) {
// // //       console.error("Dashboard fetch error:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (loading) return <div>Loading dashboard...</div>;

// // //   return (
// // //     <div>
// // //       <h1>👨‍💼 Welcome, {user?.name || "Admin"}!</h1>

// // //       {/* Statistics Cards */}
// // //       <DashboardGrid>
// // //         <StatCard color="#28A745">
// // //           <StatIcon color="#28A745"><FaUsers /></StatIcon>
// // //           <StatContent>
// // //             <h3>{stats.students.toLocaleString()}</h3>
// // //             <p>Total Students</p>
// // //           </StatContent>
// // //         </StatCard>

// // //         <StatCard color="#007BFF">
// // //           <StatIcon color="#007BFF"><FaChalkboardTeacher /></StatIcon>
// // //           <StatContent>
// // //             <h3>{stats.teachers.toLocaleString()}</h3>
// // //             <p>Total Teachers</p>
// // //           </StatContent>
// // //         </StatCard>

// // //         <StatCard color="#FFC107">
// // //           <StatIcon color="#FFC107"><FaCalendarCheck /></StatIcon>
// // //           <StatContent>
// // //             <h3>{stats.attendanceRate}</h3>
// // //             <p>Attendance Rate (Term)</p>
// // //           </StatContent>
// // //         </StatCard>

// // //         <StatCard color="#DC3545">
// // //           <StatIcon color="#DC3545"><FaMoneyBillWave /></StatIcon>
// // //           <StatContent>
// // //             <h3>{stats.pendingFees}</h3>
// // //             <p>Pending Fees {stats.overdueFees > 0 && <AlertBadge>{stats.overdueFees} Overdue!</AlertBadge>}</p>
// // //           </StatContent>
// // //         </StatCard>
// // //       </DashboardGrid>

// // //       {/* Charts */}
// // //       <ChartSection>
// // //         <div>
// // //           <h3>Student Attendance Over Months</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <BarChart data={attendanceData}>
// // //               <CartesianGrid strokeDasharray="3 3" />
// // //               <XAxis dataKey="month" />
// // //               <YAxis />
// // //               <Tooltip />
// // //               <Legend />
// // //               <Bar dataKey="present" fill="#28A745" name="Present" />
// // //               <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// // //             </BarChart>
// // //           </ResponsiveContainer>
// // //         </div>

// // //         <div>
// // //           <h3>Fee Collection Distribution</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <PieChart>
// // //               <Pie data={feeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
// // //                 {feeData.map((entry, index) => (
// // //                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
// // //                 ))}
// // //               </Pie>
// // //               <Tooltip />
// // //               <Legend />
// // //             </PieChart>
// // //           </ResponsiveContainer>
// // //         </div>

// // //         <div>
// // //           <h3>Academic Performance Trend</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <LineChart data={performanceData}>
// // //               <CartesianGrid strokeDasharray="3 3" />
// // //               <XAxis dataKey="term" />
// // //               <YAxis />
// // //               <Tooltip />
// // //               <Legend />
// // //               <Line type="monotone" dataKey="average" stroke="#3b82f6" name="Average Score" />
// // //             </LineChart>
// // //           </ResponsiveContainer>
// // //         </div>

// // //         <div>
// // //           <h3>Teacher-Student Ratio per Class</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <BarChart data={ratioData} layout="vertical">
// // //               <CartesianGrid strokeDasharray="3 3" />
// // //               <XAxis type="number" />
// // //               <YAxis dataKey="class" type="category" />
// // //               <Tooltip />
// // //               <Bar dataKey="ratio" fill="#8b5cf6" />
// // //             </BarChart>
// // //           </ResponsiveContainer>
// // //         </div>
// // //       </ChartSection>

// // //       {/* Quick Actions */}
// // //       <QuickActions>
// // //         <ActionCard to="/admin/students">
// // //           <FaUsers size={40} color="#3b82f6" />
// // //           <h3>Manage Students</h3>
// // //           <p>View & edit student profiles</p>
// // //         </ActionCard>

// // //         <ActionCard to="/admin/teachers">
// // //           <FaChalkboardTeacher size={40} color="#10b981" />
// // //           <h3>Manage Teachers</h3>
// // //           <p>Assign classes & subjects</p>
// // //         </ActionCard>

// // //         <ActionCard to="/admin/fees">
// // //           <FaMoneyBillWave size={40} color="#ef4444" />
// // //           <h3>Fees Overview</h3>
// // //           <p>Track & record payments</p>
// // //         </ActionCard>

// // //         <ActionCard to="/admin/reports">
// // //           <FaFileAlt size={40} color="#f59e0b" />
// // //           <h3>Generate Reports</h3>
// // //           <p>Monthly & term reports</p>
// // //         </ActionCard>
// // //       </QuickActions>

// // //       {/* Activity Feed */}
// // //       <ActivityFeed>
// // //         <h3>Recent Activity</h3>
// // //         <ul>
// // //           <li><strong>Admin</strong> assigned John Doe to Class 5A - 2 hours ago</li>
// // //           <li><strong>Teacher</strong> recorded attendance for 3rd Term - Yesterday</li>
// // //           <li><strong>Payment</strong> ₵50,000 received from Parent - 3 days ago</li>
// // //         </ul>
// // //       </ActivityFeed>
// // //     </div>
// // //   );
// // // };

// // // export default AdminDashboard;



// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled, { keyframes } from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUserGraduate,
// // //   FaChalkboardTeacher,
// // //   FaCalendarCheck,
// // //   FaMoneyBillWave,
// // //   FaSyncAlt,
// // // } from "react-icons/fa";

// // // /* ===================== CONSTANTS ===================== */
// // // const CACHE_KEY = "admin_dashboard_cache";

// // // /* ===================== ANIMATIONS ===================== */
// // // const shimmer = keyframes`
// // //   0% { background-position: -500px 0; }
// // //   100% { background-position: 500px 0; }
// // // `;

// // // const countUp = (start, end, duration, setter) => {
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // /* ===================== COMPONENT ===================== */
// // // export default function AdminDashboard() {
// // //   const { user } = useContext(AuthContext);

// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(false);

// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: 0,
// // //     pendingFees: 0,
// // //   });

// // //   const [animatedStats, setAnimatedStats] = useState(stats);

// // //   /* ===================== FETCH ===================== */
// // //   const fetchDashboard = async () => {
// // //     setLoading(true);
// // //     setError(false);

// // //     try {
// // //       const res = await api.get("/api/dashboard/admin-summary");

// // //       if (!res.data?.stats) throw new Error("Invalid response");

// // //       setStats(res.data.stats);
// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(res.data.stats));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch failed:", err);
// // //       setError(true);

// // //       // Offline fallback
// // //       const cached = localStorage.getItem(CACHE_KEY);
// // //       if (cached) setStats(JSON.parse(cached));
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchDashboard();
// // //   }, []);

// // //   /* ===================== ANIMATED COUNTERS ===================== */
// // //   useEffect(() => {
// // //     countUp(0, stats.students, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, students: v }))
// // //     );
// // //     countUp(0, stats.teachers, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, teachers: v }))
// // //     );
// // //     countUp(0, stats.attendanceRate, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, attendanceRate: v }))
// // //     );
// // //     countUp(0, stats.pendingFees, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, pendingFees: v }))
// // //     );
// // //   }, [stats]);

// // //   /* ===================== ACCESS CONTROL ===================== */
// // //   if (!user) return null;

// // //   /* ===================== UI ===================== */
// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <h1>👨‍💼 Welcome back, {user.first_name}</h1>
// // //         <p>School performance overview</p>
// // //       </Header>

// // //       {/* ===== ERROR STATE ===== */}
// // //       {error && (
// // //         <ErrorBox>
// // //           <p>⚠ Failed to load live data</p>
// // //           <RetryBtn onClick={fetchDashboard}>
// // //             <FaSyncAlt /> Retry
// // //           </RetryBtn>
// // //         </ErrorBox>
// // //       )}

// // //       {/* ===== STATS ===== */}
// // //       <DashboardGrid>
// // //         {(loading ? Array(4).fill(0) : []).map((_, i) => (
// // //           <SkeletonCard key={i} />
// // //         ))}

// // //         {!loading && (
// // //           <>
// // //             <StatCard color="#22c55e">
// // //               <FaUserGraduate />
// // //               <span>{animatedStats.students}</span>
// // //               <label>Total Students</label>
// // //             </StatCard>

// // //             <StatCard color="#3b82f6">
// // //               <FaChalkboardTeacher />
// // //               <span>{animatedStats.teachers}</span>
// // //               <label>Total Teachers</label>
// // //             </StatCard>

// // //             <StatCard color="#facc15">
// // //               <FaCalendarCheck />
// // //               <span>{animatedStats.attendanceRate}%</span>
// // //               <label>Attendance Rate</label>
// // //             </StatCard>

// // //             {(user.role === "admin" || user.role === "accountant") && (
// // //               <StatCard color="#ef4444">
// // //                 <FaMoneyBillWave />
// // //                 <span>₵{animatedStats.pendingFees.toLocaleString()}</span>
// // //                 <label>Pending Fees</label>
// // //               </StatCard>
// // //             )}
// // //           </>
// // //         )}
// // //       </DashboardGrid>

// // //       {/* ===== ROLE BASED WIDGETS ===== */}
// // //       <Section>
// // //         <h2>Quick Actions</h2>

// // //         <Actions>
// // //           {user.role === "admin" && (
// // //             <>
// // //               <Action>Manage Users</Action>
// // //               <Action>System Settings</Action>
// // //               <Action>Generate Reports</Action>
// // //             </>
// // //           )}

// // //           {user.role === "accountant" && (
// // //             <>
// // //               <Action>Record Payment</Action>
// // //               <Action>Fee Reports</Action>
// // //             </>
// // //           )}

// // //           {user.role === "teacher" && (
// // //             <>
// // //               <Action>Take Attendance</Action>
// // //               <Action>View Classes</Action>
// // //             </>
// // //           )}
// // //         </Actions>
// // //       </Section>
// // //     </Page>
// // //   );
// // // }

// // // /* ===================== STYLES ===================== */
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: #f8fafc;
// // //   min-height: 100vh;
// // // `;

// // // const Header = styled.div`
// // //   margin-bottom: 2rem;
// // //   h1 {
// // //     font-size: 2rem;
// // //     color: #0f172a;
// // //   }
// // //   p {
// // //     color: #64748b;
// // //   }
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// // //   gap: 1.2rem;
// // // `;

// // // const StatCard = styled.div`
// // //   background: white;
// // //   padding: 1.6rem;
// // //   border-radius: 16px;
// // //   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// // //   text-align: center;
// // //   color: ${p => p.color};

// // //   svg {
// // //     font-size: 2rem;
// // //   }

// // //   span {
// // //     display: block;
// // //     font-size: 2rem;
// // //     font-weight: bold;
// // //     margin: 0.4rem 0;
// // //   }

// // //   label {
// // //     color: #475569;
// // //   }
// // // `;

// // // const SkeletonCard = styled.div`
// // //   height: 140px;
// // //   border-radius: 16px;
// // //   background: linear-gradient(
// // //     90deg,
// // //     #e5e7eb 25%,
// // //     #f1f5f9 37%,
// // //     #e5e7eb 63%
// // //   );
// // //   background-size: 1000px 100%;
// // //   animation: ${shimmer} 1.5s infinite;
// // // `;

// // // const ErrorBox = styled.div`
// // //   background: #fee2e2;
// // //   padding: 1rem;
// // //   border-radius: 10px;
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // // `;

// // // const RetryBtn = styled.button`
// // //   background: #ef4444;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.5rem 1rem;
// // //   border-radius: 8px;
// // //   cursor: pointer;
// // // `;

// // // const Section = styled.div`
// // //   margin-top: 3rem;
// // // `;

// // // const Actions = styled.div`
// // //   display: flex;
// // //   gap: 1rem;
// // //   flex-wrap: wrap;
// // // `;

// // // const Action = styled.div`
// // //   background: white;
// // //   padding: 1rem 1.4rem;
// // //   border-radius: 12px;
// // //   cursor: pointer;
// // //   box-shadow: 0 6px 15px rgba(0,0,0,0.05);
// // // `;



// // // import React, { useEffect, useState, useContext, useCallback } from "react";
// // // import styled, { keyframes } from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUserGraduate,
// // //   FaChalkboardTeacher,
// // //   FaCalendarCheck,
// // //   FaMoneyBillWave,
// // //   FaSyncAlt,
// // //   FaChartLine,
// // // } from "react-icons/fa";
// // // import {
// // //   LineChart,
// // //   Line,
// // //   PieChart,
// // //   Pie,
// // //   Cell,
// // //   XAxis,
// // //   YAxis,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // // } from "recharts";

// // // /* ===================== CONSTANTS ===================== */
// // // const CACHE_KEY = "admin_dashboard_cache";
// // // const COLORS = ["#3b82f6", "#22c55e", "#facc15", "#ef4444"];

// // // /* ===================== ANIMATIONS ===================== */
// // // const shimmer = keyframes`
// // //   0% { background-position: -500px 0; }
// // //   100% { background-position: 500px 0; }
// // // `;

// // // const countUp = (start, end, duration, setter) => {
// // //   let startTime = null;
// // //   const animate = (time) => {
// // //     if (!startTime) startTime = time;
// // //     const progress = Math.min((time - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // /* ===================== COMPONENT ===================== */
// // // export default function AdminDashboard() {
// // //   const { user } = useContext(AuthContext);

// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(false);
// // //   const [lastUpdated, setLastUpdated] = useState(null);

// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: 0,
// // //     pendingFees: 0,
// // //   });

// // //   const [charts, setCharts] = useState({
// // //     attendanceTrend: [],
// // //     feeDistribution: [],
// // //   });

// // //   const [animatedStats, setAnimatedStats] = useState(stats);

// // //   /* ===================== FETCH ===================== */
// // //   const fetchDashboard = useCallback(async () => {
// // //     setLoading(true);
// // //     setError(false);

// // //     try {
// // //       const res = await api.get("/api/dashboard/admin-summary");

// // //       if (!res.data) throw new Error("Invalid response");

// // //       const payload = {
// // //         stats: {
// // //           students: Number(res.data.students || 0),
// // //           teachers: Number(res.data.teachers || 0),
// // //           attendanceRate: Number(res.data.attendanceRate || 0),
// // //           pendingFees: Number(res.data.pendingFees || 0),
// // //         },
// // //         charts: {
// // //           attendanceTrend: res.data.charts?.attendanceTrend || [],
// // //           feeDistribution: res.data.charts?.feeDistribution || [],
// // //         },
// // //       };

// // //       setStats(payload.stats);
// // //       setCharts(payload.charts);
// // //       setLastUpdated(new Date());

// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch failed:", err);
// // //       setError(true);

// // //       const cached = localStorage.getItem(CACHE_KEY);
// // //       if (cached) {
// // //         const parsed = JSON.parse(cached);
// // //         setStats(parsed.stats);
// // //         setCharts(parsed.charts);
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     fetchDashboard();
// // //   }, [fetchDashboard]);

// // //   /* ===================== ANIMATED COUNTERS ===================== */
// // //   useEffect(() => {
// // //     countUp(0, stats.students, 700, v =>
// // //       setAnimatedStats(s => ({ ...s, students: v }))
// // //     );
// // //     countUp(0, stats.teachers, 700, v =>
// // //       setAnimatedStats(s => ({ ...s, teachers: v }))
// // //     );
// // //     countUp(0, stats.attendanceRate, 700, v =>
// // //       setAnimatedStats(s => ({ ...s, attendanceRate: v }))
// // //     );
// // //     countUp(0, stats.pendingFees, 700, v =>
// // //       setAnimatedStats(s => ({ ...s, pendingFees: v }))
// // //     );
// // //   }, [stats]);

// // //   if (!user) return null;

// // //   /* ===================== UI ===================== */
// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <div>
// // //           <h1>👨‍💼 Welcome back, {user.first_name}</h1>
// // //           <p>School performance overview</p>
// // //           {lastUpdated && (
// // //             <small>Last updated: {lastUpdated.toLocaleTimeString()}</small>
// // //           )}
// // //         </div>

// // //         <Refresh onClick={fetchDashboard}>
// // //           <FaSyncAlt /> Refresh
// // //         </Refresh>
// // //       </Header>

// // //       {error && (
// // //         <ErrorBox>
// // //           <p>⚠ Using cached data (offline)</p>
// // //           <RetryBtn onClick={fetchDashboard}>
// // //             <FaSyncAlt /> Retry
// // //           </RetryBtn>
// // //         </ErrorBox>
// // //       )}

// // //       {/* ===================== STATS ===================== */}
// // //       <DashboardGrid>
// // //         {loading &&
// // //           Array(4)
// // //             .fill(0)
// // //             .map((_, i) => <SkeletonCard key={i} />)}

// // //         {!loading && (
// // //           <>
// // //             <StatCard color="#22c55e">
// // //               <FaUserGraduate />
// // //               <span>{animatedStats.students}</span>
// // //               <label>Total Students</label>
// // //             </StatCard>

// // //             <StatCard color="#3b82f6">
// // //               <FaChalkboardTeacher />
// // //               <span>{animatedStats.teachers}</span>
// // //               <label>Total Teachers</label>
// // //             </StatCard>

// // //             <StatCard color="#facc15">
// // //               <FaCalendarCheck />
// // //               <span>{animatedStats.attendanceRate}%</span>
// // //               <label>Attendance Rate</label>
// // //             </StatCard>

// // //             {(user.role === "admin" || user.role === "accountant") && (
// // //               <StatCard color="#ef4444">
// // //                 <FaMoneyBillWave />
// // //                 <span>₵{animatedStats.pendingFees.toLocaleString()}</span>
// // //                 <label>Pending Fees</label>
// // //               </StatCard>
// // //             )}
// // //           </>
// // //         )}
// // //       </DashboardGrid>

// // //       {/* ===================== CHARTS ===================== */}
// // //       <Section>
// // //         <SectionTitle>
// // //           <FaChartLine /> Analytics
// // //         </SectionTitle>

// // //         <ChartsGrid>
// // //           <ChartBox>
// // //             <h4>Attendance Trend</h4>
// // //             <ResponsiveContainer width="100%" height={260}>
// // //               <LineChart data={charts.attendanceTrend}>
// // //                 <XAxis dataKey="month" />
// // //                 <YAxis />
// // //                 <Tooltip />
// // //                 <Line
// // //                   type="monotone"
// // //                   dataKey="rate"
// // //                   stroke="#3b82f6"
// // //                   strokeWidth={3}
// // //                 />
// // //               </LineChart>
// // //             </ResponsiveContainer>
// // //           </ChartBox>

// // //           <ChartBox>
// // //             <h4>Fee Distribution</h4>
// // //             <ResponsiveContainer width="100%" height={260}>
// // //               <PieChart>
// // //                 <Pie
// // //                   data={charts.feeDistribution}
// // //                   dataKey="count"
// // //                   nameKey="status"
// // //                   outerRadius={90}
// // //                 >
// // //                   {charts.feeDistribution.map((_, i) => (
// // //                     <Cell key={i} fill={COLORS[i % COLORS.length]} />
// // //                   ))}
// // //                 </Pie>
// // //                 <Tooltip />
// // //               </PieChart>
// // //             </ResponsiveContainer>
// // //           </ChartBox>
// // //         </ChartsGrid>
// // //       </Section>

// // //       {/* ===================== ROLE ACTIONS ===================== */}
// // //       <Section>
// // //         <SectionTitle>Quick Actions</SectionTitle>
// // //         <Actions>
// // //           {user.role === "admin" && (
// // //             <>
// // //               <Action>Manage Users</Action>
// // //               <Action>System Settings</Action>
// // //               <Action>Generate Reports</Action>
// // //             </>
// // //           )}
// // //           {user.role === "accountant" && (
// // //             <>
// // //               <Action>Record Payment</Action>
// // //               <Action>Fee Reports</Action>
// // //             </>
// // //           )}
// // //           {user.role === "teacher" && (
// // //             <>
// // //               <Action>Take Attendance</Action>
// // //               <Action>View Classes</Action>
// // //             </>
// // //           )}
// // //         </Actions>
// // //       </Section>
// // //     </Page>
// // //   );
// // // }

// // // /* ===================== STYLES ===================== */
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: #f8fafc;
// // //   min-height: 100vh;
// // // `;

// // // const Header = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   margin-bottom: 2rem;

// // //   h1 {
// // //     font-size: 2rem;
// // //     color: #0f172a;
// // //   }

// // //   p {
// // //     color: #64748b;
// // //   }

// // //   small {
// // //     color: #94a3b8;
// // //   }
// // // `;

// // // const Refresh = styled.button`
// // //   background: #0f172a;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.6rem 1rem;
// // //   border-radius: 10px;
// // //   cursor: pointer;
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// // //   gap: 1.2rem;
// // // `;

// // // const StatCard = styled.div`
// // //   background: white;
// // //   padding: 1.6rem;
// // //   border-radius: 16px;
// // //   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// // //   text-align: center;
// // //   color: ${p => p.color};

// // //   svg {
// // //     font-size: 2rem;
// // //   }

// // //   span {
// // //     display: block;
// // //     font-size: 2rem;
// // //     font-weight: bold;
// // //   }

// // //   label {
// // //     color: #475569;
// // //   }
// // // `;

// // // const SkeletonCard = styled.div`
// // //   height: 140px;
// // //   border-radius: 16px;
// // //   background: linear-gradient(
// // //     90deg,
// // //     #e5e7eb 25%,
// // //     #f1f5f9 37%,
// // //     #e5e7eb 63%
// // //   );
// // //   background-size: 1000px 100%;
// // //   animation: ${shimmer} 1.4s infinite;
// // // `;

// // // const Section = styled.div`
// // //   margin-top: 3rem;
// // // `;

// // // const SectionTitle = styled.h3`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.6rem;
// // //   color: #0f172a;
// // //   margin-bottom: 1rem;
// // // `;

// // // const ChartsGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
// // //   gap: 1.5rem;
// // // `;

// // // const ChartBox = styled.div`
// // //   background: white;
// // //   padding: 1.2rem;
// // //   border-radius: 16px;
// // //   box-shadow: 0 8px 20px rgba(0,0,0,0.05);
// // // `;

// // // const ErrorBox = styled.div`
// // //   background: #fee2e2;
// // //   padding: 1rem;
// // //   border-radius: 12px;
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   justify-content: space-between;
// // // `;

// // // const RetryBtn = styled.button`
// // //   background: #ef4444;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.5rem 1rem;
// // //   border-radius: 8px;
// // // `;

// // // const Actions = styled.div`
// // //   display: flex;
// // //   gap: 1rem;
// // //   flex-wrap: wrap;
// // // `;

// // // const Action = styled.div`
// // //   background: white;
// // //   padding: 1rem 1.4rem;
// // //   border-radius: 12px;
// // //   cursor: pointer;
// // //   box-shadow: 0 6px 15px rgba(0,0,0,0.05);
// // // `;


// // ////////////////////////////////////////////////////////////////////////////////////////////////



// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled, { keyframes } from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUserGraduate,
// // //   FaChalkboardTeacher,
// // //   FaCalendarCheck,
// // //   FaMoneyBillWave,
// // //   FaSyncAlt,
// // // } from "react-icons/fa";

// // // /* ===================== CONSTANTS ===================== */
// // // const CACHE_KEY = "admin_dashboard_cache";

// // // /* ===================== ANIMATIONS ===================== */
// // // const shimmer = keyframes`
// // //   0% { background-position: -500px 0; }
// // //   100% { background-position: 500px 0; }
// // // `;

// // // const countUp = (start, end, duration, setter) => {
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // /* ===================== COMPONENT ===================== */
// // // export default function AdminDashboard() {
// // //   const { user } = useContext(AuthContext);

// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(false);

// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: 0,
// // //     pendingFees: 0,
// // //   });

// // //   const [animatedStats, setAnimatedStats] = useState(stats);

// // //   /* ===================== FETCH ===================== */
// // //   const fetchDashboard = async () => {
// // //     setLoading(true);
// // //     setError(false);

// // //     try {
// // //       const res = await api.get("/api/dashboard/admin-summary");

// // //       if (!res.data?.stats) throw new Error("Invalid response");

// // //       setStats(res.data.stats);
// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(res.data.stats));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch failed:", err);
// // //       setError(true);

// // //       // Offline fallback
// // //       const cached = localStorage.getItem(CACHE_KEY);
// // //       if (cached) setStats(JSON.parse(cached));
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchDashboard();
// // //   }, []);

// // //   /* ===================== ANIMATED COUNTERS ===================== */
// // //   useEffect(() => {
// // //     countUp(0, stats.students, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, students: v }))
// // //     );
// // //     countUp(0, stats.teachers, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, teachers: v }))
// // //     );
// // //     countUp(0, stats.attendanceRate, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, attendanceRate: v }))
// // //     );
// // //     countUp(0, stats.pendingFees, 800, v =>
// // //       setAnimatedStats(s => ({ ...s, pendingFees: v }))
// // //     );
// // //   }, [stats]);

// // //   /* ===================== ACCESS CONTROL ===================== */
// // //   if (!user) return null;

// // //   /* ===================== UI ===================== */
// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <h1>👨‍💼 Welcome back, {user.first_name}</h1>
// // //         <p>School performance overview</p>
// // //       </Header>

// // //       {/* ===== ERROR STATE ===== */}
// // //       {error && (
// // //         <ErrorBox>
// // //           <p>⚠ Failed to load live data</p>
// // //           <RetryBtn onClick={fetchDashboard}>
// // //             <FaSyncAlt /> Retry
// // //           </RetryBtn>
// // //         </ErrorBox>
// // //       )}

// // //       {/* ===== STATS ===== */}
// // //       <DashboardGrid>
// // //         {(loading ? Array(4).fill(0) : []).map((_, i) => (
// // //           <SkeletonCard key={i} />
// // //         ))}

// // //         {!loading && (
// // //           <>
// // //             <StatCard color="#22c55e">
// // //               <FaUserGraduate />
// // //               <span>{animatedStats.students}</span>
// // //               <label>Total Students</label>
// // //             </StatCard>

// // //             <StatCard color="#3b82f6">
// // //               <FaChalkboardTeacher />
// // //               <span>{animatedStats.teachers}</span>
// // //               <label>Total Teachers</label>
// // //             </StatCard>

// // //             <StatCard color="#facc15">
// // //               <FaCalendarCheck />
// // //               <span>{animatedStats.attendanceRate}%</span>
// // //               <label>Attendance Rate</label>
// // //             </StatCard>

// // //             {(user.role === "admin" || user.role === "accountant") && (
// // //               <StatCard color="#ef4444">
// // //                 <FaMoneyBillWave />
// // //                 <span>₵{animatedStats.pendingFees.toLocaleString()}</span>
// // //                 <label>Pending Fees</label>
// // //               </StatCard>
// // //             )}
// // //           </>
// // //         )}
// // //       </DashboardGrid>

// // //       {/* ===== ROLE BASED WIDGETS ===== */}
// // //       <Section>
// // //         <h2>Quick Actions</h2>

// // //         <Actions>
// // //           {user.role === "admin" && (
// // //             <>
// // //               <Action>Manage Users</Action>
// // //               <Action>System Settings</Action>
// // //               <Action>Generate Reports</Action>
// // //             </>
// // //           )}

// // //           {user.role === "accountant" && (
// // //             <>
// // //               <Action>Record Payment</Action>
// // //               <Action>Fee Reports</Action>
// // //             </>
// // //           )}

// // //           {user.role === "teacher" && (
// // //             <>
// // //               <Action>Take Attendance</Action>
// // //               <Action>View Classes</Action>
// // //             </>
// // //           )}
// // //         </Actions>
// // //       </Section>
// // //     </Page>
// // //   );
// // // }

// // // /* ===================== STYLES ===================== */
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: #f8fafc;
// // //   min-height: 100vh;
// // // `;

// // // const Header = styled.div`
// // //   margin-bottom: 2rem;
// // //   h1 {
// // //     font-size: 2rem;
// // //     color: #0f172a;
// // //   }
// // //   p {
// // //     color: #64748b;
// // //   }
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// // //   gap: 1.2rem;
// // // `;

// // // const StatCard = styled.div`
// // //   background: white;
// // //   padding: 1.6rem;
// // //   border-radius: 16px;
// // //   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// // //   text-align: center;
// // //   color: ${p => p.color};

// // //   svg {
// // //     font-size: 2rem;
// // //   }

// // //   span {
// // //     display: block;
// // //     font-size: 2rem;
// // //     font-weight: bold;
// // //     margin: 0.4rem 0;
// // //   }

// // //   label {
// // //     color: #475569;
// // //   }
// // // `;

// // // const SkeletonCard = styled.div`
// // //   height: 140px;
// // //   border-radius: 16px;
// // //   background: linear-gradient(
// // //     90deg,
// // //     #e5e7eb 25%,
// // //     #f1f5f9 37%,
// // //     #e5e7eb 63%
// // //   );
// // //   background-size: 1000px 100%;
// // //   animation: ${shimmer} 1.5s infinite;
// // // `;

// // // const ErrorBox = styled.div`
// // //   background: #fee2e2;
// // //   padding: 1rem;
// // //   border-radius: 10px;
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // // `;

// // // const RetryBtn = styled.button`
// // //   background: #ef4444;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.5rem 1rem;
// // //   border-radius: 8px;
// // //   cursor: pointer;
// // // `;

// // // const Section = styled.div`
// // //   margin-top: 3rem;
// // // `;

// // // const Actions = styled.div`
// // //   display: flex;
// // //   gap: 1rem;
// // //   flex-wrap: wrap;
// // // `;

// // // const Action = styled.div`
// // //   background: white;
// // //   padding: 1rem 1.4rem;
// // //   border-radius: 12px;
// // //   cursor: pointer;
// // //   box-shadow: 0 6px 15px rgba(0,0,0,0.05);
// // // `;



// // // src/pages/Admin/AdminDashboard.jsx
// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled, { keyframes } from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUsers, FaChalkboardTeacher, FaCalendarCheck, FaMoneyBillWave,
// // //   FaSyncAlt, FaExclamationTriangle, FaFileAlt, FaBell, FaMoon, FaSun,
// // // } from "react-icons/fa";
// // // import {
// // //   BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
// // //   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
// // // } from "recharts";

// // // // Animations
// // // const shimmer = keyframes`
// // //   0% { background-position: -500px 0; }
// // //   100% { background-position: 500px 0; }
// // // `;

// // // const countUp = (start, end, duration, setter) => {
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // // Chart Colors
// // // const COLORS = ["#22c55e", "#3b82f6", "#facc15", "#ef4444", "#8b5cf6"];

// // // // Styled Components
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: ${p => p.darkMode ? '#0f172a' : '#f8fafc'};
// // //   min-height: 100vh;
// // //   color: ${p => p.darkMode ? '#e2e8f0' : '#1e293b'};
// // //   transition: all 0.3s;
// // // `;

// // // const Header = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // //   margin-bottom: 2rem;
// // //   h1 { margin: 0; font-size: 2.5rem; }
// // //   p { color: #64748b; }
// // // `;

// // // const Controls = styled.div`
// // //   display: flex;
// // //   gap: 1rem;
// // // `;

// // // const ToggleBtn = styled.button`
// // //   background: none;
// // //   border: none;
// // //   font-size: 1.8rem;
// // //   cursor: pointer;
// // //   color: ${p => p.darkMode ? '#e2e8f0' : '#1e293b'};
// // // `;

// // // const RefreshBtn = styled.button`
// // //   background: #3b82f6;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.8rem 1.2rem;
// // //   border-radius: 8px;
// // //   cursor: pointer;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.5rem;
// // //   &:hover { background: #2563eb; }
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
// // //   gap: 24px;
// // //   margin-bottom: 40px;
// // // `;

// // // const StatCard = styled.div`
// // //   background: ${p => p.darkMode ? '#1e293b' : 'white'};
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 20px;
// // //   transition: transform 0.2s;
// // //   &:hover { transform: translateY(-5px); }
// // // `;

// // // const StatIcon = styled.div`
// // //   font-size: 3rem;
// // //   padding: 16px;
// // //   border-radius: 12px;
// // //   background: ${p => p.color}20;
// // //   color: ${p => p.color};
// // // `;

// // // const StatContent = styled.div`
// // //   h3 { margin: 0; font-size: 2.2rem; }
// // //   label { color: #64748b; }
// // // `;

// // // const AlertBadge = styled.span`
// // //   background: #ef4444;
// // //   color: white;
// // //   padding: 4px 12px;
// // //   border-radius: 20px;
// // //   font-size: 0.85rem;
// // //   margin-left: 8px;
// // // `;

// // // const ChartSection = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
// // //   gap: 24px;
// // //   margin-bottom: 40px;
// // // `;

// // // const ChartCard = styled.div`
// // //   background: ${p => p.darkMode ? '#1e293b' : 'white'};
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   h3 { margin-top: 0; color: ${p => p.darkMode ? '#e2e8f0' : '#1e293b'}; }
// // // `;

// // // const QuickActions = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// // //   gap: 20px;
// // //   margin-bottom: 40px;
// // // `;

// // // const ActionCard = styled.a`
// // //   background: ${p => p.darkMode ? '#1e293b' : 'white'};
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   text-align: center;
// // //   text-decoration: none;
// // //   color: inherit;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   transition: all 0.2s;
// // //   &:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.12); }
// // //   svg { margin-bottom: 12px; }
// // //   h3 { margin: 0; }
// // // `;

// // // const ActivityFeed = styled.div`
// // //   background: ${p => p.darkMode ? '#1e293b' : 'white'};
// // //   border-radius: 16px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // //   h3 { margin-top: 0; }
// // //   ul { list-style: none; padding: 0; margin: 0; }
// // //   li { padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: ${p => p.darkMode ? '#cbd5e1' : '#1e293b'}; }
// // //   li:last-child { border-bottom: none; }
// // // `;

// // // const SkeletonCard = styled.div`
// // //   height: 140px;
// // //   border-radius: 16px;
// // //   background: linear-gradient(90deg, #e5e7eb 25%, #f1f5f9 37%, #e5e7eb 63%);
// // //   background-size: 1000px 100%;
// // //   animation: ${shimmer} 1.5s infinite;
// // // `;

// // // const ErrorBox = styled.div`
// // //   background: #fee2e2;
// // //   padding: 1rem;
// // //   border-radius: 10px;
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // // `;

// // // const RetryBtn = styled.button`
// // //   background: #ef4444;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.5rem 1rem;
// // //   border-radius: 8px;
// // //   cursor: pointer;
// // // `;

// // // const AdminDashboard = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [darkMode, setDarkMode] = useState(false);
// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: 0,
// // //     pendingFees: 0,
// // //     overdueFees: 0,
// // //   });
// // //   const [animatedStats, setAnimatedStats] = useState(stats);
// // //   const [attendanceData, setAttendanceData] = useState([]);
// // //   const [feeData, setFeeData] = useState([]);
// // //   const [performanceData, setPerformanceData] = useState([]);
// // //   const [ratioData, setRatioData] = useState([]);

// // //   const CACHE_KEY = "admin_dashboard_cache";

// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //   }, []);

// // //   const fetchDashboardData = async () => {
// // //     setLoading(true);
// // //     setError(null);
// // //     try {
// // //       const cached = localStorage.getItem(CACHE_KEY);
// // //       if (cached) {
// // //         const parsed = JSON.parse(cached);
// // //         setStats(parsed.stats || {});
// // //         setAttendanceData(parsed.attendanceData || []);
// // //         setFeeData(parsed.feeData || []);
// // //         setPerformanceData(parsed.performanceData || []);
// // //         setRatioData(parsed.ratioData || []);
// // //       }

// // //       const res = await api.get("/api/dashboard/admin-summary");
// // //       const data = res.data;

// // //       setStats(data.stats || {});
// // //       setAttendanceData(data.attendanceData || []);
// // //       setFeeData(data.feeData || []);
// // //       setPerformanceData(data.performanceData || []);
// // //       setRatioData(data.ratioData || []);

// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch error:", err);
// // //       setError("Failed to load dashboard data");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     countUp(0, stats.students, 1500, v => setAnimatedStats(s => ({ ...s, students: v })));
// // //     countUp(0, stats.teachers, 1500, v => setAnimatedStats(s => ({ ...s, teachers: v })));
// // //     countUp(0, stats.attendanceRate, 1500, v => setAnimatedStats(s => ({ ...s, attendanceRate: v })));
// // //     countUp(0, stats.pendingFees, 1500, v => setAnimatedStats(s => ({ ...s, pendingFees: v })));
// // //   }, [stats]);

// // //   if (!user) return null;

// // //   return (
// // //     <Page darkMode={darkMode}>
// // //       <Header>
// // //         <div>
// // //           <h1>👨‍💼 Welcome back, {user.first_name || "Admin"}!</h1>
// // //           <p>Here's your school performance overview</p>
// // //         </div>
// // //         <Controls>
// // //           <ToggleBtn onClick={() => setDarkMode(!darkMode)}>
// // //             {darkMode ? <FaSun /> : <FaMoon />}
// // //           </ToggleBtn>
// // //           <RefreshBtn onClick={fetchDashboardData}>
// // //             <FaSyncAlt /> Refresh
// // //           </RefreshBtn>
// // //         </Controls>
// // //       </Header>

// // //       {error && (
// // //         <ErrorBox>
// // //           <FaExclamationTriangle /> {error}
// // //           <RetryBtn onClick={fetchDashboardData}>Retry</RetryBtn>
// // //         </ErrorBox>
// // //       )}

// // //       {/* Stats Cards */}
// // //       <DashboardGrid>
// // //         {loading ? (
// // //           Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
// // //         ) : (
// // //           <>
// // //             <StatCard color="#22c55e">
// // //               <StatIcon color="#22c55e"><FaUsers /></StatIcon>
// // //               <StatContent>
// // //                 <h3>{animatedStats.students.toLocaleString()}</h3>
// // //                 <label>Total Students</label>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard color="#3b82f6">
// // //               <StatIcon color="#3b82f6"><FaChalkboardTeacher /></StatIcon>
// // //               <StatContent>
// // //                 <h3>{animatedStats.teachers.toLocaleString()}</h3>
// // //                 <label>Total Teachers</label>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard color="#facc15">
// // //               <StatIcon color="#facc15"><FaCalendarCheck /></StatIcon>
// // //               <StatContent>
// // //                 <h3>{animatedStats.attendanceRate}%</h3>
// // //                 <label>Attendance Rate</label>
// // //               </StatContent>
// // //             </StatCard>

// // //             {(user.role === "admin" || user.role === "accountant") && (
// // //               <StatCard color="#ef4444">
// // //                 <StatIcon color="#ef4444"><FaMoneyBillWave /></StatIcon>
// // //                 <StatContent>
// // //                   <h3>₵{animatedStats.pendingFees.toLocaleString()}</h3>
// // //                   <label>Pending Fees</label>
// // //                   {animatedStats.overdueFees > 0 && (
// // //                     <AlertBadge>{animatedStats.overdueFees} Overdue!</AlertBadge>
// // //                   )}
// // //                 </StatContent>
// // //               </StatCard>
// // //             )}
// // //           </>
// // //         )}
// // //       </DashboardGrid>

// // //       {/* Charts */}
// // //       <ChartSection>
// // //         <ChartCard darkMode={darkMode}>
// // //           <h3>Attendance Trend (Last 6 Months)</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <BarChart data={attendanceData}>
// // //               <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#334155" : "#e2e8f0"} />
// // //               <XAxis dataKey="month" stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <YAxis stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : 'white', border: 'none' }} />
// // //               <Legend />
// // //               <Bar dataKey="present" fill="#22c55e" name="Present" />
// // //               <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// // //             </BarChart>
// // //           </ResponsiveContainer>
// // //         </ChartCard>

// // //         <ChartCard darkMode={darkMode}>
// // //           <h3>Fee Collection Distribution</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <PieChart>
// // //               <Pie data={feeData} cx="50%" cy="50%" outerRadius={100} label>
// // //                 {feeData.map((entry, index) => (
// // //                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
// // //                 ))}
// // //               </Pie>
// // //               <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : 'white', border: 'none' }} />
// // //               <Legend />
// // //             </PieChart>
// // //           </ResponsiveContainer>
// // //         </ChartCard>

// // //         <ChartCard darkMode={darkMode}>
// // //           <h3>Academic Performance Trend</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <LineChart data={performanceData}>
// // //               <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#334155" : "#e2e8f0"} />
// // //               <XAxis dataKey="term" stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <YAxis stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : 'white', border: 'none' }} />
// // //               <Legend />
// // //               <Line type="monotone" dataKey="average" stroke="#3b82f6" name="Average Score" />
// // //             </LineChart>
// // //           </ResponsiveContainer>
// // //         </ChartCard>

// // //         <ChartCard darkMode={darkMode}>
// // //           <h3>Teacher-Student Ratio per Class</h3>
// // //           <ResponsiveContainer width="100%" height={300}>
// // //             <BarChart data={ratioData} layout="vertical">
// // //               <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#334155" : "#e2e8f0"} />
// // //               <XAxis type="number" stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <YAxis dataKey="class" type="category" width={150} stroke={darkMode ? "#cbd5e1" : "#475569"} />
// // //               <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : 'white', border: 'none' }} />
// // //               <Bar dataKey="ratio" fill="#8b5cf6" />
// // //             </BarChart>
// // //           </ResponsiveContainer>
// // //         </ChartCard>
// // //       </ChartSection>

// // //       {/* Quick Actions */}
// // //       <QuickActions>
// // //         <ActionCard to="/admin/students">
// // //           <FaUsers size={32} color="#3b82f6" />
// // //           <h3>Manage Students</h3>
// // //         </ActionCard>
// // //         <ActionCard to="/admin/teachers">
// // //           <FaChalkboardTeacher size={32} color="#10b981" />
// // //           <h3>Manage Teachers</h3>
// // //         </ActionCard>
// // //         <ActionCard to="/admin/fees">
// // //           <FaMoneyBillWave size={32} color="#ef4444" />
// // //           <h3>Fees Overview</h3>
// // //         </ActionCard>
// // //         <ActionCard to="/admin/reports">
// // //           <FaFileAlt size={32} color="#f59e0b" />
// // //           <h3>Generate Reports</h3>
// // //         </ActionCard>
// // //       </QuickActions>

// // //       {/* Recent Activity */}
// // //       <ActivityFeed darkMode={darkMode}>
// // //         <h3>Recent Activity</h3>
// // //         <ul>
// // //           <li><strong>Admin</strong> assigned new teacher to Class 5A - 1 hour ago</li>
// // //           <li><strong>Teacher</strong> recorded attendance for 3rd Term - Yesterday</li>
// // //           <li><strong>Payment</strong> ₵50,000 received from Parent - 2 days ago</li>
// // //         </ul>
// // //       </ActivityFeed>
// // //     </Page>
// // //   );
// // // };

// // // export default AdminDashboard;




// // // // src/pages/Admin/AdminDashboard.jsx
// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUsers, FaChalkboardTeacher, FaCalendarCheck, FaMoon, FaSun, FaSyncAlt,
// // //   FaBell, FaCalendarAlt, FaEnvelope,
// // // } from "react-icons/fa";
// // // import {
// // //   BarChart, Bar, PieChart, Pie, Cell,
// // //   XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // // } from "recharts";

// // // // Animations for count-up effect
// // // const countUp = (start, end, duration, setter) => {
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // // Chart Colors
// // // const COLORS = ["#22c55e", "#3b82f6", "#facc15", "#a78bfa", "#ef4444"];

// // // // Styled Components
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: ${p => p.darkMode ? '#0f172a' : '#f8fafc'};
// // //   min-height: 100vh;
// // //   color: ${p => p.darkMode ? '#e2e8f0' : '#1e293b'};
// // //   transition: all 0.3s;
// // // `;

// // // const Header = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // //   margin-bottom: 2.5rem;
// // //   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
// // //   p { color: #64748b; margin: 0.5rem 0 0; }
// // // `;

// // // const Controls = styled.div`
// // //   display: flex;
// // //   gap: 1.2rem;
// // //   align-items: center;
// // // `;

// // // const ToggleBtn = styled.button`
// // //   background: none;
// // //   border: none;
// // //   font-size: 1.8rem;
// // //   cursor: pointer;
// // //   color: inherit;
// // // `;

// // // const RefreshBtn = styled.button`
// // //   background: #3b82f6;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.8rem 1.5rem;
// // //   border-radius: 12px;
// // //   cursor: pointer;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.6rem;
// // //   font-weight: 500;
// // //   &:hover { background: #2563eb; }
// // // `;

// // // const MainGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: 2fr 1fr;
// // //   gap: 28px;
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// // //   gap: 24px;
// // //   margin-bottom: 32px;
// // // `;

// // // const StatCard = styled.div`
// // //   background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
// // //   border-radius: 20px;
// // //   padding: 1.8rem 2rem;
// // //   color: white;
// // //   display: flex;
// // //   flex-direction: column;
// // //   justify-content: space-between;
// // //   min-height: 160px;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// // //   transition: transform 0.25s ease;

// // //   &:hover {
// // //     transform: translateY(-6px);
// // //   }
// // // `;

// // // const StatNumber = styled.h3`
// // //   font-size: 3.2rem;
// // //   margin: 0;
// // //   font-weight: 800;
// // //   line-height: 1;
// // // `;

// // // const StatLabel = styled.p`
// // //   font-size: 1.2rem;
// // //   margin: 0.8rem 0 0;
// // //   opacity: 0.95;
// // //   font-weight: 500;
// // // `;

// // // const Card = styled.div`
// // //   background: ${p => p.darkMode ? '#1e293b' : 'white'};
// // //   border-radius: 20px;
// // //   padding: 1.8rem;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // //   transition: all 0.3s;
// // // `;

// // // const CardTitle = styled.h3`
// // //   margin: 0 0 1.2rem;
// // //   font-size: 1.4rem;
// // //   font-weight: 600;
// // //   color: ${p => p.darkMode ? '#e2e8f0' : '#1e293b'};
// // // `;

// // // const AttendanceOverview = styled(Card)`
// // //   text-align: center;
// // //   display: flex;
// // //   flex-direction: column;
// // //   justify-content: center;
// // // `;

// // // const AgendaCard = styled(Card)`
// // //   background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
// // //   color: #1e293b;
// // // `;

// // // const AgendaItem = styled.div`
// // //   padding: 1rem 0;
// // //   border-bottom: 1px solid rgba(0,0,0,0.1);
// // //   &:last-child { border-bottom: none; }
// // // `;

// // // const AgendaTime = styled.span`
// // //   font-weight: 700;
// // //   color: #3b82f6;
// // //   margin-right: 1rem;
// // //   min-width: 60px;
// // //   display: inline-block;
// // // `;

// // // const MessagesCard = styled(Card)`
// // //   background: #f0fdfa;
// // // `;

// // // const MessageItem = styled.div`
// // //   padding: 1rem 0;
// // //   border-bottom: 1px solid rgba(0,0,0,0.1);
// // //   &:last-child { border-bottom: none; }
// // //   strong { color: #0f766e; }
// // // `;

// // // const ChartCard = styled(Card)`
// // //   h3 { margin-bottom: 1.2rem; }
// // // `;

// // // const AdminDashboard = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [loading, setLoading] = useState(true);
// // //   const [darkMode, setDarkMode] = useState(false);
// // //   const [stats, setStats] = useState({
// // //     students: 0,
// // //     teachers: 0,
// // //     attendanceRate: 0,
// // //     staffs: 0,
// // //     awards: 0,
// // //   });
// // //   const [animatedStats, setAnimatedStats] = useState(stats);
// // //   const [weeklyAttendance, setWeeklyAttendance] = useState([]);

// // //   const CACHE_KEY = "admin_dashboard_cache";

// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //   }, []);

// // //   const fetchDashboardData = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const cached = localStorage.getItem(CACHE_KEY);
// // //       if (cached) {
// // //         const parsed = JSON.parse(cached);
// // //         updateData(parsed);
// // //       }

// // //       const res = await api.get("/api/dashboard/admin-summary");
// // //       const data = res.data;
// // //       updateData(data);
// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch error:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const updateData = (data) => {
// // //     const newStats = {
// // //       students: data.stats?.students || 124684,
// // //       teachers: data.stats?.teachers || 12379,
// // //       attendanceRate: data.stats?.attendanceRate || 95,
// // //       staffs: data.stats?.staffs || 29300,
// // //       awards: data.stats?.awards || 95800,
// // //     };
// // //     setStats(newStats);
// // //     setWeeklyAttendance(data.charts?.weeklyAttendance || [
// // //       { day: "Mon", present: 85, absent: 15 },
// // //       { day: "Tue", present: 92, absent: 8 },
// // //       { day: "Wed", present: 95, absent: 5 },
// // //       { day: "Thu", present: 90, absent: 10 },
// // //       { day: "Fri", present: 88, absent: 12 },
// // //     ]);
// // //   };

// // //   useEffect(() => {
// // //     countUp(0, stats.students, 1800, v => setAnimatedStats(s => ({ ...s, students: v })));
// // //     countUp(0, stats.teachers, 1800, v => setAnimatedStats(s => ({ ...s, teachers: v })));
// // //     countUp(0, stats.attendanceRate, 1800, v => setAnimatedStats(s => ({ ...s, attendanceRate: v })));
// // //     countUp(0, stats.staffs, 1800, v => setAnimatedStats(s => ({ ...s, staffs: v })));
// // //     countUp(0, stats.awards, 1800, v => setAnimatedStats(s => ({ ...s, awards: v })));
// // //   }, [stats]);

// // //   return (
// // //     <Page darkMode={darkMode}>
// // //       <Header>
// // //         <div>
// // //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// // //           <p>School performance overview • {new Date().toDateString()}</p>
// // //         </div>
// // //         <Controls>
// // //           <ToggleBtn onClick={() => setDarkMode(!darkMode)}>
// // //             {darkMode ? <FaSun /> : <FaMoon />}
// // //           </ToggleBtn>
// // //           <RefreshBtn onClick={fetchDashboardData}>
// // //             <FaSyncAlt /> Refresh
// // //           </RefreshBtn>
// // //         </Controls>
// // //       </Header>

// // //       <MainGrid>
// // //         {/* Left Column */}
// // //         <div>
// // //           {/* Top Stats */}
// // //           <DashboardGrid>
// // //             <StatCard bgStart="#a78bfa" bgEnd="#7c3aed">
// // //               <StatNumber>{animatedStats.students.toLocaleString()}</StatNumber>
// // //               <StatLabel>Students</StatLabel>
// // //             </StatCard>

// // //             <StatCard bgStart="#60a5fa" bgEnd="#3b82f6">
// // //               <StatNumber>{animatedStats.teachers.toLocaleString()}</StatNumber>
// // //               <StatLabel>Teachers</StatLabel>
// // //             </StatCard>

// // //             <StatCard bgStart="#fbbf24" bgEnd="#d97706">
// // //               <StatNumber>{animatedStats.staffs.toLocaleString()}</StatNumber>
// // //               <StatLabel>Staffs</StatLabel>
// // //             </StatCard>

// // //             <StatCard bgStart="#a5b4fc" bgEnd="#6366f1">
// // //               <StatNumber>{animatedStats.awards.toLocaleString()}</StatNumber>
// // //               <StatLabel>Awards</StatLabel>
// // //             </StatCard>
// // //           </DashboardGrid>

// // //           {/* Attendance Progress + Weekly Chart */}
// // //           <DashboardGrid>
// // //             <AttendanceOverview>
// // //               <CardTitle>Today's Attendance</CardTitle>
// // //               <ResponsiveContainer width="100%" height={240}>
// // //                 <PieChart>
// // //                   <Pie
// // //                     data={[
// // //                       { name: 'Present', value: animatedStats.attendanceRate },
// // //                       { name: 'Absent', value: 100 - animatedStats.attendanceRate }
// // //                     ]}
// // //                     cx="50%"
// // //                     cy="50%"
// // //                     innerRadius={70}
// // //                     outerRadius={110}
// // //                     startAngle={90}
// // //                     endAngle={-270}
// // //                     dataKey="value"
// // //                   >
// // //                     <Cell fill="#22c55e" />
// // //                     <Cell fill="#e2e8f0" />
// // //                   </Pie>
// // //                   <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
// // //                     <tspan fontSize="3.2rem" fontWeight="bold" fill="#1e293b">
// // //                       {animatedStats.attendanceRate}%
// // //                     </tspan>
// // //                     <tspan fontSize="1.1rem" dy="2em" fill="#64748b">Present</tspan>
// // //                   </text>
// // //                 </PieChart>
// // //               </ResponsiveContainer>
// // //             </AttendanceOverview>

// // //             <ChartCard darkMode={darkMode}>
// // //               <CardTitle>Weekly Attendance</CardTitle>
// // //               <ResponsiveContainer width="100%" height={240}>
// // //                 <BarChart data={weeklyAttendance} barGap={10}>
// // //                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
// // //                   <XAxis dataKey="day" stroke="#64748b" />
// // //                   <YAxis stroke="#64748b" />
// // //                   <Tooltip />
// // //                   <Bar dataKey="present" fill="#22c55e" name="Present" />
// // //                   <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// // //                 </BarChart>
// // //               </ResponsiveContainer>
// // //             </ChartCard>
// // //           </DashboardGrid>
// // //         </div>

// // //         {/* Right Column */}
// // //         <div>
// // //           {/* Agenda */}
// // //           <AgendaCard darkMode={darkMode}>
// // //             <CardTitle>Agenda - {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</CardTitle>
// // //             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
// // //               {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric' })}
// // //             </div>

// // //             <AgendaItem>
// // //               <AgendaTime>08:00</AgendaTime> All Grade Assembly & Announcement
// // //             </AgendaItem>
// // //             <AgendaItem>
// // //               <AgendaTime>09:00</AgendaTime> Homeroom
// // //             </AgendaItem>
// // //             <AgendaItem>
// // //               <AgendaTime>10:00</AgendaTime> Math Review & Practice (Grades 3-5)
// // //             </AgendaItem>
// // //             <AgendaItem>
// // //               <AgendaTime>10:30</AgendaTime> Science Experiment & Discussion (Grades 6-8)
// // //             </AgendaItem>
// // //             <AgendaItem>
// // //               <AgendaTime>12:00</AgendaTime> Lunch Break
// // //             </AgendaItem>
// // //           </AgendaCard>

// // //           {/* Messages */}
// // //           <MessagesCard darkMode={darkMode} style={{ marginTop: '24px' }}>
// // //             <CardTitle>Messages <FaEnvelope style={{ marginLeft: '0.5rem' }} /></CardTitle>
// // //             <MessageItem>
// // //               <strong>Dr. Lila Ramirez</strong> · 9:00 AM<br />
// // //               Reminder: Parent-Teacher meeting tomorrow at 2 PM
// // //             </MessageItem>
// // //             <MessageItem>
// // //               <strong>Mr. James Okoro</strong> · Yesterday<br />
// // //               Science lab equipment request approved
// // //             </MessageItem>
// // //           </MessagesCard>
// // //         </div>
// // //       </MainGrid>
// // //     </Page>
// // //   );
// // // };

// // // export default AdminDashboard;



// // // src/pages/Admin/AdminDashboard.jsx
// // import React, { useEffect, useState, useContext } from "react";
// // import styled from "styled-components";
// // import api from "../../api/api";
// // import { AuthContext } from "../Auth/AuthContext";
// // import {
// //   FaUsers, FaChalkboardTeacher, FaUserTie, FaAward, FaCalendarCheck, FaSyncAlt,
// //   FaEnvelope, FaCalendarAlt,
// // } from "react-icons/fa";
// // import {
// //   BarChart, Bar, PieChart, Pie, Cell,
// //   XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";

// // // Count-up animation
// // const countUp = (start, end, duration, setter) => {
// //   if (start === end) return setter(end);
// //   let startTime = null;
// //   const animate = (timestamp) => {
// //     if (!startTime) startTime = timestamp;
// //     const progress = Math.min((timestamp - startTime) / duration, 1);
// //     setter(Math.floor(progress * (end - start) + start));
// //     if (progress < 1) requestAnimationFrame(animate);
// //   };
// //   requestAnimationFrame(animate);
// // };

// // // Colors for stat cards
// // const STAT_COLORS = {
// //   students: { start: "#a78bfa", end: "#7c3aed" },
// //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// //   parents: { start: "#34d399", end: "#059669" },
// //   staffs: { start: "#fbbf24", end: "#d97706" },
// //   awards: { start: "#a5b4fc", end: "#6366f1" },
// // };

// // // Styled Components
// // const Page = styled.div`
// //   padding: 2rem;
// //   background: ${p => p.theme.background};
// //   min-height: 100vh;
// //   color: ${p => p.theme.text};
// //   transition: all 0.3s;
// // `;

// // const Header = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   margin-bottom: 2.5rem;
// //   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
// //   p { color: #64748b; margin: 0.5rem 0 0; }
// // `;

// // const Controls = styled.div`
// //   display: flex;
// //   gap: 1.2rem;
// //   align-items: center;
// // `;

// // const RefreshBtn = styled.button`
// //   background: #3b82f6;
// //   color: white;
// //   border: none;
// //   padding: 0.8rem 1.5rem;
// //   border-radius: 12px;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.6rem;
// //   font-weight: 500;
// //   &:hover { background: #2563eb; }
// //   &:disabled { opacity: 0.7; cursor: not-allowed; }
// // `;

// // const MainGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 2fr 1fr;
// //   gap: 28px;
// // `;

// // const DashboardGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// //   gap: 24px;
// //   margin-bottom: 32px;
// // `;

// // const StatCard = styled.div`
// //   background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
// //   border-radius: 20px;
// //   padding: 1.8rem 2rem;
// //   color: white;
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: space-between;
// //   min-height: 160px;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// //   transition: transform 0.25s ease;

// //   &:hover {
// //     transform: translateY(-6px);
// //   }
// // `;

// // const StatNumber = styled.h3`
// //   font-size: 3.2rem;
// //   margin: 0;
// //   font-weight: 800;
// //   line-height: 1;
// // `;

// // const StatLabel = styled.p`
// //   font-size: 1.2rem;
// //   margin: 0.8rem 0 0;
// //   opacity: 0.95;
// //   font-weight: 500;
// // `;

// // const Card = styled.div`
// //   background: ${p => p.theme.cardBackground};
// //   border-radius: 20px;
// //   padding: 1.8rem;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // `;

// // const CardTitle = styled.h3`
// //   margin: 0 0 1.2rem;
// //   font-size: 1.4rem;
// //   font-weight: 600;
// //   color: ${p => p.theme.text};
// // `;

// // const AttendanceOverview = styled(Card)`
// //   text-align: center;
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: center;
// // `;

// // const AgendaCard = styled(Card)`
// //   background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
// //   color: #1e293b;
// // `;

// // const AgendaItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// // `;

// // const AgendaTime = styled.span`
// //   font-weight: 700;
// //   color: #3b82f6;
// //   margin-right: 1rem;
// //   min-width: 60px;
// //   display: inline-block;
// // `;

// // const MessagesCard = styled(Card)`
// //   background: #f0fdfa;
// //   margin-top: 24px;
// // `;

// // const MessageItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// //   strong { color: #0f766e; }
// // `;

// // const ChartCard = styled(Card)`
// //   h3 { margin-bottom: 1.2rem; }
// // `;

// // const ErrorMessage = styled.div`
// //   background: #fee2e2;
// //   color: #991b1b;
// //   padding: 1rem;
// //   border-radius: 12px;
// //   margin-bottom: 1.5rem;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.8rem;
// // `;

// // const AdminDashboard = () => {
// //   const { user } = useContext(AuthContext);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [dashboardData, setDashboardData] = useState({
// //     stats: {
// //       students: 0,
// //       teachers: 0,
// //       parents: 0,
// //       staffs: 0,
// //       awards: 0,
// //       attendanceRate: 0,
// //       pendingFees: 0,
// //       overdueFees: 0,
// //     },
// //     charts: {
// //       weeklyAttendance: [],
// //     },
// //   });
// //   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);

// //   const CACHE_KEY = "admin_dashboard_cache";

// //   useEffect(() => {
// //     fetchDashboardData();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     setLoading(true);
// //     setError(null);
// //     try {
// //       // Try cache first
// //       const cached = localStorage.getItem(CACHE_KEY);
// //       if (cached) {
// //         const parsed = JSON.parse(cached);
// //         setDashboardData(parsed);
// //         animateStats(parsed.stats);
// //       }

// //       // Fetch fresh data
// //       const res = await api.get("/api/dashboard/admin-summary");
// //       const data = res.data;

// //       setDashboardData(data);
// //       animateStats(data.stats);
// //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// //     } catch (err) {
// //       console.error("Dashboard fetch error:", err);
// //       setError("Failed to load dashboard data. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const animateStats = (stats) => {
// //     Object.keys(stats).forEach(key => {
// //       countUp(0, stats[key], 1800, v => {
// //         setAnimatedStats(prev => ({ ...prev, [key]: v }));
// //       });
// //     });
// //   };

// //   return (
// //     <Page theme={/* your theme object from context or styled-components provider */}>
// //       <Header>
// //         <div>
// //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// //           <p>School overview • {new Date().toDateString()}</p>
// //         </div>
// //         <Controls>
// //           <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
// //             <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
// //           </RefreshBtn>
// //         </Controls>
// //       </Header>

// //       {error && (
// //         <ErrorMessage>
// //           <FaExclamationTriangle /> {error}
// //         </ErrorMessage>
// //       )}

// //       <MainGrid>
// //         {/* Left Column */}
// //         <div>
// //           {/* Top Stats */}
// //           <DashboardGrid>
// //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
// //               <StatLabel>Students</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
// //               <StatLabel>Teachers</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
// //               <StatLabel>Parents</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.staffs.start} bgEnd={STAT_COLORS.staffs.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.staffs.toLocaleString()}</StatNumber>
// //               <StatLabel>Staff</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.awards.start} bgEnd={STAT_COLORS.awards.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.awards.toLocaleString()}</StatNumber>
// //               <StatLabel>Awards</StatLabel>
// //             </StatCard>

// //             {/* <AttendanceOverview>
// //               <CardTitle>Today's Attendance</CardTitle>
// //               <ResponsiveContainer width="100%" height={240}>
// //                 <PieChart>
// //                   <Pie
// //                     data={[
// //                       { name: 'Present', value: loading ? 0 : animatedStats.attendanceRate },
// //                       { name: 'Absent', value: loading ? 100 : 100 - animatedStats.attendanceRate }
// //                     ]}
// //                     cx="50%"
// //                     cy="50%"
// //                     innerRadius={70}
// //                     outerRadius={110}
// //                     startAngle={90}
// //                     endAngle={-270}
// //                     dataKey="value"
// //                   >
// //                     <Cell fill="#22c55e" />
// //                     <Cell fill="#e2e8f0" />
// //                   </Pie>
// //                   <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
// //                     <tspan fontSize="3.2rem" fontWeight="bold" fill="#1e293b">
// //                       {loading ? "—" : Math.round(animatedStats.attendanceRate)}%
// //                     </tspan>
// //                     <tspan fontSize="1.1rem" dy="2em" fill="#64748b">Present</tspan>
// //                   </text>
// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </AttendanceOverview> */}
            

// //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// //               <StatNumber>
// //                 ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
// //               </StatNumber>
// //               <StatLabel>Pending Fees</StatLabel>
// //               {animatedStats.overdueFees > 0 && (
// //                 <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
// //                   ({animatedStats.overdueFees} overdue)
// //                 </span>
// //               )}
// //             </StatCard>
// //           </DashboardGrid>

// //           {/* Weekly Attendance Chart */}
// //           <ChartCard>
// //             <CardTitle>Weekly Attendance Trend</CardTitle>
// //             <ResponsiveContainer width="100%" height={300}>
// //               <BarChart data={loading ? [] : dashboardData.charts.weeklyAttendance} barGap={10}>
// //                 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
// //                 <XAxis dataKey="day" stroke="#64748b" />
// //                 <YAxis stroke="#64748b" />
// //                 <Tooltip />
// //                 <Bar dataKey="present" fill="#22c55e" name="Present" />
// //                 <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// //               </BarChart>
// //             </ResponsiveContainer>
// //           </ChartCard>
// //         </div>

// //         {/* Right Column */}
// //         <div>
// //           <AgendaCard>
// //             <CardTitle>Today's Agenda</CardTitle>
// //             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
// //               {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
// //             </div>
// //             {/* You can later fetch real agenda from backend */}
// //             <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
// //             <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
// //             <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
// //             <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
// //             <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
// //           </AgendaCard>

// //           <MessagesCard>
// //             <CardTitle>Recent Messages</CardTitle>
// //             {/* Static for now - can be fetched later */}
// //             <MessageItem>
// //               <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
// //               Parent-Teacher meeting scheduled for tomorrow
// //             </MessageItem>
// //             <MessageItem>
// //               <strong>Finance Office</strong> · Yesterday<br />
// //               New fee payment of ₵45,000 received
// //             </MessageItem>
// //           </MessagesCard>
// //         </div>
// //       </MainGrid>
// //     </Page>
// //   );
// // };

// // export default AdminDashboard;

// // // src/pages/Admin/AdminDashboard.jsx
// // import React, { useEffect, useState, useContext } from "react";
// // import styled from "styled-components";
// // import api from "../../api/api";
// // import { AuthContext } from "../Auth/AuthContext";
// // import {
// //   FaUsers, FaChalkboardTeacher, FaUserTie, FaCalendarCheck, FaSyncAlt,
// //   FaEnvelope,
// // } from "react-icons/fa";
// // import {
// //   BarChart, Bar, PieChart, Pie, Cell,
// //   XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";

// // // Count-up animation
// // const countUp = (start, end, duration, setter) => {
// //   if (start === end) return setter(end);
// //   let startTime = null;
// //   const animate = (timestamp) => {
// //     if (!startTime) startTime = timestamp;
// //     const progress = Math.min((timestamp - startTime) / duration, 1);
// //     setter(Math.floor(progress * (end - start) + start));
// //     if (progress < 1) requestAnimationFrame(animate);
// //   };
// //   requestAnimationFrame(animate);
// // };

// // // Colors for stat cards
// // const STAT_COLORS = {
// //   students: { start: "#a78bfa", end: "#7c3aed" },
// //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// //   parents: { start: "#34d399", end: "#059669" },
// //   attendance: { start: "#22c55e", end: "#15803d" },
// // };

// // // Styled Components
// // const Page = styled.div`
// //   padding: 2rem;
// //   background: ${p => p.theme.background};
// //   min-height: 100vh;
// //   color: ${p => p.theme.text};
// //   transition: all 0.3s;
// // `;

// // const Header = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   margin-bottom: 2.5rem;
// //   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
// //   p { color: #64748b; margin: 0.5rem 0 0; }
// // `;

// // const Controls = styled.div`
// //   display: flex;
// //   gap: 1.2rem;
// //   align-items: center;
// // `;

// // const RefreshBtn = styled.button`
// //   background: #3b82f6;
// //   color: white;
// //   border: none;
// //   padding: 0.8rem 1.5rem;
// //   border-radius: 12px;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.6rem;
// //   font-weight: 500;
// //   &:hover { background: #2563eb; }
// //   &:disabled { opacity: 0.7; cursor: not-allowed; }
// // `;

// // const MainGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 2fr 1fr;
// //   gap: 28px;
// // `;

// // const DashboardGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// //   gap: 24px;
// //   margin-bottom: 32px;
// // `;

// // const StatCard = styled.div`
// //   background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
// //   border-radius: 20px;
// //   padding: 1.8rem 2rem;
// //   color: white;
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: space-between;
// //   min-height: 160px;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// //   transition: transform 0.25s ease;

// //   &:hover {
// //     transform: translateY(-6px);
// //   }
// // `;

// // const StatNumber = styled.h3`
// //   font-size: 3.2rem;
// //   margin: 0;
// //   font-weight: 800;
// //   line-height: 1;
// // `;

// // const StatLabel = styled.p`
// //   font-size: 1.2rem;
// //   margin: 0.8rem 0 0;
// //   opacity: 0.95;
// //   font-weight: 500;
// // `;

// // const Card = styled.div`
// //   background: ${p => p.theme.cardBackground};
// //   border-radius: 20px;
// //   padding: 1.8rem;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // `;

// // const CardTitle = styled.h3`
// //   margin: 0 0 1.2rem;
// //   font-size: 1.4rem;
// //   font-weight: 600;
// //   color: ${p => p.theme.text};
// // `;

// // const AttendanceOverview = styled(Card)`
// //   text-align: center;
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: center;
// // `;

// // const AgendaCard = styled(Card)`
// //   background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
// //   color: #1e293b;
// // `;

// // const AgendaItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// // `;

// // const AgendaTime = styled.span`
// //   font-weight: 700;
// //   color: #3b82f6;
// //   margin-right: 1rem;
// //   min-width: 60px;
// //   display: inline-block;
// // `;

// // const MessagesCard = styled(Card)`
// //   background: #f0fdfa;
// //   margin-top: 24px;
// // `;

// // const MessageItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// //   strong { color: #0f766e; }
// // `;

// // const ChartCard = styled(Card)`
// //   h3 { margin-bottom: 1.2rem; }
// // `;

// // const ErrorMessage = styled.div`
// //   background: #fee2e2;
// //   color: #991b1b;
// //   padding: 1rem;
// //   border-radius: 12px;
// //   margin-bottom: 1.5rem;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.8rem;
// // `;

// // const AdminDashboard = () => {
// //   const { user } = useContext(AuthContext);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [dashboardData, setDashboardData] = useState({
// //     stats: {
// //       students: 0,
// //       teachers: 0,
// //       parents: 0,
// //       attendanceRate: 0,
// //       pendingFees: 0,
// //       overdueFees: 0,
// //     },
// //     charts: {
// //       weeklyAttendance: [],
// //     },
// //   });
// //   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);

// //   const CACHE_KEY = "admin_dashboard_cache";

// //   useEffect(() => {
// //     fetchDashboardData();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     setLoading(true);
// //     setError(null);
// //     try {
// //       const cached = localStorage.getItem(CACHE_KEY);
// //       if (cached) {
// //         const parsed = JSON.parse(cached);
// //         setDashboardData(parsed);
// //         animateStats(parsed.stats);
// //       }

// //       const res = await api.get("/api/dashboard/admin-summary");
// //       const data = res.data;

// //       setDashboardData(data);
// //       animateStats(data.stats);
// //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// //     } catch (err) {
// //       console.error("Dashboard fetch error:", err);
// //       setError("Failed to load dashboard data. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const animateStats = (stats) => {
// //     Object.keys(stats).forEach(key => {
// //       countUp(0, stats[key], 1800, v => {
// //         setAnimatedStats(prev => ({ ...prev, [key]: v }));
// //       });
// //     });
// //   };

// //   return (
// //     <Page>
// //       <Header>
// //         <div>
// //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// //           <p>School overview • {new Date().toDateString()}</p>
// //         </div>
// //         <Controls>
// //           <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
// //             <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
// //           </RefreshBtn>
// //         </Controls>
// //       </Header>

// //       {error && (
// //         <ErrorMessage>
// //           <FaExclamationTriangle /> {error}
// //         </ErrorMessage>
// //       )}

// //       <MainGrid>
// //         {/* Left Column */}
// //         <div>
// //           {/* Top Stats */}
// //           <DashboardGrid>
// //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
// //               <StatLabel>Students</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
// //               <StatLabel>Teachers</StatLabel>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// //               <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
// //               <StatLabel>Parents</StatLabel>
// //             </StatCard>

// //             <AttendanceOverview>
// //               <CardTitle>Today's Attendance</CardTitle>
// //               <ResponsiveContainer width="100%" height={240}>
// //                 <PieChart>
// //                   <Pie
// //                     data={
// //                       loading
// //                         ? []
// //                         : [
// //                             { name: 'Present', value: animatedStats.attendanceRate },
// //                             { name: 'Absent', value: 100 - animatedStats.attendanceRate }
// //                           ]
// //                     }
// //                     cx="50%"
// //                     cy="50%"
// //                     innerRadius={70}
// //                     outerRadius={110}
// //                     startAngle={90}
// //                     endAngle={-270}
// //                     dataKey="value"
// //                     label={false}
// //                     labelLine={false}
// //                     paddingAngle={0}
// //                   >
// //                     <Cell fill="#22c55e" />
// //                     <Cell fill="#e2e8f0" />
// //                   </Pie>
// //                   <text
// //                     x="50%"
// //                     y="50%"
// //                     textAnchor="middle"
// //                     dominantBaseline="middle"
// //                   >
// //                     <tspan
// //                       fontSize="3.2rem"
// //                       fontWeight="bold"
// //                       fill="#1e293b"
// //                     >
// //                       {loading ? "—" : `${Math.round(animatedStats.attendanceRate)}%`}
// //                     </tspan>
// //                     <tspan
// //                       fontSize="1.1rem"
// //                       dy="2.2em"
// //                       fill="#64748b"
// //                     >
// //                       Present
// //                     </tspan>
// //                   </text>
// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </AttendanceOverview>

// //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// //               <StatNumber>
// //                 ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
// //               </StatNumber>
// //               <StatLabel>Pending Fees</StatLabel>
// //               {animatedStats.overdueFees > 0 && (
// //                 <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
// //                   ({animatedStats.overdueFees} overdue)
// //                 </span>
// //               )}
// //             </StatCard>
// //           </DashboardGrid>

// //           {/* Weekly Attendance Chart */}
// //           <ChartCard>
// //             <CardTitle>Weekly Attendance Trend</CardTitle>
// //             <ResponsiveContainer width="100%" height={300}>
// //               <BarChart data={loading ? [] : dashboardData.charts.weeklyAttendance} barGap={10}>
// //                 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
// //                 <XAxis dataKey="day" stroke="#64748b" />
// //                 <YAxis stroke="#64748b" />
// //                 <Tooltip />
// //                 <Bar dataKey="present" fill="#22c55e" name="Present" />
// //                 <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// //               </BarChart>
// //             </ResponsiveContainer>
// //           </ChartCard>
// //         </div>

// //         {/* Right Column */}
// //         <div>
// //           <AgendaCard>
// //             <CardTitle>Today's Agenda</CardTitle>
// //             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
// //               {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
// //             </div>
// //             <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
// //             <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
// //             <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
// //             <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
// //             <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
// //           </AgendaCard>

// //           <MessagesCard>
// //             <CardTitle>Recent Messages</CardTitle>
// //             <MessageItem>
// //               <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
// //               Parent-Teacher meeting scheduled for tomorrow
// //             </MessageItem>
// //             <MessageItem>
// //               <strong>Finance Office</strong> · Yesterday<br />
// //               New fee payment of ₵45,000 received
// //             </MessageItem>
// //           </MessagesCard>
// //         </div>
// //       </MainGrid>
// //     </Page>
// //   );
// // };

// // export default AdminDashboard;

// // // src/pages/Admin/AdminDashboard.jsx
// // import React, { useEffect, useState, useContext } from "react";
// // import styled from "styled-components";
// // import api from "../../api/api";
// // import { AuthContext } from "../Auth/AuthContext";
// // import {
// //   FaUsers, FaChalkboardTeacher, FaUserTie, FaCalendarCheck, FaSyncAlt,
// //   FaEnvelope,
// // } from "react-icons/fa";
// // import {
// //   BarChart, Bar, PieChart, Pie, Cell,
// //   XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";

// // // Count-up animation
// // const countUp = (start, end, duration, setter) => {
// //   if (start === end) return setter(end);
// //   let startTime = null;
// //   const animate = (timestamp) => {
// //     if (!startTime) startTime = timestamp;
// //     const progress = Math.min((timestamp - startTime) / duration, 1);
// //     setter(Math.floor(progress * (end - start) + start));
// //     if (progress < 1) requestAnimationFrame(animate);
// //   };
// //   requestAnimationFrame(animate);
// // };

// // // Colors for stat cards
// // const STAT_COLORS = {
// //   students: { start: "#a78bfa", end: "#7c3aed" },
// //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// //   parents: { start: "#34d399", end: "#059669" },
// //   attendance: { start: "#22c55e", end: "#15803d" },
// // };

// // // Styled Components
// // const Page = styled.div`
// //   padding: 2rem;
// //   background: ${p => p.theme.background || '#f8fafc'};
// //   min-height: 100vh;
// //   color: ${p => p.theme.text || '#1e293b'};
// // `;

// // const Header = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   margin-bottom: 2.5rem;
// //   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
// //   p { color: #64748b; margin: 0.5rem 0 0; }
// // `;

// // const Controls = styled.div`
// //   display: flex;
// //   gap: 1.2rem;
// //   align-items: center;
// // `;

// // const RefreshBtn = styled.button`
// //   background: #3b82f6;
// //   color: white;
// //   border: none;
// //   padding: 0.8rem 1.5rem;
// //   border-radius: 12px;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.6rem;
// //   font-weight: 500;
// //   &:hover { background: #2563eb; }
// //   &:disabled { opacity: 0.7; cursor: not-allowed; }
// // `;

// // const MainGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 2fr 1fr;
// //   gap: 28px;
// // `;

// // const DashboardGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// //   gap: 24px;
// //   margin-bottom: 32px;
// // `;

// // const StatCard = styled.div`
// //   background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
// //   border-radius: 20px;
// //   padding: 1.8rem 2rem;
// //   color: white;
// //   position: relative;
// //   overflow: hidden;
// //   min-height: 160px;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// //   transition: transform 0.25s ease;

// //   &:hover {
// //     transform: translateY(-6px);
// //   }

// //   &::before {
// //     content: "";
// //     position: absolute;
// //     inset: 0;
// //     background: rgba(255, 255, 255, 0.25); /* Semi-transparent white overlay for readability */
// //     backdrop-filter: blur(2px);
// //     z-index: 1;
// //   }
// // `;

// // const StatContent = styled.div`
// //   position: relative;
// //   z-index: 2;
// // `;

// // const StatNumber = styled.h3`
// //   font-size: 3.2rem;
// //   margin: 0;
// //   font-weight: 800;
// //   line-height: 1;
// //   color: white;
// //   text-shadow: 0 2px 8px rgba(0,0,0,0.4);
// // `;

// // const StatLabel = styled.p`
// //   font-size: 1.2rem;
// //   margin: 0.8rem 0 0;
// //   opacity: 0.95;
// //   font-weight: 500;
// // `;

// // const Card = styled.div`
// //   background: ${p => p.theme.cardBackground || 'white'};
// //   border-radius: 20px;
// //   padding: 1.8rem;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // `;

// // const ChartCard = styled(Card)`
// //   h3 { margin-bottom: 1.2rem; }
// // `;

// // const CardTitle = styled.h3`
// //   margin: 0 0 1.2rem;
// //   font-size: 1.4rem;
// //   font-weight: 600;
// //   color: ${p => p.theme.text || '#1e293b'};
// // `;

// // const AttendanceOverview = styled(Card)`
// //   text-align: center;
// //   display: flex;
// //   flex-direction: column;
// //   justify-content: center;
// //   min-height: 260px;
// // `;

// // const NoDataText = styled.p`
// //   font-size: 1.2rem;
// //   color: #64748b;
// //   margin-top: 1rem;
// // `;

// // const AgendaCard = styled(Card)`
// //   background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
// //   color: #1e293b;
// // `;

// // const AgendaItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// // `;

// // const AgendaTime = styled.span`
// //   font-weight: 700;
// //   color: #3b82f6;
// //   margin-right: 1rem;
// //   min-width: 60px;
// //   display: inline-block;
// // `;

// // const MessagesCard = styled(Card)`
// //   background: #f0fdfa;
// //   margin-top: 24px;
// // `;

// // const MessageItem = styled.div`
// //   padding: 1rem 0;
// //   border-bottom: 1px solid rgba(0,0,0,0.1);
// //   &:last-child { border-bottom: none; }
// //   strong { color: #0f766e; }
// // `;

// // const ErrorMessage = styled.div`
// //   background: #fee2e2;
// //   color: #991b1b;
// //   padding: 1rem;
// //   border-radius: 12px;
// //   margin-bottom: 1.5rem;
// //   display: flex;
// //   align-items: center;
// //   gap: 0.8rem;
// // `;

// // const AdminDashboard = () => {
// //   const { user } = useContext(AuthContext);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [dashboardData, setDashboardData] = useState({
// //     stats: {
// //       students: 0,
// //       teachers: 0,
// //       parents: 0,
// //       attendanceRate: 0,
// //       pendingFees: 0,
// //       overdueFees: 0,
// //     },
// //     charts: {
// //       weeklyAttendance: [],
// //     },
// //   });
// //   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);

// //   const CACHE_KEY = "admin_dashboard_cache";

// //   useEffect(() => {
// //     fetchDashboardData();
// //   }, []);

// //   const fetchDashboardData = async () => {
// //     setLoading(true);
// //     setError(null);
// //     try {
// //       const cached = localStorage.getItem(CACHE_KEY);
// //       if (cached) {
// //         const parsed = JSON.parse(cached);
// //         setDashboardData(parsed);
// //         animateStats(parsed.stats);
// //       }

// //       const res = await api.get("/api/dashboard/admin-summary");
// //       const data = res.data;

// //       setDashboardData(data);
// //       animateStats(data.stats);
// //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// //     } catch (err) {
// //       console.error("Dashboard fetch error:", err);
// //       setError("Failed to load dashboard data.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const animateStats = (stats) => {
// //     Object.keys(stats).forEach(key => {
// //       countUp(0, stats[key], 1800, v => {
// //         setAnimatedStats(prev => ({ ...prev, [key]: v }));
// //       });
// //     });
// //   };

// //   return (
// //     <Page>
// //       <Header>
// //         <div>
// //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// //           <p>School overview • {new Date().toDateString()}</p>
// //         </div>
// //         <Controls>
// //           <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
// //             <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
// //           </RefreshBtn>
// //         </Controls>
// //       </Header>

// //       {error && (
// //         <ErrorMessage>
// //           <FaExclamationTriangle /> {error}
// //         </ErrorMessage>
// //       )}

// //       <MainGrid>
// //         <div>
// //           <DashboardGrid>
// //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// //               <StatContent>
// //                 <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
// //                 <StatLabel>Students</StatLabel>
// //               </StatContent>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// //               <StatContent>
// //                 <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
// //                 <StatLabel>Teachers</StatLabel>
// //               </StatContent>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// //               <StatContent>
// //                 <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
// //                 <StatLabel>Parents</StatLabel>
// //               </StatContent>
// //             </StatCard>

// //             {/* <AttendanceOverview>
// //               <CardTitle>
// //     Attendance Overview
// //     {dashboardData.meta?.latestAttendanceDate && (
// //       <span style={{ fontSize: '0.9rem', color: '#64748b', marginLeft: '0.5rem' }}>
// //         (Latest: {new Date(dashboardData.meta.latestAttendanceDate).toLocaleDateString()})
// //       </span>
// //     )}
// //   </CardTitle>
// //               {loading ? (
// //                 <NoDataText>Loading...</NoDataText>
// //               ) : animatedStats.attendanceRate > 0 ? (
// //                 <ResponsiveContainer width="100%" height={220}>
// //                   <PieChart>
// //                     <Pie
// //                       data={[
// //                         { name: 'Present', value: animatedStats.attendanceRate },
// //                         { name: 'Absent', value: 100 - animatedStats.attendanceRate }
// //                       ]}
// //                       cx="50%"
// //                       cy="50%"
// //                       innerRadius={70}
// //                       outerRadius={100}
// //                       startAngle={90}
// //                       endAngle={-270}
// //                       dataKey="value"
// //                       label={false}
// //                       labelLine={false}
// //                       paddingAngle={0}
// //                     >
// //                       <Cell fill="#22c55e" />
// //                       <Cell fill="#e2e8f0" />
// //                     </Pie>
// //                     <text
// //                       x="50%"
// //                       y="50%"
// //                       textAnchor="middle"
// //                       dominantBaseline="middle"
// //                     >
// //                       <tspan fontSize="3rem" fontWeight="bold" fill="#1e293b">
// //                         {Math.round(animatedStats.attendanceRate)}%
// //                       </tspan>
// //                       <tspan fontSize="1.1rem" dy="2em" fill="#64748b">
// //                         Present
// //                       </tspan>
// //                     </text>
// //                   </PieChart>
// //                 </ResponsiveContainer>
// //               ) : (
// //                 <NoDataText>No attendance recorded yet</NoDataText>
// //               )}
// //             </AttendanceOverview> */}

// // {/* 
// //              <AttendanceOverview>
// //               <CardTitle>
// //                 Attendance Overview
// //                 {dashboardData.meta?.latestAttendanceDate && (
// //                   <span style={{ fontSize: '0.9rem', color:'#64748b', marginLeft:'0.5rem' }}>
// //                     (Latest: {new Date(dashboardData.meta.latestAttendanceDate).toLocaleDateString()})
// //                   </span>
// //                 )}
// //               </CardTitle>
// //               {loading ? (
// //                 <NoDataText>Loading...</NoDataText>
// //               ) : animatedStats.attendanceRate > 0 ? (
// //                 <ResponsiveContainer width="100%" height={220}>
// //                   <PieChart>
// //                     <Pie
// //                       data={[
// //                         { name: 'Present', value: animatedStats.attendanceRate },
// //                         { name: 'Absent', value: 100 - animatedStats.attendanceRate }
// //                       ]}
// //                       cx="50%"
// //                       cy="50%"
// //                       innerRadius={70}
// //                       outerRadius={100}
// //                       startAngle={90}
// //                       endAngle={-270}
// //                       dataKey="value"
// //                       label={false}
// //                     >
// //                       <Cell fill="#22c55e" />
// //                       <Cell fill="#e2e8f0" />
// //                     </Pie>
// //                     <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
// //                       <tspan fontSize="3rem" fontWeight="bold" fill="#1e293b">
// //                         {Math.round(animatedStats.attendanceRate)}%
// //                       </tspan>
// //                       <tspan fontSize="1.1rem" dy="2em" fill="#64748b">Present</tspan>
// //                     </text>
// //                   </PieChart>
// //                 </ResponsiveContainer>
// //               ) : (
// //                 <NoDataText>No attendance recorded yet</NoDataText>
// //               )}
// //             </AttendanceOverview> */}

// // <AttendanceOverview>
// //   <CardTitle>
// //     Attendance Overview
// //     {dashboardData.meta?.latestAttendanceDate && (
// //       <span style={{ fontSize: '0.9rem', color: '#64748b', marginLeft: '0.5rem' }}>
// //         (Latest: {new Date(dashboardData.meta.latestAttendanceDate).toLocaleDateString()})
// //       </span>
// //     )}
// //   </CardTitle>
// //   {loading ? (
// //     <NoDataText>Loading...</NoDataText>
// //   ) : animatedStats.attendanceRate > 0 ? (
// //     <ResponsiveContainer width="100%" height={220}>
// //       <PieChart>
// //         <Pie
// //           data={[
// //             { name: 'Present', value: animatedStats.attendanceRate },
// //             { name: 'Absent', value: 100 - animatedStats.attendanceRate }
// //           ]}
// //           cx="50%"
// //           cy="50%"
// //           innerRadius={70}
// //           outerRadius={100}
// //           startAngle={90}
// //           endAngle={-270}
// //           dataKey="value"
// //           label={false}
// //           labelLine={false}
// //           paddingAngle={0}
// //         >
// //           <Cell fill="#22c55e" />
// //           <Cell fill="#e2e8f0" />
// //         </Pie>
// //         <text
// //           x="50%"
// //           y="50%"
// //           textAnchor="middle"
// //           dominantBaseline="middle"
// //         >
// //           <tspan fontSize="3rem" fontWeight="bold" fill="#1e293b">
// //             {Math.round(animatedStats.attendanceRate)}%
// //           </tspan>
// //           <tspan fontSize="1.1rem" dy="2em" fill="#64748b">
// //             Present
// //           </tspan>
// //         </text>
// //       </PieChart>
// //     </ResponsiveContainer>
// //   ) : (
// //     <NoDataText>No attendance records found</NoDataText>
// //   )}
// // </AttendanceOverview>




// //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// //               <StatContent>
// //                 <StatNumber>
// //                   ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
// //                 </StatNumber>
// //                 <StatLabel>Pending Fees</StatLabel>
// //                 {animatedStats.overdueFees > 0 && (
// //                   <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
// //                     ({animatedStats.overdueFees} overdue)
// //                   </span>
// //                 )}
// //               </StatContent>
// //             </StatCard>
// //           </DashboardGrid>

// //           {/* Weekly Attendance Chart */}
// //           <ChartCard>
// //             <CardTitle>Weekly Attendance Trend</CardTitle>
// //             <ResponsiveContainer width="100%" height={300}>
// //               <BarChart data={loading ? [] : dashboardData.charts.weeklyAttendance} barGap={10}>
// //                 <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
// //                 <XAxis dataKey="day" stroke="#64748b" />
// //                 <YAxis stroke="#64748b" />
// //                 <Tooltip />
// //                 <Bar dataKey="present" fill="#22c55e" name="Present" />
// //                 <Bar dataKey="absent" fill="#ef4444" name="Absent" />
// //               </BarChart>
// //             </ResponsiveContainer>
// //           </ChartCard>
// //         </div>

// //         {/* Right Column */}
// //         <div>
// //           <AgendaCard>
// //             <CardTitle>Today's Agenda</CardTitle>
// //             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
// //               {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
// //             </div>
// //             <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
// //             <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
// //             <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
// //             <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
// //             <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
// //           </AgendaCard>

// //           <MessagesCard>
// //             <CardTitle>Recent Messages</CardTitle>
// //             <MessageItem>
// //               <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
// //               Parent-Teacher meeting scheduled for tomorrow
// //             </MessageItem>
// //             <MessageItem>
// //               <strong>Finance Office</strong> · Yesterday<br />
// //               New fee payment of ₵45,000 received
// //             </MessageItem>
// //           </MessagesCard>
// //         </div>
// //       </MainGrid>
// //     </Page>
// //   );
// // };

// // export default AdminDashboard;





// // src/pages/Admin/AdminDashboard.jsx
// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// // import {
// //   FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaEnvelope,
// // } from "react-icons/fa";

// import {
//   FaUsers,
//   FaChalkboardTeacher,
//   FaUserTie,
//   FaSyncAlt,
//   FaEnvelope,
//   FaExclamationTriangle, // <-- This fixes the error
// } from "react-icons/fa";

// import {
//   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// } from "recharts";

// // Count-up animation
// const countUp = (start, end, duration, setter) => {
//   if (start === end) return setter(end);
//   let startTime = null;
//   const animate = (timestamp) => {
//     if (!startTime) startTime = timestamp;
//     const progress = Math.min((timestamp - startTime) / duration, 1);
//     setter(Math.floor(progress * (end - start) + start));
//     if (progress < 1) requestAnimationFrame(animate);
//   };
//   requestAnimationFrame(animate);
// };

// // Colors for stat cards
// const STAT_COLORS = {
//   students: { start: "#a78bfa", end: "#7c3aed" },
//   teachers: { start: "#60a5fa", end: "#3b82f6" },
//   parents: { start: "#34d399", end: "#059669" },
// };

// // Styled Components
// const Page = styled.div`
//   padding: 2rem;
//   background: #f8fafc;
//   min-height: 100vh;
//   color: #1e293b;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 2.5rem;
//   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
//   p { color: #64748b; margin: 0.5rem 0 0; }
// `;

// const Controls = styled.div`
//   display: flex;
//   gap: 1.2rem;
//   align-items: center;
// `;

// const RefreshBtn = styled.button`
//   background: #3b82f6;
//   color: white;
//   border: none;
//   padding: 0.8rem 1.5rem;
//   border-radius: 12px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 0.6rem;
//   font-weight: 500;
//   &:hover { background: #2563eb; }
//   &:disabled { opacity: 0.7; cursor: not-allowed; }
// `;

// const SelectContainer = styled.div`
//   margin-bottom: 1rem;
//   display: flex;
//   flex-direction: column;
//   gap: 0.5rem;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #e2e8f0;
//   font-size: 1rem;
//   max-width: 200px;
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 2fr 1fr;
//   gap: 28px;
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//   gap: 24px;
//   margin-bottom: 32px;
// `;

// const StatCard = styled.div`
//   background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
//   border-radius: 20px;
//   padding: 1.8rem 2rem;
//   color: white;
//   position: relative;
//   overflow: hidden;
//   min-height: 160px;
//   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
//   transition: transform 0.25s ease;

//   &:hover {
//     transform: translateY(-6px);
//   }

//   &::before {
//     content: "";
//     position: absolute;
//     inset: 0;
//     background: rgba(255, 255, 255, 0.25);
//     backdrop-filter: blur(2px);
//     z-index: 1;
//   }
// `;

// const StatContent = styled.div`
//   position: relative;
//   z-index: 2;
// `;

// const StatNumber = styled.h3`
//   font-size: 3.2rem;
//   margin: 0;
//   font-weight: 800;
//   line-height: 1;
//   color: white;
//   text-shadow: 0 2px 8px rgba(0,0,0,0.4);
// `;

// const StatLabel = styled.p`
//   font-size: 1.2rem;
//   margin: 0.8rem 0 0;
//   opacity: 0.95;
//   font-weight: 500;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 20px;
//   padding: 1.8rem;
//   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// `;

// const ChartCard = styled(Card)`
//   h3 { margin-bottom: 1.2rem; }
// `;

// const CardTitle = styled.h3`
//   margin: 0 0 1.2rem;
//   font-size: 1.4rem;
//   font-weight: 600;
//   color: #1e293b;
// `;

// const ErrorMessage = styled.div`
//   background: #fee2e2;
//   color: #991b1b;
//   padding: 1rem;
//   border-radius: 12px;
//   margin-bottom: 1.5rem;
//   display: flex;
//   align-items: center;
//   gap: 0.8rem;
// `;

// const AgendaCard = styled(Card)`
//   background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
//   color: #1e293b;
// `;

// const AgendaItem = styled.div`
//   padding: 1rem 0;
//   border-bottom: 1px solid rgba(0,0,0,0.1);
//   &:last-child { border-bottom: none; }
// `;

// const AgendaTime = styled.span`
//   font-weight: 700;
//   color: #3b82f6;
//   margin-right: 1rem;
//   min-width: 60px;
//   display: inline-block;
// `;

// const MessagesCard = styled(Card)`
//   background: #f0fdfa;
//   margin-top: 24px;
// `;

// const MessageItem = styled.div`
//   padding: 1rem 0;
//   border-bottom: 1px solid rgba(0,0,0,0.1);
//   &:last-child { border-bottom: none; }
//   strong { color: #0f766e; }
// `;

// const AdminDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [dashboardData, setDashboardData] = useState({
//     stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
//     charts: { monthlyAttendanceTrend: [] },
//   });
//   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);
//   const [selectedMonth, setSelectedMonth] = useState("all"); // Default: show all months

//   const CACHE_KEY = "admin_dashboard_cache";

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const cached = localStorage.getItem(CACHE_KEY);
//       if (cached) {
//         const parsed = JSON.parse(cached);
//         setDashboardData(parsed);
//         animateStats(parsed.stats);
//       }

//       const res = await api.get("/api/dashboard/admin-summary");
//       const data = res.data;
//       setDashboardData(data);
//       animateStats(data.stats);
//       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
//     } catch (err) {
//       console.error("Dashboard fetch error:", err);
//       setError("Failed to load dashboard data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const animateStats = (stats) => {
//     Object.keys(stats).forEach(key => {
//       countUp(0, stats[key], 1800, v => {
//         setAnimatedStats(prev => ({ ...prev, [key]: v }));
//       });
//     });
//   };

//   // Filter monthly data based on selected month
//   const filteredMonthlyData = selectedMonth === "all"
//     ? dashboardData.charts.monthlyAttendanceTrend
//     : dashboardData.charts.monthlyAttendanceTrend.filter(item => item.month === selectedMonth);

//   // Extract unique months for dropdown
//   const availableMonths = ["all", ...new Set(dashboardData.charts.monthlyAttendanceTrend.map(item => item.month))];

//   return (
//     <Page>
//       <Header>
//         <div>
//           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
//           <p>School overview • {new Date().toDateString()}</p>
//         </div>
//         <Controls>
//           <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
//             <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
//           </RefreshBtn>
//         </Controls>
//       </Header>

//       {error && (
//         <ErrorMessage>
//           <FaExclamationTriangle /> {error}
//         </ErrorMessage>
//       )}

//       <MainGrid>
//         {/* Left Column */}
//         <div>
//           {/* Top Stats */}
//           <DashboardGrid>
//             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
//               <StatContent>
//                 <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
//                 <StatLabel>Students</StatLabel>
//               </StatContent>
//             </StatCard>

//             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
//               <StatContent>
//                 <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
//                 <StatLabel>Teachers</StatLabel>
//               </StatContent>
//             </StatCard>

//             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
//               <StatContent>
//                 <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
//                 <StatLabel>Parents</StatLabel>
//               </StatContent>
//             </StatCard>

//             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
//               <StatContent>
//                 <StatNumber>
//                   ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
//                 </StatNumber>
//                 <StatLabel>Pending Fees</StatLabel>
//                 {animatedStats.overdueFees > 0 && (
//                   <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
//                     ({animatedStats.overdueFees} overdue)
//                   </span>
//                 )}
//               </StatContent>
//             </StatCard>
//           </DashboardGrid>

//           {/* Monthly Attendance Trend */}
//           <ChartCard>
//             <CardTitle>Monthly Attendance Rate Trend</CardTitle>
//             <SelectContainer>
//               <label htmlFor="month-select">Select Month:</label>
//               <Select
//                 id="month-select"
//                 value={selectedMonth}
//                 onChange={(e) => setSelectedMonth(e.target.value)}
//               >
//                 {availableMonths.map(month => (
//                   <option key={month} value={month}>
//                     {month === "all" ? "All Months" : month}
//                   </option>
//                 ))}
//               </Select>
//             </SelectContainer>
//             {loading ? (
//               <p>Loading...</p>
//             ) : filteredMonthlyData.length > 0 ? (
//               <ResponsiveContainer width="100%" height={300}>
//                 <LineChart data={filteredMonthlyData}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="month" />
//                   <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
//                   <Tooltip formatter={(value) => `${value}%`} />
//                   <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} name="Attendance Rate" />
//                 </LineChart>
//               </ResponsiveContainer>
//             ) : (
//               <p>No attendance data available yet. Record attendance to see trends.</p>
//             )}
//           </ChartCard>

//           {/* Weekly Attendance Trend */}
//           <ChartCard style={{ marginTop: "2rem" }}>
//             <CardTitle>Weekly Attendance Rate Trend (Last 7 Days)</CardTitle>
//             {loading ? (
//               <p>Loading...</p>
//             ) : dashboardData.charts.weeklyAttendanceTrend?.length > 0 ? (
//               <ResponsiveContainer width="100%" height={300}>
//                 <LineChart data={dashboardData.charts.weeklyAttendanceTrend}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="day" />
//                   <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
//                   <Tooltip formatter={(value) => `${value}%`} />
//                   <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} name="Attendance Rate" />
//                 </LineChart>
//               </ResponsiveContainer>
//             ) : (
//               <p>No weekly data available yet.</p>
//             )}
//           </ChartCard>
//         </div>

//         {/* Right Column */}
//         <div>
//           <AgendaCard>
//             <CardTitle>Today's Agenda</CardTitle>
//             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
//               {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
//             </div>
//             <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
//             <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
//             <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
//             <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
//             <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
//           </AgendaCard>

//           <MessagesCard>
//             <CardTitle>Recent Messages</CardTitle>
//             <MessageItem>
//               <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
//               Parent-Teacher meeting scheduled for tomorrow
//             </MessageItem>
//             <MessageItem>
//               <strong>Finance Office</strong> · Yesterday<br />
//               New fee payment of ₵45,000 received
//             </MessageItem>
//           </MessagesCard>
//         </div>
//       </MainGrid>
//     </Page>
//   );
// };

// export default AdminDashboard;



// src/pages/Admin/AdminDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import {
  FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaEnvelope, FaExclamationTriangle,
} from "react-icons/fa";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

// Count-up animation
const countUp = (start, end, duration, setter) => {
  if (start === end) return setter(end);
  let startTime = null;
  const animate = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    setter(Math.floor(progress * (end - start) + start));
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
};

// Colors for stat cards
const STAT_COLORS = {
  students: { start: "#a78bfa", end: "#7c3aed" },
  teachers: { start: "#60a5fa", end: "#3b82f6" },
  parents: { start: "#34d399", end: "#059669" },
};

// Styled Components
const Page = styled.div`
  padding: 2rem;
  background: #f8fafc;
  min-height: 100vh;
  color: #1e293b;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
  p { color: #64748b; margin: 0.5rem 0 0; }
`;

const Controls = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
`;

const RefreshBtn = styled.button`
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 500;
  &:hover { background: #2563eb; }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const SelectContainer = styled.div`
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Select = styled.select`
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 1rem;
  max-width: 200px;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 28px;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
  border-radius: 20px;
  padding: 1.8rem 2rem;
  color: white;
  position: relative;
  overflow: hidden;
  min-height: 160px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-6px);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(2px);
    z-index: 1;
  }
`;

const StatContent = styled.div`
  position: relative;
  z-index: 2;
`;

const StatNumber = styled.h3`
  font-size: 3.2rem;
  margin: 0;
  font-weight: 800;
  line-height: 1;
  color: white;
  text-shadow: 0 2px 8px rgba(0,0,0,0.4);
`;

const StatLabel = styled.p`
  font-size: 1.2rem;
  margin: 0.8rem 0 0;
  opacity: 0.95;
  font-weight: 500;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 1.8rem;
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
`;

const ChartCard = styled(Card)`
  h3 { margin-bottom: 1.2rem; }
`;

const CardTitle = styled.h3`
  margin: 0 0 1.2rem;
  font-size: 1.4rem;
  font-weight: 600;
  color: #1e293b;
`;

const ErrorMessage = styled.div`
  background: #fee2e2;
  color: #991b1b;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const AgendaCard = styled(Card)`
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
  color: #1e293b;
`;

const AgendaItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:last-child { border-bottom: none; }
`;

const AgendaTime = styled.span`
  font-weight: 700;
  color: #3b82f6;
  margin-right: 1rem;
  min-width: 60px;
  display: inline-block;
`;

const MessagesCard = styled(Card)`
  background: #f0fdfa;
  margin-top: 24px;
`;

const MessageItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:last-child { border-bottom: none; }
  strong { color: #0f766e; }
`;

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
    charts: { monthlyAttendanceTrend: [] },
  });
  const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);
  const [selectedMonth, setSelectedMonth] = useState("all");

  const CACHE_KEY = "admin_dashboard_cache";

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        setDashboardData(parsed);
        animateStats(parsed.stats);
      }

      const res = await api.get("/api/dashboard/admin-summary");
      const data = res.data;
      setDashboardData(data);
      animateStats(data.stats);
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const animateStats = (stats) => {
    Object.keys(stats).forEach(key => {
      countUp(0, stats[key], 1800, v => {
        setAnimatedStats(prev => ({ ...prev, [key]: v }));
      });
    });
  };

  // Safe access to monthly trend data
  const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];

  // Available months (always include "all")
  const availableMonths = ["all", ...new Set(monthlyTrend.map(item => item.month))];

  // Filtered data based on selected month
  const filteredMonthlyData = selectedMonth === "all"
    ? monthlyTrend
    : monthlyTrend.filter(item => item.month === selectedMonth);

  return (
    <Page>
      <Header>
        <div>
          <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
          <p>School overview • {new Date().toDateString()}</p>
        </div>
        <Controls>
          <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
            <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
          </RefreshBtn>
        </Controls>
      </Header>

      {error && (
        <ErrorMessage>
          <FaExclamationTriangle /> {error}
        </ErrorMessage>
      )}

      <MainGrid>
        {/* Left Column */}
        <div>
          {/* Top Stats */}
          <DashboardGrid>
            <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
                <StatLabel>Students</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
                <StatLabel>Teachers</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
                <StatLabel>Parents</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
              <StatContent>
                <StatNumber>
                  ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
                </StatNumber>
                <StatLabel>Pending Fees</StatLabel>
                {animatedStats.overdueFees > 0 && (
                  <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                    ({animatedStats.overdueFees} overdue)
                  </span>
                )}
              </StatContent>
            </StatCard>
          </DashboardGrid>

          {/* Monthly Attendance Trend */}
          {/* <ChartCard>
            <CardTitle>Monthly Attendance Rate Trend</CardTitle>
            <SelectContainer>
              <label htmlFor="month-select">Select Month:</label>
              <Select
                id="month-select"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                {availableMonths.map(month => (
                  <option key={month} value={month}>
                    {month === "all" ? "All Months" : month}
                  </option>
                ))}
              </Select>
            </SelectContainer>
            {loading ? (
              <p>Loading...</p>
            ) : filteredMonthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={filteredMonthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} name="Attendance Rate" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No attendance data available yet. Record attendance to see trends.</p>
            )}
          </ChartCard> */}
          <ChartCard>
  <CardTitle>Monthly Attendance Rate Trend</CardTitle>
  <SelectContainer>
    <label htmlFor="month-select">Select Month:</label>
    <Select
      id="month-select"
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
    >
      {availableMonths.map(month => (
        <option key={month} value={month}>
          {month === "all" ? "All Months" : month}
        </option>
      ))}
    </Select>
  </SelectContainer>
  {loading ? (
    <p>Loading...</p>
  ) : filteredMonthlyData.length > 0 ? (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={filteredMonthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
        <Tooltip formatter={(value) => `${value}%`} />
        <Line 
          type="monotone" 
          dataKey="rate" 
          stroke="#3b82f6" 
          strokeWidth={3} 
          name="Attendance Rate (Present + Late)" 
          dot={{ r: 4 }} 
        />
        <Line 
          type="monotone" 
          dataKey="absent_rate" 
          stroke="#ef4444" 
          strokeWidth={3} 
          name="Absent Rate" 
          dot={{ r: 4 }} 
        />
      </LineChart>
    </ResponsiveContainer>
  ) : (
    <p>No attendance data available yet. Record attendance to see trends.</p>
  )}
</ChartCard>
        </div>

        {/* Right Column */}
        <div>
          <AgendaCard>
            <CardTitle>Today's Agenda</CardTitle>
            <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
            <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
            <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
            <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
            <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
            <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
          </AgendaCard>

          <MessagesCard>
            <CardTitle>Recent Messages</CardTitle>
            <MessageItem>
              <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
              Parent-Teacher meeting scheduled for tomorrow
            </MessageItem>
            <MessageItem>
              <strong>Finance Office</strong> · Yesterday<br />
              New fee payment of ₵45,000 received
            </MessageItem>
          </MessagesCard>
        </div>
      </MainGrid>
    </Page>
  );
};

export default AdminDashboard;