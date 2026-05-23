


// // // // src/pages/Admin/AdminDashboard.jsx
// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled from "styled-components";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import {
// // //   FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaEnvelope, FaExclamationTriangle,
// // // } from "react-icons/fa";
// // // import {
// // //   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // // } from "recharts";

// // // // Count-up animation
// // // const countUp = (start, end, duration, setter) => {
// // //   if (start === end) return setter(end);
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };

// // // // Colors for stat cards
// // // const STAT_COLORS = {
// // //   students: { start: "#a78bfa", end: "#7c3aed" },
// // //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// // //   parents: { start: "#34d399", end: "#059669" },
// // // };

// // // // Styled Components
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: #f8fafc;
// // //   min-height: 100vh;
// // //   color: #1e293b;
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
// // //   &:disabled { opacity: 0.7; cursor: not-allowed; }
// // // `;

// // // const SelectContainer = styled.div`
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   flex-direction: column;
// // //   gap: 0.5rem;
// // // `;

// // // const Select = styled.select`
// // //   padding: 0.6rem;
// // //   border-radius: 8px;
// // //   border: 1px solid #e2e8f0;
// // //   font-size: 1rem;
// // //   max-width: 200px;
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
// // //   position: relative;
// // //   overflow: hidden;
// // //   min-height: 160px;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// // //   transition: transform 0.25s ease;

// // //   &:hover {
// // //     transform: translateY(-6px);
// // //   }

// // //   &::before {
// // //     content: "";
// // //     position: absolute;
// // //     inset: 0;
// // //     background: rgba(255, 255, 255, 0.25);
// // //     backdrop-filter: blur(2px);
// // //     z-index: 1;
// // //   }
// // // `;

// // // const StatContent = styled.div`
// // //   position: relative;
// // //   z-index: 2;
// // // `;

// // // const StatNumber = styled.h3`
// // //   font-size: 3.2rem;
// // //   margin: 0;
// // //   font-weight: 800;
// // //   line-height: 1;
// // //   color: white;
// // //   text-shadow: 0 2px 8px rgba(0,0,0,0.4);
// // // `;

// // // const StatLabel = styled.p`
// // //   font-size: 1.2rem;
// // //   margin: 0.8rem 0 0;
// // //   opacity: 0.95;
// // //   font-weight: 500;
// // // `;

// // // const Card = styled.div`
// // //   background: white;
// // //   border-radius: 20px;
// // //   padding: 1.8rem;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // // `;

// // // const ChartCard = styled(Card)`
// // //   h3 { margin-bottom: 1.2rem; }
// // // `;

// // // const CardTitle = styled.h3`
// // //   margin: 0 0 1.2rem;
// // //   font-size: 1.4rem;
// // //   font-weight: 600;
// // //   color: #1e293b;
// // // `;

// // // const ErrorMessage = styled.div`
// // //   background: #fee2e2;
// // //   color: #991b1b;
// // //   padding: 1rem;
// // //   border-radius: 12px;
// // //   margin-bottom: 1.5rem;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.8rem;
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
// // //   margin-top: 24px;
// // // `;

// // // const MessageItem = styled.div`
// // //   padding: 1rem 0;
// // //   border-bottom: 1px solid rgba(0,0,0,0.1);
// // //   &:last-child { border-bottom: none; }
// // //   strong { color: #0f766e; }
// // // `;

// // // const AdminDashboard = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [dashboardData, setDashboardData] = useState({
// // //     stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
// // //     charts: { monthlyAttendanceTrend: [] },
// // //   });
// // //   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);
// // //   const [selectedMonth, setSelectedMonth] = useState("all");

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
// // //         setDashboardData(parsed);
// // //         animateStats(parsed.stats);
// // //       }

// // //       const res = await api.get("/api/dashboard/admin-summary");
// // //       const data = res.data;
// // //       setDashboardData(data);
// // //       animateStats(data.stats);
// // //       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
// // //     } catch (err) {
// // //       console.error("Dashboard fetch error:", err);
// // //       setError("Failed to load dashboard data.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const animateStats = (stats) => {
// // //     Object.keys(stats).forEach(key => {
// // //       countUp(0, stats[key], 1800, v => {
// // //         setAnimatedStats(prev => ({ ...prev, [key]: v }));
// // //       });
// // //     });
// // //   };

// // //   // Safe access to monthly trend data
// // //   const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];

// // //   // Available months (always include "all")
// // //   const availableMonths = ["all", ...new Set(monthlyTrend.map(item => item.month))];

// // //   // Filtered data based on selected month
// // //   const filteredMonthlyData = selectedMonth === "all"
// // //     ? monthlyTrend
// // //     : monthlyTrend.filter(item => item.month === selectedMonth);

// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <div>
// // //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// // //           <p>School overview • {new Date().toDateString()}</p>
// // //         </div>
// // //         <Controls>
// // //           <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
// // //             <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
// // //           </RefreshBtn>
// // //         </Controls>
// // //       </Header>

// // //       {error && (
// // //         <ErrorMessage>
// // //           <FaExclamationTriangle /> {error}
// // //         </ErrorMessage>
// // //       )}

// // //       <MainGrid>
// // //         {/* Left Column */}
// // //         <div>
// // //           {/* Top Stats */}
// // //           <DashboardGrid>
// // //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Students</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Teachers</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Parents</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// // //               <StatContent>
// // //                 <StatNumber>
// // //                   ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
// // //                 </StatNumber>
// // //                 <StatLabel>Pending Fees</StatLabel>
// // //                 {animatedStats.overdueFees > 0 && (
// // //                   <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
// // //                     ({animatedStats.overdueFees} overdue)
// // //                   </span>
// // //                 )}
// // //               </StatContent>
// // //             </StatCard>
// // //           </DashboardGrid>


// // // <ChartCard>
// // //   <CardTitle>Monthly Attendance Rate Trend</CardTitle>

// // //   <SelectContainer>
// // //     <label htmlFor="month-select">Select Month:</label>
// // //     <Select
// // //       id="month-select"
// // //       value={selectedMonth}
// // //       onChange={(e) => setSelectedMonth(e.target.value)}
// // //     >
// // //       {availableMonths.map((month) => (
// // //         <option key={month} value={month}>
// // //           {month === "all" ? "All Months" : month}
// // //         </option>
// // //       ))}
// // //     </Select>
// // //   </SelectContainer>

// // //   {loading ? (
// // //     <p>Loading...</p>
// // //   ) : filteredMonthlyData.length > 0 ? (
// // //     <ResponsiveContainer width="100%" height={300}>
// // //       <LineChart
// // //         data={filteredMonthlyData.map((item) => ({
// // //           ...item,
// // //           rate: Number(item.rate),          // ✅ convert to number
// // //           absent_rate: Number(item.absent_rate), // ✅ convert to number
// // //         }))}
// // //       >
// // //         <CartesianGrid strokeDasharray="3 3" />
// // //         <XAxis dataKey="month" />
// // //         <YAxis
// // //           domain={[0, 100]}
// // //           label={{ value: "%", angle: -90, position: "insideLeft" }}
// // //         />
// // //         <Tooltip formatter={(value) => `${value}%`} />

// // //         <Line
// // //           type="monotone"
// // //           dataKey="rate"
// // //           stroke="#3b82f6"
// // //           strokeWidth={3}
// // //           name="Attendance Rate (Present + Late)"
// // //           dot={{ r: 4 }}
// // //         />

// // //         <Line
// // //           type="monotone"
// // //           dataKey="absent_rate"
// // //           stroke="#ef4444"
// // //           strokeWidth={3}
// // //           name="Absent Rate"
// // //           dot={{ r: 4 }}
// // //         />
// // //       </LineChart>
// // //     </ResponsiveContainer>
// // //   ) : (
// // //     <p>No attendance data available yet. Record attendance to see trends.</p>
// // //   )}
// // // </ChartCard>
// // //         </div>

// // //         {/* Right Column */}
// // //         <div>
// // //           <AgendaCard>
// // //             <CardTitle>Upcoming Events</CardTitle>
// // //             <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
// // //               {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
// // //             </div>
// // //             <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
// // //             <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
// // //             <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
// // //             <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
// // //             <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
// // //           </AgendaCard>

// // //           <MessagesCard>
// // //             <CardTitle>Recent Messages</CardTitle>
// // //             <MessageItem>
// // //               <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
// // //               Parent-Teacher meeting scheduled for tomorrow
// // //             </MessageItem>
// // //             <MessageItem>
// // //               <strong>Finance Office</strong> · Yesterday<br />
// // //               New fee payment of ₵45,000 received
// // //             </MessageItem>
// // //           </MessagesCard>
// // //         </div>
// // //       </MainGrid>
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
// // //   FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaExclamationTriangle,
// // //   FaPlus, FaCalendarAlt, FaClock
// // // } from "react-icons/fa";
// // // import {
// // //   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // // } from "recharts";

// // // const countUp = (start, end, duration, setter) => {
// // //   if (start === end) return setter(end);
// // //   let startTime = null;
// // //   const animate = (timestamp) => {
// // //     if (!startTime) startTime = timestamp;
// // //     const progress = Math.min((timestamp - startTime) / duration, 1);
// // //     setter(Math.floor(progress * (end - start) + start));
// // //     if (progress < 1) requestAnimationFrame(animate);
// // //   };
// // //   requestAnimationFrame(animate);
// // // };


// // // // Colors for stat cards
// // // const STAT_COLORS = {
// // //   students: { start: "#a78bfa", end: "#7c3aed" },
// // //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// // //   parents: { start: "#34d399", end: "#059669" },
// // // };

// // // // Styled Components
// // // const Page = styled.div`
// // //   padding: 2rem;
// // //   background: #f8fafc;
// // //   min-height: 100vh;
// // //   color: #1e293b;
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
// // //   &:disabled { opacity: 0.7; cursor: not-allowed; }
// // // `;

// // // const SelectContainer = styled.div`
// // //   margin-bottom: 1rem;
// // //   display: flex;
// // //   flex-direction: column;
// // //   gap: 0.5rem;
// // // `;

// // // const Select = styled.select`
// // //   padding: 0.6rem;
// // //   border-radius: 8px;
// // //   border: 1px solid #e2e8f0;
// // //   font-size: 1rem;
// // //   max-width: 200px;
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
// // //   position: relative;
// // //   overflow: hidden;
// // //   min-height: 160px;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.15);
// // //   transition: transform 0.25s ease;

