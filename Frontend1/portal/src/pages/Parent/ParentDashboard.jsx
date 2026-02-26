// // import React from 'react';
// // import styled from 'styled-components';
// // import { FaCalendarCheck, FaMoneyBillWave, FaBullseye, FaChild } from 'react-icons/fa';
// // import StatCard from '../../components/Dashboard/StatCard';
// // import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // // --- Styled Components ---

// // const DashboardContainer = styled.div`
// //   /* Ensures padding and overall look is consistent */
// // `;

// // const HeaderSection = styled.div`
// //   margin-bottom: 30px;
// //   h1 {
// //     display: flex;
// //     align-items: center;
// //     gap: 10px;
// //   }
// // `;

// // const DashboardGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
// //   gap: 20px;
// //   margin-bottom: 30px;
// // `;

// // const ChartSection = styled.div`
// //   display: grid;
// //   grid-template-columns: 1fr 1fr;
// //   gap: 20px;
// //   margin-bottom: 30px;
  
// //   @media (max-width: 992px) {
// //     grid-template-columns: 1fr;
// //   }
// // `;

// // const NotificationCard = styled.div`
// //   background: ${({ theme }) => theme.cardBackground};
// //   padding: 20px;
// //   border-radius: 8px;
// //   box-shadow: ${({ theme }) => theme.boxShadow};
// //   border-left: 5px solid ${({ theme }) => theme.primary};
// // `;

// // // --- Component ---

// // const ParentDashboard = () => {
// //   // Mock Parent Data - In a real app, this would be fetched based on the logged-in user's child ID(s)
// //   const childName = "Alex Johnson (Grade 8)";
  
// //   const stats = [
// //     { title: 'Weekly Attendance Rate', value: '98%', icon: FaCalendarCheck, color: '#28A745' },
// //     { title: 'Outstanding Fee Balance', value: '$250', icon: FaMoneyBillWave, color: '#DC3545' },
// //     { title: 'Recent Test Score', value: 'B+', icon: FaBullseye, color: '#FFC107' },
// //     { title: 'Upcoming Events', value: 'PTA Meeting (Fri)', icon: FaChild, color: '#007BFF' },
// //   ];
  
// //   return (
// //     <DashboardContainer>
// //       <HeaderSection>
// //         <h1>Welcome, Parent! 👋</h1>
// //         <h2>Monitoring: **{childName}**</h2>
// //       </HeaderSection>
      
// //       {/* 1. Key Statistics Cards */}
// //       <DashboardGrid>
// //         {stats.map((stat, index) => (
// //           <StatCard 
// //             key={index}
// //             title={stat.title}
// //             value={stat.value}
// //             icon={stat.icon}
// //             iconColor={stat.color}
// //           />
// //         ))}
// //       </DashboardGrid>
      
// //       <hr />

// //       {/* 2. Notifications & Quick Status */}
// //       <h2>Important Updates</h2>
// //       <NotificationCard>
// //         <p><strong>Official Alert:</strong> Grade 8 Mid-Term Exams will be held next week. Please check the timetable in the notifications section.</p>
// //         <p style={{ marginTop: '10px', fontSize: '0.85em', color: '#6c757d' }}>Posted by Admin on Oct 25, 2025</p>
// //       </NotificationCard>
      
// //       <hr />

// //       {/* 3. Academic & Trend Charts (Visual Summary) */}
// //       <h2>Child's Performance Trends</h2>
// //       <ChartSection>
// //         <ChartsPlaceholder title="Weekly Attendance Trends" />
// //         <ChartsPlaceholder title="Academic Performance Progress (Last 3 Terms)" />
// //       </ChartSection>
      
// //       {/* 4. Homework & Project Results Summary (New Feature) */}
// //       <hr />
// //       <h2>Recent Grades Summary</h2>
// //       <p>This section provides a summary of the child's results for homework, classwork, and projects, allowing parents to see the overall semester performance and final grade.</p>
      
