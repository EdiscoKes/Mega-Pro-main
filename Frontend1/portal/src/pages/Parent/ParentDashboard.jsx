


// // // import React, { useEffect, useState } from 'react';
// // // import styled from 'styled-components';
// // // import { Link } from 'react-router-dom';
// // // import api from "../../api/api";
// // // import { 
// // //   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
// // //   FaChartLine, FaExclamationTriangle, FaCheckCircle, FaBullseye, 
// // //   FaCalendarAlt 
// // // } from 'react-icons/fa';

// // // // ────────────────────────────────────────────────
// // // // Styled Components
// // // // ────────────────────────────────────────────────

// // // const DashboardContainer = styled.div`
// // //   padding: 24px;
// // //   max-width: 1200px;
// // //   margin: 0 auto;
// // // `;

// // // const Header = styled.div`
// // //   margin-bottom: 32px;

// // //   h1 {
// // //     font-size: 2.2rem;
// // //     margin: 0 0 8px 0;
// // //     color: #2c3e50;
// // //     display: flex;
// // //     align-items: center;
// // //     gap: 12px;
// // //   }

// // //   .subtitle {
// // //     color: #555;
// // //     font-size: 1.1rem;
// // //   }
// // // `;

// // // const WardSelector = styled.div`
// // //   display: flex;
// // //   flex-wrap: wrap;
// // //   gap: 16px;
// // //   margin-bottom: 32px;
// // // `;

// // // const WardCard = styled.div`
// // //   background: white;
// // //   border-radius: 12px;
// // //   padding: 20px;
// // //   box-shadow: 0 4px 16px rgba(0,0,0,0.08);
// // //   flex: 1;
// // //   min-width: 280px;
// // //   cursor: pointer;
// // //   transition: all 0.2s;

// // //   &:hover {
// // //     transform: translateY(-4px);
// // //     box-shadow: 0 8px 24px rgba(0,0,0,0.12);
// // //   }

// // //   &.active {
// // //     border: 2px solid #28a745;
// // //     background: #f8fff8;
// // //   }

// // //   h3 {
// // //     margin: 0 0 8px 0;
// // //     color: #1b5e20;
// // //   }

// // //   p {
// // //     margin: 4px 0;
// // //     color: #555;
// // //   }
// // // `;

// // // const StatsGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// // //   gap: 20px;
// // //   margin-bottom: 40px;
// // // `;

// // // const StatCardStyled = styled.div`
// // //   background: white;
// // //   border-radius: 12px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 20px;
// // //   border-left: 6px solid ${({ color }) => color};

// // //   .icon {
// // //     font-size: 40px;
// // //     color: ${({ color }) => color};
// // //   }

// // //   .content h3 {
// // //     margin: 0 0 4px 0;
// // //     font-size: 14px;
// // //     color: #666;
// // //     text-transform: uppercase;
// // //   }

// // //   .value {
// // //     margin: 0;
// // //     font-size: 28px;
// // //     font-weight: 700;
// // //     color: #2c3e50;
// // //   }
// // // `;

// // // const EventsSection = styled.div`
// // //   background: white;
// // //   border-radius: 12px;
// // //   padding: 24px;
// // //   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
// // //   margin-top: 32px;

// // //   h2 {
// // //     margin: 0 0 20px 0;
// // //     color: #2c3e50;
// // //     display: flex;
// // //     align-items: center;
// // //     gap: 10px;
// // //   }

// // //   .event {
// // //     display: flex;
// // //     justify-content: space-between;
// // //     align-items: center;
// // //     padding: 16px;
// // //     border-bottom: 1px solid #eee;

// // //     &:last-child {
// // //       border-bottom: none;
// // //     }

// // //     .event-info {
// // //       flex: 1;
// // //     }

// // //     .event-date {
// // //       font-weight: 600;
// // //       color: #d35400;
// // //       min-width: 140px;
// // //       text-align: right;
// // //     }
// // //   }

// // //   .empty-events {
// // //     text-align: center;
// // //     color: #888;
// // //     padding: 40px 0;
// // //   }
// // // `;

// // // // ────────────────────────────────────────────────
// // // // Main Component
// // // // ────────────────────────────────────────────────

// // // const ParentDashboard = () => {
// // //   const [parentName, setParentName] = useState('Parent');
// // //   const [wards, setWards] = useState([]);
// // //   const [selectedWard, setSelectedWard] = useState(null);
// // //   const [attendanceSummary, setAttendanceSummary] = useState(null);
// // //   const [feeSummary, setFeeSummary] = useState(null);
// // //   const [reportSummary, setReportSummary] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);

// // //   useEffect(() => {
// // //     const fetchParentData = async () => {
// // //       try {
// // //         setLoading(true);
// // //         setError(null);

// // //         // 1. Fetch parent's own profile (first_name)
// // //         const profileRes = await api.get('/api/parents/profile');
// // //         const user = profileRes.data;
// // //         setParentName(user.first_name || 'Parent');

// // //         // 2. Fetch wards
// // //         const wardsRes = await api.get('/api/parents/my-wards');
// // //         const loadedWards = wardsRes.data || [];
// // //         setWards(loadedWards);

// // //         // Auto-select first ward if only one
// // //         if (loadedWards.length === 1) {
// // //           setSelectedWard(loadedWards[0]);
// // //         }
// // //       } catch (err) {
// // //         console.error("Dashboard fetch error:", err);
// // //         setError("Failed to load dashboard data. Please try again.");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchParentData();
// // //   }, []);

// // //   // Load ward-specific data when selected
// // //   useEffect(() => {
// // //     if (!selectedWard) return;

// // //     const fetchWardDetails = async () => {
// // //       try {
// // //         const studentId = selectedWard.id;

// // //         // Attendance rate
// // //         const attRes = await api.get(`api/attendance/student/${studentId}/history`);
// // //         const records = attRes.data.attendance || [];
// // //         const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
// // //         const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
// // //         setAttendanceSummary({ rate });

// // //         // Fee (placeholder – replace when real endpoint exists)
// // //         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });

// // //         // Academic report
// // //         const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
// // //         const subjects = reportRes.data.subjects || [];
// // //         const avg = subjects.length > 0 
// // //           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
// // //           : '—';

// // //         setReportSummary({ average: avg + '%', grade: subjects[0]?.letterGrade || '—' });
// // //       } catch (err) {
// // //         console.error("Ward details fetch error:", err);
// // //       }
// // //     };

// // //     fetchWardDetails();
// // //   }, [selectedWard]);

// // //   // Mock upcoming events (replace with real API later)
// // //   const upcomingEvents = [
// // //     { title: "PTA General Meeting", date: "Friday, March 6th", time: "4:00 PM – 6:00 PM" },
// // //     { title: "Mid-Term Examinations Start", date: "Monday, March 9th", time: "All Week" },
// // //     { title: "Parent-Teacher Conference", date: "Thursday, March 12th", time: "2:00 PM – 6:00 PM" },
// // //   ];

// // //   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
// // //   if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

// // //   return (
// // //     <DashboardContainer>
// // //       <Header>
// // //         <h1>Welcome back, {parentName}! 👋</h1>
// // //         {wards.length > 0 && (
// // //           <p className="subtitle">
// // //             Monitoring your ward{wards.length > 1 ? 's' : ''} • {wards.length} child{wards.length !== 1 ? 'ren' : ''}
// // //           </p>
// // //         )}
// // //       </Header>

// // //       {/* Ward Selector – only if multiple children */}
// // //       {wards.length > 1 && (
// // //         <WardSelector>
// // //           {wards.map(ward => (
// // //             <WardCard
// // //               key={ward.id}
// // //               className={selectedWard?.id === ward.id ? 'active' : ''}
// // //               onClick={() => setSelectedWard(ward)}
// // //             >
// // //               <h3>{ward.first_name} {ward.last_name}</h3>
// // //               <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
// // //             </WardCard>
// // //           ))}
// // //         </WardSelector>
// // //       )}

// // //       {/* No wards */}
// // //       {wards.length === 0 && (
// // //         <div style={{
// // //           background: 'white',
// // //           borderRadius: '12px',
// // //           padding: '40px',
// // //           textAlign: 'center',
// // //           boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
// // //         }}>
// // //           <h2>No wards linked yet</h2>
// // //           <p>Contact the school admin to link your child(ren) to your account.</p>
// // //         </div>
// // //       )}

// // //       {/* Stats & Overview – only when ward selected */}
// // //       {selectedWard && (
// // //         <>
// // //           <h2 style={{ margin: '32px 0 16px', color: '#2c3e50' }}>
// // //             <FaUserGraduate style={{ marginRight: 10 }} />
// // //             {selectedWard.first_name} {selectedWard.last_name}'s Overview
// // //           </h2>

// // //           <StatsGrid>
// // //             <StatCardStyled color="#28a745">
// // //               <div className="icon"><FaCalendarCheck /></div>
// // //               <div className="content">
// // //                 <h3>Attendance Rate</h3>
// // //                 <p className="value">{attendanceSummary?.rate || '—'}</p>
// // //               </div>
// // //             </StatCardStyled>

// // //             <StatCardStyled color={feeSummary?.outstanding?.includes('GHS') ? "#dc3545" : "#28a745"}>
// // //               <div className="icon"><FaMoneyBillWave /></div>
// // //               <div className="content">
// // //                 <h3>Fee Balance</h3>
// // //                 <p className="value">{feeSummary?.outstanding || 'Cleared'}</p>
// // //               </div>
// // //             </StatCardStyled>

// // //             <StatCardStyled color="#007bff">
// // //               <div className="icon"><FaChartLine /></div>
// // //               <div className="content">
// // //                 <h3>Overall Average</h3>
// // //                 <p className="value">{reportSummary?.average || '—'}</p>
// // //               </div>
// // //             </StatCardStyled>

// // //             <StatCardStyled color="#ffc107">
// // //               <div className="icon"><FaBullseye /></div>
// // //               <div className="content">
// // //                 <h3>Latest Grade</h3>
// // //                 <p className="value">{reportSummary?.grade || '—'}</p>
// // //               </div>
// // //             </StatCardStyled>
// // //           </StatsGrid>