// // //   &:hover {
// // //     transform: translateY(-6px);
// // //   }

// // //   &::before {
// // //     content: "";
// // //     position: absolute;
// // //     inset: 0;
// // //     background: rgba(255, 255, 255, 0.25);
// // //     backdrop-filter: blur(2px);
// // //     z-index: 1;
// // //   }
// // // `;

// // // const StatContent = styled.div`
// // //   position: relative;
// // //   z-index: 2;
// // // `;

// // // const StatNumber = styled.h3`
// // //   font-size: 3.2rem;
// // //   margin: 0;
// // //   font-weight: 800;
// // //   line-height: 1;
// // //   color: white;
// // //   text-shadow: 0 2px 8px rgba(0,0,0,0.4);
// // // `;

// // // const StatLabel = styled.p`
// // //   font-size: 1.2rem;
// // //   margin: 0.8rem 0 0;
// // //   opacity: 0.95;
// // //   font-weight: 500;
// // // `;

// // // const Card = styled.div`
// // //   background: white;
// // //   border-radius: 20px;
// // //   padding: 1.8rem;
// // //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // // `;

// // // const ChartCard = styled(Card)`
// // //   h3 { margin-bottom: 1.2rem; }
// // // `;

// // // const CardTitle = styled.h3`
// // //   margin: 0 0 1.2rem;
// // //   font-size: 1.4rem;
// // //   font-weight: 600;
// // //   color: #1e293b;
// // // `;

// // // const ErrorMessage = styled.div`
// // //   background: #fee2e2;
// // //   color: #991b1b;
// // //   padding: 1rem;
// // //   border-radius: 12px;
// // //   margin-bottom: 1.5rem;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.8rem;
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
// // //   margin-top: 24px;
// // // `;

// // // const MessageItem = styled.div`
// // //   padding: 1rem 0;
// // //   border-bottom: 1px solid rgba(0,0,0,0.1);
// // //   &:last-child { border-bottom: none; }
// // //   strong { color: #0f766e; }
// // // `;


// // // const AddButton = styled.button`
// // //   background: #3b82f6;
// // //   color: white;
// // //   border: none;
// // //   padding: 0.6rem 1.2rem;
// // //   border-radius: 10px;
// // //   font-size: 0.95rem;
// // //   cursor: pointer;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 8px;
// // //   &:hover { background: #2563eb; }
// // // `;

// // // const EventItem = styled.div`
// // //   padding: 1.1rem 0;
// // //   border-bottom: 1px solid #f1f5f9;
// // //   &:last-child { border-bottom: none; }
// // // `;

// // // const EventTitle = styled.div`
// // //   font-weight: 600;
// // //   font-size: 1.1rem;
// // //   margin-bottom: 6px;
// // //   color: #1e293b;
// // // `;

// // // const EventMeta = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 12px;
// // //   font-size: 0.95rem;
// // //   color: #64748b;
// // // `;

// // // const AudienceBadge = styled.span`
// // //   padding: 3px 10px;
// // //   border-radius: 20px;
// // //   font-size: 0.8rem;
// // //   font-weight: 500;
// // //   background: ${props => 
// // //     props.audience === 'teachers' ? '#dbeafe' :
// // //     props.audience === 'parents' ? '#f0fdfa' : '#f1f5f9'};
// // //   color: ${props => 
// // //     props.audience === 'teachers' ? '#1e40af' :
// // //     props.audience === 'parents' ? '#0f766e' : '#475569'};
// // // `;

// // // // Modal Styles
// // // const ModalOverlay = styled.div`
// // //   position: fixed;
// // //   top: 0; left: 0; right: 0; bottom: 0;
// // //   background: rgba(0,0,0,0.6);
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   z-index: 1000;
// // // `;

// // // const Modal = styled.div`
// // //   background: white;
// // //   border-radius: 20px;
// // //   width: 90%;
// // //   max-width: 500px;
// // //   padding: 2rem;
// // //   box-shadow: 0 20px 40px rgba(0,0,0,0.2);
// // // `;

// // // const AdminDashboard = () => {
// // //   const { user } = useContext(AuthContext);

// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [events, setEvents] = useState([]);
// // //   const [showModal, setShowModal] = useState(false);

// // //   // Form State
// // //   const [formData, setFormData] = useState({
// // //     title: "",
// // //     event_date: "",
// // //     start_time: "",
// // //     end_time: "",
// // //     description: "",
// // //     target_audience: "all"
// // //   });

// // //   // Existing dashboard states...
// // //   const [dashboardData, setDashboardData] = useState({
// // //     stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
// // //     charts: { monthlyAttendanceTrend: [] },
// // //   });
// // //   const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);

// // //   // Fetch Dashboard + Events
// // //   useEffect(() => {
// // //     fetchDashboardData();
// // //     fetchUpcomingEvents();
// // //   }, []);

// // //   const fetchUpcomingEvents = async () => {
// // //     try {
// // //       const res = await api.get("/api/upcoming-events");
// // //       setEvents(res.data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch events", err);
// // //     }
// // //   };

// // //   const fetchDashboardData = async () => { /* ... your existing code ... */ };

// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData(prev => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleCreateEvent = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       await api.post("/api/upcoming-events", formData);
// // //       alert("Event created successfully!");
// // //       setShowModal(false);
// // //       setFormData({ title: "", event_date: "", start_time: "", end_time: "", description: "", target_audience: "all" });
// // //       fetchUpcomingEvents(); // Refresh list
// // //     } catch (err) {
// // //       alert("Failed to create event");
// // //     }
// // //   };

// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <div>
// // //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// // //           <p>School overview • {new Date().toDateString()}</p>
// // //         </div>
// // //         <RefreshBtn onClick={() => { fetchDashboardData(); fetchUpcomingEvents(); }}>
// // //           <FaSyncAlt /> Refresh
// // //         </RefreshBtn>
// // //       </Header>

// // //            <MainGrid>
// // //         {/* Left Column */}
// // //         <div>
// // //           {/* Top Stats */}
// // //           <DashboardGrid>
// // //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Students</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Teachers</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// // //               <StatContent>
// // //                 <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
// // //                 <StatLabel>Parents</StatLabel>
// // //               </StatContent>
// // //             </StatCard>

// // //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// // //               <StatContent>
// // //                 <StatNumber>
// // //                   ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
// // //                 </StatNumber>
// // //                 <StatLabel>Pending Fees</StatLabel>
// // //                 {animatedStats.overdueFees > 0 && (
// // //                   <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
// // //                     ({animatedStats.overdueFees} overdue)
// // //                   </span>
// // //                 )}
// // //               </StatContent>
// // //             </StatCard>
// // //           </DashboardGrid>


// // // <ChartCard>
// // //   <CardTitle>Monthly Attendance Rate Trend</CardTitle>

// // //   <SelectContainer>
// // //     <label htmlFor="month-select">Select Month:</label>
// // //     <Select
// // //       id="month-select"
// // //       value={selectedMonth}
// // //       onChange={(e) => setSelectedMonth(e.target.value)}
// // //     >
// // //       {availableMonths.map((month) => (
// // //         <option key={month} value={month}>
// // //           {month === "all" ? "All Months" : month}
// // //         </option>
// // //       ))}
// // //     </Select>
// // //   </SelectContainer>

// // //   {loading ? (
// // //     <p>Loading...</p>
// // //   ) : filteredMonthlyData.length > 0 ? (
// // //     <ResponsiveContainer width="100%" height={300}>
// // //       <LineChart
// // //         data={filteredMonthlyData.map((item) => ({
// // //           ...item,
// // //           rate: Number(item.rate),          // ✅ convert to number
// // //           absent_rate: Number(item.absent_rate), // ✅ convert to number
// // //         }))}
// // //       >
// // //         <CartesianGrid strokeDasharray="3 3" />
// // //         <XAxis dataKey="month" />
// // //         <YAxis
// // //           domain={[0, 100]}
// // //           label={{ value: "%", angle: -90, position: "insideLeft" }}
// // //         />
// // //         <Tooltip formatter={(value) => `${value}%`} />

// // //         <Line
// // //           type="monotone"
// // //           dataKey="rate"
// // //           stroke="#3b82f6"
// // //           strokeWidth={3}
// // //           name="Attendance Rate (Present + Late)"
// // //           dot={{ r: 4 }}
// // //         />

// // //         <Line
// // //           type="monotone"
// // //           dataKey="absent_rate"
// // //           stroke="#ef4444"
// // //           strokeWidth={3}
// // //           name="Absent Rate"
// // //           dot={{ r: 4 }}
// // //         />
// // //       </LineChart>
// // //     </ResponsiveContainer>
// // //   ) : (
// // //     <p>No attendance data available yet. Record attendance to see trends.</p>
// // //   )}
// // // </ChartCard>
// // //         </div>
// // //         {/* Right Column - Upcoming Events */}
// // //         <div>
// // //           <Card>
// // //             <CardTitle>
// // //               <FaCalendarAlt /> Upcoming Events
// // //               <AddButton onClick={() => setShowModal(true)}>
// // //                 <FaPlus /> Add Event
// // //               </AddButton>
// // //             </CardTitle>

// // //             {events.length === 0 ? (
// // //               <p style={{ color: "#64748b", textAlign: "center", padding: "2rem 0" }}>
// // //                 No upcoming events. Create one above.
// // //               </p>
// // //             ) : (
// // //               events.map(event => {
// // //                 const date = new Date(event.event_date);
// // //                 const formattedDate = date.toLocaleDateString('en-US', {
// // //                   weekday: 'long',
// // //                   month: 'long',
// // //                   day: 'numeric'
// // //                 });

// // //                 return (
// // //                   <EventItem key={event.id}>
// // //                     <EventTitle>{event.title}</EventTitle>
// // //                     <EventMeta>
// // //                       <span>{formattedDate}</span>
// // //                       {event.start_time && (
// // //                         <span>
// // //                           <FaClock style={{ marginRight: "5px" }} />
// // //                           {event.start_time} {event.end_time && `– ${event.end_time}`}
// // //                         </span>
// // //                       )}
// // //                       <AudienceBadge audience={event.target_audience}>
// // //                         {event.target_audience === 'all' ? 'All' :
// // //                          event.target_audience === 'teachers' ? 'Teachers' : 'Parents'}
// // //                       </AudienceBadge>
// // //                     </EventMeta>
// // //                     {event.description && <p style={{ marginTop: "8px", color: "#64748b", fontSize: "0.95rem" }}>{event.description}</p>}
// // //                   </EventItem>
// // //                 );
// // //               })
// // //             )}
// // //           </Card>
// // //         </div>
// // //       </MainGrid>

