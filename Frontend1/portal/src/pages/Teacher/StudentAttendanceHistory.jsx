
// // import React, { useState, useEffect } from 'react';
// // import { useParams, useNavigate } from 'react-router-dom';
// // import {
// //   Calendar,
// //   CheckCircle2,
// //   XCircle,
// //   Clock,
// //   UserCheck,
// //   ArrowLeft,
// //   Loader2,
// //   CalendarDays,
// //   BookOpen,
// //   Download,
// // } from 'lucide-react';
// // import styled, { keyframes } from 'styled-components';
// // import api from "../../api/api";
// // import jsPDF from 'jspdf';
// // import autoTable from 'jspdf-autotable'; // ← Correct import for Vite/React

// // // Animations
// // const fadeInUp = keyframes`
// //   from {
// //     opacity: 0;
// //     transform: translateY(20px);
// //   }
// //   to {
// //     opacity: 1;
// //     transform: translateY(0);
// //   }
// // `;

// // const pulse = keyframes`
// //   0% { transform: scale(1); }
// //   50% { transform: scale(1.08); }
// //   100% { transform: scale(1); }
// // `;

// // // Styled Components
// // const PageContainer = styled.div`
// //   min-height: 100vh;
// //   background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #c84e92 100%);
// //   padding: 2.5rem 1rem;
// //   color: white;
// // `;

// // const HeaderSection = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   flex-wrap: wrap;
// //   gap: 1rem;
// //   margin-bottom: 2rem;
// // `;

// // const BackButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.75rem;
// //   background: rgba(255, 255, 255, 0.2);
// //   backdrop-filter: blur(10px);
// //   border: none;
// //   color: white;
// //   padding: 0.75rem 1.5rem;
// //   border-radius: 9999px;
// //   font-weight: 600;
// //   cursor: pointer;
// //   transition: all 0.3s ease;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.35);
// //     transform: translateX(-4px);
// //   }
// // `;

// // const ExportButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.7rem;
// //   background: rgba(34, 197, 94, 0.9);
// //   color: white;
// //   border: none;
// //   padding: 0.8rem 1.6rem;
// //   border-radius: 9999px;
// //   font-weight: 600;
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);

// //   &:hover:not(:disabled) {
// //     background: rgba(34, 197, 94, 1);
// //     transform: translateY(-2px);
// //     box-shadow: 0 8px 25px rgba(34, 197, 94, 0.5);
// //   }

// //   &:disabled {
// //     opacity: 0.6;
// //     cursor: not-allowed;
// //     transform: none;
// //   }
// // `;

// // const Header = styled.div`
// //   text-align: center;
// //   margin-bottom: 2.5rem;
// //   animation: ${fadeInUp} 0.7s ease-out;
// // `;

// // const Title = styled.h1`
// //   font-size: 2.8rem;
// //   font-weight: 800;
// //   margin-bottom: 0.5rem;
// //   text-shadow: 0 4px 12px rgba(0,0,0,0.3);
// // `;

// // const Subtitle = styled.p`
// //   font-size: 1.2rem;
// //   opacity: 0.9;
// //   max-width: 600px;
// //   margin: 0 auto;
// // `;

// // const StatsCard = styled.div`
// //   background: rgba(255, 255, 255, 0.15);
// //   backdrop-filter: blur(16px);
// //   border: 1px solid rgba(255, 255, 255, 0.25);
// //   border-radius: 1.5rem;
// //   padding: 2rem;
// //   margin-bottom: 2.5rem;
// //   box-shadow: 0 10px 35px rgba(0,0,0,0.25);
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
// //   gap: 1.5rem;
// //   animation: ${fadeInUp} 0.8s ease-out 0.1s backwards;
// // `;

// // const StatItem = styled.div`
// //   text-align: center;
// // `;

// // const StatValue = styled.div`
// //   font-size: 2.5rem;
// //   font-weight: 800;
// //   margin-bottom: 0.25rem;
// // `;

// // const StatLabel = styled.div`
// //   font-size: 1rem;
// //   opacity: 0.9;
// // `;

// // const HistoryContainer = styled.div`
// //   background: rgba(255, 255, 255, 0.12);
// //   backdrop-filter: blur(16px);
// //   border: 1px solid rgba(255, 255, 255, 0.2);
// //   border-radius: 1.5rem;
// //   overflow: hidden;
// //   box-shadow: 0 10px 40px rgba(0,0,0,0.3);
// //   max-width: 900px;
// //   margin: 0 auto;
// // `;

// // const Table = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// // `;

// // const Thead = styled.thead`
// //   background: rgba(79, 70, 229, 0.7);
// //   backdrop-filter: blur(8px);
// // `;

// // const Th = styled.th`
// //   padding: 1.25rem 1.5rem;
// //   text-align: left;
// //   font-weight: 600;
// //   color: white;
// // `;

// // const Tr = styled.tr`
// //   transition: all 0.3s ease;
// //   animation: ${fadeInUp} 0.6s ease-out forwards;
// //   animation-delay: ${props => props.index * 0.08}s;
// //   opacity: 0;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.15);
// //     transform: translateY(-2px);
// //   }
// // `;

// // const Td = styled.td`
// //   padding: 1.25rem 1.5rem;
// //   border-top: 1px solid rgba(255, 255, 255, 0.1);
// // `;

// // const StatusBadge = styled.div`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 0.6rem;
// //   padding: 0.5rem 1rem;
// //   border-radius: 9999px;
// //   font-weight: 600;
// //   font-size: 0.95rem;
// //   box-shadow: 0 2px 10px rgba(0,0,0,0.25);
// //   animation: ${pulse} 2s infinite ease-in-out;

// //   ${({ status }) => {
// //     switch (status) {
// //       case 'present':
// //         return `background: linear-gradient(135deg, #10b981, #059669); color: white;`;
// //       case 'absent':
// //         return `background: linear-gradient(135deg, #ef4444, #dc2626); color: white;`;
// //       case 'late':
// //         return `background: linear-gradient(135deg, #f59e0b, #d97706); color: white;`;
// //       case 'excused':
// //         return `background: linear-gradient(135deg, #3b82f6, #2563eb); color: white;`;
// //       default:
// //         return `background: #6b7280; color: white;`;
// //     }
// //   }}
// // `;

