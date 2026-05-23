// // import React, { useEffect, useState } from 'react';
// // import { useParams } from 'react-router-dom';
// // import styled from 'styled-components';
// // import api from '../../api/api'; // Assuming this is your API client for making requests

// // const ParentAttendance = () => {
// //   const { studentId } = useParams(); // Assuming the route is something like /student/:studentId/attendance
// //   const [attendanceData, setAttendanceData] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);





// //   useEffect(() => {
// //   if (!studentId || studentId === 'undefined') {
// //     setError('No student ID provided. Please select a student.');
// //     setLoading(false);
// //     return;
// //   }

// //   const fetchAttendance = async () => {
// //     try {
// //       const response = await api.get(`/api/attendance/student/${studentId}/history`);
// //       setAttendanceData(response.data);
// //     } catch (err) {
// //       console.error(err);
// //       setError(
// //         err.response?.data?.error || 
// //         'Failed to load attendance history'
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   fetchAttendance();
// // }, [studentId]);

// //   if (loading) {
// //     return <LoadingContainer>Loading attendance history...</LoadingContainer>;
// //   }

// //   if (error) {
// //     return <ErrorContainer>{error}</ErrorContainer>;
// //   }

// //   if (!attendanceData || attendanceData.attendance.length === 0) {
// //     return <EmptyContainer>No attendance records found for {attendanceData?.student_name || 'this student'}.</EmptyContainer>;
// //   }

// //   return (
// //     <Container>
// //       <Title>{attendanceData.student_name}'s Attendance History</Title>
// //       <AttendanceTable>
// //         <thead>
// //           <tr>
// //             <TableHeader>Date</TableHeader>
// //             <TableHeader>Status</TableHeader>
// //             <TableHeader>Class</TableHeader>
// //             <TableHeader>Notes</TableHeader>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {attendanceData.attendance.map((record, index) => (
// //             <tr key={index}>
// //               <TableCell>{record.date}</TableCell>
// //               <TableCell>
// //                 <StatusBadge status={record.status.toLowerCase()}>
// //                   {record.status}
// //                 </StatusBadge>
// //               </TableCell>
// //               <TableCell>{record.class_name}</TableCell>
// //               <TableCell>{record.notes || '—'}</TableCell>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </AttendanceTable>
// //     </Container>
// //   );
// // };

// // const Container = styled.div`
// //   max-width: 1200px;
// //   margin: 0 auto;
// //   padding: 20px;
// //   background-color: #f9f9f9;
// //   border-radius: 8px;
// //   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
// // `;

// // const Title = styled.h1`
// //   font-size: 24px;
// //   margin-bottom: 20px;
// //   color: #333;
// //   text-align: center;
// // `;

// // const AttendanceTable = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// //   margin-top: 20px;

// //   th, td {
// //     padding: 12px;
// //     text-align: left;
// //     border-bottom: 1px solid #ddd;
// //   }

// //   thead {
// //     background-color: #f2f2f2;
// //   }

// //   tbody tr:hover {
// //     background-color: #f5f5f5;
// //   }
// // `;

// // const TableHeader = styled.th`
// //   font-weight: bold;
// //   color: #555;
// // `;

// // const TableCell = styled.td`
// //   color: #333;
// // `;

// // const StatusBadge = styled.span`
// //   padding: 4px 8px;
// //   border-radius: 4px;
// //   font-size: 12px;
// //   color: white;
// //   background-color: ${({ status }) => {
// //     switch (status) {
// //       case 'present':
// //         return 'green';
// //       case 'absent':
// //         return 'red';
// //       case 'late':
// //         return 'orange';
// //       default:
// //         return 'gray';
// //     }
// //   }};
// // `;

// // const LoadingContainer = styled.div`
// //   text-align: center;
// //   padding: 20px;
// //   font-size: 18px;
// //   color: #666;
// // `;

// // const ErrorContainer = styled.div`
// //   text-align: center;
// //   padding: 20px;
// //   font-size: 18px;
// //   color: red;
// // `;

// // const EmptyContainer = styled.div`
// //   text-align: center;
// //   padding: 20px;
// //   font-size: 18px;
// //   color: #666;
// // `;

// // export default ParentAttendance;





// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import styled from "styled-components";

// import {
//   CalendarDays,
//   BookOpen,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   UserCheck,
//   Loader2,
//   AlertCircle,
// } from "lucide-react";

// import api from "../../api/api";

// const ParentAttendance = () => {
//   const { studentId } = useParams();

//   const [attendanceData, setAttendanceData] = useState(null);