// // //       {/* Create Event Modal */}
// // //       {showModal && (
// // //         <ModalOverlay>
// // //           <Modal>
// // //             <h2>Create New Event</h2>
// // //             <form onSubmit={handleCreateEvent}>
// // //               <input type="text" name="title" placeholder="Event Title" required value={formData.title} onChange={handleInputChange} />
// // //               <input type="date" name="event_date" required value={formData.event_date} onChange={handleInputChange} />

// // //               <div style={{ display: "flex", gap: "1rem" }}>
// // //                 <input type="time" name="start_time" value={formData.start_time} onChange={handleInputChange} />
// // //                 <input type="time" name="end_time" value={formData.end_time} onChange={handleInputChange} />
// // //               </div>

// // //               <textarea name="description" placeholder="Description (optional)" rows="3" value={formData.description} onChange={handleInputChange} />

// // //               <select name="target_audience" value={formData.target_audience} onChange={handleInputChange}>
// // //                 <option value="all">All Users</option>
// // //                 <option value="teachers">Teachers Only</option>
// // //                 <option value="parents">Parents Only</option>
// // //               </select>

// // //               <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
// // //                 <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: "12px", borderRadius: "10px" }}>
// // //                   Cancel
// // //                 </button>
// // //                 <button type="submit" style={{ flex: 1, background: "#3b82f6", color: "white", border: "none", padding: "12px", borderRadius: "10px" }}>
// // //                   Create Event
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </Modal>
// // //         </ModalOverlay>
// // //       )}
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
// //   FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaExclamationTriangle,
// //   FaPlus, FaCalendarAlt, FaClock
// // } from "react-icons/fa";
// // import {
// //   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";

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

// // const STAT_COLORS = {
// //   students: { start: "#a78bfa", end: "#7c3aed" },
// //   teachers: { start: "#60a5fa", end: "#3b82f6" },
// //   parents: { start: "#34d399", end: "#059669" },
// // };

// // // ==================== STYLED COMPONENTS ====================
// // const Page = styled.div`
// //   padding: 2rem;
// //   background: #f8fafc;
// //   min-height: 100vh;
// //   color: #1e293b;
// // `;

// // const Header = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   margin-bottom: 2.5rem;
// //   h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
// //   p { color: #64748b; margin: 0.5rem 0 0; }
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
// // `;

// // const SelectContainer = styled.div`
// //   margin-bottom: 1rem;
// //   display: flex;
// //   flex-direction: column;
// //   gap: 0.5rem;
// // `;

// // const Select = styled.select`
// //   padding: 0.6rem;
// //   border-radius: 8px;
// //   border: 1px solid #e2e8f0;
// //   font-size: 1rem;
// //   max-width: 200px;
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

// //   &:hover { transform: translateY(-6px); }
// // `;

// // const StatContent = styled.div` position: relative; z-index: 2; `;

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
// //   background: white;
// //   border-radius: 20px;
// //   padding: 1.8rem;
// //   box-shadow: 0 8px 24px rgba(0,0,0,0.1);
// // `;

// // const ChartCard = styled(Card)`
// //   h3 { margin-bottom: 1.2rem; }
// // `;



// // const AddButton = styled.button`
// //   background: #3b82f6;
// //   color: white;
// //   border: none;
// //   padding: 0.6rem 1.2rem;
// //   border-radius: 10px;
// //   font-size: 0.95rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   &:hover { background: #2563eb; }
// // `;

// // const EventItem = styled.div`
// //   padding: 1.1rem 0;
// //   border-bottom: 1px solid #f1f5f9;
// //   &:last-child { border-bottom: none; }
// // `;

// // const EventTitle = styled.div`
// //   font-weight: 600;
// //   font-size: 1.1rem;
// //   margin-bottom: 6px;
// // `;



// // const AudienceBadge = styled.span`
// //   padding: 3px 10px;
// //   border-radius: 20px;
// //   font-size: 0.8rem;
// //   font-weight: 500;
// //   background: ${props => props.audience === 'teachers' ? '#dbeafe' : props.audience === 'parents' ? '#f0fdfa' : '#f1f5f9'};
// //   color: ${props => props.audience === 'teachers' ? '#1e40af' : props.audience === 'parents' ? '#0f766e' : '#475569'};
// // `;

// // const ModalOverlay = styled.div`
// //   position: fixed;
// //   inset: 0;
// //   background: rgba(0,0,0,0.6);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 1000;
// // `;

// // const Modal = styled.div`
// //   background: white;
// //   border-radius: 20px;
// //   width: 90%;
// //   max-width: 500px;
// //   padding: 2rem;
// //   box-shadow: 0 20px 40px rgba(0,0,0,0.2);
// // `;

// // const DeleteButton = styled.button`
// //   background: #ef4444;
// //   color: white;
// //   border: none;
// //   padding: 4px 10px;
// //   border-radius: 6px;
// //   font-size: 0.8rem;
// //   cursor: pointer;
// //   margin-left: auto;
// //   &:hover {
// //     background: #dc2626;
// //   }
// // `;

// // const EventCard = styled.div`
// //   background: #f8fafc;
// //   border: 1px solid #e2e8f0;
// //   border-radius: 16px;
// //   padding: 1.4rem;
// //   margin-bottom: 1.2rem;
// //   transition: all 0.3s ease;
// //   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

// //   &:hover {
// //     transform: translateY(-4px);
// //     box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
// //     border-color: #3b82f6;
// //   }
// // `;


// // const EventHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: flex-start;
// //   margin-bottom: 12px;
// // `;



// // const EventMeta = styled.div`
// //   display: flex;
// //   flex-wrap: wrap;
// //   gap: 12px;
// //   margin-bottom: 12px;
// //   align-items: center;
// // `;

// // const DateInfo = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   font-weight: 600;
// //   color: #1e40af;
// //   font-size: 1rem;
// // `;

// // const TimeInfo = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   color: #334155;
// //   font-weight: 500;
// // `;

// // const AllDayTag = styled.span`
// //   background: #10b981;
// //   color: white;
// //   padding: 4px 12px;
// //   border-radius: 20px;
// //   font-size: 0.85rem;
// //   font-weight: 600;
// // `;

// // const EventDescription = styled.p`
// //   margin-top: 12px;
// //   color: #475569;
// //   line-height: 1.5;
// //   font-size: 0.95rem;
// // `;

// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 3rem 1rem;
// //   color: #64748b;
// // `;



// // const CardTitle = styled.h3`
// //   margin: 0 0 1.5rem 0;
// //   font-size: 1.5rem;
// //   font-weight: 700;
// //   color: #1e293b;
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// // `;



// // // ==================== MAIN COMPONENT ====================
// // const AdminDashboard = () => {
// //   const { user } = useContext(AuthContext);

// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [events, setEvents] = useState([]);
// //   const [showModal, setShowModal] = useState(false);


// // const [formData, setFormData] = useState({
// //   title: "",
// //   event_date: "",
// //   end_date: "",
// //   start_time: "",
// //   end_time: "",
// //   description: "",
// //   role: "all", // null = all users
// //   is_all_day: false
// // });



// //   // Dashboard Data
// //   const [dashboardData, setDashboardData] = useState({
// //     stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
// //     charts: { monthlyAttendanceTrend: [] },
// //   });
// //   const [animatedStats, setAnimatedStats] = useState({ students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 });

// //   // Chart Filters
// //   const [selectedMonth, setSelectedMonth] = useState("all");

// //   useEffect(() => {
// //     fetchDashboardData();
// //     fetchUpcomingEvents();
// //   }, []);

// //   const fetchUpcomingEvents = async () => {
// //     try {
// //       const res = await api.get("/api/upcomingEvents");
// //       setEvents(res.data);
// //     } catch (err) {
// //       console.error("Failed to fetch events", err);
// //     }
// //   };

// //   const fetchDashboardData = async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/api/dashboard/admin-summary");
// //       const data = res.data;
// //       setDashboardData(data);
// //       animateStats(data.stats);
// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to load dashboard data.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const animateStats = (stats) => {
// //     Object.keys(stats).forEach(key => {
// //       countUp(0, stats[key] || 0, 1800, v => {
// //         setAnimatedStats(prev => ({ ...prev, [key]: v }));
// //       });
// //     });
// //   };


// //   const handleInputChange = (e) => {
// //   const { name, value, type, checked } = e.target;
// //   setFormData(prev => ({
// //     ...prev,
// //     [name]: type === "checkbox" ? checked : value
// //   }));
// // };



// //   const handleCreateEvent = async (e) => {
// //   e.preventDefault();

// //   try {
// //     const payload = {
// //       ...formData,
// //       role: formData.role === "all" ? null : formData.role,
// //       start_time: formData.start_time || null,
// //       end_time: formData.end_time || null,
// //       end_date: formData.end_date || null,
// //     };

// //     await api.post("/api/upcomingEvents", payload);

// //     alert("Event created successfully!");
// //     setShowModal(false);

// //     // reset form properly
// //     setFormData({
// //       title: "",
// //       event_date: "",
// //       end_date: "",
// //       start_time: "",
// //       end_time: "",
// //       description: "",
// //       role: "all",
// //       is_all_day: false
// //     });

// //     fetchUpcomingEvents();
// //   } catch (err) {
// //     console.error(err);
// //     alert("Failed to create event");
// //   }
// // };

// //   // Add this inside the AdminDashboard component (after handleCreateEvent)
// // const handleDeleteEvent = async (id) => {
// //   if (!window.confirm("Are you sure you want to delete this event?")) {
// //     return;
// //   }

// //   try {
// //     await api.delete(`/api/upcomingEvents/${id}`);
// //     alert("Event deleted successfully");
// //     fetchUpcomingEvents(); // Refresh the list
// //   } catch (err) {
// //     console.error(err);
// //     alert("Failed to delete event");
// //   }
// // };

// //   // Chart Logic
// //   const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];
// //   const availableMonths = ["all", ...new Set(monthlyTrend.map(item => item.month))];
// //   const filteredMonthlyData = selectedMonth === "all"
// //     ? monthlyTrend
// //     : monthlyTrend.filter(item => item.month === selectedMonth);