// // //           {/* Upcoming Events */}
// // //           <EventsSection>
// // //             <h2><FaCalendarAlt style={{ marginRight: 10 }} /> Upcoming Events</h2>

// // //             {upcomingEvents.length === 0 ? (
// // //               <div className="empty-events">
// // //                 No upcoming events scheduled at the moment.
// // //               </div>
// // //             ) : (
// // //               upcomingEvents.map((event, index) => (
// // //                 <div key={index} className="event">
// // //                   <div className="event-info">
// // //                     <strong>{event.title}</strong>
// // //                   </div>
// // //                   <div className="event-date">
// // //                     {event.date} • {event.time}
// // //                   </div>
// // //                 </div>
// // //               ))
// // //             )}
// // //           </EventsSection>

// // //           {/* Quick Links */}
// // //           <div style={{ marginTop: 40, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
// // //             <Link to={`/parent/student/${selectedWard.id}/attendance`} style={quickLinkStyle}>
// // //               View Full Attendance
// // //             </Link>
// // //             <Link to={`/parent/student/${selectedWard.id}/fees`} style={quickLinkStyle}>
// // //               View Fee Details
// // //             </Link>
// // //             <Link to={`/parent/student/${selectedWard.id}/reports`} style={quickLinkStyle}>
// // //               View Academic Report
// // //             </Link>
// // //           </div>
// // //         </>
// // //       )}
// // //     </DashboardContainer>
// // //   );
// // // };




// // import React, { useEffect, useState } from 'react';
// // import styled, { keyframes } from 'styled-components';
// // import { Link } from 'react-router-dom';
// // import api from "../../api/api";
// // import { 
// //   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
// //   FaChartLine, FaBullseye, FaCalendarAlt, FaClock 
// // } from 'react-icons/fa';

// // // ─── Animations ─────────────────────────────────────────────
// // const fadeUp = keyframes`
// //   from { opacity: 0; transform: translateY(6px); }
// //   to   { opacity: 1; transform: translateY(0); }
// // `;

// // const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// // // ─── Layout ─────────────────────────────────────────────────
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
// //   .subtitle { color: #555; font-size: 1.1rem; }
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
// //   &:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
// //   &.active { border: 2px solid #28a745; background: #f8fff8; }
// //   h3 { margin: 0 0 8px 0; color: #1b5e20; }
// //   p  { margin: 4px 0; color: #555; }
// // `;

// // const StatsGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
// //   gap: 20px;
// //   margin-bottom: 32px;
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
// //   .icon { font-size: 40px; color: ${({ color }) => color}; }
// //   .content h3 { margin: 0 0 4px 0; font-size: 14px; color: #666; text-transform: uppercase; }
// //   .value { margin: 0; font-size: 28px; font-weight: 700; color: #2c3e50; }
// // `;

// // // ─── Compact Events Section ──────────────────────────────────
// // const EventsWrapper = styled.div`
// //   background: #ffffff;
// //   border: 1px solid #e8edf5;
// //   border-radius: 16px;
// //   padding: 16px 18px;
// //   box-shadow: 0 2px 14px rgba(15, 30, 80, 0.06);
// //   margin-top: 0;
// // `;

// // const EventsHeader = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 7px;
// //   font-size: 0.92rem;
// //   font-weight: 700;
// //   color: #0f172a;
// //   letter-spacing: -0.01em;
// //   margin-bottom: 12px;
// //   padding-bottom: 11px;
// //   border-bottom: 1px solid #f1f5f9;
// //   svg { color: #3b82f6; font-size: 0.82rem; flex-shrink: 0; }
// // `;

// // const EventList = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 7px;
// //   max-height: 280px;
// //   overflow-y: auto;
// //   padding-right: 2px;
// //   scrollbar-width: thin;
// //   scrollbar-color: #e2e8f0 transparent;
// //   &::-webkit-scrollbar { width: 3px; }
// //   &::-webkit-scrollbar-track { background: transparent; }
// //   &::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
// // `;

// // const EventCard = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   padding: 10px 12px;
// //   background: #f8fafc;
// //   border: 1px solid #eef2f8;
// //   border-radius: 11px;
// //   animation: ${fadeUp} 0.28s ease both;
// //   animation-delay: ${({ $i }) => $i * 0.055}s;
// //   transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;
// //   &:hover {
// //     background: #eff6ff;
// //     border-color: #bfdbfe;
// //     box-shadow: 0 4px 12px rgba(59, 130, 246, 0.09);
// //   }
// // `;

// // const EventAccent = styled.div`
// //   width: 3px;
// //   min-height: 34px;
// //   align-self: stretch;
// //   border-radius: 3px;
// //   background: ${({ $c }) => $c};
// //   flex-shrink: 0;
// // `;

// // const EventBody = styled.div`
// //   flex: 1;
// //   min-width: 0;
// // `;

// // const EventTitle = styled.p`
// //   font-size: 0.85rem;
// //   font-weight: 700;
// //   color: #1e293b;
// //   margin: 0 0 2px;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// // `;

// // const EventDesc = styled.p`
// //   font-size: 0.76rem;
// //   color: #64748b;
// //   margin: 0;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// // `;

// // const EventMeta = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: flex-end;
// //   gap: 3px;
// //   flex-shrink: 0;
// // `;

// // const EventDateText = styled.span`
// //   font-size: 0.73rem;
// //   font-weight: 700;
// //   color: #1d4ed8;
// //   white-space: nowrap;
// // `;

// // const EventTimeText = styled.span`
// //   display: flex;
// //   align-items: center;
// //   gap: 3px;
// //   font-size: 0.7rem;
// //   color: #64748b;
// //   svg { font-size: 0.6rem; }
// // `;

// // const AllDayBadge = styled.span`
// //   font-size: 0.65rem;
// //   font-weight: 700;
// //   color: #059669;
// //   background: #d1fae5;
// //   padding: 2px 7px;
// //   border-radius: 20px;
// //   text-transform: uppercase;
// //   letter-spacing: 0.03em;
// // `;

// // const EmptyState = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: center;
// //   gap: 7px;
// //   padding: 28px 16px;
// //   text-align: center;
// //   svg { opacity: 0.2; color: #94a3b8; }
// //   p { margin: 0; font-size: 0.82rem; font-weight: 500; color: #64748b; }
// //   small { font-size: 0.73rem; color: #94a3b8; }
// // `;

// // // ─── Quick Links ─────────────────────────────────────────────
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

// // // ─── Helper ──────────────────────────────────────────────────
// // const fmtDate = (str) => {
// //   const d = new Date(str);
// //   if (!str || isNaN(d)) return null;
// //   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// // };

// // // ─── Main Component ──────────────────────────────────────────
// // const ParentDashboard = () => {
// //   const [parentName, setParentName]           = useState('Parent');
// //   const [wards, setWards]                     = useState([]);
// //   const [selectedWard, setSelectedWard]       = useState(null);
// //   const [attendanceSummary, setAttendanceSummary] = useState(null);
// //   const [feeSummary, setFeeSummary]           = useState(null);
// //   const [reportSummary, setReportSummary]     = useState(null);
// //   const [events, setEvents]                   = useState([]);
// //   const [loading, setLoading]                 = useState(true);
// //   const [error, setError]                     = useState(null);

// //   useEffect(() => {
// //     const fetchParentData = async () => {
// //       try {
// //         setLoading(true);
// //         setError(null);
// //         const profileRes = await api.get('/api/parents/profile');
// //         const user = profileRes.data;
// //         setParentName(user.first_name || 'Parent');
// //         const wardsRes = await api.get('/api/parents/my-wards');
// //         const loadedWards = wardsRes.data || [];
// //         setWards(loadedWards);
// //         if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);
// //       } catch (err) {
// //         console.error("Dashboard fetch error:", err);
// //         setError("Failed to load dashboard data. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchParentData();
// //   }, []);

// //   useEffect(() => {
// //     const fetchUpcomingEvents = async () => {
// //       try {
// //         const res = await api.get("/api/upcomingEvents");

// //         const filtered = res.data.filter(event => {
// //           return !event.role || event.role === "all" || event.role === "parent"
// //         });

// //         setEvents(filtered);
// //       } catch (err) {
// //         console.error("Failed to fetch events", err);
// //       }
// //     };

// //     fetchUpcomingEvents();
// //   }, []);

// //   useEffect(() => {
// //     if (!selectedWard) return;
// //     const fetchWardDetails = async () => {
// //       try {
// //         const studentId = selectedWard.id;
// //         const attRes = await api.get(`api/attendance/student/${studentId}/history`);
// //         const records = attRes.data.attendance || [];
// //         const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
// //         const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
// //         setAttendanceSummary({ rate });
// //         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });
// //         const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
// //         const subjects = reportRes.data.subjects || [];
// //         const avg = subjects.length > 0
// //           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
// //           : '—';
// //         setReportSummary({ average: avg + '%', grade: subjects[0]?.letterGrade || '—' });
// //       } catch (err) {
// //         console.error("Ward details fetch error:", err);
// //       }
// //     };
// //     fetchWardDetails();
// //   }, [selectedWard]);

// //   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
// //   if (error)   return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

// //   return (
// //     <DashboardContainer>
// //       <Header>
// //         <h1>Welcome back, {parentName}! 👋</h1>
// //         {wards.length > 0 && (
// //           <p className="subtitle">
// //             Monitoring your ward{wards.length > 1 ? 's' : ''} • {wards.length} child{wards.length !== 1 ? 'ren' : ''}
// //           </p>
// //         )}
// //       </Header>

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

// //       {wards.length === 0 && (
// //         <div style={{ background: 'white', borderRadius: '12px', padding: '40px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
// //           <h2>No wards linked yet</h2>
// //           <p>Contact the school admin to link your child(ren) to your account.</p>
// //         </div>
// //       )}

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