// //       <NotificationCard style={{ borderLeft: '5px solid #00BFFF' }}>
// //         <strong>Current Semester Grade: A-</strong> (Updated: October 30)
// //         <p style={{ margin: '10px 0 0' }}>**Homework Average:** 92% | **Project Average:** 85%</p>
// //       </NotificationCard>

// //     </DashboardContainer>
// //   );
// // };

// // export default ParentDashboard;







// // import React, { useEffect, useState } from 'react';
// // import styled from 'styled-components';
// // import { Link } from 'react-router-dom';
// // import api from "../../api/api";
// // import { 
// //   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
// //   FaChartLine, FaExclamationTriangle, FaCheckCircle ,FaBullseye
// // } from 'react-icons/fa';

// // // ────────────────────────────────────────────────
// // // Styled Components
// // // ────────────────────────────────────────────────

// // const DashboardContainer = styled.div`
// //   padding: 24px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 32px;

// //   h1 {
// //     font-size: 2.2rem;
// //     margin: 0 0 8px 0;
// //     color: #2c3e50;
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //   }

// //   .subtitle {
// //     color: #555;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const WardSelector = styled.div`
// //   display: flex;
// //   flex-wrap: wrap;
// //   gap: 16px;
// //   margin-bottom: 32px;
// // `;

// // const WardCard = styled.div`
// //   background: white;
// //   border-radius: 12px;
// //   padding: 20px;
// //   box-shadow: 0 4px 16px rgba(0,0,0,0.08);
// //   flex: 1;
// //   min-width: 280px;
// //   cursor: pointer;
// //   transition: all 0.2s;

// //   &:hover {
// //     transform: translateY(-4px);
// //     box-shadow: 0 8px 24px rgba(0,0,0,0.12);
// //   }

// //   &.active {
// //     border: 2px solid #28a745;
// //     background: #f8fff8;
// //   }

// //   h3 {
// //     margin: 0 0 8px 0;
// //     color: #1b5e20;
// //   }

// //   p {
// //     margin: 4px 0;
// //     color: #555;
// //   }
// // `;

// // const StatsGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// //   gap: 20px;
// //   margin-bottom: 40px;
// // `;

// // const StatCardStyled = styled.div`
// //   background: white;
// //   border-radius: 12px;
// //   padding: 24px;
// //   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
// //   display: flex;
// //   align-items: center;
// //   gap: 20px;
// //   border-left: 6px solid ${({ color }) => color};

// //   .icon {
// //     font-size: 40px;
// //     color: ${({ color }) => color};
// //   }

// //   .content h3 {
// //     margin: 0 0 4px 0;
// //     font-size: 14px;
// //     color: #666;
// //     text-transform: uppercase;
// //   }

// //   .value {
// //     margin: 0;
// //     font-size: 28px;
// //     font-weight: 700;
// //     color: #2c3e50;
// //   }
// // `;

// // const SummaryCard = styled.div`
// //   background: white;
// //   border-radius: 12px;
// //   padding: 24px;
// //   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
// //   margin-bottom: 32px;

// //   h2 {
// //     margin-top: 0;
// //     color: #2c3e50;
// //   }

// //   .empty {
// //     text-align: center;
// //     color: #888;
// //     padding: 40px 0;
// //   }
// // `;

// // // ────────────────────────────────────────────────
// // // Main Component
// // // ────────────────────────────────────────────────

// // const ParentDashboard = () => {
// //   const [wards, setWards] = useState([]);
// //   const [selectedWard, setSelectedWard] = useState(null);
// //   const [attendanceSummary, setAttendanceSummary] = useState(null);
// //   const [feeSummary, setFeeSummary] = useState(null);
// //   const [reportSummary, setReportSummary] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchParentData = async () => {
// //       try {
// //         setLoading(true);
// //         setError(null);

// //         // 1. Get all wards
// //         const wardsRes = await api.get('/api/parents/my-wards');
// //         const loadedWards = wardsRes.data || [];
// //         setWards(loadedWards);

