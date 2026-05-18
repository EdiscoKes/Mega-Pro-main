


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
//       min-width: 140px;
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

//         // 1. Fetch parent's own profile (first_name)
//         const profileRes = await api.get('/api/parents/profile');
//         const user = profileRes.data;
//         setParentName(user.first_name || 'Parent');

//         // 2. Fetch wards
//         const wardsRes = await api.get('/api/parents/my-wards');
//         const loadedWards = wardsRes.data || [];
//         setWards(loadedWards);

//         // Auto-select first ward if only one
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

//   // Load ward-specific data when selected
//   useEffect(() => {
//     if (!selectedWard) return;

//     const fetchWardDetails = async () => {
//       try {
//         const studentId = selectedWard.id;

//         // Attendance rate
//         const attRes = await api.get(`api/attendance/student/${studentId}/history`);
//         const records = attRes.data.attendance || [];
//         const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
//         const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
//         setAttendanceSummary({ rate });

//         // Fee (placeholder – replace when real endpoint exists)
//         setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });

//         // Academic report
//         const reportRes = await api.get(`/api/parents/student/${studentId}/report`);
//         const subjects = reportRes.data.subjects || [];
//         const avg = subjects.length > 0 
//           ? (subjects.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjects.length).toFixed(1)
//           : '—';

//         setReportSummary({ average: avg + '%', grade: subjects[0]?.letterGrade || '—' });
//       } catch (err) {
//         console.error("Ward details fetch error:", err);
//       }
//     };

//     fetchWardDetails();
//   }, [selectedWard]);

//   // Mock upcoming events (replace with real API later)
//   const upcomingEvents = [
//     { title: "PTA General Meeting", date: "Friday, March 6th", time: "4:00 PM – 6:00 PM" },
//     { title: "Mid-Term Examinations Start", date: "Monday, March 9th", time: "All Week" },
//     { title: "Parent-Teacher Conference", date: "Thursday, March 12th", time: "2:00 PM – 6:00 PM" },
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

//       {/* Ward Selector – only if multiple children */}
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

//       {/* No wards */}
//       {wards.length === 0 && (
//         <div style={{
//           background: 'white',
//           borderRadius: '12px',
//           padding: '40px',
//           textAlign: 'center',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
//         }}>
//           <h2>No wards linked yet</h2>
//           <p>Contact the school admin to link your child(ren) to your account.</p>
//         </div>
//       )}

//       {/* Stats & Overview – only when ward selected */}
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

//           {/* Upcoming Events */}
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




import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import api from "../../api/api";
import { 
  FaUserGraduate, FaCalendarCheck, FaMoneyBillWave, 
  FaChartLine, FaBullseye, FaCalendarAlt, FaClock 
} from 'react-icons/fa';