// //             <StatCardStyled color={feeSummary?.outstanding?.includes('GHS') ? "#dc3545" : "#28a745"}>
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

// //           {/* ── Compact Events Section ── */}
// //           <EventsWrapper>
// //             <EventsHeader>
// //               <FaCalendarAlt />
// //               Upcoming Events
// //             </EventsHeader>

// //             {events.length === 0 ? (
// //               <EmptyState>
// //                 <FaCalendarAlt size={28} />
// //                 <p>No upcoming events scheduled.</p>
// //                 <small>You'll be notified when new events are added.</small>
// //               </EmptyState>
// //             ) : (
// //               <EventList>
// //                 {events.map((event, i) => {
// //                   const start  = fmtDate(event?.event_date);
// //                   const end    = fmtDate(event?.end_date);
// //                   const accent = ACCENTS[i % ACCENTS.length];
// //                   const dateLabel = start
// //                     ? (end && end !== start ? `${start} → ${end}` : start)
// //                     : null;

// //                   return (
// //                     <EventCard key={event.id} $i={i}>
// //                       <EventAccent $c={accent} />
// //                       <EventBody>
// //                         <EventTitle>{event.title}</EventTitle>
// //                         {event.description && <EventDesc>{event.description}</EventDesc>}
// //                       </EventBody>
// //                       <EventMeta>
// //                         {dateLabel && <EventDateText>{dateLabel}</EventDateText>}
// //                         {event.is_all_day ? (
// //                           <AllDayBadge>All Day</AllDayBadge>
// //                         ) : event.start_time ? (
// //                           <EventTimeText>
// //                             <FaClock />
// //                             {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
// //                           </EventTimeText>
// //                         ) : null}
// //                       </EventMeta>
// //                     </EventCard>
// //                   );
// //                 })}
// //               </EventList>
// //             )}
// //           </EventsWrapper>

// //           {/* ── Quick Links ── */}
// //           <div style={{ marginTop: 32, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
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

// // export default ParentDashboard;


// // import React, { useEffect, useState } from 'react';
// // import styled, { keyframes, useTheme } from 'styled-components';
// // import { Link } from 'react-router-dom';
// // import api from "../../api/api";
// // import {
// //   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave,
// //   FaChartLine, FaBullseye, FaCalendarAlt, FaClock,
// //   FaExclamationCircle,
// // } from 'react-icons/fa';

// // /* ─── Animations ─────────────────────────────────── */
// // const fadeUp = keyframes`
// //   from { opacity: 0; transform: translateY(8px); }
// //   to   { opacity: 1; transform: translateY(0); }
// // `;

// // const shimmer = keyframes`
// //   0%   { background-position: -200% center; }
// //   100% { background-position:  200% center; }
// // `;

// // const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// // /* ─── Layout ──────────────────────────────────────── */
// // const Page = styled.div`
// //   padding: 28px 32px;
// //   background: ${({ theme }) => theme.background};
// //   min-height: 100vh;
// //   color: ${({ theme }) => theme.text};
// //   transition: background 0.35s, color 0.35s;
// //   max-width: 1200px;
// //   margin: 0 auto;

// //   @media (max-width: 768px) { padding: 16px; }
// // `;

// // const PageHeader = styled.div`
// //   margin-bottom: 28px;

// //   h1 {
// //     margin: 0 0 6px;
// //     font-size: clamp(1.4rem, 4vw, 2rem);
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //     flex-wrap: wrap;
// //     transition: color 0.35s;
// //   }

// //   p {
// //     margin: 0;
// //     font-size: 0.88rem;
// //     color: ${({ theme }) => theme.muted};
// //     font-family: 'JetBrains Mono', monospace;
// //     letter-spacing: 0.04em;
// //     transition: color 0.35s;
// //   }
// // `;

// // /* ─── Ward Selector ──────────────────────────────── */
// // const WardSelectorGrid = styled.div`
// //   display: flex;
// //   flex-wrap: wrap;
// //   gap: 14px;
// //   margin-bottom: 28px;
// // `;

// // const WardCard = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
// //   border-radius: 16px;
// //   padding: 18px 20px;
// //   flex: 1;
// //   min-width: 220px;
// //   cursor: pointer;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: all 0.25s;

// //   &:hover {
// //     transform: translateY(-3px);
// //     box-shadow: ${({ theme }) => theme.shadow};
// //   }

// //   h3 {
// //     margin: 0 0 6px;
// //     font-size: 1rem;
// //     font-weight: 700;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
// //     transition: color 0.35s;
// //   }

// //   p {
// //     margin: 0;
// //     font-size: 12px;
// //     color: ${({ theme }) => theme.muted};
// //     font-family: 'JetBrains Mono', monospace;
// //     transition: color 0.35s;
// //   }
// // `;

// // /* ─── Empty / Loading ─────────────────────────────── */
// // const EmptyCard = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 18px;
// //   padding: 48px 32px;
// //   text-align: center;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: background 0.35s, border-color 0.35s;

// //   h2 {
// //     margin: 0 0 10px;
// //     font-size: 1.2rem;
// //     font-weight: 700;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }

// //   p {
// //     margin: 0;
// //     font-size: 13.5px;
// //     color: ${({ theme }) => theme.muted};
// //     font-family: 'Sora', sans-serif;
// //     transition: color 0.35s;
// //   }
// // `;

// // const LoadingWrap = styled.div`
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   min-height: 40vh;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'Sora', sans-serif;
// //   font-size: 14px;
// //   gap: 10px;
// //   transition: color 0.35s;
// // `;

// // const ErrorBanner = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   background: rgba(239,68,68,0.1);
// //   border: 1px solid rgba(239,68,68,0.3);
// //   border-radius: 14px;
// //   padding: 16px 20px;
// //   color: #ef4444;
// //   font-family: 'Sora', sans-serif;
// //   font-size: 14px;
// //   margin-bottom: 20px;
// // `;

// // /* ─── Section Header ─────────────────────────────── */
// // const SectionHeader = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   margin: 28px 0 16px;

// //   h2 {
// //     margin: 0;
// //     font-size: 1.1rem;
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }
// // `;

// // /* ─── Stats Grid ──────────────────────────────────── */
// // const StatsGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
// //   gap: 14px;
// //   margin-bottom: 24px;
// // `;

// // const StatCard = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-left: 4px solid ${({ $color }) => $color};
// //   border-radius: 16px;
// //   padding: 18px 20px;
// //   display: flex;
// //   align-items: center;
// //   gap: 16px;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: background 0.35s, border-color 0.35s, transform 0.2s;

// //   &:hover { transform: translateY(-2px); }

// //   .icon {
// //     font-size: 2rem;
// //     color: ${({ $color }) => $color};
// //     flex-shrink: 0;
// //   }

// //   .label {
// //     margin: 0 0 4px;
// //     font-size: 11px;
// //     font-weight: 700;
// //     font-family: 'JetBrains Mono', monospace;
// //     text-transform: uppercase;
// //     letter-spacing: 0.06em;
// //     color: ${({ theme }) => theme.muted};
// //     transition: color 0.35s;
// //   }

// //   .value {
// //     margin: 0;
// //     font-size: 1.5rem;
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }
// // `;

// // /* ─── Events ──────────────────────────────────────── */
// // const Card = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 18px;
// //   padding: 20px;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: background 0.35s, border-color 0.35s;

// //   @media (max-width: 480px) { padding: 14px; border-radius: 12px; }
// // `;

// // const EventsHead = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   font-size: 0.88rem;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   color: ${({ theme }) => theme.text};
// //   margin-bottom: 14px;
// //   padding-bottom: 12px;
// //   border-bottom: 1px solid ${({ theme }) => theme.border};
// //   transition: color 0.35s, border-color 0.35s;

// //   svg { color: #3b82f6; }
// // `;

// // const EventList = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 7px;
// //   max-height: 280px;
// //   overflow-y: auto;
// //   scrollbar-width: thin;
// //   scrollbar-color: ${({ theme }) => theme.border} transparent;

// //   &::-webkit-scrollbar { width: 3px; }
// //   &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
// // `;

// // const EventCard = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   padding: 10px 12px;
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 11px;
// //   animation: ${fadeUp} 0.28s ease both;
// //   animation-delay: ${({ $i }) => $i * 0.05}s;
// //   transition: background 0.18s, border-color 0.18s;

// //   &:hover {
// //     background: ${({ theme }) => theme.hoverBg};
// //     border-color: ${({ theme }) => theme.primary};
// //   }
// // `;

// // const EventAccent = styled.div`
// //   width: 3px;
// //   min-height: 34px;
// //   align-self: stretch;
// //   border-radius: 3px;
// //   background: ${({ $c }) => $c};
// //   flex-shrink: 0;
// // `;

// // const EventBody = styled.div`
// //   flex: 1;
// //   min-width: 0;
// // `;

// // const EventTitle = styled.p`
// //   font-size: 0.84rem;
// //   font-weight: 700;
// //   color: ${({ theme }) => theme.text};
// //   margin: 0 0 2px;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// //   font-family: 'Sora', sans-serif;
// //   transition: color 0.35s;
// // `;

// // const EventDesc = styled.p`
// //   font-size: 0.75rem;
// //   color: ${({ theme }) => theme.muted};
// //   margin: 0;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// //   font-family: 'Sora', sans-serif;
// //   transition: color 0.35s;
// // `;

// // const EventMeta = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: flex-end;
// //   gap: 3px;
// //   flex-shrink: 0;
// // `;

// // const EventDate = styled.span`
// //   font-size: 0.72rem;
// //   font-weight: 700;
// //   color: ${({ theme }) => theme.primary};
// //   white-space: nowrap;
// //   font-family: 'JetBrains Mono', monospace;
// //   transition: color 0.35s;
// // `;

// // const EventTime = styled.span`
// //   display: flex;
// //   align-items: center;
// //   gap: 3px;
// //   font-size: 0.7rem;
// //   color: ${({ theme }) => theme.muted};
// //   transition: color 0.35s;
// // `;