// // const NoData = styled.div`
// //   text-align: center;
// //   padding: 5rem 2rem;
// //   color: rgba(255,255,255,0.8);
// //   font-size: 1.3rem;
// // `;

// // const StudentAttendanceHistory = () => {
// //   const { studentId } = useParams();
// //   const navigate = useNavigate();

// //   const [history, setHistory] = useState([]);
// //   const [studentName, setStudentName] = useState('Student');
// //   const [loading, setLoading] = useState(true);
// //   const [exporting, setExporting] = useState(false);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchHistory = async () => {
// //       try {
// //         setLoading(true);
// //         const res = await api.get(`/api/attendance/student/${studentId}/history`);

// //         setHistory(res.data.attendance || []);

// //         // Improved student name detection
// //         if (res.data.student_name) {
// //           setStudentName(res.data.student_name);
// //         } else if (res.data.attendance?.length > 0) {
// //           const first = res.data.attendance[0];
// //           const name = `${first.first_name || ''} ${first.last_name || ''}`.trim();
// //           if (name && name !== ' ') setStudentName(name);
// //         }
// //       } catch (err) {
// //         console.error("Failed to fetch history:", err);
// //         setError("Failed to load attendance history");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (studentId) fetchHistory();
// //   }, [studentId]);

// //   const exportToPDF = () => {
// //     if (history.length === 0) {
// //       alert("No attendance records available to export.");
// //       return;
// //     }

// //     setExporting(true);

// //     try {
// //       const doc = new jsPDF();

// //       // Header section
// //       doc.setFontSize(18);
// //       doc.setTextColor(79, 70, 229);
// //       doc.text("Attendance History Report", 14, 20);

// //       doc.setFontSize(14);
// //       doc.setTextColor(0);
// //       doc.text(`${studentName}'s Record`, 14, 30);

// //       doc.setFontSize(11);
// //       doc.setTextColor(100);
// //       doc.text(`Student ID: ${studentId}`, 14, 38);
// //       doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 46);
// //       doc.text(`Total Records: ${history.length}`, 14, 54);

// //       // Prepare table data
// //       const tableColumn = ["Date", "Status", "Class", "Notes"];
// //       const tableRows = history.map(record => [
// //         record.date || '-',
// //         record.status 
// //           ? record.status.charAt(0).toUpperCase() + record.status.slice(1) 
// //           : '-',
// //         record.class_name || '-',
// //         record.notes || '-'
// //       ]);

// //       // Generate table using autoTable (standalone function)
// //       autoTable(doc, {
// //         head: [tableColumn],
// //         body: tableRows,
// //         startY: 65,
// //         theme: 'grid',
// //         headStyles: {
// //           fillColor: [79, 70, 229],
// //           textColor: 255,
// //           fontStyle: 'bold',
// //           halign: 'center'
// //         },
// //         alternateRowStyles: {
// //           fillColor: [245, 247, 255]
// //         },
// //         styles: {
// //           fontSize: 10,
// //           cellPadding: 5,
// //           textColor: 33,
// //           lineColor: [44, 62, 80],
// //           lineWidth: 0.1
// //         },
// //         columnStyles: {
// //           0: { cellWidth: 40, halign: 'center' },
// //           1: { cellWidth: 35, halign: 'center' },
// //           2: { cellWidth: 60 },
// //           3: { cellWidth: 55 }
// //         },
// //         margin: { top: 65, left: 14, right: 14 }
// //       });

// //       // Optional footer note
// //       const finalY = doc.lastAutoTable?.finalY || 65;
// //       doc.setFontSize(10);
// //       doc.setTextColor(100);
// //       doc.text("Generated by School Management System • January 2026", 14, finalY + 15);

// //       // Save the PDF
// //       const fileName = `Attendance_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`;
// //       doc.save(fileName);
// //     } catch (err) {
// //       console.error("PDF generation failed:", err);
// //       alert("Failed to generate PDF. Please try again.");
// //     } finally {
// //       setExporting(false);
// //     }
// //   };

// //   const getStatusIcon = (status) => {
// //     switch (status?.toLowerCase()) {
// //       case 'present':  return <CheckCircle2 size={20} />;
// //       case 'absent':   return <XCircle size={20} />;
// //       case 'late':     return <Clock size={20} />;
// //       case 'excused':  return <UserCheck size={20} />;
// //       default:         return null;
// //     }
// //   };

// //   const stats = {
// //     total: history.length,
// //     present: history.filter(r => r.status?.toLowerCase() === 'present').length,
// //     absent: history.filter(r => r.status?.toLowerCase() === 'absent').length,
// //     late: history.filter(r => r.status?.toLowerCase() === 'late').length,
// //     excused: history.filter(r => r.status?.toLowerCase() === 'excused').length,
// //   };

// //   if (loading) {
// //     return (
// //       <PageContainer style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
// //         <Loader2 size={60} className="animate-spin" color="white" />
// //       </PageContainer>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <PageContainer>
// //         <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
// //           <AlertCircle size={64} color="#ef4444" />
// //           <h2 style={{ margin: '1.5rem 0 1rem' }}>Error</h2>
// //           <p>{error}</p>
// //         </div>
// //       </PageContainer>
// //     );
// //   }

// //   return (
// //     <PageContainer>
// //       <HeaderSection>
// //         <BackButton onClick={() => navigate(-1)}>
// //           <ArrowLeft size={20} />
// //           Back to Attendance
// //         </BackButton>

// //         <ExportButton 
// //           onClick={exportToPDF}
// //           disabled={exporting || history.length === 0}
// //         >
// //           {exporting ? (
// //             <>
// //               <Loader2 size={18} className="animate-spin" />
// //               Exporting...
// //             </>
// //           ) : (
// //             <>
// //               <Download size={18} />
// //               Export PDF
// //             </>
// //           )}
// //         </ExportButton>
// //       </HeaderSection>

// //       <Header>
// //         <Title>Attendance History</Title>
// //         <Subtitle>{studentName}'s Attendance Record</Subtitle>
// //       </Header>