// ─── Animations ─────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// ─── Layout ─────────────────────────────────────────────────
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
  .subtitle { color: #555; font-size: 1.1rem; }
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
  &:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
  &.active { border: 2px solid #28a745; background: #f8fff8; }
  h3 { margin: 0 0 8px 0; color: #1b5e20; }
  p  { margin: 4px 0; color: #555; }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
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
  .icon { font-size: 40px; color: ${({ color }) => color}; }
  .content h3 { margin: 0 0 4px 0; font-size: 14px; color: #666; text-transform: uppercase; }
  .value { margin: 0; font-size: 28px; font-weight: 700; color: #2c3e50; }
`;

// ─── Compact Events Section ──────────────────────────────────
const EventsWrapper = styled.div`
  background: #ffffff;
  border: 1px solid #e8edf5;
  border-radius: 16px;
  padding: 16px 18px;
  box-shadow: 0 2px 14px rgba(15, 30, 80, 0.06);
  margin-top: 0;
`;

const EventsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.01em;
  margin-bottom: 12px;
  padding-bottom: 11px;
  border-bottom: 1px solid #f1f5f9;
  svg { color: #3b82f6; font-size: 0.82rem; flex-shrink: 0; }
`;

const EventList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 2px;
  scrollbar-width: thin;
  scrollbar-color: #e2e8f0 transparent;
  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
`;

const EventCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #f8fafc;
  border: 1px solid #eef2f8;
  border-radius: 11px;
  animation: ${fadeUp} 0.28s ease both;
  animation-delay: ${({ $i }) => $i * 0.055}s;
  transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;
  &:hover {
    background: #eff6ff;
    border-color: #bfdbfe;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.09);
  }
`;

const EventAccent = styled.div`
  width: 3px;
  min-height: 34px;
  align-self: stretch;
  border-radius: 3px;
  background: ${({ $c }) => $c};
  flex-shrink: 0;
`;

const EventBody = styled.div`
  flex: 1;
  min-width: 0;
`;

const EventTitle = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const EventDesc = styled.p`
  font-size: 0.76rem;
  color: #64748b;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const EventMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
`;

const EventDateText = styled.span`
  font-size: 0.73rem;
  font-weight: 700;
  color: #1d4ed8;
  white-space: nowrap;
`;

const EventTimeText = styled.span`
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 0.7rem;
  color: #64748b;
  svg { font-size: 0.6rem; }
`;

const AllDayBadge = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  color: #059669;
  background: #d1fae5;
  padding: 2px 7px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 28px 16px;
  text-align: center;
  svg { opacity: 0.2; color: #94a3b8; }
  p { margin: 0; font-size: 0.82rem; font-weight: 500; color: #64748b; }
  small { font-size: 0.73rem; color: #94a3b8; }
`;

// ─── Quick Links ─────────────────────────────────────────────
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

// ─── Helper ──────────────────────────────────────────────────
const fmtDate = (str) => {
  const d = new Date(str);
  if (!str || isNaN(d)) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// ─── Main Component ──────────────────────────────────────────
const ParentDashboard = () => {
  const [parentName, setParentName]           = useState('Parent');
  const [wards, setWards]                     = useState([]);
  const [selectedWard, setSelectedWard]       = useState(null);
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [feeSummary, setFeeSummary]           = useState(null);
  const [reportSummary, setReportSummary]     = useState(null);
  const [events, setEvents]                   = useState([]);
  const [loading, setLoading]                 = useState(true);
  const [error, setError]                     = useState(null);

  useEffect(() => {
    const fetchParentData = async () => {
      try {
        setLoading(true);
        setError(null);
        const profileRes = await api.get('/api/parents/profile');
        const user = profileRes.data;
        setParentName(user.first_name || 'Parent');
        const wardsRes = await api.get('/api/parents/my-wards');
        const loadedWards = wardsRes.data || [];
        setWards(loadedWards);
        if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchParentData();
  }, []);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const res = await api.get("/api/upcomingEvents");
  
        const filtered = res.data.filter(event => {
          return !event.role || event.role === "all" || event.role === "parent"
        });
  
        setEvents(filtered);
      } catch (err) {
        console.error("Failed to fetch events", err);
      }
    };
  
    fetchUpcomingEvents();
  }, []);

  useEffect(() => {
    if (!selectedWard) return;
    const fetchWardDetails = async () => {
      try {
        const studentId = selectedWard.id;
        const attRes = await api.get(`api/attendance/student/${studentId}/history`);
        const records = attRes.data.attendance || [];
        const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
        const rate = records.length > 0 ? ((present / records.length) * 100).toFixed(0) + '%' : '—';
        setAttendanceSummary({ rate });
        setFeeSummary({ outstanding: 'GHS 450.00', status: 'Partial' });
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

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading dashboard...</div>;
  if (error)   return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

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

      {wards.length === 0 && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '40px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <h2>No wards linked yet</h2>
          <p>Contact the school admin to link your child(ren) to your account.</p>
        </div>
      )}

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

          {/* ── Compact Events Section ── */}
          <EventsWrapper>
            <EventsHeader>
              <FaCalendarAlt />
              Upcoming Events
            </EventsHeader>

            {events.length === 0 ? (
              <EmptyState>
                <FaCalendarAlt size={28} />
                <p>No upcoming events scheduled.</p>
                <small>You'll be notified when new events are added.</small>
              </EmptyState>
            ) : (
              <EventList>
                {events.map((event, i) => {
                  const start  = fmtDate(event?.event_date);
                  const end    = fmtDate(event?.end_date);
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
                        {dateLabel && <EventDateText>{dateLabel}</EventDateText>}
                        {event.is_all_day ? (
                          <AllDayBadge>All Day</AllDayBadge>
                        ) : event.start_time ? (
                          <EventTimeText>
                            <FaClock />
                            {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
                          </EventTimeText>
                        ) : null}
                      </EventMeta>
                    </EventCard>
                  );
                })}
              </EventList>
            )}
          </EventsWrapper>

          {/* ── Quick Links ── */}
          <div style={{ marginTop: 32, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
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

export default ParentDashboard;