// //         // Auto-select first ward if only one exists
// //         if (loadedWards.length === 1) {
// //           setSelectedWard(loadedWards[0]);
// //         }
// //       } catch (err) {
// //         console.error("Dashboard fetch error:", err);
// //         setError("Failed to load dashboard data. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchParentData();
// //   }, []);

// //   // Load child-specific data when a ward is selected
// //   useEffect(() => {
// //     if (!selectedWard) return;

// //     const fetchWardDetails = async () => {
// //       try {
// //         const studentId = selectedWard.id;

// //         // A. Attendance summary (using your existing endpoint)
// //         const attRes = await api.get(`/api/attendance/student/${studentId}/history`);
// //         const attendanceRecords = attRes.data.attendance || [];
// //         const presentCount = attendanceRecords.filter(r => r.status.toLowerCase() === 'present').length;
// //         const totalRecords = attendanceRecords.length;
// //         const attendanceRate = totalRecords > 0 ? ((presentCount / totalRecords) * 100).toFixed(0) + '%' : '—';

// //         setAttendanceSummary({ rate: attendanceRate });

// //         // B. Fee summary (you can expand this when you have a per-student fee endpoint)
// //         // For now: placeholder / mock
// //         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });

// //         // C. Academic report summary (using your new parent-safe endpoint)
// //         const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
// //         const subjects = reportRes.data.subjects || [];
// //         const overallAvg = subjects.length > 0 
// //           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
// //           : '—';

// //         setReportSummary({ average: overallAvg + '%', grade: subjects[0]?.letterGrade || '—' });
// //       } catch (err) {
// //         console.error("Ward details error:", err);
// //       }
// //     };

// //     fetchWardDetails();
// //   }, [selectedWard]);

// //   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
// //   if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

// //   return (
// //     <DashboardContainer>
// //       <Header>
// //         <h1>Welcome back! 👋</h1>
// //         {wards.length > 0 && (
// //           <p className="subtitle">
// //             Monitoring your ward{wards.length > 1 ? 's' : ''} • {wards.length} child{wards.length !== 1 ? 'ren' : ''}
// //           </p>
// //         )}
// //       </Header>

// //       {/* Ward Selector – only shown if multiple children */}
// //       {wards.length > 1 && (
// //         <WardSelector>
// //           {wards.map(ward => (
// //             <WardCard
// //               key={ward.id}
// //               className={selectedWard?.id === ward.id ? 'active' : ''}
// //               onClick={() => setSelectedWard(ward)}
// //             >
// //               <h3>{ward.first_name} {ward.last_name}</h3>
// //               <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
// //             </WardCard>
// //           ))}
// //         </WardSelector>
// //       )}

// //       {/* If no wards */}
// //       {wards.length === 0 && (
// //         <SummaryCard>
// //           <div className="empty">
// //             <h2>No wards linked yet</h2>
// //             <p>Contact the school admin to link your child(ren) to your account.</p>
// //           </div>
// //         </SummaryCard>
// //       )}

// //       {/* Only show stats if a ward is selected */}
// //       {selectedWard && (
// //         <>
// //           <h2 style={{ margin: '32px 0 16px', color: '#2c3e50' }}>
// //             <FaUserGraduate style={{ marginRight: 10 }} />
// //             {selectedWard.first_name} {selectedWard.last_name}'s Overview
// //           </h2>

// //           <StatsGrid>
// //             <StatCardStyled color="#28a745">
// //               <div className="icon"><FaCalendarCheck /></div>
// //               <div className="content">
// //                 <h3>Attendance Rate</h3>
// //                 <p className="value">{attendanceSummary?.rate || '—'}</p>
// //               </div>
// //             </StatCardStyled>

// //             <StatCardStyled color={feeSummary?.outstanding?.startsWith('GHS') ? "#dc3545" : "#28a745"}>
// //               <div className="icon"><FaMoneyBillWave /></div>
// //               <div className="content">
// //                 <h3>Fee Balance</h3>
// //                 <p className="value">{feeSummary?.outstanding || 'Cleared'}</p>
// //               </div>
// //             </StatCardStyled>