// //       <StatsCard>
// //         <StatItem>
// //           <StatValue>{stats.total}</StatValue>
// //           <StatLabel>Total Days</StatLabel>
// //         </StatItem>
// //         <StatItem>
// //           <StatValue style={{ color: '#34d399' }}>{stats.present}</StatValue>
// //           <StatLabel>Present</StatLabel>
// //         </StatItem>
// //         <StatItem>
// //           <StatValue style={{ color: '#f87171' }}>{stats.absent}</StatValue>
// //           <StatLabel>Absent</StatLabel>
// //         </StatItem>
// //         <StatItem>
// //           <StatValue style={{ color: '#fbbf24' }}>{stats.late}</StatValue>
// //           <StatLabel>Late</StatLabel>
// //         </StatItem>
// //         <StatItem>
// //           <StatValue style={{ color: '#60a5fa' }}>{stats.excused}</StatValue>
// //           <StatLabel>Excused</StatLabel>
// //         </StatItem>
// //       </StatsCard>

// //       <HistoryContainer>
// //         {history.length === 0 ? (
// //           <NoData>No attendance records found for this student yet.</NoData>
// //         ) : (
// //           <Table>
// //             <Thead>
// //               <tr>
// //                 <Th>Date</Th>
// //                 <Th>Status</Th>
// //                 <Th>Class</Th>
// //                 <Th>Notes</Th>
// //               </tr>
// //             </Thead>
// //             <tbody>
// //               {history.map((record, index) => (
// //                 <Tr key={record.id || index} index={index}>
// //                   <Td>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
// //                       <CalendarDays size={18} />
// //                       {record.date}
// //                     </div>
// //                   </Td>
// //                   <Td>
// //                     <StatusBadge status={record.status?.toLowerCase()}>
// //                       {getStatusIcon(record.status)}
// //                       <span style={{ textTransform: 'capitalize' }}>
// //                         {record.status || 'Unknown'}
// //                       </span>
// //                     </StatusBadge>
// //                   </Td>
// //                   <Td>
// //                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
// //                       <BookOpen size={18} />
// //                       {record.class_name || '—'}
// //                     </div>
// //                   </Td>
// //                   <Td>{record.notes || '—'}</Td>
// //                 </Tr>
// //               ))}
// //             </tbody>
// //           </Table>
// //         )}
// //       </HistoryContainer>
// //     </PageContainer>
// //   );
// // };

// // export default StudentAttendanceHistory;



// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   CheckCircle2,
//   XCircle,
//   Clock,
//   UserCheck,
//   ArrowLeft,
//   Loader2,
//   CalendarDays,
//   BookOpen,
//   Download,
//   AlertCircle,
//   Filter,
// } from "lucide-react";

// import styled, { keyframes } from "styled-components";

// import api from "../../api/api";

// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// /* =========================================================
//    ANIMATIONS
// ========================================================= */

// const fadeInUp = keyframes`
//   from {
//     opacity: 0;
//     transform: translateY(20px);
//   }

//   to {
//     opacity: 1;
//     transform: translateY(0);
//   }
// `;

// const pulse = keyframes`
//   0% { transform: scale(1); }
//   50% { transform: scale(1.05); }
//   100% { transform: scale(1); }
// `;

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const PageContainer = styled.div`
//   min-height: 100vh;

//   background: linear-gradient(
//     135deg,
//     #667eea 0%,
//     #764ba2 50%,
//     #c84e92 100%
//   );

//   padding: 2rem 1rem;

//   color: white;
// `;

// const Wrapper = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;

//   flex-wrap: wrap;

//   gap: 1rem;

//   margin-bottom: 2rem;
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 0.7rem;

//   background: rgba(255,255,255,0.15);

//   backdrop-filter: blur(12px);

//   border: 1px solid rgba(255,255,255,0.2);

//   color: white;

//   padding: 0.9rem 1.4rem;

//   border-radius: 999px;

//   cursor: pointer;

//   font-weight: 600;

//   transition: all 0.3s ease;

//   &:hover {
//     background: rgba(255,255,255,0.25);
//     transform: translateX(-4px);
//   }
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 0.7rem;

//   background: linear-gradient(
//     to right,
//     #10b981,
//     #059669
//   );

//   color: white;

//   border: none;

//   padding: 0.9rem 1.4rem;

//   border-radius: 999px;

//   font-weight: 700;

//   cursor: pointer;

//   transition: all 0.3s ease;

//   &:hover:not(:disabled) {
//     transform: translateY(-3px);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

// const Header = styled.div`
//   text-align: center;

//   margin-bottom: 2rem;

//   animation: ${fadeInUp} 0.7s ease-out;
// `;

// const Title = styled.h1`
//   font-size: 2.7rem;
//   font-weight: 800;

//   margin-bottom: 0.5rem;
// `;

// const Subtitle = styled.p`
//   font-size: 1.1rem;
//   opacity: 0.9;
// `;

// const FiltersCard = styled.div`
//   background: rgba(255,255,255,0.12);

//   backdrop-filter: blur(16px);

//   border: 1px solid rgba(255,255,255,0.2);

//   border-radius: 1.4rem;

//   padding: 1.5rem;

//   margin-bottom: 2rem;

//   animation: ${fadeInUp} 0.7s ease-out;
// `;

// const FiltersGrid = styled.div`
//   display: grid;

//   grid-template-columns: repeat(auto-fit, minmax(250px,1fr));

//   gap: 1rem;
// `;

// const Field = styled.div``;

// const Label = styled.label`
//   display: block;

//   margin-bottom: 0.6rem;

//   font-weight: 600;
// `;

// const Select = styled.select`
//   width: 100%;

//   padding: 1rem;

//   border-radius: 1rem;

//   border: none;

//   outline: none;

//   font-size: 1rem;

//   background: rgba(255,255,255,0.15);

//   color: white;

//   option {
//     color: black;
//   }
// `;

// const StatsCard = styled.div`
//   background: rgba(255,255,255,0.12);

//   backdrop-filter: blur(16px);

//   border: 1px solid rgba(255,255,255,0.2);

//   border-radius: 1.5rem;

//   padding: 2rem;

//   margin-bottom: 2rem;

//   display: grid;

//   grid-template-columns: repeat(auto-fit,minmax(150px,1fr));

//   gap: 1rem;

//   animation: ${fadeInUp} 0.8s ease-out;
// `;

// const StatItem = styled.div`
//   text-align: center;
// `;

// const StatValue = styled.div`
//   font-size: 2.3rem;
//   font-weight: 800;
// `;

// const StatLabel = styled.div`
//   opacity: 0.9;
// `;