// // const AllDayBadge = styled.span`
// //   font-size: 0.62rem;
// //   font-weight: 700;
// //   color: #059669;
// //   background: #d1fae5;
// //   padding: 2px 7px;
// //   border-radius: 20px;
// //   text-transform: uppercase;
// //   letter-spacing: 0.04em;
// // `;

// // const EmptyEvents = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: center;
// //   gap: 7px;
// //   padding: 28px 16px;
// //   text-align: center;

// //   svg { opacity: 0.2; color: ${({ theme }) => theme.muted}; }
// //   p { margin: 0; font-size: 0.84rem; font-weight: 600; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
// //   small { font-size: 0.73rem; color: ${({ theme }) => theme.muted}; }
// // `;

// // /* ─── Quick Links ─────────────────────────────────── */
// // const QuickLinksRow = styled.div`
// //   display: flex;
// //   gap: 12px;
// //   flex-wrap: wrap;
// //   margin-top: 24px;

// //   @media (max-width: 480px) { flex-direction: column; }
// // `;

// // const QuickLink = styled(Link)`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 8px;
// //   background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary}08);
// //   color: ${({ theme }) => theme.primary};
// //   border: 1px solid ${({ theme }) => theme.primary}30;
// //   padding: 11px 20px;
// //   border-radius: 999px;
// //   text-decoration: none;
// //   font-size: 13px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   transition: all 0.2s;

// //   &:hover {
// //     background: linear-gradient(135deg, ${({ theme }) => theme.primary}30, ${({ theme }) => theme.primary}15);
// //     transform: translateY(-1px);
// //     box-shadow: 0 4px 14px ${({ theme }) => theme.primary}22;
// //   }

// //   @media (max-width: 480px) { justify-content: center; }
// // `;

// // /* ─── Helper ──────────────────────────────────────── */
// // const fmtDate = (str) => {
// //   const d = new Date(str);
// //   if (!str || isNaN(d)) return null;
// //   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// // };

// // /* ─── Main Component ─────────────────────────────── */
// // const ParentDashboard = () => {
// //   const theme = useTheme();
// //   const [parentName, setParentName] = useState('Parent');
// //   const [wards, setWards] = useState([]);
// //   const [selectedWard, setSelectedWard] = useState(null);
// //   const [attendanceSummary, setAttendanceSummary] = useState(null);
// //   const [feeSummary, setFeeSummary] = useState(null);
// //   const [reportSummary, setReportSummary] = useState(null);
// //   const [events, setEvents] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchParentData = async () => {
// //       try {
// //         setLoading(true);
// //         setError(null);
// //         const profileRes = await api.get('/api/parents/profile');
// //         setParentName(profileRes.data.first_name || 'Parent');
// //         const wardsRes = await api.get('/api/parents/my-wards');
// //         const loadedWards = wardsRes.data || [];
// //         setWards(loadedWards);
// //         if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);
// //       } catch (err) {
// //         setError("Failed to load dashboard data. Please try again.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchParentData();
// //   }, []);

// //   useEffect(() => {
// //     api.get("/api/upcomingEvents")
// //       .then(res => setEvents(res.data.filter(e => !e.role || e.role === "all" || e.role === "parent")))
// //       .catch(() => console.error("Failed to fetch events"));
// //   }, []);

// //   useEffect(() => {
// //     if (!selectedWard) return;
// //     const fetchWardDetails = async () => {
// //       try {
// //         const studentId = selectedWard.id;
// //         const attRes = await api.get(`api/attendance/student/${studentId}/history`);
// //         const records = attRes.data.attendance || [];
// //         const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
// //         const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
// //         setAttendanceSummary({ rate });
// //         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });



// //         const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
// //         const subjects = reportRes.data.subjects || [];
// //         const avg = subjects.length > 0
// //           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
// //           : '—';
// //         setReportSummary({ average: avg + '%', grade: subjects[0]?.letterGrade || '—' });
// //       } catch (err) {
// //         console.error("Ward details fetch error:", err);
// //       }
// //     };
// //     fetchWardDetails();
// //   }, [selectedWard]);

// //   if (loading) return (
// //     <Page>
// //       <LoadingWrap>Loading dashboard…</LoadingWrap>
// //     </Page>
// //   );

// //   return (
// //     <Page>
// //       <PageHeader>
// //         <h1>Welcome back, {parentName}! 👋</h1>
// //         {wards.length > 0 && (
// //           <p>Monitoring {wards.length} child{wards.length !== 1 ? 'ren' : ''}</p>
// //         )}
// //       </PageHeader>

// //       {error && (
// //         <ErrorBanner>
// //           <FaExclamationCircle size={16} />
// //           {error}
// //         </ErrorBanner>
// //       )}

// //       {/* Ward Selector */}
// //       {wards.length > 1 && (
// //         <WardSelectorGrid>
// //           {wards.map(ward => (
// //             <WardCard
// //               key={ward.id}
// //               $active={selectedWard?.id === ward.id}
// //               onClick={() => setSelectedWard(ward)}
// //             >
// //               <h3>{ward.first_name} {ward.last_name}</h3>
// //               <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
// //             </WardCard>
// //           ))}
// //         </WardSelectorGrid>
// //       )}

// //       {wards.length === 0 && (
// //         <EmptyCard>
// //           <h2>No wards linked yet</h2>
// //           <p>Contact the school admin to link your child(ren) to your account.</p>
// //         </EmptyCard>
// //       )}

// //       {selectedWard && (
// //         <>
// //           <SectionHeader>
// //             <FaUserGraduate size={18} color={theme.primary} />
// //             <h2>{selectedWard.first_name} {selectedWard.last_name}'s Overview</h2>
// //           </SectionHeader>

// //           <StatsGrid>
// //             <StatCard $color="#10b981">
// //               <div className="icon"><FaCalendarCheck /></div>
// //               <div>
// //                 <p className="label">Attendance Rate</p>
// //                 <p className="value">{attendanceSummary?.rate || '—'}</p>
// //               </div>
// //             </StatCard>

// //             <StatCard $color={feeSummary?.outstanding?.includes('GHS') ? "#ef4444" : "#10b981"}>
// //               <div className="icon"><FaMoneyBillWave /></div>
// //               <div>
// //                 <p className="label">Fee Balance</p>
// //                 <p className="value">{feeSummary?.outstanding || 'Cleared'}</p>
// //               </div>
// //             </StatCard>

// //             <StatCard $color="#3b82f6">
// //               <div className="icon"><FaChartLine /></div>
// //               <div>
// //                 <p className="label">Overall Average</p>
// //                 <p className="value">{reportSummary?.average || '—'}</p>
// //               </div>
// //             </StatCard>

// //             <StatCard $color="#f59e0b">
// //               <div className="icon"><FaBullseye /></div>
// //               <div>
// //                 <p className="label">Latest Grade</p>
// //                 <p className="value">{reportSummary?.grade || '—'}</p>
// //               </div>
// //             </StatCard>
// //           </StatsGrid>

// //           {/* Events */}
// //           <Card>
// //             <EventsHead>
// //               <FaCalendarAlt size={13} />
// //               Upcoming Events
// //             </EventsHead>
// //             {events.length === 0 ? (
// //               <EmptyEvents>
// //                 <FaCalendarAlt size={28} />
// //                 <p>No upcoming events scheduled.</p>
// //                 <small>You'll be notified when new events are added.</small>
// //               </EmptyEvents>
// //             ) : (
// //               <EventList>
// //                 {events.map((event, i) => {
// //                   const start = fmtDate(event?.event_date);
// //                   const end = fmtDate(event?.end_date);
// //                   const accent = ACCENTS[i % ACCENTS.length];
// //                   const dateLabel = start ? (end && end !== start ? `${start} → ${end}` : start) : null;
// //                   return (
// //                     <EventCard key={event.id} $i={i}>
// //                       <EventAccent $c={accent} />
// //                       <EventBody>
// //                         <EventTitle>{event.title}</EventTitle>
// //                         {event.description && <EventDesc>{event.description}</EventDesc>}
// //                       </EventBody>
// //                       <EventMeta>
// //                         {dateLabel && <EventDate>{dateLabel}</EventDate>}
// //                         {event.is_all_day ? (
// //                           <AllDayBadge>All Day</AllDayBadge>
// //                         ) : event.start_time ? (
// //                           <EventTime>
// //                             <FaClock size={9} />
// //                             {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
// //                           </EventTime>
// //                         ) : null}
// //                       </EventMeta>
// //                     </EventCard>
// //                   );
// //                 })}
// //               </EventList>
// //             )}
// //           </Card>

// //           {/* Quick Links */}
// //           <QuickLinksRow>
// //             <QuickLink to={`/parent/student/${selectedWard.id}/attendance`}>
// //               <FaCalendarCheck size={13} /> Full Attendance
// //             </QuickLink>
// //             <QuickLink to={`/parent/student/${selectedWard.id}/fees`}>
// //               <FaMoneyBillWave size={13} /> Fee Details
// //             </QuickLink>
// //             <QuickLink to={`/parent/student/${selectedWard.id}/reports`}>
// //               <FaChartLine size={13} /> Academic Report
// //             </QuickLink>
// //           </QuickLinksRow>
// //         </>
// //       )}
// //     </Page>
// //   );
// // };

// // export default ParentDashboard;



// import React, { useEffect, useState } from 'react';
// import styled, { keyframes, useTheme } from 'styled-components';
// import { Link } from 'react-router-dom';
// import api from "../../api/api";
// import {
//   FaUserGraduate, FaCalendarCheck, FaMoneyBillWave,
//   FaChartLine, FaBullseye, FaCalendarAlt, FaClock,
//   FaExclamationCircle, FaChevronDown,
// } from 'react-icons/fa';

// /* ─── Animations ─────────────────────────────────── */
// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(8px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// /* ─── Layout ──────────────────────────────────────── */
// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   max-width: 1200px;
//   margin: 0 auto;
//   @media (max-width: 768px) { padding: 16px; }
// `;