// //             <StatCardStyled color="#007bff">
// //               <div className="icon"><FaChartLine /></div>
// //               <div className="content">
// //                 <h3>Overall Average</h3>
// //                 <p className="value">{reportSummary?.average || '—'}</p>
// //               </div>
// //             </StatCardStyled>

// //             <StatCardStyled color="#ffc107">
// //               <div className="icon"><FaBullseye /></div>
// //               <div className="content">
// //                 <h3>Latest Grade</h3>
// //                 <p className="value">{reportSummary?.grade || '—'}</p>
// //               </div>
// //             </StatCardStyled>
// //           </StatsGrid>

// //           {/* Quick Links */}
// //           <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
// //             <Link to={`/parent/student/${selectedWard.id}/attendance`} style={quickLinkStyle}>
// //               View Full Attendance
// //             </Link>
// //             <Link to={`/parent/student/${selectedWard.id}/fees`} style={quickLinkStyle}>
// //               View Fee Details
// //             </Link>
// //             <Link to={`/parent/student/${selectedWard.id}/reports`} style={quickLinkStyle}>
// //               View Academic Report
// //             </Link>
// //           </div>
// //         </>
// //       )}
// //     </DashboardContainer>
// //   );
// // };

// // // Quick link style
// // const quickLinkStyle = {
// //   background: '#e8f5e9',
// //   color: '#1b5e20',
// //   padding: '12px 24px',
// //   borderRadius: '50px',
// //   textDecoration: 'none',
// //   fontWeight: 600,
// //   transition: 'all 0.2s',
// //   boxShadow: '0 2px 8px rgba(27,94,32,0.1)',
// // };

// // quickLinkStyle[':hover'] = {
// //   background: '#d4edda',
// //   transform: 'translateY(-2px)',
// // };

// // export default ParentDashboard;


// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { Link } from 'react-router-dom';
// import api from "../../api/api";
// import { 
//   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
//   FaChartLine, FaExclamationTriangle, FaCheckCircle, FaBullseye, 
//   FaCalendarAlt 
// } from 'react-icons/fa';

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const DashboardContainer = styled.div`
//   padding: 24px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   margin-bottom: 32px;

//   h1 {
//     font-size: 2.2rem;
//     margin: 0 0 8px 0;
//     color: #2c3e50;
//     display: flex;
//     align-items: center;
//     gap: 12px;
//   }

//   .subtitle {
//     color: #555;
//     font-size: 1.1rem;
//   }
// `;

// const WardSelector = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 16px;
//   margin-bottom: 32px;
// `;

// const WardCard = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 20px;
//   box-shadow: 0 4px 16px rgba(0,0,0,0.08);
//   flex: 1;
//   min-width: 280px;
//   cursor: pointer;
//   transition: all 0.2s;

//   &:hover {
//     transform: translateY(-4px);
//     box-shadow: 0 8px 24px rgba(0,0,0,0.12);
//   }

//   &.active {
//     border: 2px solid #28a745;
//     background: #f8fff8;
//   }

//   h3 {
//     margin: 0 0 8px 0;
//     color: #1b5e20;
//   }

//   p {
//     margin: 4px 0;
//     color: #555;
//   }
// `;

// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//   gap: 20px;
//   margin-bottom: 40px;
// `;

// const StatCardStyled = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 24px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   border-left: 6px solid ${({ color }) => color};

//   .icon {
//     font-size: 40px;
//     color: ${({ color }) => color};
//   }

//   .content h3 {
//     margin: 0 0 4px 0;
//     font-size: 14px;
//     color: #666;
//     text-transform: uppercase;
//   }

//   .value {
//     margin: 0;
//     font-size: 28px;
//     font-weight: 700;
//     color: #2c3e50;
//   }
// `;

// const EventsSection = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 24px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
//   margin-top: 32px;

//   h2 {
//     margin: 0 0 20px 0;
//     color: #2c3e50;
//     display: flex;
//     align-items: center;
//     gap: 10px;
//   }

//   .event {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     padding: 16px;
//     border-bottom: 1px solid #eee;