//   const [history, setHistory] = useState([]);

//   const [semesters, setSemesters] = useState([]);

//   const [selectedSemester, setSelectedSemester] = useState("");

//   const [loading, setLoading] = useState(true);

//   const [error, setError] = useState(null);

//   /* =========================================
//       FETCH SEMESTERS
//   ========================================= */

//   useEffect(() => {
//     const fetchSemesters = async () => {
//       try {
//         const res = await api.get(
//           "/grade-page/semesters"
//         );

//         setSemesters(res.data || []);

//         // Auto-select first semester
//         if (res.data?.length > 0) {
//           setSelectedSemester(
//             res.data[0].id
//           );
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchSemesters();
//   }, []);

//   /* =========================================
//       FETCH ATTENDANCE
//       ONLY FOR SELECTED SEMESTER
//   ========================================= */

//   useEffect(() => {
//     if (
//       !studentId ||
//       studentId === "undefined" ||
//       !selectedSemester
//     ) {
//       return;
//     }

//     const fetchAttendance = async () => {
//       try {
//         setLoading(true);

//         const response = await api.get(
//           `/api/attendance/student/${studentId}/history`,
//           {
//             params: {
//               semesterId: selectedSemester,
//             },
//           }
//         );

//         setAttendanceData(response.data);

//         // Backend already filters semester
//         setHistory(
//           response.data.attendance || []
//         );

//       } catch (err) {

//         console.error(err);

//         setError(
//           err.response?.data?.error ||
//             "Failed to load attendance history"
//         );

//       } finally {

//         setLoading(false);
//       }
//     };

//     fetchAttendance();

//   }, [studentId, selectedSemester]);





//   /* =========================================
//       STATUS ICON
//   ========================================= */

//   const getStatusIcon = (status) => {
//     switch (status?.toLowerCase()) {
//       case "present":
//         return <CheckCircle2 size={16} />;

//       case "absent":
//         return <XCircle size={16} />;

//       case "late":
//         return <Clock size={16} />;

//       case "excused":
//         return <UserCheck size={16} />;

//       default:
//         return null;
//     }
//   };



//   ///////////////////////////////////////////////////////////////////

//   const formatDate = (dateString) => {

//   if (!dateString) return "—";

//   const date = new Date(dateString);

//   return date.toLocaleDateString(
//     "en-GB",
//     {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//     }
//   ).replace(
//     /(\d{4})$/,
//     ", $1"
//   );
// };

//   /* =========================================
//       STATS
//   ========================================= */

//   const stats = {
//     total: history.length,

//     present: history.filter(
//       (x) =>
//         x.status?.toLowerCase() ===
//         "present"
//     ).length,

//     absent: history.filter(
//       (x) =>
//         x.status?.toLowerCase() ===
//         "absent"
//     ).length,

//     late: history.filter(
//       (x) =>
//         x.status?.toLowerCase() ===
//         "late"
//     ).length,

//     excused: history.filter(
//       (x) =>
//         x.status?.toLowerCase() ===
//         "excused"
//     ).length,
//   };

//   /* =========================================
//       LOADING
//   ========================================= */

//   if (loading) {
//     return (
//       <LoadingContainer>
//         <Loader2
//           size={45}
//           className="spin"
//         />

//         <p>
//           Loading attendance history...
//         </p>
//       </LoadingContainer>
//     );
//   }

//   /* =========================================
//       ERROR
//   ========================================= */

//   if (error) {
//     return (
//       <ErrorContainer>
//         <AlertCircle size={45} />
//         <p>{error}</p>
//       </ErrorContainer>
//     );
//   }

//   return (
//     <Container>

//       <Title>
//         {attendanceData?.student_name}
//         's Attendance History
//       </Title>

//       {/* =====================================
//           SEMESTER SELECTOR
//       ====================================== */}

//       <FilterCard>

//         <Label>
//           Select Semester
//         </Label>

//         <Select
//           value={selectedSemester}
//           onChange={(e) =>
//             setSelectedSemester(
//               e.target.value
//             )
//           }
//         >

//           {semesters.map((semester) => (
//             <option
//               key={semester.id}
//               value={semester.id}
//             >
//               {semester.name}
//             </option>
//           ))}

//         </Select>

//       </FilterCard>

//       {/* =====================================
//           STATS
//       ====================================== */}

//       <StatsGrid>

//         <StatCard>
//           <StatValue>
//             {stats.total}
//           </StatValue>

//           <StatLabel>
//             Total
//           </StatLabel>
//         </StatCard>