// const HistoryContainer = styled.div`
//   background: rgba(255,255,255,0.12);

//   backdrop-filter: blur(16px);

//   border: 1px solid rgba(255,255,255,0.2);

//   border-radius: 1.5rem;

//   overflow: hidden;

//   box-shadow: 0 10px 35px rgba(0,0,0,0.3);
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Thead = styled.thead`
//   background: rgba(79,70,229,0.7);
// `;

// const Th = styled.th`
//   padding: 1.2rem;

//   text-align: left;

//   white-space: nowrap;
// `;

// const Tr = styled.tr`
//   transition: all 0.3s ease;

//   animation: ${fadeInUp} 0.5s ease forwards;

//   animation-delay: ${(props) => props.index * 0.05}s;

//   opacity: 0;

//   &:hover {
//     background: rgba(255,255,255,0.08);
//   }
// `;

// const Td = styled.td`
//   padding: 1rem 1.2rem;

//   border-top: 1px solid rgba(255,255,255,0.08);
// `;

// const StatusBadge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 0.6rem;

//   padding: 0.55rem 1rem;

//   border-radius: 999px;

//   font-weight: 600;

//   animation: ${pulse} 2s infinite;

//   ${({ status }) => {
//     switch (status) {
//       case "present":
//         return `
//           background: linear-gradient(135deg,#10b981,#059669);
//         `;

//       case "absent":
//         return `
//           background: linear-gradient(135deg,#ef4444,#dc2626);
//         `;

//       case "late":
//         return `
//           background: linear-gradient(135deg,#f59e0b,#d97706);
//         `;

//       case "excused":
//         return `
//           background: linear-gradient(135deg,#3b82f6,#2563eb);
//         `;

//       default:
//         return `
//           background: #6b7280;
//         `;
//     }
//   }}
// `;

// const NoData = styled.div`
//   padding: 5rem 2rem;

//   text-align: center;

//   font-size: 1.2rem;

//   opacity: 0.9;
// `;

// const LoadingWrapper = styled.div`
//   min-height: 100vh;

//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

// const ErrorWrapper = styled.div`
//   text-align: center;

//   padding: 5rem 1rem;
// `;

// /* =========================================================
//    COMPONENT
// ========================================================= */



// const StudentAttendanceHistory = () => {
//   const { studentId } = useParams();

//   const navigate = useNavigate();

//   const [history, setHistory] = useState([]);

//   const [studentName, setStudentName] = useState("Student");

//   const [loading, setLoading] = useState(true);

//   const [exporting, setExporting] = useState(false);

//   const [error, setError] = useState(null);

//   const [semesters, setSemesters] = useState([]);

//   const [selectedSemester, setSelectedSemester] = useState("");

//   /* =========================================
//       FETCH SEMESTERS
//   ========================================= */

//   useEffect(() => {
//     const fetchSemesters = async () => {
//       try {
//         const res = await api.get("/grade-page/semesters");

//         setSemesters(res.data || []);

//         // Automatically select first semester
//         if (res.data?.length > 0) {
//           setSelectedSemester(res.data[0].id);
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchSemesters();
//   }, []);

//   /* =========================================
//       FETCH HISTORY FOR SELECTED SEMESTER ONLY
//   ========================================= */

//   // useEffect(() => {
//   //   if (!studentId || !selectedSemester) return;

//   //   const fetchHistory = async () => {
//   //     try {
//   //       setLoading(true);

//   //       const res = await api.get(
//   //         `/api/attendance/student/${studentId}/history`,
//   //         {
//   //           params: {
//   //             semesterId: selectedSemester,
//   //           },
//   //         }
//   //       );

//   //       // IMPORTANT:
//   //       // ONLY semester-specific records are stored
//   //       setHistory(res.data.attendance || []);

//   //       if (res.data.student_name) {
//   //         setStudentName(res.data.student_name);
//   //       }
//   //     } catch (err) {
//   //       console.error(err);

//   //       setError("Failed to load attendance history");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchHistory();
//   // }, [studentId, selectedSemester]);


//   useEffect(() => {
//   if (!studentId || !selectedSemester) return;

//   const fetchHistory = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get(
//         `/api/attendance/student/${studentId}/history`,
//         {
//           params: {
//             semesterId: selectedSemester,
//           },
//         }
//       );

//       // FILTER STRICTLY TO SELECTED SEMESTER
//       const semesterSpecificData = (
//         res.data.attendance || []
//       ).filter(
//         (record) =>
//           String(record.semester_id) ===
//           String(selectedSemester)
//       );

//       // ONLY THIS SEMESTER DATA
//       setHistory(semesterSpecificData);

//       if (res.data.student_name) {
//         setStudentName(res.data.student_name);
//       }
//     } catch (err) {
//       console.error(err);

//       setError(
//         "Failed to load attendance history"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchHistory();
// }, [studentId, selectedSemester]);
//   /* =========================================
//       STATUS ICON
//   ========================================= */

//   const getStatusIcon = (status) => {
//     switch (status?.toLowerCase()) {
//       case "present":
//         return <CheckCircle2 size={18} />;

//       case "absent":
//         return <XCircle size={18} />;

//       case "late":
//         return <Clock size={18} />;

//       case "excused":
//         return <UserCheck size={18} />;

//       default:
//         return null;
//     }
//   };



//   ////////////////////////////////////////////////////////////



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
//       (x) => x.status?.toLowerCase() === "present"
//     ).length,

//     absent: history.filter(
//       (x) => x.status?.toLowerCase() === "absent"
//     ).length,

//     late: history.filter(
//       (x) => x.status?.toLowerCase() === "late"
//     ).length,

//     excused: history.filter(
//       (x) => x.status?.toLowerCase() === "excused"
//     ).length,
//   };

//   /* =========================================
//       EXPORT PDF
//   ========================================= */

//   const exportToPDF = () => {
//     if (history.length === 0) {
//       alert("No records available");
//       return;
//     }

//     setExporting(true);

//     try {
//       const doc = new jsPDF();

//       const semesterName =
//         semesters.find(
//           (s) => String(s.id) === String(selectedSemester)
//         )?.name || "Semester";

//       doc.setFontSize(20);

//       doc.text("Student Attendance History", 14, 20);

//       doc.setFontSize(13);

//       doc.text(`Student: ${studentName}`, 14, 30);