//     &:last-child {
//       border-bottom: none;
//     }

//     .event-info {
//       flex: 1;
//     }

//     .event-date {
//       font-weight: 600;
//       color: #d35400;
//       min-width: 120px;
//       text-align: right;
//     }
//   }

//   .empty-events {
//     text-align: center;
//     color: #888;
//     padding: 40px 0;
//   }
// `;

// // ────────────────────────────────────────────────
// // Main Component
// // ────────────────────────────────────────────────

// const ParentDashboard = () => {
//   const [parentName, setParentName] = useState('Parent');
//   const [wards, setWards] = useState([]);
//   const [selectedWard, setSelectedWard] = useState(null);
//   const [attendanceSummary, setAttendanceSummary] = useState(null);
//   const [feeSummary, setFeeSummary] = useState(null);
//   const [reportSummary, setReportSummary] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchParentData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         // 1. Get parent profile (name) – adjust endpoint if needed
//         // Many apps expose current user via /api/auth/me or /api/users/profile
//         try {
//           const profileRes = await api.get('/api/auth/me'); // or '/api/users/me', '/api/profile'
//           const user = profileRes.data;
//           setParentName(user.first_name || user.name || user.username || 'Parent');
//         } catch (profileErr) {
//           console.warn("Could not fetch parent name:", profileErr);
//           // Fallback – we'll use 'Parent' if profile fetch fails
//         }

//         // 2. Get all wards
//         const wardsRes = await api.get('/api/parent/my-wards');
//         const loadedWards = wardsRes.data || [];
//         setWards(loadedWards);

//         // Auto-select first ward if only one exists
//         if (loadedWards.length === 1) {
//           setSelectedWard(loadedWards[0]);
//         }
//       } catch (err) {
//         console.error("Dashboard fetch error:", err);
//         setError("Failed to load dashboard data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchParentData();
//   }, []);

//   // Load child-specific data when a ward is selected
//   useEffect(() => {
//     if (!selectedWard) return;

//     const fetchWardDetails = async () => {
//       try {
//         const studentId = selectedWard.id;

//         // A. Attendance summary
//         const attRes = await api.get(`/student/${studentId}/history`);
//         const attendanceRecords = attRes.data.attendance || [];
//         const presentCount = attendanceRecords.filter(r => r.status?.toLowerCase() === 'present').length;
//         const totalRecords = attendanceRecords.length;
//         const attendanceRate = totalRecords > 0 ? ((presentCount / totalRecords) * 100).toFixed(0) + '%' : '—';

//         setAttendanceSummary({ rate: attendanceRate });

//         // B. Fee summary (placeholder until real endpoint)
//         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });

//         // C. Academic report summary
//         const reportRes = await api.get(`/api/parent/student/${studentId}/report`);
//         const subjects = reportRes.data.subjects || [];
//         const overallAvg = subjects.length > 0 
//           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
//           : '—';

//         setReportSummary({ average: overallAvg + '%', grade: subjects[0]?.letterGrade || '—' });
//       } catch (err) {
//         console.error("Ward details error:", err);
//       }
//     };

//     fetchWardDetails();
//   }, [selectedWard]);

//   // Mock upcoming events (replace with real API later)
//   const upcomingEvents = [
//     { title: "PTA Meeting", date: "Friday, March 6th", time: "4:00 PM" },
//     { title: "Mid-Term Exams Begin", date: "Monday, March 9th", time: "All Day" },
//     { title: "Parent-Teacher Conference", date: "Thursday, March 12th", time: "2:00 PM - 6:00 PM" },
//   ];

//   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
//   if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

//   return (
//     <DashboardContainer>
//       <Header>
//         <h1>Welcome back, {parentName}! 👋</h1>
//         {wards.length > 0 && (
//           <p className="subtitle">
//             Monitoring your ward{wards.length > 1 ? 's' : ''} • {wards.length} child{wards.length !== 1 ? 'ren' : ''}
//           </p>
//         )}
//       </Header>