//         <StatCard>
//           <StatValue color="#10b981">
//             {stats.present}
//           </StatValue>

//           <StatLabel>
//             Present
//           </StatLabel>
//         </StatCard>

//         <StatCard>
//           <StatValue color="#ef4444">
//             {stats.absent}
//           </StatValue>

//           <StatLabel>
//             Absent
//           </StatLabel>
//         </StatCard>

//         <StatCard>
//           <StatValue color="#f59e0b">
//             {stats.late}
//           </StatValue>

//           <StatLabel>
//             Late
//           </StatLabel>
//         </StatCard>

//         <StatCard>
//           <StatValue color="#3b82f6">
//             {stats.excused}
//           </StatValue>

//           <StatLabel>
//             Excused
//           </StatLabel>
//         </StatCard>

//       </StatsGrid>

//       {/* =====================================
//           TABLE
//       ====================================== */}

//       {history.length === 0 ? (

//         <EmptyContainer>
//           No attendance records found
//           for this semester.
//         </EmptyContainer>

//       ) : (

//         <TableWrapper>

//           <AttendanceTable>

//             <thead>

//               <tr>

//                 <TableHeader>
//                   Date
//                 </TableHeader>

//                 <TableHeader>
//                   Status
//                 </TableHeader>

//                 <TableHeader>
//                   Class
//                 </TableHeader>

//                 <TableHeader>
//                   Notes
//                 </TableHeader>

//               </tr>

//             </thead>

//             <tbody>

//               {history.map(
//                 (record, index) => (

//                   <tr key={index}>

//                     <TableCell>

//                       <CellFlex>

//                         <CalendarDays
//                           size={16}
//                         />

//                        {formatDate(record.date)}

//                       </CellFlex>

//                     </TableCell>

//                     <TableCell>

//                       <StatusBadge
//                         status={record.status?.toLowerCase()}
//                       >

//                         {getStatusIcon(
//                           record.status
//                         )}

//                         {record.status}

//                       </StatusBadge>

//                     </TableCell>

//                     <TableCell>

//                       <CellFlex>

//                         <BookOpen
//                           size={16}
//                         />

//                         {record.class_name}

//                       </CellFlex>

//                     </TableCell>

//                     <TableCell>
//                       {record.notes || "—"}
//                     </TableCell>

//                   </tr>
//                 )
//               )}

//             </tbody>

//           </AttendanceTable>

//         </TableWrapper>
//       )}

//     </Container>
//   );
// };

// /* =========================================================
//    STYLES
// ========================================================= */

// const Container = styled.div`
//   max-width: 1200px;

//   margin: 0 auto;

//   padding: 2rem;

//   background: white;

//   border-radius: 1.5rem;

//   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
// `;

// const Title = styled.h1`
//   font-size: 2rem;

//   text-align: center;

//   margin-bottom: 2rem;

//   color: #111827;
// `;

// const FilterCard = styled.div`
//   margin-bottom: 2rem;
// `;

// const Label = styled.label`
//   display: block;

//   margin-bottom: 0.7rem;

//   font-weight: 600;

//   color: #374151;
// `;

// const Select = styled.select`
//   width: 100%;

//   padding: 1rem;

//   border-radius: 1rem;

//   border: 1px solid #d1d5db;

//   outline: none;

//   font-size: 1rem;
// `;

// const StatsGrid = styled.div`
//   display: grid;

//   grid-template-columns: repeat(
//     auto-fit,
//     minmax(150px,1fr)
//   );

//   gap: 1rem;

//   margin-bottom: 2rem;
// `;

// const StatCard = styled.div`
//   background: #f9fafb;

//   padding: 1.5rem;

//   border-radius: 1rem;

//   text-align: center;
// `;

// const StatValue = styled.h2`
//   font-size: 2rem;

//   margin: 0;

//   color: ${({ color }) =>
//     color || "#111827"};
// `;

// const StatLabel = styled.p`
//   margin-top: 0.5rem;

//   color: #6b7280;
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
// `;

// const AttendanceTable = styled.table`
//   width: 100%;

//   border-collapse: collapse;

//   overflow: hidden;

//   border-radius: 1rem;

//   thead {
//     background: #f3f4f6;
//   }

//   tbody tr:hover {
//     background: #f9fafb;
//   }
// `;

// const TableHeader = styled.th`
//   padding: 1rem;

//   text-align: left;

//   color: #374151;
// `;

// const TableCell = styled.td`
//   padding: 1rem;

//   border-top: 1px solid #e5e7eb;
// `;

// const CellFlex = styled.div`
//   display: flex;

//   align-items: center;