//       doc.text(`Semester: ${semesterName}`, 14, 38);

//       doc.text(
//         `Generated: ${new Date().toLocaleDateString()}`,
//         14,
//         46
//       );

//       autoTable(doc, {
//         startY: 58,

//         head: [[
//           "#",
//           "Date",
//           "Status",
//           "Class",
//           "Notes"
//         ]],

//         body: history.map((record, index) => [
//           index + 1,
//           record.date || "-",
//           record.status || "-",
//           record.class_name || "-",
//           record.notes || "-"
//         ]),

//         theme: "grid",

//         headStyles: {
//           fillColor: [79, 70, 229]
//         },

//         styles: {
//           fontSize: 10
//         }
//       });

//       doc.save(
//         `${studentName}_${semesterName}_attendance.pdf`
//       );
//     } catch (err) {
//       console.error(err);

//       alert("Failed to export PDF");
//     } finally {
//       setExporting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <PageContainer>
//         <LoadingWrapper>
//           <Loader2
//             size={60}
//             className="animate-spin"
//           />
//         </LoadingWrapper>
//       </PageContainer>
//     );
//   }

//   if (error) {
//     return (
//       <PageContainer>
//         <ErrorWrapper>
//           <AlertCircle
//             size={60}
//             color="#ef4444"
//           />

//           <h2>Error</h2>

//           <p>{error}</p>
//         </ErrorWrapper>
//       </PageContainer>
//     );
//   }

//   return (
//     <PageContainer>
//       <Wrapper>

//         <HeaderSection>

//           <BackButton
//             onClick={() => navigate(-1)}
//           >
//             <ArrowLeft size={18} />
//             Back
//           </BackButton>

//           <ExportButton
//             onClick={exportToPDF}
//             disabled={exporting}
//           >
//             {exporting ? (
//               <>
//                 <Loader2
//                   size={18}
//                   className="animate-spin"
//                 />
//                 Exporting...
//               </>
//             ) : (
//               <>
//                 <Download size={18} />
//                 Export PDF
//               </>
//             )}
//           </ExportButton>

//         </HeaderSection>

//         <Header>

//           <Title>
//             Attendance History
//           </Title>

//           <Subtitle>
//             {studentName}'s attendance
//           </Subtitle>

//         </Header>

//         {/* SEMESTER DROPDOWN */}

//         <FiltersCard>

//           <Field>

//             <Label>
//               Select Semester
//             </Label>

//             <Select
//               value={selectedSemester}
//               onChange={(e) =>
//                 setSelectedSemester(e.target.value)
//               }
//             >

//               {semesters.map((semester) => (
//                 <option
//                   key={semester.id}
//                   value={semester.id}
//                 >
//                   {semester.name}
//                 </option>
//               ))}

//             </Select>

//           </Field>

//         </FiltersCard>

//         {/* STATS */}

//         <StatsCard>

//           <StatItem>
//             <StatValue>{stats.total}</StatValue>
//             <StatLabel>Total</StatLabel>
//           </StatItem>

//           <StatItem>
//             <StatValue style={{ color: "#34d399" }}>
//               {stats.present}
//             </StatValue>

//             <StatLabel>Present</StatLabel>
//           </StatItem>

//           <StatItem>
//             <StatValue style={{ color: "#f87171" }}>
//               {stats.absent}
//             </StatValue>

//             <StatLabel>Absent</StatLabel>
//           </StatItem>

//           <StatItem>
//             <StatValue style={{ color: "#fbbf24" }}>
//               {stats.late}
//             </StatValue>

//             <StatLabel>Late</StatLabel>
//           </StatItem>

//           <StatItem>
//             <StatValue style={{ color: "#60a5fa" }}>
//               {stats.excused}
//             </StatValue>

//             <StatLabel>Excused</StatLabel>
//           </StatItem>

//         </StatsCard>

//         {/* TABLE */}

//         <HistoryContainer>

//           {history.length === 0 ? (

//             <NoData>
//               No attendance records found
//             </NoData>

//           ) : (

//             <TableWrapper>

//               <Table>

//                 <Thead>
//                   <tr>
//                     <Th>Date</Th>
//                     <Th>Status</Th>
//                     <Th>Class</Th>
//                     <Th>Notes</Th>
//                   </tr>
//                 </Thead>

//                 <tbody>

//                   {history.map((record, index) => (

//                     <Tr
//                       key={index}
//                       index={index}
//                     >

//                       <Td>
//                         <div
//                           style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: "0.6rem"
//                           }}
//                         >
//                           <CalendarDays size={18} />
//                          {formatDate(record.date)}
//                         </div>
//                       </Td>

//                       <Td>

//                         <StatusBadge
//                           status={record.status?.toLowerCase()}
//                         >

//                           {getStatusIcon(record.status)}

//                           <span
//                             style={{
//                               textTransform: "capitalize"
//                             }}
//                           >
//                             {record.status}
//                           </span>

//                         </StatusBadge>

//                       </Td>

//                       <Td>

//                         <div
//                           style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: "0.6rem"
//                           }}
//                         >
//                           <BookOpen size={18} />

//                           {record.class_name || "-"}
//                         </div>

//                       </Td>

//                       <Td>
//                         {record.notes || "—"}
//                       </Td>

//                     </Tr>
//                   ))}

//                 </tbody>

//               </Table>

//             </TableWrapper>
//           )}

//         </HistoryContainer>

//       </Wrapper>
//     </PageContainer>
//   );
// };

// export default StudentAttendanceHistory;






// // / const StudentAttendanceHistory = () => {

// //   const { studentId } = useParams();

// //   const navigate = useNavigate();

// //   const [history, setHistory] = useState([]);

// //   const [filteredHistory, setFilteredHistory] = useState([]);

// //   const [studentName, setStudentName] = useState("Student");

// //   const [loading, setLoading] = useState(true);

// //   const [exporting, setExporting] = useState(false);

// //   const [error, setError] = useState(null);

// //   const [semesterFilter, setSemesterFilter] = useState("");

// //   const [statusFilter, setStatusFilter] = useState("");

// //   /* =========================================================
// //      FETCH HISTORY
// //   ========================================================= */

// //   useEffect(() => {

// //     const fetchHistory = async () => {

// //       try {

// //         setLoading(true);