// const PageHeader = styled.div`
//   margin-bottom: 28px;
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 14px;

//   .left h1 {
//     margin: 0 0 6px;
//     font-size: clamp(1.4rem, 4vw, 2rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 12px;
//     flex-wrap: wrap;
//     transition: color 0.35s;
//   }
//   .left p {
//     margin: 0;
//     font-size: 0.88rem;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// /* ─── Semester Selector ───────────────────────────── */
// const SemesterSelector = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   flex-wrap: wrap;
// `;

// const SemesterBtn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   padding: 9px 18px;
//   border-radius: 999px;
//   border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
//   background: ${({ $active, theme }) => $active
//     ? `linear-gradient(135deg, ${theme.primary}22, ${theme.primary}10)`
//     : theme.surface};
//   color: ${({ $active, theme }) => $active ? theme.primary : theme.muted};
//   font-size: 12.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;

//   &:hover {
//     border-color: ${({ theme }) => theme.primary};
//     color: ${({ theme }) => theme.primary};
//     transform: translateY(-1px);
//   }
// `;

// const SemesterLabel = styled.span`
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.06em;
//   color: ${({ theme }) => theme.muted};
//   white-space: nowrap;
// `;

// /* ─── Ward Selector ──────────────────────────────── */
// const WardSelectorGrid = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 14px;
//   margin-bottom: 28px;
// `;

// const WardCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
//   border-radius: 16px;
//   padding: 18px 20px;
//   flex: 1;
//   min-width: 220px;
//   cursor: pointer;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: all 0.25s;
//   &:hover { transform: translateY(-3px); box-shadow: ${({ theme }) => theme.shadow}; }
//   h3 {
//     margin: 0 0 6px;
//     font-size: 1rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
//     transition: color 0.35s;
//   }
//   p {
//     margin: 0;
//     font-size: 12px;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     transition: color 0.35s;
//   }
// `;

// /* ─── Empty / Loading ─────────────────────────────── */
// const EmptyCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 48px 32px;
//   text-align: center;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
//   h2 { margin: 0 0 10px; font-size: 1.2rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
//   p  { margin: 0; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
// `;

// const LoadingWrap = styled.div`
//   display: flex; align-items: center; justify-content: center;
//   min-height: 40vh; color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif; font-size: 14px; gap: 10px;
// `;

// const ErrorBanner = styled.div`
//   display: flex; align-items: center; gap: 10px;
//   background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
//   border-radius: 14px; padding: 16px 20px; color: #ef4444;
//   font-family: 'Sora', sans-serif; font-size: 14px; margin-bottom: 20px;
// `;

// /* ─── Section Header ─────────────────────────────── */
// const SectionHeader = styled.div`
//   display: flex; align-items: center; gap: 10px; margin: 28px 0 16px;
//   h2 { margin: 0; font-size: 1.1rem; font-weight: 800; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s; }
// `;

// /* ─── Stats Grid ──────────────────────────────────── */
// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//   gap: 14px;
//   margin-bottom: 24px;
// `;

// const StatCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-left: 4px solid ${({ $color }) => $color};
//   border-radius: 16px;
//   padding: 18px 20px;
//   display: flex;
//   align-items: center;
//   gap: 16px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, transform 0.2s;
//   &:hover { transform: translateY(-2px); }
//   .icon { font-size: 2rem; color: ${({ $color }) => $color}; flex-shrink: 0; }
//   .label { margin: 0 0 4px; font-size: 11px; font-weight: 700; font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.06em; color: ${({ theme }) => theme.muted}; transition: color 0.35s; }
//   .value { margin: 0; font-size: 1.5rem; font-weight: 800; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s; }
//   .sub   { margin: 2px 0 0; font-size: 11px; color: ${({ theme }) => theme.muted}; font-family: 'JetBrains Mono', monospace; }
// `;

// /* ─── Fee Status Badge ────────────────────────────── */
// const FeeBadge = styled.span`
//   display: inline-block;
//   font-size: 10px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.05em;
//   padding: 2px 8px;
//   border-radius: 20px;
//   margin-top: 4px;
//   background: ${({ $status }) =>
//     $status === 'paid' ? '#d1fae5' :
//       $status === 'partial' ? '#fef3c7' :
//         $status === 'overdue' ? '#fee2e2' : '#f3f4f6'};
//   color: ${({ $status }) =>
//     $status === 'paid' ? '#065f46' :
//       $status === 'partial' ? '#92400e' :
//         $status === 'overdue' ? '#991b1b' : '#374151'};
// `;

// /* ─── Events ──────────────────────────────────────── */
// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
//   @media (max-width: 480px) { padding: 14px; border-radius: 12px; }
// `;

// const EventsHead = styled.div`
//   display: flex; align-items: center; gap: 8px;
//   font-size: 0.88rem; font-weight: 700; font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text}; margin-bottom: 14px; padding-bottom: 12px;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: color 0.35s, border-color 0.35s;
//   svg { color: #3b82f6; }
// `;

// const EventList = styled.div`
//   display: flex; flex-direction: column; gap: 7px;
//   max-height: 280px; overflow-y: auto; scrollbar-width: thin;
//   scrollbar-color: ${({ theme }) => theme.border} transparent;
//   &::-webkit-scrollbar { width: 3px; }
//   &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
// `;

// const EventCard = styled.div`
//   display: flex; align-items: center; gap: 10px; padding: 10px 12px;
//   background: ${({ theme }) => theme.backgroundAlt}; border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 11px; animation: ${fadeUp} 0.28s ease both;
//   animation-delay: ${({ $i }) => $i * 0.05}s;
//   transition: background 0.18s, border-color 0.18s;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; border-color: ${({ theme }) => theme.primary}; }
// `;

// const EventAccent = styled.div`width: 3px; min-height: 34px; align-self: stretch; border-radius: 3px; background: ${({ $c }) => $c}; flex-shrink: 0;`;
// const EventBody = styled.div`flex: 1; min-width: 0;`;
// const EventTitle = styled.p`font-size: 0.84rem; font-weight: 700; color: ${({ theme }) => theme.text}; margin: 0 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
// const EventDesc = styled.p`font-size: 0.75rem; color: ${({ theme }) => theme.muted}; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
// const EventMeta = styled.div`display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0;`;
// const EventDate = styled.span`font-size: 0.72rem; font-weight: 700; color: ${({ theme }) => theme.primary}; white-space: nowrap; font-family: 'JetBrains Mono', monospace; transition: color 0.35s;`;
// const EventTime = styled.span`display: flex; align-items: center; gap: 3px; font-size: 0.7rem; color: ${({ theme }) => theme.muted}; transition: color 0.35s;`;
// const AllDayBadge = styled.span`font-size: 0.62rem; font-weight: 700; color: #059669; background: #d1fae5; padding: 2px 7px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.04em;`;
// const EmptyEvents = styled.div`display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 28px 16px; text-align: center; svg { opacity: 0.2; color: ${({ theme }) => theme.muted}; } p { margin: 0; font-size: 0.84rem; font-weight: 600; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; } small { font-size: 0.73rem; color: ${({ theme }) => theme.muted}; }`;

// /* ─── Quick Links ─────────────────────────────────── */
// const QuickLinksRow = styled.div`
//   display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px;
//   @media (max-width: 480px) { flex-direction: column; }
// `;

// const QuickLink = styled(Link)`
//   display: inline-flex; align-items: center; gap: 8px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary}08);
//   color: ${({ theme }) => theme.primary};
//   border: 1px solid ${({ theme }) => theme.primary}30;
//   padding: 11px 20px; border-radius: 999px; text-decoration: none;
//   font-size: 13px; font-weight: 700; font-family: 'Sora', sans-serif; transition: all 0.2s;
//   &:hover { background: linear-gradient(135deg, ${({ theme }) => theme.primary}30, ${({ theme }) => theme.primary}15); transform: translateY(-1px); box-shadow: 0 4px 14px ${({ theme }) => theme.primary}22; }
//   @media (max-width: 480px) { justify-content: center; }
// `;

// /* ─── Helpers ─────────────────────────────────────── */
// const fmtDate = (str) => {
//   const d = new Date(str);
//   if (!str || isNaN(d)) return null;
//   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// };

// const fmtGHS = (val) => {
//   const n = parseFloat(val);
//   if (isNaN(n)) return '—';
//   return `GHS ${n.toFixed(2)}`;
// };

// const SEMESTERS = [
//   { label: '1st Semester', value: '1' },
//   { label: '2nd Semester', value: '2' },
// ];

// /* ─── Main Component ─────────────────────────────── */
// const ParentDashboard = () => {
//   const theme = useTheme();
//   const [parentName, setParentName] = useState('Parent');
//   const [wards, setWards] = useState([]);
//   const [selectedWard, setSelectedWard] = useState(null);
//   const [semesters, setSemesters] = useState([]);          // from DB
//   const [selectedSemester, setSelectedSemester] = useState(null);     // { id, name, term_number }
//   const [attendanceSummary, setAttendanceSummary] = useState(null);
//   const [feeSummary, setFeeSummary] = useState(null);        // real fee rows
//   const [reportSummary, setReportSummary] = useState(null);
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   /* ── 1. Load profile + wards + semesters ──────── */
//   useEffect(() => {
//     const fetchParentData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const [profileRes, wardsRes, semRes] = await Promise.all([
//           api.get('/api/parents/profile'),
//           api.get('/api/parents/my-wards'),
//           api.get('/grade-page/semesters'),           // fetch all semesters
//         ]);

//         setParentName(profileRes.data.first_name || 'Parent');

//         const loadedWards = wardsRes.data || [];
//         setWards(loadedWards);
//         if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);

//         const semList = semRes.data || [];
//         setSemesters(semList);

//         // Default to active semester, else first
//         const active = semList.find(s => s.is_active) || semList[0] || null;
//         setSelectedSemester(active);

//       } catch (err) {
//         setError("Failed to load dashboard data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchParentData();
//   }, []);