//   gap: 0.5rem;
// `;

// const StatusBadge = styled.span`
//   display: inline-flex;

//   align-items: center;

//   gap: 0.4rem;

//   padding: 0.45rem 0.9rem;

//   border-radius: 999px;

//   font-size: 0.85rem;

//   font-weight: 600;

//   color: white;

//   background: ${({ status }) => {
//     switch (status) {
//       case "present":
//         return "#10b981";

//       case "absent":
//         return "#ef4444";

//       case "late":
//         return "#f59e0b";

//       case "excused":
//         return "#3b82f6";

//       default:
//         return "#6b7280";
//     }
//   }};
// `;

// const LoadingContainer = styled.div`
//   min-height: 50vh;

//   display: flex;

//   flex-direction: column;

//   align-items: center;

//   justify-content: center;

//   gap: 1rem;

//   font-size: 1.1rem;

//   .spin {
//     animation: spin 1s linear infinite;
//   }

//   @keyframes spin {
//     to {
//       transform: rotate(360deg);
//     }
//   }
// `;

// const ErrorContainer = styled.div`
//   min-height: 50vh;

//   display: flex;

//   flex-direction: column;

//   align-items: center;

//   justify-content: center;

//   gap: 1rem;

//   color: #ef4444;

//   font-size: 1.1rem;
// `;

// const EmptyContainer = styled.div`
//   padding: 3rem;

//   text-align: center;

//   color: #6b7280;

//   font-size: 1.1rem;
// `;









import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled, { useTheme } from "styled-components";
import {
  CalendarDays,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";
 
/* ══════════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════════ */
 
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
 
  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;
 
const Header = styled.div`
  margin-bottom: 28px;
 
  h1 {
    margin: 0 0 6px 0;
    font-size: clamp(1.3rem, 4vw, 1.8rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    transition: color 0.35s;
  }
 
  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    font-size: 0.875rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;
 
const StudentBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  transition: background 0.35s, color 0.35s;
`;
 
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  margin-bottom: 20px;
 
  @media (max-width: 480px) {
    padding: 16px;
    border-radius: 16px;
  }
`;
 
const CardTitle = styled.h2`
  margin: 0 0 16px 0;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.35s;
`;
 
const FormLabel = styled.label`
  display: block;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 8px;
  transition: color 0.35s;
`;
 
const Select = styled.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; }
`;
 
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin-bottom: 20px;
 
  @media (max-width: 700px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 420px) { grid-template-columns: repeat(2, 1fr); }
`;
 
const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px 12px;
  text-align: center;
  border-top: 3px solid ${({ color }) => color || '#6366f1'};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
 
  &:hover { transform: translateY(-2px); }
 
  .val {
    font-size: 1.8rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ color }) => color || '#6366f1'};
    line-height: 1;
  }
 
  .lbl {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    margin-top: 5px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;
 
const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;
`;
 
const Table = styled.table`
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
`;
 
const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 13px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;
  transition: background 0.35s, color 0.35s, border-color 0.35s;
`;
 
const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;
 
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;
 
const Td = styled.td`
  padding: 14px 16px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
  vertical-align: middle;
`;
 
const DateCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.text};
  font-weight: 600;
 
  svg { color: ${({ theme }) => theme.muted}; flex-shrink: 0; }
`;
 
const ClassCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.text};
 
  svg { color: ${({ theme }) => theme.muted}; flex-shrink: 0; }
`;
 
const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: #fff;
  background: ${({ status }) => {
    switch (status?.toLowerCase()) {
      case "present": return "#10b981";
      case "absent": return "#ef4444";
      case "late": return "#f59e0b";
      case "excused": return "#3b82f6";
      default: return "#6b7280";
    }
  }};
`;
 
const NoteCell = styled.span`
  color: ${({ theme }) => theme.muted};
  font-size: 12.5px;
  font-style: ${({ isEmpty }) => isEmpty ? 'italic' : 'normal'};
`;
 
const EmptyState = styled.div`
  text-align: center;
  padding: 56px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
 
  svg { opacity: 0.2; margin-bottom: 16px; }
  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;
 
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 16px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 15px;
`;
 
const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
 
  @keyframes spin { to { transform: rotate(360deg); } }
`;
 
const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 16px;
  color: #ef4444;
  font-family: 'Sora', sans-serif;
  font-size: 15px;
  text-align: center;
  padding: 20px;
`;
 
/* ══════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════ */
 