// //   return (
// //     <Page>
// //       <Header>
// //         <div>
// //           <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
// //           <p>School overview • {new Date().toDateString()}</p>
// //         </div>
// //         <RefreshBtn onClick={() => { fetchDashboardData(); fetchUpcomingEvents(); }}>
// //           <FaSyncAlt /> Refresh
// //         </RefreshBtn>
// //       </Header>

// //       <MainGrid>
// //         {/* Left Column */}
// //         <div>
// //           <DashboardGrid>
// //             <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
// //               <StatContent><StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber><StatLabel>Students</StatLabel></StatContent>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
// //               <StatContent><StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber><StatLabel>Teachers</StatLabel></StatContent>
// //             </StatCard>

// //             <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
// //               <StatContent><StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber><StatLabel>Parents</StatLabel></StatContent>
// //             </StatCard>

// //             <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
// //               <StatContent>
// //                 <StatNumber>₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}</StatNumber>
// //                 <StatLabel>Pending Fees</StatLabel>
// //               </StatContent>
// //             </StatCard>
// //           </DashboardGrid>

// //           <ChartCard>
// //             <CardTitle>Monthly Attendance Rate Trend</CardTitle>

// //             <SelectContainer>
// //               <label>Select Month:</label>
// //               <Select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
// //                 {availableMonths.map(month => (
// //                   <option key={month} value={month}>
// //                     {month === "all" ? "All Months" : month}
// //                   </option>
// //                 ))}
// //               </Select>
// //             </SelectContainer>

// //             {loading ? (
// //               <p>Loading chart...</p>
// //             ) : filteredMonthlyData.length > 0 ? (
// //               <ResponsiveContainer width="100%" height={300}>
// //                 <LineChart data={filteredMonthlyData}>
// //                   <CartesianGrid strokeDasharray="3 3" />
// //                   <XAxis dataKey="month" />
// //                   <YAxis domain={[0, 100]} />
// //                   <Tooltip formatter={(value) => `${value}%`} />
// //                   <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} name="Attendance Rate" />
// //                   <Line type="monotone" dataKey="absent_rate" stroke="#ef4444" strokeWidth={3} name="Absent Rate" />
// //                 </LineChart>
// //               </ResponsiveContainer>
// //             ) : (
// //               <p>No attendance data available yet.</p>
// //             )}
// //           </ChartCard>
// //         </div>

// //         {/* Right Column - Upcoming Events */}
// //         {/* Right Column - Upcoming Events */}
// // {/* Right Column - Upcoming Events */}

// // {/* Right Column - Upcoming Events */}
// // {/* Right Column - Upcoming Events */}
// // <div>
// //   <Card>
// //     <CardTitle>
// //       <FaCalendarAlt /> Upcoming Events
// //       <AddButton onClick={() => setShowModal(true)}>
// //         <FaPlus /> Add New Event
// //       </AddButton>
// //     </CardTitle>

// //     {events.length === 0 ? (
// //       <EmptyState>
// //         <FaCalendarAlt size={40} style={{ opacity: 0.3, marginBottom: '1rem' }} />
// //         <p>No upcoming events scheduled yet.</p>
// //         <small>Click "Add New Event" to create one</small>
// //       </EmptyState>
// //     ) : (
// //       events.map(event => {
// //         const startDate = new Date(event.event_date);
// //         const formattedStart = startDate.toLocaleDateString('en-US', {
// //           weekday: 'long', month: 'long', day: 'numeric'
// //         });

// //         const formattedEnd = event.end_date 
// //           ? new Date(event.end_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
// //           : null;

// //         return (
// //           <EventCard key={event.id}>
// //             <EventHeader>
// //               <EventTitle>{event.title}</EventTitle>
// //               <DeleteButton onClick={() => handleDeleteEvent(event.id)}>
// //                 Delete
// //               </DeleteButton>
// //             </EventHeader>

// //             <EventMeta>
// //               <DateInfo>
// //                 <FaCalendarAlt /> {formattedStart}
// //                 {formattedEnd && <span> → {formattedEnd}</span>}
// //               </DateInfo>

// //               {event.is_all_day ? (
// //                 <AllDayTag>All Day Event</AllDayTag>
// //               ) : event.start_time && (
// //                 <TimeInfo>
// //                   <FaClock /> {event.start_time} {event.end_time ? `– ${event.end_time}` : ''}
// //                 </TimeInfo>
// //               )}
// //             </EventMeta>

// //             {/* <AudienceBadge audience={event.target_audience}>
// //               {event.target_audience === 'all' ? '🌐 All Users' : 
// //                event.target_audience === 'teachers' ? '👨‍🏫 Teachers' : '👨‍👩‍👧 Parents'}
// //             </AudienceBadge> */}


// //             <AudienceBadge audience={event.role || "all"}>
// //   {event.role === 'teacher'
// //     ? '👨‍🏫 Teachers'
// //     : event.role === 'parent'
// //     ? '👨‍👩‍👧 Parents'
// //     : '🌐 All Users'}
// // </AudienceBadge>

// //             {event.description && (
// //               <EventDescription>{event.description}</EventDescription>
// //             )}
// //           </EventCard>
// //         );
// //       })
// //     )}
// //   </Card>
// // </div>

// //       </MainGrid>
// // {/* Create Event Modal */}
// // {showModal && (
// //   <ModalOverlay>
// //     <Modal>
// //       <h2 style={{ marginTop: 0 }}>Create New Event</h2>
// //       <p style={{ color: "#64748b", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
// //         Use End Date for events spanning multiple days (e.g. Mid-Term Exams, Sports Week).
// //       </p>

// //       <form onSubmit={handleCreateEvent}>
// //         <input type="text" name="title" placeholder="Event Title *" required value={formData.title} onChange={handleInputChange} style={{width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />

// //         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: '12px' }}>
// //           <div>
// //             <label>Start Date *</label>
// //             <input type="date" name="event_date" required value={formData.event_date} onChange={handleInputChange} style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
// //           </div>
// //           <div>
// //             <label>End Date (optional)</label>
// //             <input type="date" name="end_date" value={formData.end_date} onChange={handleInputChange} style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
// //           </div>
// //         </div>

// //         <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", cursor: "pointer" }}>
// //           <input type="checkbox" name="is_all_day" checked={formData.is_all_day} onChange={handleInputChange} />
// //           All Day Event
// //         </label>

// //         {!formData.is_all_day && (
// //           <div style={{ display: "flex", gap: "12px", marginBottom: '12px' }}>
// //             <div style={{flex:1}}>
// //               <label>Start Time</label>
// //               <input type="time" name="start_time" value={formData.start_time} onChange={handleInputChange} style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
// //             </div>
// //             <div style={{flex:1}}>
// //               <label>End Time</label>
// //               <input type="time" name="end_time" value={formData.end_time} onChange={handleInputChange} style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
// //             </div>
// //           </div>
// //         )}

// //         <textarea name="description" placeholder="Description (optional)" rows="3" value={formData.description} onChange={handleInputChange} style={{width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />

// //         {/* <select name="target_audience" value={formData.target_audience} onChange={handleInputChange} style={{width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd'}}>
// //           <option value="all">All Users</option>
// //           <option value="teachers">Teachers Only</option>
// //           <option value="parents">Parents Only</option>
// //         </select> */}

// //         {/* <select
// //   name="role"
// //   value={formData.role}
// //   onChange={handleInputChange}
// //   style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ddd' }}
// // >
// //   <option value="all">All</option>
// //   <option value="teacher">Teachers Only</option>

// //   <option value="parent">Parents Only</option>
// //   <select/> */}
// //   {/* <option value="">Students Only</option> */}

// // <select
// //   name="role"
// //   value={formData.role || "all"}
// //   onChange={handleInputChange}
// //   style={{
// //     width: "100%",
// //     padding: "12px",
// //     marginBottom: "20px",
// //     borderRadius: "8px",
// //     border: "1px solid #ddd"
// //   }}
// // >
// //   <option value="all">All Users</option>
// //   <option value="teacher">Teachers Only</option>
// //   <option value="parent">Parents Only</option>
// // </select>

// //         <div style={{ display: "flex", gap: "12px" }}>
// //           <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }}>
// //             Cancel
// //           </button>
// //           <button type="submit" style={{ flex: 1, background: "#3b82f6", color: "white", border: "none", padding: "14px", borderRadius: "10px" }}>
// //             Create Event
// //           </button>
// //         </div>
// //       </form>
// //     </Modal>
// //   </ModalOverlay>
// // )}
// //     </Page>
// //   );
// // };

// // export default AdminDashboard;




// // src/pages/Admin/AdminDashboard.jsx
// import React, { useEffect, useState, useContext } from "react";
// import styled, { useTheme } from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// import {
//   FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt,
//   FaPlus, FaCalendarAlt, FaClock, FaMoneyBillAlt,
//   FaTrash, FaTimes, FaChartLine,
// } from "react-icons/fa";
// import {
//   LineChart, Line, XAxis, YAxis, CartesianGrid,
//   Tooltip, ResponsiveContainer, Legend,
// } from "recharts";

// /* ─── count-up utility ─── */
// const countUp = (start, end, duration, setter) => {
//   if (start === end) return setter(end);
//   let startTime = null;
//   const animate = (ts) => {
//     if (!startTime) startTime = ts;
//     const p = Math.min((ts - startTime) / duration, 1);
//     setter(Math.floor(p * (end - start) + start));
//     if (p < 1) requestAnimationFrame(animate);
//   };
//   requestAnimationFrame(animate);
// };

// /* ══════════════════════════════════════════════
//    STYLED COMPONENTS — all colours from theme
// ══════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 16px; }
//   @media (max-width: 480px) { padding: 12px; }
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: flex-start;
//   margin-bottom: 32px;
//   gap: 16px;
//   flex-wrap: wrap;

//   .titles h1 {
//     margin: 0;
//     font-size: clamp(1.5rem, 4vw, 2.2rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }
//   .titles p {
//     color: ${({ theme }) => theme.muted};
//     margin: 6px 0 0;
//     font-size: 0.9rem;
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// const RefreshBtn = styled.button`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   border: none;
//   padding: 10px 20px;
//   border-radius: 12px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   font-size: 13.5px;
//   white-space: nowrap;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 4px 14px rgba(0,0,0,0.15);