//   /* ── 2. Upcoming events ───────────────────────── */
//   useEffect(() => {
//     api.get("/api/upcomingEvents")
//       .then(res => setEvents(res.data.filter(e => !e.role || e.role === "all" || e.role === "parent")))
//       .catch(() => { });
//   }, []);

//   /* ── 3. Ward details (attendance + fees + report) */
//   useEffect(() => {
//     if (!selectedWard || !selectedSemester) return;

//     const fetchWardDetails = async () => {
//       try {
//         const studentId = selectedWard.id;
//         const semesterId = selectedSemester.id;

//         // Attendance
//         const attRes = await api.get(`api/attendance/student/${studentId}/history`);
//         const records = attRes.data.attendance || [];
//         const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
//         const rate = records.length > 0
//           ? ((present / records.length) * 100).toFixed(0) + '%'
//           : '—';
//         setAttendanceSummary({ rate, present, total: records.length });

//         // Fees — real data
//         try {
//           // const feeRes = await api.get(`/api/fees/student/${studentId}`);
//           const feeRes = await api.get(`/api/fees/parent/${studentId}/fees`);
//           const feeRows = feeRes.data || [];

//           // Aggregate across all terms
//           const totalDue = feeRows.reduce((s, r) => s + parseFloat(r.total_due || 0), 0);
//           const totalPaid = feeRows.reduce((s, r) => s + parseFloat(r.amount_paid || 0), 0);
//           const outstanding = feeRows.reduce((s, r) => s + parseFloat(r.outstanding_balance || 0), 0);
//           const credit = feeRows.reduce((s, r) => s + parseFloat(r.credit || 0), 0);

//           // Overall status: if any are overdue/partial → show worst
//           const statuses = feeRows.map(r => r.status);
//           const overallStatus =
//             statuses.includes('overdue') ? 'overdue' :
//               statuses.includes('partial') ? 'partial' :
//                 statuses.every(s => s === 'paid') && feeRows.length > 0 ? 'paid' : 'pending';

//           setFeeSummary({
//             outstanding: fmtGHS(outstanding),
//             totalDue: fmtGHS(totalDue),
//             totalPaid: fmtGHS(totalPaid),
//             credit: credit > 0 ? fmtGHS(credit) : null,
//             status: overallStatus,
//             rows: feeRows,
//           });
//         } catch {
//           setFeeSummary(null);
//         }

//         // Academic report — scoped to selected semester
//         try {
//           const reportRes = await api.get(
//             `/api/parents/student/${studentId}/report`,
//             { params: { semesterId } }
//           );
//           const subjects = reportRes.data.subjects || [];
//           const avg = subjects.length > 0
//             ? (subjects.reduce((s, sub) => s + parseFloat(sub.average || 0), 0) / subjects.length).toFixed(1)
//             : null;
//           setReportSummary({
//             average: avg ? avg + '%' : '—',
//             grade: subjects[0]?.letterGrade || '—',
//             subjectCount: subjects.length,
//           });
//         } catch {
//           setReportSummary({ average: '—', grade: '—', subjectCount: 0 });
//         }

//       } catch (err) {
//         console.error("Ward details fetch error:", err);
//       }
//     };

//     fetchWardDetails();
//   }, [selectedWard, selectedSemester]);

//   /* ── Fee colour helper ────────────────────────── */
//   const feeColor = () => {
//     if (!feeSummary) return '#6b7280';
//     if (feeSummary.status === 'paid') return '#10b981';
//     if (feeSummary.status === 'partial') return '#f59e0b';
//     if (feeSummary.status === 'overdue') return '#ef4444';
//     return '#6b7280';
//   };

//   if (loading) return (
//     <Page><LoadingWrap>Loading dashboard…</LoadingWrap></Page>
//   );

//   return (
//     <Page>
//       <PageHeader>
//         <div className="left">
//           <h1>Welcome back, {parentName}! 👋</h1>
//           {wards.length > 0 && (
//             <p>Monitoring {wards.length} child{wards.length !== 1 ? 'ren' : ''}</p>
//           )}
//         </div>

//         {/* ── Semester Switcher ── */}
//         {semesters.length > 0 && (
//           <SemesterSelector>
//             <SemesterLabel>Semester:</SemesterLabel>
//             {semesters.map(sem => (
//               <SemesterBtn
//                 key={sem.id}
//                 $active={selectedSemester?.id === sem.id}
//                 onClick={() => setSelectedSemester(sem)}
//               >
//                 {sem.name || `Semester ${sem.term_number || sem.id}`}
//                 {sem.is_active && (
//                   <span style={{
//                     fontSize: 9, background: '#10b981', color: '#fff',
//                     borderRadius: 20, padding: '1px 5px', marginLeft: 2,
//                   }}>
//                     ACTIVE
//                   </span>
//                 )}
//               </SemesterBtn>
//             ))}
//           </SemesterSelector>
//         )}
//       </PageHeader>

//       {error && (
//         <ErrorBanner>
//           <FaExclamationCircle size={16} />
//           {error}
//         </ErrorBanner>
//       )}

//       {/* Ward Selector */}
//       {wards.length > 1 && (
//         <WardSelectorGrid>
//           {wards.map(ward => (
//             <WardCard
//               key={ward.id}
//               $active={selectedWard?.id === ward.id}
//               onClick={() => setSelectedWard(ward)}
//             >
//               <h3>{ward.first_name} {ward.last_name}</h3>
//               <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
//             </WardCard>
//           ))}
//         </WardSelectorGrid>
//       )}

//       {wards.length === 0 && (
//         <EmptyCard>
//           <h2>No wards linked yet</h2>
//           <p>Contact the school admin to link your child(ren) to your account.</p>
//         </EmptyCard>
//       )}

//       {selectedWard && (
//         <>
//           <SectionHeader>
//             <FaUserGraduate size={18} color={theme.primary} />
//             <h2>
//               {selectedWard.first_name} {selectedWard.last_name}'s Overview
//               {selectedSemester && (
//                 <span style={{
//                   marginLeft: 10, fontSize: 12, fontWeight: 600,
//                   color: theme.muted, fontFamily: "'JetBrains Mono', monospace",
//                 }}>
//                   — {selectedSemester.name || `Semester ${selectedSemester.term_number}`}
//                 </span>
//               )}
//             </h2>
//           </SectionHeader>

//           <StatsGrid>
//             {/* Attendance */}
//             <StatCard $color="#10b981">
//               <div className="icon"><FaCalendarCheck /></div>
//               <div>
//                 <p className="label">Attendance Rate</p>
//                 <p className="value">{attendanceSummary?.rate || '—'}</p>
//                 {attendanceSummary?.total > 0 && (
//                   <p className="sub">{attendanceSummary.present}/{attendanceSummary.total} days</p>
//                 )}
//               </div>
//             </StatCard>

//             {/* Fee Balance */}
//             <StatCard $color={feeColor()}>
//               <div className="icon"><FaMoneyBillWave /></div>
//               <div>
//                 <p className="label">Fee Balance</p>
//                 <p className="value">{feeSummary?.outstanding ?? '—'}</p>
//                 {feeSummary && (
//                   <>
//                     <p className="sub">Paid: {feeSummary.totalPaid}</p>
//                     {feeSummary.credit && (
//                       <p className="sub" style={{ color: '#10b981' }}>Credit: {feeSummary.credit}</p>
//                     )}
//                     <FeeBadge $status={feeSummary.status}>{feeSummary.status}</FeeBadge>
//                   </>
//                 )}
//               </div>
//             </StatCard>

//             {/* Overall Average */}
//             <StatCard $color="#3b82f6">
//               <div className="icon"><FaChartLine /></div>
//               <div>
//                 <p className="label">Overall Average</p>
//                 <p className="value">{reportSummary?.average || '—'}</p>
//                 {reportSummary?.subjectCount > 0 && (
//                   <p className="sub">{reportSummary.subjectCount} subject{reportSummary.subjectCount !== 1 ? 's' : ''}</p>
//                 )}
//               </div>
//             </StatCard>

//             {/* Latest Grade */}
//             <StatCard $color="#f59e0b">
//               <div className="icon"><FaBullseye /></div>
//               <div>
//                 <p className="label">Latest Grade</p>
//                 <p className="value">{reportSummary?.grade || '—'}</p>
//               </div>
//             </StatCard>
//           </StatsGrid>

//           {/* Events */}
//           <Card>
//             <EventsHead>
//               <FaCalendarAlt size={13} />
//               Upcoming Events
//             </EventsHead>
//             {events.length === 0 ? (
//               <EmptyEvents>
//                 <FaCalendarAlt size={28} />
//                 <p>No upcoming events scheduled.</p>
//                 <small>You'll be notified when new events are added.</small>
//               </EmptyEvents>
//             ) : (
//               <EventList>
//                 {events.map((event, i) => {
//                   const start = fmtDate(event?.event_date);
//                   const end = fmtDate(event?.end_date);
//                   const accent = ACCENTS[i % ACCENTS.length];
//                   const dateLabel = start ? (end && end !== start ? `${start} → ${end}` : start) : null;
//                   return (
//                     <EventCard key={event.id} $i={i}>
//                       <EventAccent $c={accent} />
//                       <EventBody>
//                         <EventTitle>{event.title}</EventTitle>
//                         {event.description && <EventDesc>{event.description}</EventDesc>}
//                       </EventBody>
//                       <EventMeta>
//                         {dateLabel && <EventDate>{dateLabel}</EventDate>}
//                         {event.is_all_day ? (
//                           <AllDayBadge>All Day</AllDayBadge>
//                         ) : event.start_time ? (
//                           <EventTime>
//                             <FaClock size={9} />
//                             {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
//                           </EventTime>
//                         ) : null}
//                       </EventMeta>
//                     </EventCard>
//                   );
//                 })}
//               </EventList>
//             )}
//           </Card>