//       {/* Ward Selector – shown only if multiple children */}
//       {wards.length > 1 && (
//         <WardSelector>
//           {wards.map(ward => (
//             <WardCard
//               key={ward.id}
//               className={selectedWard?.id === ward.id ? 'active' : ''}
//               onClick={() => setSelectedWard(ward)}
//             >
//               <h3>{ward.first_name} {ward.last_name}</h3>
//               <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
//             </WardCard>
//           ))}
//         </WardSelector>
//       )}

//       {/* No wards message */}
//       {wards.length === 0 && (
//         <SummaryCard>
//           <div className="empty">
//             <h2>No wards linked yet</h2>
//             <p>Contact the school admin to link your child(ren) to your account.</p>
//           </div>
//         </SummaryCard>
//       )}

//       {/* Stats & Overview – shown only when a ward is selected */}
//       {selectedWard && (
//         <>
//           <h2 style={{ margin: '32px 0 16px', color: '#2c3e50' }}>
//             <FaUserGraduate style={{ marginRight: 10 }} />
//             {selectedWard.first_name} {selectedWard.last_name}'s Overview
//           </h2>

//           <StatsGrid>
//             <StatCardStyled color="#28a745">
//               <div className="icon"><FaCalendarCheck /></div>
//               <div className="content">
//                 <h3>Attendance Rate</h3>
//                 <p className="value">{attendanceSummary?.rate || '—'}</p>
//               </div>
//             </StatCardStyled>

//             <StatCardStyled color={feeSummary?.outstanding?.includes('GHS') ? "#dc3545" : "#28a745"}>
//               <div className="icon"><FaMoneyBillWave /></div>
//               <div className="content">
//                 <h3>Fee Balance</h3>
//                 <p className="value">{feeSummary?.outstanding || 'Cleared'}</p>
//               </div>
//             </StatCardStyled>

//             <StatCardStyled color="#007bff">
//               <div className="icon"><FaChartLine /></div>
//               <div className="content">
//                 <h3>Overall Average</h3>
//                 <p className="value">{reportSummary?.average || '—'}</p>
//               </div>
//             </StatCardStyled>

//             <StatCardStyled color="#ffc107">
//               <div className="icon"><FaBullseye /></div>
//               <div className="content">
//                 <h3>Latest Grade</h3>
//                 <p className="value">{reportSummary?.grade || '—'}</p>
//               </div>
//             </StatCardStyled>
//           </StatsGrid>

//           {/* Upcoming Events Section */}
//           <EventsSection>
//             <h2><FaCalendarAlt style={{ marginRight: 10 }} /> Upcoming Events</h2>

//             {upcomingEvents.length === 0 ? (
//               <div className="empty-events">
//                 No upcoming events scheduled at the moment.
//               </div>
//             ) : (
//               upcomingEvents.map((event, index) => (
//                 <div key={index} className="event">
//                   <div className="event-info">
//                     <strong>{event.title}</strong>
//                   </div>
//                   <div className="event-date">
//                     {event.date} • {event.time}
//                   </div>
//                 </div>
//               ))
//             )}
//           </EventsSection>

//           {/* Quick Links */}
//           <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
//             <Link to={`/parent/student/${selectedWard.id}/attendance`} style={quickLinkStyle}>
//               View Full Attendance
//             </Link>
//             <Link to={`/parent/student/${selectedWard.id}/fees`} style={quickLinkStyle}>
//               View Fee Details
//             </Link>
//             <Link to={`/parent/student/${selectedWard.id}/reports`} style={quickLinkStyle}>
//               View Academic Report
//             </Link>
//           </div>
//         </>
//       )}
//     </DashboardContainer>
//   );
// };

// // Quick link style
// const quickLinkStyle = {
//   background: '#e8f5e9',
//   color: '#1b5e20',
//   padding: '12px 24px',
//   borderRadius: '50px',
//   textDecoration: 'none',
//   fontWeight: 600,
//   transition: 'all 0.2s',
//   boxShadow: '0 2px 8px rgba(27,94,32,0.1)',
// };