// //         const res = await api.get(
// //           `/api/attendance/student/${studentId}/history`,
// //           {
// //             params: {
// //               semesterId: semesterFilter || undefined
// //             }
// //           }
// //         );

// //         const attendance =
// //           res.data.attendance || [];

// //         setHistory(attendance);

// //         setFilteredHistory(attendance);

// //         if (res.data.student_name) {
// //           setStudentName(res.data.student_name);
// //         }

// //       } catch (err) {

// //         console.error(err);

// //         setError(
// //           "Failed to load attendance history"
// //         );

// //       } finally {

// //         setLoading(false);
// //       }
// //     };

// //     if (studentId) {
// //       fetchHistory();
// //     }

// //   }, [studentId, semesterFilter]);

// //   /* =========================================================
// //      FILTER STATUS
// //   ========================================================= */

// //   useEffect(() => {

// //     let data = [...history];

// //     if (statusFilter) {

// //       data = data.filter(
// //         (x) =>
// //           x.status?.toLowerCase() ===
// //           statusFilter.toLowerCase()
// //       );
// //     }

// //     setFilteredHistory(data);

// //   }, [statusFilter, history]);

// //   /* =========================================================
// //      STATUS ICON
// //   ========================================================= */

// //   const getStatusIcon = (status) => {

// //     switch (status?.toLowerCase()) {

// //       case "present":
// //         return <CheckCircle2 size={18} />;

// //       case "absent":
// //         return <XCircle size={18} />;

// //       case "late":
// //         return <Clock size={18} />;

// //       case "excused":
// //         return <UserCheck size={18} />;

// //       default:
// //         return null;
// //     }
// //   };

// //   /* =========================================================
// //      STATS
// //   ========================================================= */

// //   const stats = {

// //     total: filteredHistory.length,

// //     present: filteredHistory.filter(
// //       (x) =>
// //         x.status?.toLowerCase() === "present"
// //     ).length,

// //     absent: filteredHistory.filter(
// //       (x) =>
// //         x.status?.toLowerCase() === "absent"
// //     ).length,

// //     late: filteredHistory.filter(
// //       (x) =>
// //         x.status?.toLowerCase() === "late"
// //     ).length,

// //     excused: filteredHistory.filter(
// //       (x) =>
// //         x.status?.toLowerCase() === "excused"
// //     ).length,
// //   };

// //   /* =========================================================
// //      EXPORT PDF
// //   ========================================================= */

// //   const exportToPDF = () => {

// //     if (filteredHistory.length === 0) {
// //       alert("No records available");
// //       return;
// //     }

// //     setExporting(true);

// //     try {

// //       const doc = new jsPDF();

// //       doc.setFontSize(20);

// //       doc.text(
// //         "Student Attendance History",
// //         14,
// //         20
// //       );

// //       doc.setFontSize(13);

// //       doc.text(
// //         `Student: ${studentName}`,
// //         14,
// //         30
// //       );

// //       doc.text(
// //         `Generated: ${new Date().toLocaleDateString()}`,
// //         14,
// //         38
// //       );

// //       autoTable(doc, {

// //         startY: 50,

// //         head: [[
// //           "#",
// //           "Date",
// //           "Semester",
// //           "Class",
// //           "Status",
// //           "Notes"
// //         ]],

// //         body: filteredHistory.map(
// //           (record, index) => [

// //             index + 1,

// //             record.date || "-",

// //             record.semester_name || "-",

// //             record.class_name || "-",

// //             record.status || "-",

// //             record.notes || "-"
// //           ]
// //         ),

// //         theme: "grid",

// //         headStyles: {
// //           fillColor: [79, 70, 229]
// //         },

// //         styles: {
// //           fontSize: 10
// //         }
// //       });

// //       doc.save(
// //         `${studentName.replace(/\s+/g, "_")}_attendance.pdf`
// //       );

// //     } catch (err) {

// //       console.error(err);

// //       alert("Failed to export PDF");

// //     } finally {

// //       setExporting(false);
// //     }
// //   };

// //   /* =========================================================
// //      LOADING
// //   ========================================================= */

// //   if (loading) {

// //     return (

// //       <PageContainer>

// //         <LoadingWrapper>

// //           <Loader2
// //             size={60}
// //             className="animate-spin"
// //           />

// //         </LoadingWrapper>

// //       </PageContainer>
// //     );
// //   }

// //   /* =========================================================
// //      ERROR
// //   ========================================================= */

// //   if (error) {

// //     return (

// //       <PageContainer>

// //         <ErrorWrapper>

// //           <AlertCircle
// //             size={60}
// //             color="#ef4444"
// //           />

// //           <h2>Error</h2>

// //           <p>{error}</p>

// //         </ErrorWrapper>

// //       </PageContainer>
// //     );
// //   }

// //   /* =========================================================
// //      RENDER
// //   ========================================================= */

// //   return (

// //     <PageContainer>

// //       <Wrapper>

// //         <HeaderSection>

// //           <BackButton
// //             onClick={() => navigate(-1)}
// //           >

// //             <ArrowLeft size={18} />

// //             Back

// //           </BackButton>

// //           <ExportButton
// //             onClick={exportToPDF}
// //             disabled={exporting}
// //           >

// //             {exporting ? (
// //               <>
// //                 <Loader2
// //                   size={18}
// //                   className="animate-spin"
// //                 />
// //                 Exporting...
// //               </>
// //             ) : (
// //               <>
// //                 <Download size={18} />
// //                 Export PDF
// //               </>
// //             )}

// //           </ExportButton>

// //         </HeaderSection>

// //         <Header>

// //           <Title>
// //             Attendance History
// //           </Title>

// //           <Subtitle>
// //             {studentName}'s attendance records
// //           </Subtitle>

// //         </Header>

// //         {/* FILTERS */}

// //         <FiltersCard>

// //           <FiltersGrid>

// //             <Field>

// //               <Label>
// //                 Semester Filter
// //               </Label>

// //               <Select
// //                 value={semesterFilter}
// //                 onChange={(e) =>
// //                   setSemesterFilter(
// //                     e.target.value
// //                   )
// //                 }
// //               >

// //                 <option value="">
// //                   All Semesters
// //                 </option>

// //                 {[...new Set(
// //                   history.map(
// //                     (x) => x.semester_id
// //                   )
// //                 )].map((id) => {