//           {/* Quick Links */}
//           <QuickLinksRow>
//             <QuickLink to={`/parent/student/${selectedWard.id}/attendance`}>
//               <FaCalendarCheck size={13} /> Full Attendance
//             </QuickLink>
//             <QuickLink to={`/parent/student/${selectedWard.id}/fees`}>
//               <FaMoneyBillWave size={13} /> Fee Details
//             </QuickLink>
//             <QuickLink to={`/parent/student/${selectedWard.id}/reports`}>
//               <FaChartLine size={13} /> Academic Report
//             </QuickLink>
//           </QuickLinksRow>
//         </>
//       )}
//     </Page>
//   );
// };

// export default ParentDashboard;



import React, { useEffect, useState } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import { Link } from 'react-router-dom';
import api from "../../api/api";
import {
  FaUserGraduate, FaCalendarCheck, FaMoneyBillWave,
  FaChartLine, FaBullseye, FaCalendarAlt, FaClock,
  FaExclamationCircle,
} from 'react-icons/fa';

/* ─── Animations ─────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

/* ─── Layout ──────────────────────────────────────── */
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 768px) { padding: 16px; }
`;

const PageHeader = styled.div`
  margin-bottom: 28px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;

  .left h1 {
    margin: 0 0 6px;
    font-size: clamp(1.4rem, 4vw, 2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    transition: color 0.35s;
  }
  .left p {
    margin: 0;
    font-size: 0.88rem;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

/* ─── Semester Selector ───────────────────────────── */
const SemesterSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const SemesterBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 18px;
  border-radius: 999px;
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active
    ? `linear-gradient(135deg, ${theme.primary}22, ${theme.primary}10)`
    : theme.surface};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.muted};
  font-size: 12.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
`;

const SemesterLabel = styled.span`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.muted};
  white-space: nowrap;
`;

const ActiveDot = styled.span`
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  margin-left: 2px;
  flex-shrink: 0;
`;

/* ─── Ward Selector ──────────────────────────────── */
const WardSelectorGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 28px;
`;

const WardCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  border-radius: 16px;
  padding: 18px 20px;
  flex: 1;
  min-width: 220px;
  cursor: pointer;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: all 0.25s;
  &:hover { transform: translateY(-3px); box-shadow: ${({ theme }) => theme.shadow}; }
  h3 {
    margin: 0 0 6px; font-size: 1rem; font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
    transition: color 0.35s;
  }
  p {
    margin: 0; font-size: 12px; color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace; transition: color 0.35s;
  }
`;

/* ─── Empty / Loading ─────────────────────────────── */
const EmptyCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 48px 32px; text-align: center;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  h2 { margin: 0 0 10px; font-size: 1.2rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
  p  { margin: 0; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
`;

const LoadingWrap = styled.div`
  display: flex; align-items: center; justify-content: center;
  min-height: 40vh; color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif; font-size: 14px; gap: 10px;
`;

const ErrorBanner = styled.div`
  display: flex; align-items: center; gap: 10px;
  background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
  border-radius: 14px; padding: 16px 20px; color: #ef4444;
  font-family: 'Sora', sans-serif; font-size: 14px; margin-bottom: 20px;
`;

/* ─── Section Header ─────────────────────────────── */
const SectionHeader = styled.div`
  display: flex; align-items: center; gap: 10px; margin: 28px 0 16px;
  h2 {
    margin: 0; font-size: 1.1rem; font-weight: 800;
    font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
    transition: color 0.35s;
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }
`;

const SemesterChip = styled.span`
  font-size: 11px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  background: ${({ theme }) => theme.backgroundAlt || theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 2px 10px;
  border-radius: 20px;
`;

/* ─── Stats Grid ──────────────────────────────────── */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin-bottom: 24px;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 4px solid ${({ $color }) => $color};
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
  &:hover { transform: translateY(-2px); }
  .icon { font-size: 2rem; color: ${({ $color }) => $color}; flex-shrink: 0; margin-top: 2px; }
  .label {
    margin: 0 0 4px; font-size: 11px; font-weight: 700;
    font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
    letter-spacing: 0.06em; color: ${({ theme }) => theme.muted}; transition: color 0.35s;
  }
  .value {
    margin: 0; font-size: 1.5rem; font-weight: 800;
    font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s;
  }
  .sub {
    margin: 3px 0 0; font-size: 11px; color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
  }
`;

/* ─── Fee Status Badge ────────────────────────────── */
const FeeBadge = styled.span`
  display: inline-block;
  font-size: 10px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.05em;
  padding: 2px 8px; border-radius: 20px; margin-top: 5px;
  background: ${({ $status }) =>
    $status === 'paid' ? '#d1fae5' :
      $status === 'partial' ? '#fef3c7' :
        $status === 'overdue' ? '#fee2e2' : '#f3f4f6'};
  color: ${({ $status }) =>
    $status === 'paid' ? '#065f46' :
      $status === 'partial' ? '#92400e' :
        $status === 'overdue' ? '#991b1b' : '#374151'};
`;

/* ─── Loading Skeleton for stat cards ────────────── */
const SkeletonPulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

const SkeletonVal = styled.div`
  width: 80px; height: 28px; border-radius: 8px;
  background: ${({ theme }) => theme.border};
  animation: ${SkeletonPulse} 1.4s ease infinite;
`;

/* ─── Events ──────────────────────────────────────── */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  @media (max-width: 480px) { padding: 14px; border-radius: 12px; }
`;

const EventsHead = styled.div`
  display: flex; align-items: center; gap: 8px;
  font-size: 0.88rem; font-weight: 700; font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text}; margin-bottom: 14px; padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: color 0.35s, border-color 0.35s;
  svg { color: #3b82f6; }
`;

const EventList = styled.div`
  display: flex; flex-direction: column; gap: 7px;
  max-height: 280px; overflow-y: auto; scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.border} transparent;
  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
`;

const EventCard = styled.div`
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 11px; animation: ${fadeUp} 0.28s ease both;
  animation-delay: ${({ $i }) => $i * 0.05}s;
  transition: background 0.18s, border-color 0.18s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; border-color: ${({ theme }) => theme.primary}; }
`;

const EventAccent = styled.div`width: 3px; min-height: 34px; align-self: stretch; border-radius: 3px; background: ${({ $c }) => $c}; flex-shrink: 0;`;
const EventBody = styled.div`flex: 1; min-width: 0;`;
const EventTitle = styled.p`font-size: 0.84rem; font-weight: 700; color: ${({ theme }) => theme.text}; margin: 0 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
const EventDesc = styled.p`font-size: 0.75rem; color: ${({ theme }) => theme.muted}; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
const EventMeta = styled.div`display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0;`;
const EventDate = styled.span`font-size: 0.72rem; font-weight: 700; color: ${({ theme }) => theme.primary}; white-space: nowrap; font-family: 'JetBrains Mono', monospace; transition: color 0.35s;`;
const EventTime = styled.span`display: flex; align-items: center; gap: 3px; font-size: 0.7rem; color: ${({ theme }) => theme.muted}; transition: color 0.35s;`;
const AllDayBadge = styled.span`font-size: 0.62rem; font-weight: 700; color: #059669; background: #d1fae5; padding: 2px 7px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.04em;`;
const EmptyEvents = styled.div`
  display: flex; flex-direction: column; align-items: center; gap: 7px;
  padding: 28px 16px; text-align: center;
  svg { opacity: 0.2; color: ${({ theme }) => theme.muted}; }
  p { margin: 0; font-size: 0.84rem; font-weight: 600; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
  small { font-size: 0.73rem; color: ${({ theme }) => theme.muted}; }
`;

/* ─── Quick Links ─────────────────────────────────── */
const QuickLinksRow = styled.div`
  display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px;
  @media (max-width: 480px) { flex-direction: column; }
`;

const QuickLink = styled(Link)`
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary}08);
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary}30;
  padding: 11px 20px; border-radius: 999px; text-decoration: none;
  font-size: 13px; font-weight: 700; font-family: 'Sora', sans-serif; transition: all 0.2s;
  &:hover { background: linear-gradient(135deg, ${({ theme }) => theme.primary}30, ${({ theme }) => theme.primary}15); transform: translateY(-1px); box-shadow: 0 4px 14px ${({ theme }) => theme.primary}22; }
  @media (max-width: 480px) { justify-content: center; }
`;