//   &:hover  { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }

//   svg { transition: transform 0.4s; }
//   &:hover svg { transform: rotate(180deg); }
// `;

// /* ── stat cards ── */
// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//   gap: 20px;
//   margin-bottom: 28px;

//   @media (max-width: 480px) {
//     grid-template-columns: 1fr 1fr;
//     gap: 12px;
//   }
// `;

// const StatCard = styled.div`
//   background: ${({ $grad }) => $grad};
//   border-radius: 20px;
//   padding: 24px 20px;
//   color: #fff;
//   position: relative;
//   overflow: hidden;
//   min-height: 130px;
//   box-shadow: 0 8px 28px rgba(0,0,0,0.18);
//   transition: transform 0.25s, box-shadow 0.25s;
//   cursor: default;

//   &:hover {
//     transform: translateY(-5px);
//     box-shadow: 0 16px 36px rgba(0,0,0,0.25);
//   }

//   /* decorative circle */
//   &::after {
//     content: '';
//     position: absolute;
//     right: -20px; bottom: -20px;
//     width: 100px; height: 100px;
//     border-radius: 50%;
//     background: rgba(255,255,255,0.1);
//   }
//   &::before {
//     content: '';
//     position: absolute;
//     right: 20px; bottom: 20px;
//     width: 60px; height: 60px;
//     border-radius: 50%;
//     background: rgba(255,255,255,0.08);
//   }

//   @media (max-width: 480px) {
//     padding: 16px 14px;
//     min-height: 100px;
//     border-radius: 14px;
//   }
// `;

// const StatIcon = styled.div`
//   width: 40px; height: 40px;
//   border-radius: 12px;
//   background: rgba(255,255,255,0.2);
//   display: flex; align-items: center; justify-content: center;
//   margin-bottom: 14px;
//   position: relative; z-index: 1;

//   @media (max-width: 480px) { width: 32px; height: 32px; border-radius: 9px; margin-bottom: 10px; }
// `;

// const StatNumber = styled.div`
//   font-size: clamp(1.8rem, 4vw, 2.6rem);
//   font-weight: 800;
//   line-height: 1;
//   color: #fff;
//   font-family: 'Sora', sans-serif;
//   position: relative; z-index: 1;
//   text-shadow: 0 2px 8px rgba(0,0,0,0.25);
// `;

// const StatLabel = styled.div`
//   font-size: 0.85rem;
//   margin-top: 6px;
//   opacity: 0.9;
//   font-weight: 500;
//   font-family: 'Sora', sans-serif;
//   position: relative; z-index: 1;
// `;

// /* ── main two-column grid ── */
// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 380px;
//   gap: 24px;
//   align-items: start;

//   @media (max-width: 1100px) { grid-template-columns: 1fr; }
// `;

// /* ── generic card ── */
// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 24px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;

//   @media (max-width: 480px) { padding: 16px; border-radius: 14px; }
// `;

// const CardHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 20px;
//   gap: 12px;
//   flex-wrap: wrap;
// `;

// const CardTitle = styled.h3`
//   margin: 0;
//   font-size: 1.05rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex; align-items: center; gap: 9px;
//   transition: color 0.35s;
// `;

// const FilterRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 18px;
//   flex-wrap: wrap;

//   label {
//     font-size: 12px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     text-transform: uppercase;
//     letter-spacing: 0.06em;
//     transition: color 0.35s;
//   }
// `;

// const StyledSelect = styled.select`
//   padding: 8px 12px;
//   border-radius: 10px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   cursor: pointer;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
// `;

// /* ── custom chart tooltip ── */
// const TooltipBox = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 10px;
//   padding: 10px 14px;
//   box-shadow: ${({ theme }) => theme.shadow};
//   font-family: 'Sora', sans-serif;
//   font-size: 12px;
//   color: ${({ theme }) => theme.text};
// `;

// /* ── events panel ── */
// const AddBtn = styled.button`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   border: none;
//   padding: 8px 14px;
//   border-radius: 10px;
//   font-size: 12.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex; align-items: center; gap: 6px;
//   white-space: nowrap;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 3px 10px rgba(0,0,0,0.12);

//   &:hover  { opacity: 0.85; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
// `;

// const EventCard = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-left: 3px solid ${({ theme }) => theme.primary};
//   border-radius: 14px;
//   padding: 16px;
//   margin-bottom: 12px;
//   transition: transform 0.2s, box-shadow 0.2s, background 0.35s, border-color 0.35s;

//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: ${({ theme }) => theme.shadow};
//     border-left-color: ${({ theme }) => theme.primary2};
//   }
//   &:last-child { margin-bottom: 0; }
// `;

// const EventTitle = styled.div`
//   font-weight: 700;
//   font-size: 14px;
//   color: ${({ theme }) => theme.text};
//   font-family: 'Sora', sans-serif;
//   margin-bottom: 8px;
//   transition: color 0.35s;
// `;

// const EventMeta = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 8px;
//   margin-bottom: 8px;
//   align-items: center;
// `;

// const MetaChip = styled.span`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   font-size: 11.5px;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.textSecondary};
//   background: ${({ theme }) => theme.activeBg};
//   padding: 3px 9px;
//   border-radius: 99px;
//   transition: background 0.35s, color 0.35s;
// `;

// const RoleBadge = styled.span`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   font-size: 11px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   padding: 3px 10px;
//   border-radius: 99px;
//   background: ${({ $role, theme }) =>
//     $role === 'teacher' ? 'rgba(59,130,246,0.12)'
//       : $role === 'parent' ? 'rgba(16,185,129,0.12)'
//         : theme.activeBg};
//   color: ${({ $role }) =>
//     $role === 'teacher' ? '#3b82f6'
//       : $role === 'parent' ? '#10b981'
//         : '#a78bfa'};
//   transition: background 0.35s;
// `;

// const AllDayBadge = styled.span`
//   font-size: 10.5px;
//   font-weight: 700;
//   padding: 2px 9px;
//   border-radius: 99px;
//   background: linear-gradient(135deg, #10b981, #059669);
//   color: #fff;
// `;

// const EventDesc = styled.p`
//   margin: 8px 0 0;
//   font-size: 12.5px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   line-height: 1.5;
//   transition: color 0.35s;
// `;

// const DeleteBtn = styled.button`
//   background: rgba(239,68,68,0.1);
//   color: #ef4444;
//   border: none;
//   padding: 5px 10px;
//   border-radius: 8px;
//   font-size: 11.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex; align-items: center; gap: 5px;
//   transition: background 0.2s;
//   white-space: nowrap;

//   &:hover { background: rgba(239,68,68,0.2); }
// `;

// const EventHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: flex-start;
//   gap: 8px;
//   margin-bottom: 4px;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 40px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   svg { margin-bottom: 14px; opacity: 0.25; }
//   p  { font-size: 14px; margin: 0 0 6px; font-weight: 600; }
//   small { font-size: 12px; }
// `;

// const EventsScroll = styled.div`
//   max-height: 520px;
//   overflow-y: auto;
//   padding-right: 4px;

//   &::-webkit-scrollbar { width: 4px; }
//   &::-webkit-scrollbar-thumb {
//     background: ${({ theme }) => theme.border};
//     border-radius: 99px;
//   }
// `;

// /* ── modal ── */
// const Overlay = styled.div`
//   position: fixed; inset: 0;
//   background: rgba(0,0,0,0.55);
//   backdrop-filter: blur(5px);
//   display: flex; align-items: center; justify-content: center;
//   z-index: 2000;
//   padding: 16px;
// `;

// const Modal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 22px;
//   width: 100%;
//   max-width: 520px;
//   max-height: 90vh;
//   overflow-y: auto;
//   padding: 28px 28px 24px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   transition: background 0.35s, border-color 0.35s;

//   h2 {
//     margin: 0 0 6px;
//     font-size: 1.3rem;
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }
//   .sub {
//     color: ${({ theme }) => theme.muted};
//     font-size: 13px;
//     margin-bottom: 22px;
//     font-family: 'Sora', sans-serif;
//     transition: color 0.35s;
//   }

//   @media (max-width: 480px) { padding: 20px 16px 18px; border-radius: 16px; }
// `;

// const ModalHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: flex-start;
//   margin-bottom: 4px;
// `;

// const CloseBtn = styled.button`
//   background: ${({ theme }) => theme.hoverBg};
//   border: none; border-radius: 9px;
//   width: 32px; height: 32px;
//   display: flex; align-items: center; justify-content: center;
//   cursor: pointer; color: ${({ theme }) => theme.muted};
//   transition: background 0.2s, color 0.2s;
//   flex-shrink: 0;
//   &:hover { background: rgba(239,68,68,0.12); color: #ef4444; }
// `;

// const FormGroup = styled.div`
//   margin-bottom: 14px;

//   label {
//     display: block;
//     font-size: 11.5px;
//     font-weight: 600;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.06em;
//     color: ${({ theme }) => theme.muted};
//     margin-bottom: 6px;
//     transition: color 0.35s;
//   }
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 11px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 11px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   resize: vertical;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const ModalSelect = styled.select`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 11px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   cursor: pointer;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
// `;

// const TwoCol = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 12px;

//   @media (max-width: 400px) { grid-template-columns: 1fr; }
// `;

// const CheckLabel = styled.label`
//   display: flex !important;
//   align-items: center;
//   gap: 9px;
//   cursor: pointer;
//   font-size: 13.5px !important;
//   font-family: 'Sora', sans-serif !important;
//   text-transform: none !important;
//   letter-spacing: 0 !important;
//   color: ${({ theme }) => theme.text} !important;
//   transition: color 0.35s;
//   margin-bottom: 14px;

//   input[type="checkbox"] {
//     width: 16px; height: 16px;
//     accent-color: ${({ theme }) => theme.primary};
//     cursor: pointer;
//   }
// `;

// const ModalActions = styled.div`
//   display: flex;
//   gap: 12px;
//   margin-top: 20px;

//   @media (max-width: 400px) { flex-direction: column; }
// `;

// const CancelBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.textSecondary};
//   font-size: 13.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: background 0.2s, border-color 0.2s, color 0.35s;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const SubmitBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   font-size: 13.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 4px 14px rgba(0,0,0,0.15);

//   &:hover  { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
// `;

// const LoadingState = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 12px;
//   padding: 48px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;