// quickLinkStyle[':hover'] = {
//   background: '#d4edda',
//   transform: 'translateY(-2px)',
// };

// export default ParentDashboard;




import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import api from "../../api/api";
import { 
  FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
  FaChartLine, FaExclamationTriangle, FaCheckCircle, FaBullseye, 
  FaCalendarAlt 
} from 'react-icons/fa';

// ────────────────────────────────────────────────
// Styled Components
// ────────────────────────────────────────────────

const DashboardContainer = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 32px;

  h1 {
    font-size: 2.2rem;
    margin: 0 0 8px 0;
    color: #2c3e50;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .subtitle {
    color: #555;
    font-size: 1.1rem;
  }
`;

const WardSelector = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
`;

const WardCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  flex: 1;
  min-width: 280px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }

  &.active {
    border: 2px solid #28a745;
    background: #f8fff8;
  }

  h3 {
    margin: 0 0 8px 0;
    color: #1b5e20;
  }

  p {
    margin: 4px 0;
    color: #555;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const StatCardStyled = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  display: flex;
  align-items: center;
  gap: 20px;
  border-left: 6px solid ${({ color }) => color};

  .icon {
    font-size: 40px;
    color: ${({ color }) => color};
  }

  .content h3 {
    margin: 0 0 4px 0;
    font-size: 14px;
    color: #666;
    text-transform: uppercase;
  }

  .value {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
  }
`;

const EventsSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  margin-top: 32px;

  h2 {
    margin: 0 0 20px 0;
    color: #2c3e50;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .event {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #eee;

    &:last-child {
      border-bottom: none;
    }

    .event-info {
      flex: 1;
    }

    .event-date {
      font-weight: 600;
      color: #d35400;
      min-width: 140px;
      text-align: right;
    }
  }

  .empty-events {
    text-align: center;
    color: #888;
    padding: 40px 0;
  }
`;

// ────────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────────

const ParentDashboard = () => {
  const [parentName, setParentName] = useState('Parent');
  const [wards, setWards] = useState([]);
  const [selectedWard, setSelectedWard] = useState(null);
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [feeSummary, setFeeSummary] = useState(null);
  const [reportSummary, setReportSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchParentData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch parent's own profile (first_name)
        const profileRes = await api.get('/api/parents/profile');
        const user = profileRes.data;
        setParentName(user.first_name || 'Parent');

        // 2. Fetch wards
        const wardsRes = await api.get('/api/parents/my-wards');
        const loadedWards = wardsRes.data || [];
        setWards(loadedWards);

        // Auto-select first ward if only one
        if (loadedWards.length === 1) {
          setSelectedWard(loadedWards[0]);
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchParentData();
  }, []);

  // Load ward-specific data when selected
  useEffect(() => {
    if (!selectedWard) return;

    const fetchWardDetails = async () => {
      try {
        const studentId = selectedWard.id;

        // Attendance rate
        const attRes = await api.get(`api/attendance/student/${studentId}/history`);
        const records = attRes.data.attendance || [];
        const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
        const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
        setAttendanceSummary({ rate });

        // Fee (placeholder – replace when real endpoint exists)
        setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });

        // Academic report
        const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
        const subjects = reportRes.data.subjects || [];
        const avg = subjects.length > 0 
          ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
          : '—';

        setReportSummary({ average: avg + '%', grade: subjects[0]?.letterGrade || '—' });
      } catch (err) {
        console.error("Ward details fetch error:", err);
      }
    };

    fetchWardDetails();
  }, [selectedWard]);

  // Mock upcoming events (replace with real API later)
  const upcomingEvents = [
    { title: "PTA General Meeting", date: "Friday, March 6th", time: "4:00 PM – 6:00 PM" },
    { title: "Mid-Term Examinations Start", date: "Monday, March 9th", time: "All Week" },
    { title: "Parent-Teacher Conference", date: "Thursday, March 12th", time: "2:00 PM – 6:00 PM" },
  ];

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

  return (
    <DashboardContainer>
      <Header>
        <h1>Welcome back, {parentName}! 👋</h1>
        {wards.length > 0 && (
          <p className="subtitle">
            Monitoring your ward{wards.length > 1 ? 's' : ''} • {wards.length} child{wards.length !== 1 ? 'ren' : ''}
          </p>
        )}
      </Header>

      {/* Ward Selector – only if multiple children */}
      {wards.length > 1 && (
        <WardSelector>
          {wards.map(ward => (
            <WardCard
              key={ward.id}
              className={selectedWard?.id === ward.id ? 'active' : ''}
              onClick={() => setSelectedWard(ward)}
            >
              <h3>{ward.first_name} {ward.last_name}</h3>
              <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
            </WardCard>
          ))}
        </WardSelector>
      )}

      {/* No wards */}
      {wards.length === 0 && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
        }}>
          <h2>No wards linked yet</h2>
          <p>Contact the school admin to link your child(ren) to your account.</p>
        </div>
      )}

      {/* Stats & Overview – only when ward selected */}
      {selectedWard && (
        <>
          <h2 style={{ margin: '32px 0 16px', color: '#2c3e50' }}>
            <FaUserGraduate style={{ marginRight: 10 }} />
            {selectedWard.first_name} {selectedWard.last_name}'s Overview
          </h2>

          <StatsGrid>
            <StatCardStyled color="#28a745">
              <div className="icon"><FaCalendarCheck /></div>
              <div className="content">
                <h3>Attendance Rate</h3>
                <p className="value">{attendanceSummary?.rate || '—'}</p>
              </div>
            </StatCardStyled>

            <StatCardStyled color={feeSummary?.outstanding?.includes('GHS') ? "#dc3545" : "#28a745"}>
              <div className="icon"><FaMoneyBillWave /></div>
              <div className="content">
                <h3>Fee Balance</h3>
                <p className="value">{feeSummary?.outstanding || 'Cleared'}</p>
              </div>
            </StatCardStyled>

            <StatCardStyled color="#007bff">
              <div className="icon"><FaChartLine /></div>
              <div className="content">
                <h3>Overall Average</h3>
                <p className="value">{reportSummary?.average || '—'}</p>
              </div>
            </StatCardStyled>

            <StatCardStyled color="#ffc107">
              <div className="icon"><FaBullseye /></div>
              <div className="content">
                <h3>Latest Grade</h3>
                <p className="value">{reportSummary?.grade || '—'}</p>
              </div>
            </StatCardStyled>
          </StatsGrid>

          {/* Upcoming Events */}
          <EventsSection>
            <h2><FaCalendarAlt style={{ marginRight: 10 }} /> Upcoming Events</h2>

            {upcomingEvents.length === 0 ? (
              <div className="empty-events">
                No upcoming events scheduled at the moment.
              </div>
            ) : (
              upcomingEvents.map((event, index) => (
                <div key={index} className="event">
                  <div className="event-info">
                    <strong>{event.title}</strong>
                  </div>
                  <div className="event-date">
                    {event.date} • {event.time}
                  </div>
                </div>
              ))
            )}
          </EventsSection>

          {/* Quick Links */}
          <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to={`/parent/student/${selectedWard.id}/attendance`} style={quickLinkStyle}>
              View Full Attendance
            </Link>
            <Link to={`/parent/student/${selectedWard.id}/fees`} style={quickLinkStyle}>
              View Fee Details
            </Link>
            <Link to={`/parent/student/${selectedWard.id}/reports`} style={quickLinkStyle}>
              View Academic Report
            </Link>
          </div>
        </>
      )}
    </DashboardContainer>
  );
};

// Quick link style
const quickLinkStyle = {
  background: '#e8f5e9',
  color: '#1b5e20',
  padding: '12px 24px',
  borderRadius: '50px',
  textDecoration: 'none',
  fontWeight: 600,
  transition: 'all 0.2s',
  boxShadow: '0 2px 8px rgba(27,94,32,0.1)',
};

quickLinkStyle[':hover'] = {
  background: '#d4edda',
  transform: 'translateY(-2px)',
};

export default ParentDashboard;