// //                   const semester =
// //                     history.find(
// //                       (x) =>
// //                         x.semester_id === id
// //                     );

// //                   return (
// //                     <option
// //                       key={id}
// //                       value={id}
// //                     >
// //                       {semester?.semester_name}
// //                     </option>
// //                   );
// //                 })}

// //               </Select>

// //             </Field>

// //             <Field>

// //               <Label>
// //                 Status Filter
// //               </Label>

// //               <Select
// //                 value={statusFilter}
// //                 onChange={(e) =>
// //                   setStatusFilter(
// //                     e.target.value
// //                   )
// //                 }
// //               >

// //                 <option value="">
// //                   All Statuses
// //                 </option>

// //                 <option value="present">
// //                   Present
// //                 </option>

// //                 <option value="absent">
// //                   Absent
// //                 </option>

// //                 <option value="late">
// //                   Late
// //                 </option>

// //                 <option value="excused">
// //                   Excused
// //                 </option>

// //               </Select>

// //             </Field>

// //           </FiltersGrid>

// //         </FiltersCard>

// //         {/* STATS */}

// //         <StatsCard>

// //           <StatItem>
// //             <StatValue>
// //               {stats.total}
// //             </StatValue>
// //             <StatLabel>
// //               Total
// //             </StatLabel>
// //           </StatItem>

// //           <StatItem>
// //             <StatValue
// //               style={{
// //                 color: "#34d399"
// //               }}
// //             >
// //               {stats.present}
// //             </StatValue>

// //             <StatLabel>
// //               Present
// //             </StatLabel>
// //           </StatItem>

// //           <StatItem>
// //             <StatValue
// //               style={{
// //                 color: "#f87171"
// //               }}
// //             >
// //               {stats.absent}
// //             </StatValue>

// //             <StatLabel>
// //               Absent
// //             </StatLabel>
// //           </StatItem>

// //           <StatItem>
// //             <StatValue
// //               style={{
// //                 color: "#fbbf24"
// //               }}
// //             >
// //               {stats.late}
// //             </StatValue>

// //             <StatLabel>
// //               Late
// //             </StatLabel>
// //           </StatItem>

// //           <StatItem>
// //             <StatValue
// //               style={{
// //                 color: "#60a5fa"
// //               }}
// //             >
// //               {stats.excused}
// //             </StatValue>

// //             <StatLabel>
// //               Excused
// //             </StatLabel>
// //           </StatItem>

// //         </StatsCard>

// //         {/* TABLE */}

// //         <HistoryContainer>

// //           {filteredHistory.length === 0 ? (

// //             <NoData>
// //               No attendance records found
// //             </NoData>

// //           ) : (

// //             <TableWrapper>

// //               <Table>

// //                 <Thead>

// //                   <tr>

// //                     <Th>Date</Th>

// //                     <Th>Semester</Th>

// //                     <Th>Status</Th>

// //                     <Th>Class</Th>

// //                     <Th>Notes</Th>

// //                   </tr>

// //                 </Thead>

// //                 <tbody>

// //                   {filteredHistory.map(
// //                     (record, index) => (

// //                       <Tr
// //                         key={index}
// //                         index={index}
// //                       >

// //                         <Td>

// //                           <div
// //                             style={{
// //                               display: "flex",
// //                               alignItems: "center",
// //                               gap: "0.6rem"
// //                             }}
// //                           >

// //                             <CalendarDays
// //                               size={18}
// //                             />

// //                             {record.date}

// //                           </div>

// //                         </Td>

// //                         <Td>
// //                           {record.semester_name || "-"}
// //                         </Td>

// //                         <Td>

// //                           <StatusBadge
// //                             status={record.status?.toLowerCase()}
// //                           >

// //                             {getStatusIcon(
// //                               record.status
// //                             )}

// //                             <span
// //                               style={{
// //                                 textTransform:
// //                                   "capitalize"
// //                               }}
// //                             >
// //                               {record.status}
// //                             </span>

// //                           </StatusBadge>

// //                         </Td>

// //                         <Td>

// //                           <div
// //                             style={{
// //                               display: "flex",
// //                               alignItems: "center",
// //                               gap: "0.6rem"
// //                             }}
// //                           >

// //                             <BookOpen
// //                               size={18}
// //                             />

// //                             {record.class_name || "-"}

// //                           </div>

// //                         </Td>

// //                         <Td>
// //                           {record.notes || "—"}
// //                         </Td>

// //                       </Tr>
// //                     )
// //                   )}

// //                 </tbody>

// //               </Table>

// //             </TableWrapper>
// //           )}

// //         </HistoryContainer>

// //       </Wrapper>

// //     </PageContainer>
// //   );
// // };




// src/pages/Parent/StudentAttendanceHistory.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { useTheme } from "styled-components";
import { useToast } from "../../components/Global/Toast";

import {
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  ArrowLeft,
  Loader2,
  CalendarDays,
  BookOpen,
  Download,
  AlertCircle,
} from "lucide-react";

import api from "../../api/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* =========================================================
   ANIMATIONS
========================================================= */

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* =========================================================
   STYLED COMPONENTS
========================================================= */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px; }
  @media (max-width: 480px) { padding: 16px; }
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 12px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateX(-4px);
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  margin-bottom: 24px;
  transition: all 0.35s;

  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 16px;
  }
`;

const Title = styled.h1`
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.muted};
  font-size: 1.05rem;
`;

const FiltersCard = styled(Card)`
  padding: 24px;
`;

const Select = styled.select`
  width: 100%;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 15px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
`;

const StatBox = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

const StatValue = styled.div`
  font-size: 2.1rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  margin-bottom: 6px;
`;

const HistoryCard = styled(Card)`
  padding: 0;
  overflow: hidden;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  padding: 18px 16px;
  text-align: left;
  background: ${({ theme }) => theme.surfaceAlt || theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  white-space: nowrap;
`;

const Td = styled.td`
  padding: 18px 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
`;

const TableRow = styled.tr`
  animation: ${fadeInUp} 0.5s ease forwards;
  transition: background 0.2s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg || 'rgba(0,0,0,0.02)'};
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 14px;

  ${({ status }) => {
    switch (status?.toLowerCase()) {
      case "present":
        return `background: #10b981; color: white;`;
      case "absent":
        return `background: #ef4444; color: white;`;
      case "late":
        return `background: #f59e0b; color: white;`;
      case "excused":
        return `background: #3b82f6; color: white;`;
      default:
        return `background: #6b7280; color: white;`;
    }
  }}