/* ─── Helpers ─────────────────────────────────────── */
const fmtDate = (str) => {
  const d = new Date(str);
  if (!str || isNaN(d)) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const fmtGHS = (val) => {
  const n = parseFloat(val);
  if (isNaN(n)) return '—';
  return `GHS ${n.toFixed(2)}`;
};

const feeColor = (status) => {
  if (status === 'paid') return '#10b981';
  if (status === 'partial') return '#f59e0b';
  if (status === 'overdue') return '#ef4444';
  return '#6b7280';
};

/* ─── Main Component ─────────────────────────────── */
const ParentDashboard = () => {
  const theme = useTheme();

  const [parentName, setParentName] = useState('Parent');
  const [wards, setWards] = useState([]);
  const [selectedWard, setSelectedWard] = useState(null);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState(null);

  // Per-ward-per-semester data
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [feeSummary, setFeeSummary] = useState(null);
  const [reportSummary, setReportSummary] = useState(null);
  const [wardLoading, setWardLoading] = useState(false);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ── 1. Profile + wards + semesters ─────────────── */
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        setError(null);

        const [profileRes, wardsRes, semRes] = await Promise.all([
          api.get('/api/parents/profile'),
          api.get('/api/parents/my-wards'),
          api.get('/grade-page/semesters'),
        ]);

        setParentName(profileRes.data.first_name || 'Parent');

        const loadedWards = wardsRes.data || [];
        setWards(loadedWards);
        if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);

        const semList = semRes.data || [];
        setSemesters(semList);
        // Default: active semester, otherwise first
        setSelectedSemester(semList.find(s => s.is_active) || semList[0] || null);

      } catch (err) {
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  /* ── 2. Events ───────────────────────────────────── */
  useEffect(() => {
    api.get("/api/upcomingEvents")
      .then(res => setEvents(res.data.filter(
        e => !e.role || e.role === "all" || e.role === "parent"
      )))
      .catch(() => { });
  }, []);

  /* ── 3. Ward details — re-runs on ward OR semester change ── */
  useEffect(() => {
    if (!selectedWard || !selectedSemester) return;

    const fetchWardDetails = async () => {
      setWardLoading(true);
      // Clear stale data immediately so UI shows loading skeletons
      setAttendanceSummary(null);
      setFeeSummary(null);
      setReportSummary(null);

      const studentId = selectedWard.id;
      const semesterId = selectedSemester.id;

      // ── Attendance filtered by semester ──────────
      try {
        const attRes = await api.get(
          `api/attendance/student/${studentId}/history`,
          { params: { semesterId } }   // backend already supports this
        );
        const records = attRes.data.attendance || [];
        const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
        const absent = records.filter(r => r.status?.toLowerCase() === 'absent').length;
        const late = records.filter(r => r.status?.toLowerCase() === 'late').length;
        const rate = records.length > 0
          ? ((present / records.length) * 100).toFixed(0) + '%'
          : '—';
        setAttendanceSummary({ rate, present, absent, late, total: records.length });
      } catch {
        setAttendanceSummary({ rate: '—', present: 0, absent: 0, late: 0, total: 0 });
      }

      // ── Fees filtered by semester ─────────────────
      try {
        const feeRes = await api.get(
          `/api/fees/parent/${studentId}/fees`,
          { params: { semesterId } }   // backend filters by semester_id
        );
        const feeRows = feeRes.data || [];

        const totalDue = feeRows.reduce((s, r) => s + parseFloat(r.total_due || 0), 0);
        const totalPaid = feeRows.reduce((s, r) => s + parseFloat(r.amount_paid || 0), 0);
        const outstanding = feeRows.reduce((s, r) => s + parseFloat(r.outstanding_balance || 0), 0);
        const credit = feeRows.reduce((s, r) => s + parseFloat(r.credit || 0), 0);

        const statuses = feeRows.map(r => r.status);
        const overallStatus =
          statuses.includes('overdue') ? 'overdue' :
            statuses.includes('partial') ? 'partial' :
              statuses.length > 0 && statuses.every(s => s === 'paid') ? 'paid' : 'pending';

        setFeeSummary({
          outstanding: fmtGHS(outstanding),
          totalDue: fmtGHS(totalDue),
          totalPaid: fmtGHS(totalPaid),
          credit: credit > 0 ? fmtGHS(credit) : null,
          status: overallStatus,
          hasRecords: feeRows.length > 0,
        });
      } catch {
        setFeeSummary(null);
      }

      // ── Academic report filtered by semester ──────
      try {
        const reportRes = await api.get(
          `/api/parents/student/${studentId}/report`,
          { params: { semesterId } }
        );
        const subjects = reportRes.data.subjects || [];
        const avg = subjects.length > 0
          ? (subjects.reduce((s, sub) => s + parseFloat(sub.average || 0), 0) / subjects.length).toFixed(1)
          : null;
        setReportSummary({
          average: avg ? avg + '%' : '—',
          grade: subjects[0]?.letterGrade || '—',
          subjectCount: subjects.length,
        });
      } catch {
        setReportSummary({ average: '—', grade: '—', subjectCount: 0 });
      }

      setWardLoading(false);
    };

    fetchWardDetails();
  }, [selectedWard, selectedSemester]); // ← both trigger re-fetch

  /* ─────────────────────────────────────────────────── */

  if (loading) return <Page><LoadingWrap>Loading dashboard…</LoadingWrap></Page>;

  return (
    <Page>
      <PageHeader>
        <div className="left">
          <h1>Welcome back, {parentName}! 👋</h1>
          {wards.length > 0 && (
            <p>Monitoring {wards.length} child{wards.length !== 1 ? 'ren' : ''}</p>
          )}
        </div>

        {/* ── Semester Switcher ── */}
        {semesters.length > 0 && (
          <SemesterSelector>
            <SemesterLabel>Semester:</SemesterLabel>
            {semesters.map(sem => (
              <SemesterBtn
                key={sem.id}
                $active={selectedSemester?.id === sem.id}
                onClick={() => setSelectedSemester(sem)}
              >
                {sem.name || `Semester ${sem.id}`}
                {sem.is_active && <ActiveDot title="Currently active" />}
              </SemesterBtn>
            ))}
          </SemesterSelector>
        )}
      </PageHeader>

      {error && (
        <ErrorBanner><FaExclamationCircle size={16} />{error}</ErrorBanner>
      )}

      {/* Ward Selector */}
      {wards.length > 1 && (
        <WardSelectorGrid>
          {wards.map(ward => (
            <WardCard
              key={ward.id}
              $active={selectedWard?.id === ward.id}
              onClick={() => setSelectedWard(ward)}
            >
              <h3>{ward.first_name} {ward.last_name}</h3>
              <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
            </WardCard>
          ))}
        </WardSelectorGrid>
      )}

      {wards.length === 0 && (
        <EmptyCard>
          <h2>No wards linked yet</h2>
          <p>Contact the school admin to link your child(ren) to your account.</p>
        </EmptyCard>
      )}

      {selectedWard && (
        <>
          <SectionHeader>
            <FaUserGraduate size={18} color={theme.primary} />
            <h2>
              {selectedWard.first_name} {selectedWard.last_name}'s Overview
              {selectedSemester && (
                <SemesterChip>
                  {selectedSemester.name || `Semester ${selectedSemester.id}`}
                </SemesterChip>
              )}
            </h2>
          </SectionHeader>

          <StatsGrid>

            {/* ── Attendance ── */}
            <StatCard $color="#10b981">
              <div className="icon"><FaCalendarCheck /></div>
              <div>
                <p className="label">Attendance Rate</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{attendanceSummary?.rate || '—'}</p>
                }
                {!wardLoading && attendanceSummary?.total > 0 && (
                  <>
                    <p className="sub">{attendanceSummary.present}/{attendanceSummary.total} days present</p>
                    {attendanceSummary.absent > 0 && (
                      <p className="sub" style={{ color: '#ef4444' }}>
                        {attendanceSummary.absent} absent{attendanceSummary.late > 0 ? `, ${attendanceSummary.late} late` : ''}
                      </p>
                    )}
                  </>
                )}
              </div>
            </StatCard>

            {/* ── Fee Balance ── */}
            <StatCard $color={feeColor(feeSummary?.status)}>
              <div className="icon"><FaMoneyBillWave /></div>
              <div>
                <p className="label">Fee Balance</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">
                    {feeSummary?.hasRecords ? feeSummary.outstanding : '—'}
                  </p>
                }
                {!wardLoading && feeSummary?.hasRecords && (
                  <>
                    <p className="sub">Due: {feeSummary.totalDue}</p>
                    <p className="sub">Paid: {feeSummary.totalPaid}</p>
                    {feeSummary.credit && (
                      <p className="sub" style={{ color: '#10b981' }}>
                        Credit: {feeSummary.credit}
                      </p>
                    )}
                    <FeeBadge $status={feeSummary.status}>{feeSummary.status}</FeeBadge>
                  </>
                )}
                {!wardLoading && !feeSummary?.hasRecords && feeSummary !== null && (
                  <p className="sub">No fee records this semester</p>
                )}
              </div>
            </StatCard>

            {/* ── Overall Average ── */}
            <StatCard $color="#3b82f6">
              <div className="icon"><FaChartLine /></div>
              <div>
                <p className="label">Overall Average</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{reportSummary?.average || '—'}</p>
                }
                {!wardLoading && reportSummary?.subjectCount > 0 && (
                  <p className="sub">
                    {reportSummary.subjectCount} subject{reportSummary.subjectCount !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </StatCard>

            {/* ── Latest Grade ── */}
            <StatCard $color="#f59e0b">
              <div className="icon"><FaBullseye /></div>
              <div>
                <p className="label">Latest Grade</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{reportSummary?.grade || '—'}</p>
                }
              </div>
            </StatCard>

          </StatsGrid>

          {/* ── Events ── */}
          <Card>
            <EventsHead>
              <FaCalendarAlt size={13} />
              Upcoming Events
            </EventsHead>
            {events.length === 0 ? (
              <EmptyEvents>
                <FaCalendarAlt size={28} />
                <p>No upcoming events scheduled.</p>
                <small>You'll be notified when new events are added.</small>
              </EmptyEvents>
            ) : (
              <EventList>
                {events.map((event, i) => {
                  const start = fmtDate(event?.event_date);
                  const end = fmtDate(event?.end_date);
                  const accent = ACCENTS[i % ACCENTS.length];
                  const dateLabel = start
                    ? (end && end !== start ? `${start} → ${end}` : start)
                    : null;
                  return (
                    <EventCard key={event.id} $i={i}>
                      <EventAccent $c={accent} />
                      <EventBody>
                        <EventTitle>{event.title}</EventTitle>
                        {event.description && <EventDesc>{event.description}</EventDesc>}
                      </EventBody>
                      <EventMeta>
                        {dateLabel && <EventDate>{dateLabel}</EventDate>}
                        {event.is_all_day ? (
                          <AllDayBadge>All Day</AllDayBadge>
                        ) : event.start_time ? (
                          <EventTime>
                            <FaClock size={9} />
                            {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
                          </EventTime>
                        ) : null}
                      </EventMeta>
                    </EventCard>
                  );
                })}
              </EventList>
            )}
          </Card>

          {/* ── Quick Links ── */}
          <QuickLinksRow>
            <QuickLink to={`/parent/student/${selectedWard.id}/attendance`}>
              <FaCalendarCheck size={13} /> Full Attendance
            </QuickLink>
            <QuickLink to={`/parent/student/${selectedWard.id}/fees`}>
              <FaMoneyBillWave size={13} /> Fee Details
            </QuickLink>
            <QuickLink to={`/parent/student/${selectedWard.id}/reports`}>
              <FaChartLine size={13} /> Academic Report
            </QuickLink>
          </QuickLinksRow>
        </>
      )}
    </Page>
  );
};

export default ParentDashboard;