const ParentAttendance = () => {
  const { studentId } = useParams();
  const { addToast } = useToast();
  const theme = useTheme();
 
  const [attendanceData, setAttendanceData] = useState(null);
  const [history, setHistory] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    const fetchSemesters = async () => {
      try {
        const res = await api.get("/grade-page/semesters");
        setSemesters(res.data || []);
        if (res.data?.length > 0) {
          setSelectedSemester(res.data[0].id);
        }
      } catch (err) {
        addToast("Failed to load semesters", "error");
      }
    };
    fetchSemesters();
  }, []);
 
  useEffect(() => {
    if (!studentId || studentId === "undefined" || !selectedSemester) return;
 
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        const response = await api.get(
          `/api/attendance/student/${studentId}/history`,
          { params: { semesterId: selectedSemester } }
        );
        setAttendanceData(response.data);
        setHistory(response.data.attendance || []);
      } catch (err) {
        const msg = err.response?.data?.error || "Failed to load attendance history";
        setError(msg);
        addToast(msg, "error");
      } finally {
        setLoading(false);
      }
    };
 
    fetchAttendance();
  }, [studentId, selectedSemester]);
 
  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "present": return <CheckCircle2 size={13} />;
      case "absent": return <XCircle size={13} />;
      case "late": return <Clock size={13} />;
      case "excused": return <UserCheck size={13} />;
      default: return null;
    }
  };
 
  const formatDate = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };
 
  const stats = {
    total: history.length,
    present: history.filter((x) => x.status?.toLowerCase() === "present").length,
    absent: history.filter((x) => x.status?.toLowerCase() === "absent").length,
    late: history.filter((x) => x.status?.toLowerCase() === "late").length,
    excused: history.filter((x) => x.status?.toLowerCase() === "excused").length,
  };
 
  const attendanceRate = stats.total > 0
    ? Math.round((stats.present / stats.total) * 100)
    : 0;
 
  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
        <span>Loading attendance history…</span>
      </LoadingContainer>
    );
  }
 
  if (error) {
    return (
      <ErrorContainer>
        <AlertCircle size={48} />
        <p>{error}</p>
      </ErrorContainer>
    );
  }
 
  return (
    <Page>
      <Header>
        <h1>
          <TrendingUp size={24} color={theme.primary} />
          Attendance History
          {attendanceData?.student_name && (
            <StudentBadge>{attendanceData.student_name}</StudentBadge>
          )}
        </h1>
        <p>View detailed attendance records by semester</p>
      </Header>
 
      {/* Semester Selector */}
      <Card>
        <CardTitle>
          <CalendarDays size={16} color={theme.primary} />
          Select Semester
        </CardTitle>
        <FormLabel>Semester</FormLabel>
        <Select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          {semesters.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </Select>
      </Card>
 
      {/* Stats */}
      <StatsGrid>
        <StatCard color="#6366f1">
          <div className="val">{stats.total}</div>
          <div className="lbl">Total</div>
        </StatCard>
        <StatCard color="#10b981">
          <div className="val">{stats.present}</div>
          <div className="lbl">Present</div>
        </StatCard>
        <StatCard color="#ef4444">
          <div className="val">{stats.absent}</div>
          <div className="lbl">Absent</div>
        </StatCard>
        <StatCard color="#f59e0b">
          <div className="val">{stats.late}</div>
          <div className="lbl">Late</div>
        </StatCard>
        <StatCard color="#3b82f6">
          <div className="val">{attendanceRate}%</div>
          <div className="lbl">Rate</div>
        </StatCard>
      </StatsGrid>
 
      {/* Table */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {history.length === 0 ? (
          <EmptyState>
            <CalendarDays size={40} />
            <p>No records found</p>
            <small>No attendance records exist for this semester</small>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <Th>Date</Th>
                  <Th>Status</Th>
                  <Th>Class</Th>
                  <Th>Notes</Th>
                </tr>
              </thead>
              <tbody>
                {history.map((record, index) => (
                  <Tr key={index}>
                    <Td>
                      <DateCell>
                        <CalendarDays size={14} />
                        {formatDate(record.date)}
                      </DateCell>
                    </Td>
                    <Td>
                      <StatusBadge status={record.status?.toLowerCase()}>
                        {getStatusIcon(record.status)}
                        {record.status}
                      </StatusBadge>
                    </Td>
                    <Td>
                      <ClassCell>
                        <BookOpen size={14} />
                        {record.class_name}
                      </ClassCell>
                    </Td>
                    <Td>
                      <NoteCell isEmpty={!record.notes}>
                        {record.notes || "No notes"}
                      </NoteCell>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </Card>
    </Page>
  );
};
 
export default ParentAttendance;