`;

const EmptyState = styled.div`
  padding: 80px 20px;
  text-align: center;
  color: ${({ theme }) => theme.muted};
`;

const LoadingWrapper = styled.div`
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* =========================================================
   MAIN COMPONENT
========================================================= */

const StudentAttendanceHistory = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { addToast } = useToast();

  const [history, setHistory] = useState([]);
  const [studentName, setStudentName] = useState("Student");
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");

  // Fetch Semesters
  useEffect(() => {
    const fetchSemesters = async () => {
      try {
        const res = await api.get("/grade-page/semesters");
        setSemesters(res.data || []);
        if (res.data?.length > 0) setSelectedSemester(res.data[0].id);
      } catch (err) {
        console.error(err);
        addToast("Failed to load semesters", "error");
      }
    };
    fetchSemesters();
  }, [addToast]);

  // Fetch Attendance History
  useEffect(() => {
    if (!studentId || !selectedSemester) return;

    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/api/attendance/student/${studentId}/history`, {
          params: { semesterId: selectedSemester },
        });

        const filtered = (res.data.attendance || []).filter(
          (r) => String(r.semester_id) === String(selectedSemester)
        );

        setHistory(filtered);
        if (res.data.student_name) setStudentName(res.data.student_name);
      } catch (err) {
        console.error(err);
        addToast("Failed to load attendance history", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [studentId, selectedSemester, addToast]);

  const stats = {
    total: history.length,
    present: history.filter((x) => x.status?.toLowerCase() === "present").length,
    absent: history.filter((x) => x.status?.toLowerCase() === "absent").length,
    late: history.filter((x) => x.status?.toLowerCase() === "late").length,
    excused: history.filter((x) => x.status?.toLowerCase() === "excused").length,
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "present": return <CheckCircle2 size={18} />;
      case "absent": return <XCircle size={18} />;
      case "late": return <Clock size={18} />;
      case "excused": return <UserCheck size={18} />;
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

  const exportToPDF = () => {
    if (history.length === 0) {
      addToast("No records to export", "warning");
      return;
    }

    setExporting(true);
    try {
      const doc = new jsPDF();
      const semesterName = semesters.find(s => String(s.id) === String(selectedSemester))?.name || "Semester";

      doc.setFontSize(20);
      doc.text("Student Attendance History", 14, 20);
      doc.setFontSize(13);
      doc.text(`Student: ${studentName}`, 14, 30);
      doc.text(`Semester: ${semesterName}`, 14, 38);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 46);

      autoTable(doc, {
        startY: 58,
        head: [["#", "Date", "Status", "Class", "Notes"]],
        body: history.map((record, i) => [
          i + 1,
          record.date || "-",
          record.status || "-",
          record.class_name || "-",
          record.notes || "-"
        ]),
        theme: "grid",
        headStyles: { fillColor: [16, 185, 129] },
        styles: { fontSize: 10 },
      });

      doc.save(`${studentName}_${semesterName}_attendance.pdf`);
      addToast("PDF exported successfully", "success");
    } catch (err) {
      console.error(err);
      addToast("Failed to export PDF", "error");
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <Page>
        <LoadingWrapper>
          <Loader2 size={60} className="animate-spin" />
        </LoadingWrapper>
      </Page>
    );
  }

  return (
    <Page>
      <Wrapper>
        <HeaderSection>
          <BackButton onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
            Back
          </BackButton>

          <ExportButton onClick={exportToPDF} disabled={exporting || history.length === 0}>
            {exporting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download size={18} />
                Export PDF
              </>
            )}
          </ExportButton>
        </HeaderSection>

        <Card>
          <Title>Attendance History</Title>
          <Subtitle>{studentName}'s attendance record</Subtitle>
        </Card>

        {/* Semester Filter */}
        <FiltersCard>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: theme.muted }}>
            Select Semester
          </label>
          <Select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            {semesters.map((sem) => (
              <option key={sem.id} value={sem.id}>
                {sem.name}
              </option>
            ))}
          </Select>
        </FiltersCard>

        {/* Stats */}
        <Card>
          <StatsGrid>
            <StatBox>
              <StatValue style={{ color: theme.primary }}>{stats.total}</StatValue>
              <div style={{ color: theme.muted, fontSize: "14px" }}>Total Days</div>
            </StatBox>
            <StatBox>
              <StatValue style={{ color: "#10b981" }}>{stats.present}</StatValue>
              <div style={{ color: theme.muted, fontSize: "14px" }}>Present</div>
            </StatBox>
            <StatBox>
              <StatValue style={{ color: "#ef4444" }}>{stats.absent}</StatValue>
              <div style={{ color: theme.muted, fontSize: "14px" }}>Absent</div>
            </StatBox>
            <StatBox>
              <StatValue style={{ color: "#f59e0b" }}>{stats.late}</StatValue>
              <div style={{ color: theme.muted, fontSize: "14px" }}>Late</div>
            </StatBox>
            <StatBox>
              <StatValue style={{ color: "#3b82f6" }}>{stats.excused}</StatValue>
              <div style={{ color: theme.muted, fontSize: "14px" }}>Excused</div>
            </StatBox>
          </StatsGrid>
        </Card>

        {/* Attendance Table */}
        <HistoryCard>
          {history.length === 0 ? (
            <EmptyState>
              <AlertCircle size={48} style={{ marginBottom: "16px", opacity: 0.5 }} />
              <p>No attendance records found for this semester</p>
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
                    <TableRow key={index}>
                      <Td>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <CalendarDays size={18} />
                          {formatDate(record.date)}
                        </div>
                      </Td>
                      <Td>
                        <StatusBadge status={record.status}>
                          {getStatusIcon(record.status)}
                          <span style={{ textTransform: "capitalize" }}>{record.status}</span>
                        </StatusBadge>
                      </Td>
                      <Td>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <BookOpen size={18} />
                          {record.class_name || "—"}
                        </div>
                      </Td>
                      <Td>{record.notes || "—"}</Td>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </TableWrapper>
          )}
        </HistoryCard>
      </Wrapper>
    </Page>
  );
};

export default StudentAttendanceHistory;