//   .spinner {
//     width: 20px; height: 20px;
//     border-radius: 50%;
//     border: 2px solid ${({ theme }) => theme.primary};
//     border-top-color: transparent;
//     animation: sb-rotate 0.7s linear infinite;
//   }
// `;

// /* ══════════════════════════════════════════════
//    STAT CONFIG
// ══════════════════════════════════════════════ */
// const STATS_CONFIG = [
//   { key: 'students', label: 'Students', icon: FaUsers, grad: 'linear-gradient(135deg,#a78bfa,#7c3aed)', prefix: '' },
//   { key: 'teachers', label: 'Teachers', icon: FaChalkboardTeacher, grad: 'linear-gradient(135deg,#60a5fa,#2563eb)', prefix: '' },
//   { key: 'parents', label: 'Parents', icon: FaUserTie, grad: 'linear-gradient(135deg,#34d399,#059669)', prefix: '' },
//   { key: 'pendingFees', label: 'Pending Fees', icon: FaMoneyBillAlt, grad: 'linear-gradient(135deg,#fb923c,#dc2626)', prefix: '₵' },
// ];

// /* ══════════════════════════════════════════════
//    CUSTOM TOOLTIP
// ══════════════════════════════════════════════ */
// const CustomTooltip = ({ active, payload, label }) => {
//   const theme = useTheme();
//   if (!active || !payload?.length) return null;
//   return (
//     <TooltipBox theme={theme}>
//       <div style={{ fontWeight: 700, marginBottom: 6, color: theme.text }}>{label}</div>
//       {payload.map(p => (
//         <div key={p.name} style={{ color: p.color, marginBottom: 3 }}>
//           {p.name}: <strong>{p.value}%</strong>
//         </div>
//       ))}
//     </TooltipBox>
//   );
// };

// /* ══════════════════════════════════════════════
//    MAIN COMPONENT
// ══════════════════════════════════════════════ */
// const AdminDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const theme = useTheme();

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [events, setEvents] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const [formData, setFormData] = useState({
//     title: "", event_date: "", end_date: "",
//     start_time: "", end_time: "", description: "",
//     role: "all", is_all_day: false,
//   });

//   const [dashboardData, setDashboardData] = useState({
//     stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0 },
//     charts: { monthlyAttendanceTrend: [] },
//   });
//   const [animatedStats, setAnimatedStats] = useState({
//     students: 0, teachers: 0, parents: 0, pendingFees: 0,
//   });
//   const [selectedMonth, setSelectedMonth] = useState("all");

//   useEffect(() => { fetchDashboardData(); fetchUpcomingEvents(); }, []);

//   const fetchUpcomingEvents = async () => {
//     try {
//       const res = await api.get("/api/upcomingEvents");
//       setEvents(res.data);
//     } catch { }
//   };

//   const fetchDashboardData = async () => {
//     setLoading(true); setError(null);
//     try {
//       const res = await api.get("/api/dashboard/admin-summary");
//       setDashboardData(res.data);
//       animateStats(res.data.stats);
//     } catch {
//       setError("Failed to load dashboard data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const animateStats = (stats) => {
//     Object.keys(stats).forEach(k => {
//       countUp(0, stats[k] || 0, 1800, v =>
//         setAnimatedStats(p => ({ ...p, [k]: v }))
//       );
//     });
//   };

//   const handleInput = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       await api.post("/api/upcomingEvents", {
//         ...formData,
//         role: formData.role === "all" ? null : formData.role,
//         start_time: formData.start_time || null,
//         end_time: formData.end_time || null,
//         end_date: formData.end_date || null,
//       });
//       setShowModal(false);
//       setFormData({ title: "", event_date: "", end_date: "", start_time: "", end_time: "", description: "", role: "all", is_all_day: false });
//       fetchUpcomingEvents();
//     } catch {
//       alert("Failed to create event");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this event?")) return;
//     try {
//       await api.delete(`/api/upcomingEvents/${id}`);
//       fetchUpcomingEvents();
//     } catch { alert("Failed to delete event"); }
//   };

//   const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];
//   const availableMonths = ["all", ...new Set(monthlyTrend.map(i => i.month))];
//   const chartData = selectedMonth === "all"
//     ? monthlyTrend
//     : monthlyTrend.filter(i => i.month === selectedMonth);

//   const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', {
//     weekday: 'short', month: 'short', day: 'numeric'
//   }) : '';

//   return (
//     <Page>
//       {/* ── Header ── */}
//       <Header>
//         <div className="titles">
//           <h1>Welcome back, {user?.first_name || "Admin"} 👋</h1>
//           <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
//         </div>
//         <RefreshBtn onClick={() => { fetchDashboardData(); fetchUpcomingEvents(); }}>
//           <FaSyncAlt size={13} /> Refresh
//         </RefreshBtn>
//       </Header>

//       {/* ── Stat Cards ── */}
//       <StatsGrid>
//         {STATS_CONFIG.map(({ key, label, icon: Icon, grad, prefix }) => (
//           <StatCard key={key} $grad={grad}>
//             <StatIcon><Icon size={18} color="#fff" /></StatIcon>
//             <StatNumber>
//               {loading ? '—' : `${prefix}${animatedStats[key]?.toLocaleString() ?? 0}`}
//             </StatNumber>
//             <StatLabel>{label}</StatLabel>
//           </StatCard>
//         ))}
//       </StatsGrid>

//       {/* ── Main content ── */}
//       <MainGrid>
//         {/* Left — chart */}
//         <Card>
//           <CardHeader>
//             <CardTitle>
//               <FaChartLine size={16} color={theme.primary} />
//               Monthly Attendance Trend
//             </CardTitle>
//           </CardHeader>

//           <FilterRow>
//             <label>Month:</label>
//             <StyledSelect value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
//               {availableMonths.map(m => (
//                 <option key={m} value={m}>{m === "all" ? "All Months" : m}</option>
//               ))}
//             </StyledSelect>
//           </FilterRow>

//           {loading ? (
//             <LoadingState>
//               <div className="spinner" />
//               Loading chart data…
//             </LoadingState>
//           ) : chartData.length > 0 ? (
//             <ResponsiveContainer width="100%" height={300}>
//               <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
//                 <CartesianGrid strokeDasharray="3 3" stroke={theme.border} />
//                 <XAxis
//                   dataKey="month"
//                   tick={{ fill: theme.muted, fontSize: 11, fontFamily: 'Sora' }}
//                   axisLine={{ stroke: theme.border }}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   domain={[0, 100]}
//                   tick={{ fill: theme.muted, fontSize: 11, fontFamily: 'Sora' }}
//                   axisLine={{ stroke: theme.border }}
//                   tickLine={false}
//                   tickFormatter={v => `${v}%`}
//                 />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Legend
//                   wrapperStyle={{ fontFamily: 'Sora', fontSize: 12, color: theme.muted }}
//                 />
//                 <Line
//                   type="monotone" dataKey="rate" name="Present Rate"
//                   stroke={theme.primary} strokeWidth={2.5}
//                   dot={{ fill: theme.primary, r: 3 }}
//                   activeDot={{ r: 5 }}
//                 />
//                 <Line
//                   type="monotone" dataKey="absent_rate" name="Absent Rate"
//                   stroke="#ef4444" strokeWidth={2.5}
//                   dot={{ fill: '#ef4444', r: 3 }}
//                   activeDot={{ r: 5 }}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           ) : (
//             <EmptyState>
//               <FaChartLine size={36} />
//               <p>No attendance data yet</p>
//               <small>Data will appear once attendance is recorded</small>
//             </EmptyState>
//           )}
//         </Card>

//         {/* Right — events */}
//         <Card>
//           <CardHeader>
//             <CardTitle>
//               <FaCalendarAlt size={15} color={theme.primary} />
//               Upcoming Events
//             </CardTitle>
//             <AddBtn onClick={() => setShowModal(true)}>
//               <FaPlus size={11} /> Add Event
//             </AddBtn>
//           </CardHeader>

//           <EventsScroll>
//             {events.length === 0 ? (
//               <EmptyState>
//                 <FaCalendarAlt size={36} />
//                 <p>No events scheduled</p>
//                 <small>Click "Add Event" to create one</small>
//               </EmptyState>
//             ) : events.map(ev => (
//               <EventCard key={ev.id}>
//                 <EventHeader>
//                   <EventTitle>{ev.title}</EventTitle>
//                   <DeleteBtn onClick={() => handleDelete(ev.id)}>
//                     <FaTrash size={10} /> Delete
//                   </DeleteBtn>
//                 </EventHeader>

//                 <EventMeta>
//                   <MetaChip>
//                     <FaCalendarAlt size={10} />
//                     {formatDate(ev.event_date)}
//                     {ev.end_date && ` → ${formatDate(ev.end_date)}`}
//                   </MetaChip>

//                   {ev.is_all_day
//                     ? <AllDayBadge>All Day</AllDayBadge>
//                     : ev.start_time && (
//                       <MetaChip>
//                         <FaClock size={10} />
//                         {ev.start_time}{ev.end_time ? ` – ${ev.end_time}` : ''}
//                       </MetaChip>
//                     )
//                   }

//                   <RoleBadge $role={ev.role || 'all'}>
//                     {ev.role === 'teacher' ? '👨‍🏫 Teachers'
//                       : ev.role === 'parent' ? '👨‍👩‍👧 Parents'
//                         : '🌐 All'}
//                   </RoleBadge>
//                 </EventMeta>

//                 {ev.description && <EventDesc>{ev.description}</EventDesc>}
//               </EventCard>
//             ))}
//           </EventsScroll>
//         </Card>
//       </MainGrid>

//       {/* ── Create Event Modal ── */}
//       {showModal && (
//         <Overlay>
//           <Modal>
//             <ModalHeader>
//               <div>
//                 <h2>Create New Event</h2>
//                 <div className="sub">Multi-day events? Set a start and end date.</div>
//               </div>
//               <CloseBtn onClick={() => setShowModal(false)}>
//                 <FaTimes size={14} />
//               </CloseBtn>
//             </ModalHeader>

//             <form onSubmit={handleCreate}>
//               <FormGroup>
//                 <label>Event Title *</label>
//                 <Input name="title" placeholder="e.g. Sports Day, Parent-Teacher Meeting" required value={formData.title} onChange={handleInput} />
//               </FormGroup>

//               <TwoCol>
//                 <FormGroup>
//                   <label>Start Date *</label>
//                   <Input type="date" name="event_date" required value={formData.event_date} onChange={handleInput} />
//                 </FormGroup>
//                 <FormGroup>
//                   <label>End Date (optional)</label>
//                   <Input type="date" name="end_date" value={formData.end_date} onChange={handleInput} />
//                 </FormGroup>
//               </TwoCol>

//               <CheckLabel>
//                 <input type="checkbox" name="is_all_day" checked={formData.is_all_day} onChange={handleInput} />
//                 All Day Event
//               </CheckLabel>

//               {!formData.is_all_day && (
//                 <TwoCol>
//                   <FormGroup>
//                     <label>Start Time</label>
//                     <Input type="time" name="start_time" value={formData.start_time} onChange={handleInput} />
//                   </FormGroup>
//                   <FormGroup>
//                     <label>End Time</label>
//                     <Input type="time" name="end_time" value={formData.end_time} onChange={handleInput} />
//                   </FormGroup>
//                 </TwoCol>
//               )}

//               <FormGroup>
//                 <label>Description (optional)</label>
//                 <Textarea name="description" placeholder="Describe the event…" rows={3} value={formData.description} onChange={handleInput} />
//               </FormGroup>

//               <FormGroup>
//                 <label>Audience</label>
//                 <ModalSelect name="role" value={formData.role || "all"} onChange={handleInput}>
//                   <option value="all">🌐 All Users</option>
//                   <option value="teacher">👨‍🏫 Teachers Only</option>
//                   <option value="parent">👨‍👩‍👧 Parents Only</option>
//                 </ModalSelect>
//               </FormGroup>

//               <ModalActions>
//                 <CancelBtn type="button" onClick={() => setShowModal(false)}>
//                   Cancel
//                 </CancelBtn>
//                 <SubmitBtn type="submit" disabled={submitting}>
//                   {submitting ? 'Creating…' : 'Create Event'}
//                 </SubmitBtn>
//               </ModalActions>
//             </form>
//           </Modal>
//         </Overlay>
//       )}
//     </Page>
//   );
// };

// export default AdminDashboard;



// src/pages/Admin/AdminDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import styled, { useTheme } from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import { useToast } from "../../components/Global/Toast";
import {
  FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt,
  FaPlus, FaCalendarAlt, FaClock, FaMoneyBillAlt,
  FaTrash, FaTimes, FaChartLine,
} from "react-icons/fa";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";

/* ─── count-up utility ─── */
const countUp = (start, end, duration, setter) => {
  if (start === end) return setter(end);
  let startTime = null;
  const animate = (ts) => {
    if (!startTime) startTime = ts;
    const p = Math.min((ts - startTime) / duration, 1);
    setter(Math.floor(p * (end - start) + start));
    if (p < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
};

/* ══════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 16px; }
  @media (max-width: 480px) { padding: 12px; }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;

  .titles h1 {
    margin: 0;
    font-size: clamp(1.5rem, 4vw, 2.2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
  .titles p {
    color: ${({ theme }) => theme.muted};
    margin: 6px 0 0;
    font-size: 0.9rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

const RefreshBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  font-size: 13.5px;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);

  &:hover  { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  svg { transition: transform 0.4s; }
  &:hover svg { transform: rotate(180deg); }
`;

/* Stat Cards */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 28px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
`;

const StatCard = styled.div`
  background: ${({ $grad }) => $grad};
  border-radius: 20px;
  padding: 24px 20px;
  color: #fff;
  position: relative;
  overflow: hidden;
  min-height: 130px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.18);
  transition: transform 0.25s, box-shadow 0.25s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 36px rgba(0,0,0,0.25);
  }

  &::after {
    content: '';
    position: absolute;
    right: -20px; bottom: -20px;
    width: 100px; height: 100px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
  }
  &::before {
    content: '';
    position: absolute;
    right: 20px; bottom: 20px;
    width: 60px; height: 60px;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
  }

  @media (max-width: 480px) {
    padding: 16px 14px;
    min-height: 100px;
    border-radius: 14px;
  }
`;

const StatIcon = styled.div`
  width: 40px; height: 40px;
  border-radius: 12px;
  background: rgba(255,255,255,0.2);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
  position: relative; z-index: 1;

  @media (max-width: 480px) { width: 32px; height: 32px; border-radius: 9px; margin-bottom: 10px; }
`;

const StatNumber = styled.div`
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  line-height: 1;
  color: #fff;
  font-family: 'Sora', sans-serif;
  position: relative; z-index: 1;
  text-shadow: 0 2px 8px rgba(0,0,0,0.25);
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  margin-top: 6px;
  opacity: 0.9;
  font-weight: 500;
  font-family: 'Sora', sans-serif;
  position: relative; z-index: 1;
`;

/* Main Grid */
const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
  align-items: start;

  @media (max-width: 1100px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;

  @media (max-width: 480px) { padding: 16px; border-radius: 14px; }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 12px;
  flex-wrap: wrap;
`;

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex; align-items: center; gap: 9px;
  transition: color 0.35s;
`;

const FilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  flex-wrap: wrap;

  label {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
    transition: color 0.35s;
  }
`;

const StyledSelect = styled.select`
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const TooltipBox = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  padding: 10px 14px;
  box-shadow: ${({ theme }) => theme.shadow};
  font-family: 'Sora', sans-serif;
  font-size: 12px;
  color: ${({ theme }) => theme.text};
`;

const AddBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  border: none;
  padding: 8px 14px;
  border-radius: 10px;
  font-size: 12.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex; align-items: center; gap: 6px;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 3px 10px rgba(0,0,0,0.12);

  &:hover  { opacity: 0.85; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
`;

const EventCard = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 3px solid ${({ theme }) => theme.primary};
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 12px;
  transition: transform 0.2s, box-shadow 0.2s, background 0.35s, border-color 0.35s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow};
    border-left-color: ${({ theme }) => theme.primary2};
  }
  &:last-child { margin-bottom: 0; }
`;

const EventTitle = styled.div`
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  font-family: 'Sora', sans-serif;
  margin-bottom: 8px;
  transition: color 0.35s;
`;

const EventMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
  align-items: center;
`;

const MetaChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.textSecondary};
  background: ${({ theme }) => theme.activeBg};
  padding: 3px 9px;
  border-radius: 99px;
  transition: background 0.35s, color 0.35s;
`;

const RoleBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  padding: 3px 10px;
  border-radius: 99px;
  background: ${({ $role, theme }) =>
    $role === 'teacher' ? 'rgba(59,130,246,0.12)'
      : $role === 'parent' ? 'rgba(16,185,129,0.12)'
        : theme.activeBg};
  color: ${({ $role }) =>
    $role === 'teacher' ? '#3b82f6'
      : $role === 'parent' ? '#10b981'
        : '#a78bfa'};
  transition: background 0.35s;
`;

const AllDayBadge = styled.span`
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 99px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff;
`;

const EventDesc = styled.p`
  margin: 8px 0 0;
  font-size: 12.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  line-height: 1.5;
  transition: color 0.35s;
`;

const DeleteBtn = styled.button`
  background: rgba(239,68,68,0.1);
  color: #ef4444;
  border: none;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex; align-items: center; gap: 5px;
  transition: background 0.2s;
  white-space: nowrap;

  &:hover { background: rgba(239,68,68,0.2); }
`;

const EventHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 4px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { margin-bottom: 14px; opacity: 0.25; }
  p  { font-size: 14px; margin: 0 0 6px; font-weight: 600; }
  small { font-size: 12px; }
`;

const EventsScroll = styled.div`
  max-height: 520px;
  overflow-y: auto;
  padding-right: 4px;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.border};
    border-radius: 99px;
  }
`;

/* Modal */
const Overlay = styled.div`
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(5px);
  display: flex; align-items: center; justify-content: center;
  z-index: 2000;
  padding: 16px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px 28px 24px;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s, border-color 0.35s;

  h2 {
    margin: 0 0 6px;
    font-size: 1.3rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
  }
  .sub {
    color: ${({ theme }) => theme.muted};
    font-size: 13px;
    margin-bottom: 22px;
    font-family: 'Sora', sans-serif;
  }

  @media (max-width: 480px) { padding: 20px 16px 18px; border-radius: 16px; }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
`;

const CloseBtn = styled.button`
  background: ${({ theme }) => theme.hoverBg};
  border: none; border-radius: 9px;
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: ${({ theme }) => theme.muted};
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
  &:hover { background: rgba(239,68,68,0.12); color: #ef4444; }
`;

const FormGroup = styled.div`
  margin-bottom: 14px;

  label {
    display: block;
    font-size: 11.5px;
    font-weight: 600;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 6px;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 11px 14px;
  border-radius: 11px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 11px 14px;
  border-radius: 11px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const ModalSelect = styled.select`
  width: 100%;
  padding: 11px 14px;
  border-radius: 11px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 400px) { grid-template-columns: 1fr; }
`;

const CheckLabel = styled.label`
  display: flex !important;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-size: 13.5px !important;
  font-family: 'Sora', sans-serif !important;
  color: ${({ theme }) => theme.text} !important;
  margin-bottom: 14px;

  input[type="checkbox"] {
    width: 16px; height: 16px;
    accent-color: ${({ theme }) => theme.primary};
    cursor: pointer;
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;

  @media (max-width: 400px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 13px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.textSecondary};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const SubmitBtn = styled.button`
  flex: 1;
  padding: 13px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);

  &:hover  { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
`;

/* Confirmation Modal */
const ConfirmDialog = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2100;
  padding: 16px;
`;

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 400px;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadowStrong};
`;

const ConfirmTitle = styled.h3`
  margin: 0 0 12px 0;
  font-size: 1.15rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const ConfirmText = styled.p`
  margin: 0 0 24px 0;
  color: ${({ theme }) => theme.muted};
  line-height: 1.5;
`;

/* ══════════════════════════════════════════════
   STAT CONFIG
══════════════════════════════════════════════ */
const STATS_CONFIG = [
  { key: 'students', label: 'Students', icon: FaUsers, grad: 'linear-gradient(135deg,#a78bfa,#7c3aed)', prefix: '' },
  { key: 'teachers', label: 'Teachers', icon: FaChalkboardTeacher, grad: 'linear-gradient(135deg,#60a5fa,#2563eb)', prefix: '' },
  { key: 'parents', label: 'Parents', icon: FaUserTie, grad: 'linear-gradient(135deg,#34d399,#059669)', prefix: '' },
  { key: 'pendingFees', label: 'Pending Fees', icon: FaMoneyBillAlt, grad: 'linear-gradient(135deg,#fb923c,#dc2626)', prefix: '₵' },
];

/* Custom Tooltip */
const CustomTooltip = ({ active, payload, label }) => {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <TooltipBox theme={theme}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: theme.text }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: 3 }}>
          {p.name}: <strong>{p.value}%</strong>
        </div>
      ))}
    </TooltipBox>
  );
};

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const theme = useTheme();
  const { addToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const [formData, setFormData] = useState({
    title: "", event_date: "", end_date: "",
    start_time: "", end_time: "", description: "",
    role: "all", is_all_day: false,
  });

  const [dashboardData, setDashboardData] = useState({
    stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0 },
    charts: { monthlyAttendanceTrend: [] },
  });
  const [animatedStats, setAnimatedStats] = useState({
    students: 0, teachers: 0, parents: 0, pendingFees: 0,
  });
  const [selectedMonth, setSelectedMonth] = useState("all");

  useEffect(() => {
    fetchDashboardData();
    fetchUpcomingEvents();
  }, []);

  const fetchUpcomingEvents = async () => {
    try {
      const res = await api.get("/api/upcomingEvents");
      setEvents(res.data);
    } catch (err) {
      addToast("Failed to load upcoming events", "error");
    }
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/dashboard/admin-summary");
      setDashboardData(res.data);
      animateStats(res.data.stats);
    } catch (err) {
      addToast("Failed to load dashboard data", "error");
    } finally {
      setLoading(false);
    }
  };

  const animateStats = (stats) => {
    Object.keys(stats).forEach(k => {
      countUp(0, stats[k] || 0, 1800, v =>
        setAnimatedStats(p => ({ ...p, [k]: v }))
      );
    });
  };

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/api/upcomingEvents", {
        ...formData,
        role: formData.role === "all" ? null : formData.role,
        start_time: formData.start_time || null,
        end_time: formData.end_time || null,
        end_date: formData.end_date || null,
      });

      addToast("Event created successfully!", "success");
      setShowModal(false);
      setFormData({ title: "", event_date: "", end_date: "", start_time: "", end_time: "", description: "", role: "all", is_all_day: false });
      fetchUpcomingEvents();
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to create event";
      addToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (id) => {
    setConfirmDelete(id);
  };

  const deleteEvent = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/api/upcomingEvents/${id}`);
      addToast("Event deleted successfully", "success");
      setConfirmDelete(null);
      fetchUpcomingEvents();
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to delete event";
      addToast(msg, "error");
    } finally {
      setDeleting(null);
    }
  };

  const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];
  const availableMonths = ["all", ...new Set(monthlyTrend.map(i => i.month))];
  const chartData = selectedMonth === "all"
    ? monthlyTrend
    : monthlyTrend.filter(i => i.month === selectedMonth);

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric'
  }) : '';

  return (
    <Page>
      <Header>
        <div className="titles">
          <h1>Welcome back, {user?.first_name || "Admin"} 👋</h1>
          <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <RefreshBtn onClick={() => { fetchDashboardData(); fetchUpcomingEvents(); }}>
          <FaSyncAlt size={13} /> Refresh
        </RefreshBtn>
      </Header>

      <StatsGrid>
        {STATS_CONFIG.map(({ key, label, icon: Icon, grad, prefix }) => (
          <StatCard key={key} $grad={grad}>
            <StatIcon><Icon size={18} color="#fff" /></StatIcon>
            <StatNumber>
              {loading ? '—' : `${prefix}${animatedStats[key]?.toLocaleString() ?? 0}`}
            </StatNumber>
            <StatLabel>{label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>

      <MainGrid>
        {/* Chart Card */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaChartLine size={16} color={theme.primary} />
              Monthly Attendance Trend
            </CardTitle>
          </CardHeader>

          <FilterRow>
            <label>Month:</label>
            <StyledSelect value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
              {availableMonths.map(m => (
                <option key={m} value={m}>{m === "all" ? "All Months" : m}</option>
              ))}
            </StyledSelect>
          </FilterRow>

          {loading ? (
            <EmptyState>
              <p>Loading chart data...</p>
            </EmptyState>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.border} />
                <XAxis dataKey="month" tick={{ fill: theme.muted, fontSize: 11, fontFamily: 'Sora' }} axisLine={{ stroke: theme.border }} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: theme.muted, fontSize: 11, fontFamily: 'Sora' }} axisLine={{ stroke: theme.border }} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontFamily: 'Sora', fontSize: 12, color: theme.muted }} />
                <Line type="monotone" dataKey="rate" name="Present Rate" stroke={theme.primary} strokeWidth={2.5} dot={{ fill: theme.primary, r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="absent_rate" name="Absent Rate" stroke="#ef4444" strokeWidth={2.5} dot={{ fill: '#ef4444', r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState>
              <FaChartLine size={36} />
              <p>No attendance data yet</p>
              <small>Data will appear once attendance is recorded</small>
            </EmptyState>
          )}
        </Card>

        {/* Events Card */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaCalendarAlt size={15} color={theme.primary} />
              Upcoming Events
            </CardTitle>
            <AddBtn onClick={() => setShowModal(true)}>
              <FaPlus size={11} /> Add Event
            </AddBtn>
          </CardHeader>

          <EventsScroll>
            {events.length === 0 ? (
              <EmptyState>
                <FaCalendarAlt size={36} />
                <p>No events scheduled</p>
                <small>Click "Add Event" to create one</small>
              </EmptyState>
            ) : events.map(ev => (
              <EventCard key={ev.id}>
                <EventHeader>
                  <EventTitle>{ev.title}</EventTitle>
                  <DeleteBtn onClick={() => handleDeleteClick(ev.id)} disabled={deleting === ev.id}>
                    <FaTrash size={10} /> Delete
                  </DeleteBtn>
                </EventHeader>

                <EventMeta>
                  <MetaChip>
                    <FaCalendarAlt size={10} />
                    {formatDate(ev.event_date)}
                    {ev.end_date && ` → ${formatDate(ev.end_date)}`}
                  </MetaChip>

                  {ev.is_all_day ? (
                    <AllDayBadge>All Day</AllDayBadge>
                  ) : ev.start_time && (
                    <MetaChip>
                      <FaClock size={10} />
                      {ev.start_time}{ev.end_time ? ` – ${ev.end_time}` : ''}
                    </MetaChip>
                  )}

                  <RoleBadge $role={ev.role || 'all'}>
                    {ev.role === 'teacher' ? '👨‍🏫 Teachers'
                      : ev.role === 'parent' ? '👨‍👩‍👧 Parents'
                        : '🌐 All'}
                  </RoleBadge>
                </EventMeta>

                {ev.description && <EventDesc>{ev.description}</EventDesc>}
              </EventCard>
            ))}
          </EventsScroll>
        </Card>
      </MainGrid>

      {/* Create Event Modal */}
      {showModal && (
        <Overlay>
          <Modal>
            <ModalHeader>
              <div>
                <h2>Create New Event</h2>
                <div className="sub">Multi-day events? Set a start and end date.</div>
              </div>
              <CloseBtn onClick={() => setShowModal(false)}>
                <FaTimes size={14} />
              </CloseBtn>
            </ModalHeader>

            <form onSubmit={handleCreate}>
              <FormGroup>
                <label>Event Title *</label>
                <Input name="title" placeholder="e.g. Sports Day, Parent-Teacher Meeting" required value={formData.title} onChange={handleInput} />
              </FormGroup>

              <TwoCol>
                <FormGroup>
                  <label>Start Date *</label>
                  <Input type="date" name="event_date" required value={formData.event_date} onChange={handleInput} />
                </FormGroup>
                <FormGroup>
                  <label>End Date (optional)</label>
                  <Input type="date" name="end_date" value={formData.end_date} onChange={handleInput} />
                </FormGroup>
              </TwoCol>

              <CheckLabel>
                <input type="checkbox" name="is_all_day" checked={formData.is_all_day} onChange={handleInput} />
                All Day Event
              </CheckLabel>

              {!formData.is_all_day && (
                <TwoCol>
                  <FormGroup>
                    <label>Start Time</label>
                    <Input type="time" name="start_time" value={formData.start_time} onChange={handleInput} />
                  </FormGroup>
                  <FormGroup>
                    <label>End Time</label>
                    <Input type="time" name="end_time" value={formData.end_time} onChange={handleInput} />
                  </FormGroup>
                </TwoCol>
              )}

              <FormGroup>
                <label>Description (optional)</label>
                <Textarea name="description" placeholder="Describe the event…" rows={3} value={formData.description} onChange={handleInput} />
              </FormGroup>

              <FormGroup>
                <label>Audience</label>
                <ModalSelect name="role" value={formData.role || "all"} onChange={handleInput}>
                  <option value="all">🌐 All Users</option>
                  <option value="teacher">👨‍🏫 Teachers Only</option>
                  <option value="parent">👨‍👩‍👧 Parents Only</option>
                </ModalSelect>
              </FormGroup>

              <ModalActions>
                <CancelBtn type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </CancelBtn>
                <SubmitBtn type="submit" disabled={submitting}>
                  {submitting ? 'Creating…' : 'Create Event'}
                </SubmitBtn>
              </ModalActions>
            </form>
          </Modal>
        </Overlay>
      )}

      {/* Delete Confirmation */}
      {confirmDelete !== null && (
        <ConfirmDialog onClick={() => setConfirmDelete(null)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <ConfirmTitle>Delete Event?</ConfirmTitle>
            <ConfirmText>
              Are you sure you want to delete this event? This action cannot be undone.
            </ConfirmText>
            <ModalActions>
              <CancelBtn onClick={() => setConfirmDelete(null)}>
                Cancel
              </CancelBtn>
              <ConfirmBtn
                onClick={() => deleteEvent(confirmDelete)}
                disabled={deleting === confirmDelete}
              >
                {deleting === confirmDelete ? "Deleting..." : "Delete"}
              </ConfirmBtn>
            </ModalActions>
          </ConfirmModal>
        </ConfirmDialog>
      )}
    </Page>
  );
};

export default AdminDashboard;