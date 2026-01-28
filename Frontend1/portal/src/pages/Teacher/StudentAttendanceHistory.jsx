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
// // } from 'lucide-react';
// // import styled, { keyframes } from 'styled-components';
// // import api from "../../api/api";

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
// //   margin-bottom: 2rem;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.35);
// //     transform: translateX(-4px);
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
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchHistory = async () => {
// //       try {
// //         setLoading(true);
// //         const res = await api.get(`/api/attendance/student/${studentId}/history`);

// //         setHistory(res.data.attendance || []);
        
// //         // Try to get student name if available in response
// //         if (res.data.student_name) {
// //           setStudentName(res.data.student_name);
// //         } else if (res.data.attendance?.length > 0) {
// //           const firstRecord = res.data.attendance[0];
// //           setStudentName(`${firstRecord.first_name || ''} ${firstRecord.last_name || ''}`.trim());
// //         }
// //       } catch (err) {
// //         console.error(err);
// //         setError("Failed to load attendance history");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (studentId) {
// //       fetchHistory();
// //     }
// //   }, [studentId]);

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

// //   return (
// //     <PageContainer>
// //       <BackButton onClick={() => navigate(-1)}>
// //         <ArrowLeft size={20} />
// //         Back to Attendance
// //       </BackButton>

// //       <Header>
// //         <Title>Attendance History</Title>
// //         <Subtitle>
// //           {studentName}'s Attendance Record
// //         </Subtitle>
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



// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   Calendar,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   UserCheck,
//   ArrowLeft,
//   Loader2,
//   CalendarDays,
//   BookOpen,
//   Download,
// } from 'lucide-react';
// import styled, { keyframes } from 'styled-components';
// import api from "../../api/api";
// import jsPDF from 'jspdf';
// import 'jspdf-autotable';
// import autoTable from 'jspdf-autotable';  

// // Animations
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
//   50% { transform: scale(1.08); }
//   100% { transform: scale(1); }
// `;

// // Styled Components
// const PageContainer = styled.div`
//   min-height: 100vh;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #c84e92 100%);
//   padding: 2.5rem 1rem;
//   color: white;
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
//   gap: 0.75rem;
//   background: rgba(255, 255, 255, 0.2);
//   backdrop-filter: blur(10px);
//   border: none;
//   color: white;
//   padding: 0.75rem 1.5rem;
//   border-radius: 9999px;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.3s ease;

//   &:hover {
//     background: rgba(255, 255, 255, 0.35);
//     transform: translateX(-4px);
//   }
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 0.7rem;
//   background: rgba(34, 197, 94, 0.9);
//   color: white;
//   border: none;
//   padding: 0.8rem 1.6rem;
//   border-radius: 9999px;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);

//   &:hover:not(:disabled) {
//     background: rgba(34, 197, 94, 1);
//     transform: translateY(-2px);
//     box-shadow: 0 8px 25px rgba(34, 197, 94, 0.5);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//     transform: none;
//   }
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 2.5rem;
//   animation: ${fadeInUp} 0.7s ease-out;
// `;

// const Title = styled.h1`
//   font-size: 2.8rem;
//   font-weight: 800;
//   margin-bottom: 0.5rem;
//   text-shadow: 0 4px 12px rgba(0,0,0,0.3);
// `;

// const Subtitle = styled.p`
//   font-size: 1.2rem;
//   opacity: 0.9;
//   max-width: 600px;
//   margin: 0 auto;
// `;

// const StatsCard = styled.div`
//   background: rgba(255, 255, 255, 0.15);
//   backdrop-filter: blur(16px);
//   border: 1px solid rgba(255, 255, 255, 0.25);
//   border-radius: 1.5rem;
//   padding: 2rem;
//   margin-bottom: 2.5rem;
//   box-shadow: 0 10px 35px rgba(0,0,0,0.25);
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
//   gap: 1.5rem;
//   animation: ${fadeInUp} 0.8s ease-out 0.1s backwards;
// `;

// const StatItem = styled.div`
//   text-align: center;
// `;

// const StatValue = styled.div`
//   font-size: 2.5rem;
//   font-weight: 800;
//   margin-bottom: 0.25rem;
// `;

// const StatLabel = styled.div`
//   font-size: 1rem;
//   opacity: 0.9;
// `;

// const HistoryContainer = styled.div`
//   background: rgba(255, 255, 255, 0.12);
//   backdrop-filter: blur(16px);
//   border: 1px solid rgba(255, 255, 255, 0.2);
//   border-radius: 1.5rem;
//   overflow: hidden;
//   box-shadow: 0 10px 40px rgba(0,0,0,0.3);
//   max-width: 900px;
//   margin: 0 auto;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Thead = styled.thead`
//   background: rgba(79, 70, 229, 0.7);
//   backdrop-filter: blur(8px);
// `;

// const Th = styled.th`
//   padding: 1.25rem 1.5rem;
//   text-align: left;
//   font-weight: 600;
//   color: white;
// `;

// const Tr = styled.tr`
//   transition: all 0.3s ease;
//   animation: ${fadeInUp} 0.6s ease-out forwards;
//   animation-delay: ${props => props.index * 0.08}s;
//   opacity: 0;

//   &:hover {
//     background: rgba(255, 255, 255, 0.15);
//     transform: translateY(-2px);
//   }
// `;

// const Td = styled.td`
//   padding: 1.25rem 1.5rem;
//   border-top: 1px solid rgba(255, 255, 255, 0.1);
// `;

// const StatusBadge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 0.6rem;
//   padding: 0.5rem 1rem;
//   border-radius: 9999px;
//   font-weight: 600;
//   font-size: 0.95rem;
//   box-shadow: 0 2px 10px rgba(0,0,0,0.25);
//   animation: ${pulse} 2s infinite ease-in-out;

//   ${({ status }) => {
//     switch (status) {
//       case 'present':
//         return `background: linear-gradient(135deg, #10b981, #059669); color: white;`;
//       case 'absent':
//         return `background: linear-gradient(135deg, #ef4444, #dc2626); color: white;`;
//       case 'late':
//         return `background: linear-gradient(135deg, #f59e0b, #d97706); color: white;`;
//       case 'excused':
//         return `background: linear-gradient(135deg, #3b82f6, #2563eb); color: white;`;
//       default:
//         return `background: #6b7280; color: white;`;
//     }
//   }}
// `;

// const NoData = styled.div`
//   text-align: center;
//   padding: 5rem 2rem;
//   color: rgba(255,255,255,0.8);
//   font-size: 1.3rem;
// `;

// const StudentAttendanceHistory = () => {
//   const { studentId } = useParams();
//   const navigate = useNavigate();

//   const [history, setHistory] = useState([]);
//   const [studentName, setStudentName] = useState('Student');
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchHistory = async () => {
//       try {
//         setLoading(true);
//         const res = await api.get(`/api/attendance/student/${studentId}/history`);

//         setHistory(res.data.attendance || []);

//         // Try multiple ways to get student name
//         if (res.data.student_name) {
//           setStudentName(res.data.student_name);
//         } else if (res.data.attendance?.length > 0) {
//           const first = res.data.attendance[0];
//           const name = `${first.first_name || ''} ${first.last_name || ''}`.trim();
//           if (name && name !== ' ') setStudentName(name);
//         }
//       } catch (err) {
//         console.error("Failed to fetch history:", err);
//         setError("Failed to load attendance history");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (studentId) {
//       fetchHistory();
//     }
//   }, [studentId]);

//   const exportToPDF = () => {
//     if (history.length === 0) {
//       alert("No attendance records available to export.");
//       return;
//     }

//     setExporting(true);

//     try {
//       const doc = new jsPDF();

//       // Title & Info
//       doc.setFontSize(18);
//       doc.setTextColor(79, 70, 229);
//       doc.text("Attendance History Report", 14, 20);

//       doc.setFontSize(14);
//       doc.setTextColor(0);
//       doc.text(`${studentName}'s Record`, 14, 30);

//       doc.setFontSize(11);
//       doc.setTextColor(100);
//       doc.text(`Student ID: ${studentId}`, 14, 38);
//       doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 46);
//       doc.text(`Total Records: ${history.length}`, 14, 54);

//       // Table
//       const tableColumn = ["Date", "Status", "Class", "Notes"];
//       const tableRows = history.map(record => [
//         record.date || '-',
//         record.status 
//           ? record.status.charAt(0).toUpperCase() + record.status.slice(1) 
//           : '-',
//         record.class_name || '-',
//         record.notes || '-'
//       ]);

//       doc.autoTable({
//         head: [tableColumn],
//         body: tableRows,
//         startY: 65,
//         theme: 'grid',
//         headStyles: {
//           fillColor: [79, 70, 229],
//           textColor: 255,
//           fontStyle: 'bold',
//           halign: 'center'
//         },
//         alternateRowStyles: {
//           fillColor: [245, 247, 255]
//         },
//         styles: {
//           fontSize: 10,
//           cellPadding: 5,
//           textColor: 33,
//           lineColor: [44, 62, 80],
//           lineWidth: 0.1
//         },
//         columnStyles: {
//           0: { cellWidth: 40, halign: 'center' },
//           1: { cellWidth: 35, halign: 'center' },
//           2: { cellWidth: 60 },
//           3: { cellWidth: 55 }
//         },
//         margin: { top: 65, left: 14, right: 14 }
//       });

//       // Footer note
//       const finalY = doc.lastAutoTable.finalY + 15;
//       doc.setFontSize(10);
//       doc.setTextColor(100);
//       doc.text("Generated by School Management System • January 2026", 14, finalY);

//       // Save
//       const fileName = `Attendance_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`;
//       doc.save(fileName);
//     } catch (err) {
//       console.error("PDF generation failed:", err);
//       alert("Failed to generate PDF. Please try again.");
//     } finally {
//       setExporting(false);
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'present':  return <CheckCircle2 size={20} />;
//       case 'absent':   return <XCircle size={20} />;
//       case 'late':     return <Clock size={20} />;
//       case 'excused':  return <UserCheck size={20} />;
//       default:         return null;
//     }
//   };

//   const stats = {
//     total: history.length,
//     present: history.filter(r => r.status?.toLowerCase() === 'present').length,
//     absent: history.filter(r => r.status?.toLowerCase() === 'absent').length,
//     late: history.filter(r => r.status?.toLowerCase() === 'late').length,
//     excused: history.filter(r => r.status?.toLowerCase() === 'excused').length,
//   };

//   if (loading) {
//     return (
//       <PageContainer style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//         <Loader2 size={60} className="animate-spin" color="white" />
//       </PageContainer>
//     );
//   }

//   if (error) {
//     return (
//       <PageContainer>
//         <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
//           <AlertCircle size={64} color="#ef4444" />
//           <h2 style={{ margin: '1.5rem 0 1rem' }}>Error</h2>
//           <p>{error}</p>
//         </div>
//       </PageContainer>
//     );
//   }

//   return (
//     <PageContainer>
//       <HeaderSection>
//         <BackButton onClick={() => navigate(-1)}>
//           <ArrowLeft size={20} />
//           Back to Attendance
//         </BackButton>

//         <ExportButton 
//           onClick={exportToPDF}
//           disabled={exporting || history.length === 0}
//         >
//           {exporting ? (
//             <>
//               <Loader2 size={18} className="animate-spin" />
//               Exporting...
//             </>
//           ) : (
//             <>
//               <Download size={18} />
//               Export PDF
//             </>
//           )}
//         </ExportButton>
//       </HeaderSection>

//       <Header>
//         <Title>Attendance History</Title>
//         <Subtitle>{studentName}'s Attendance Record</Subtitle>
//       </Header>

//       <StatsCard>
//         <StatItem>
//           <StatValue>{stats.total}</StatValue>
//           <StatLabel>Total Days</StatLabel>
//         </StatItem>
//         <StatItem>
//           <StatValue style={{ color: '#34d399' }}>{stats.present}</StatValue>
//           <StatLabel>Present</StatLabel>
//         </StatItem>
//         <StatItem>
//           <StatValue style={{ color: '#f87171' }}>{stats.absent}</StatValue>
//           <StatLabel>Absent</StatLabel>
//         </StatItem>
//         <StatItem>
//           <StatValue style={{ color: '#fbbf24' }}>{stats.late}</StatValue>
//           <StatLabel>Late</StatLabel>
//         </StatItem>
//         <StatItem>
//           <StatValue style={{ color: '#60a5fa' }}>{stats.excused}</StatValue>
//           <StatLabel>Excused</StatLabel>
//         </StatItem>
//       </StatsCard>

//       <HistoryContainer>
//         {history.length === 0 ? (
//           <NoData>No attendance records found for this student yet.</NoData>
//         ) : (
//           <Table>
//             <Thead>
//               <tr>
//                 <Th>Date</Th>
//                 <Th>Status</Th>
//                 <Th>Class</Th>
//                 <Th>Notes</Th>
//               </tr>
//             </Thead>
//             <tbody>
//               {history.map((record, index) => (
//                 <Tr key={record.id || index} index={index}>
//                   <Td>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
//                       <CalendarDays size={18} />
//                       {record.date}
//                     </div>
//                   </Td>
//                   <Td>
//                     <StatusBadge status={record.status?.toLowerCase()}>
//                       {getStatusIcon(record.status)}
//                       <span style={{ textTransform: 'capitalize' }}>
//                         {record.status || 'Unknown'}
//                       </span>
//                     </StatusBadge>
//                   </Td>
//                   <Td>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
//                       <BookOpen size={18} />
//                       {record.class_name || '—'}
//                     </div>
//                   </Td>
//                   <Td>{record.notes || '—'}</Td>
//                 </Tr>
//               ))}
//             </tbody>
//           </Table>
//         )}
//       </HistoryContainer>
//     </PageContainer>
//   );
// };

// export default StudentAttendanceHistory;




import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  ArrowLeft,
  Loader2,
  CalendarDays,
  BookOpen,
  Download,
} from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import api from "../../api/api";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // ← Correct import for Vite/React

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
`;

// Styled Components
const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #c84e92 100%);
  padding: 2.5rem 1rem;
  color: white;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: none;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.35);
    transform: translateX(-4px);
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  background: rgba(34, 197, 94, 0.9);
  color: white;
  border: none;
  padding: 0.8rem 1.6rem;
  border-radius: 9999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);

  &:hover:not(:disabled) {
    background: rgba(34, 197, 94, 1);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(34, 197, 94, 0.5);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
  animation: ${fadeInUp} 0.7s ease-out;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  text-shadow: 0 4px 12px rgba(0,0,0,0.3);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
`;

const StatsCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 1.5rem;
  padding: 2rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 10px 35px rgba(0,0,0,0.25);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1.5rem;
  animation: ${fadeInUp} 0.8s ease-out 0.1s backwards;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  opacity: 0.9;
`;

const HistoryContainer = styled.div`
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  max-width: 900px;
  margin: 0 auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Thead = styled.thead`
  background: rgba(79, 70, 229, 0.7);
  backdrop-filter: blur(8px);
`;

const Th = styled.th`
  padding: 1.25rem 1.5rem;
  text-align: left;
  font-weight: 600;
  color: white;
`;

const Tr = styled.tr`
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out forwards;
  animation-delay: ${props => props.index * 0.08}s;
  opacity: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
  }
`;

const Td = styled.td`
  padding: 1.25rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.95rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.25);
  animation: ${pulse} 2s infinite ease-in-out;

  ${({ status }) => {
    switch (status) {
      case 'present':
        return `background: linear-gradient(135deg, #10b981, #059669); color: white;`;
      case 'absent':
        return `background: linear-gradient(135deg, #ef4444, #dc2626); color: white;`;
      case 'late':
        return `background: linear-gradient(135deg, #f59e0b, #d97706); color: white;`;
      case 'excused':
        return `background: linear-gradient(135deg, #3b82f6, #2563eb); color: white;`;
      default:
        return `background: #6b7280; color: white;`;
    }
  }}
`;

const NoData = styled.div`
  text-align: center;
  padding: 5rem 2rem;
  color: rgba(255,255,255,0.8);
  font-size: 1.3rem;
`;

const StudentAttendanceHistory = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [studentName, setStudentName] = useState('Student');
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/api/attendance/student/${studentId}/history`);

        setHistory(res.data.attendance || []);

        // Improved student name detection
        if (res.data.student_name) {
          setStudentName(res.data.student_name);
        } else if (res.data.attendance?.length > 0) {
          const first = res.data.attendance[0];
          const name = `${first.first_name || ''} ${first.last_name || ''}`.trim();
          if (name && name !== ' ') setStudentName(name);
        }
      } catch (err) {
        console.error("Failed to fetch history:", err);
        setError("Failed to load attendance history");
      } finally {
        setLoading(false);
      }
    };

    if (studentId) fetchHistory();
  }, [studentId]);

  const exportToPDF = () => {
    if (history.length === 0) {
      alert("No attendance records available to export.");
      return;
    }

    setExporting(true);

    try {
      const doc = new jsPDF();

      // Header section
      doc.setFontSize(18);
      doc.setTextColor(79, 70, 229);
      doc.text("Attendance History Report", 14, 20);

      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text(`${studentName}'s Record`, 14, 30);

      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Student ID: ${studentId}`, 14, 38);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 46);
      doc.text(`Total Records: ${history.length}`, 14, 54);

      // Prepare table data
      const tableColumn = ["Date", "Status", "Class", "Notes"];
      const tableRows = history.map(record => [
        record.date || '-',
        record.status 
          ? record.status.charAt(0).toUpperCase() + record.status.slice(1) 
          : '-',
        record.class_name || '-',
        record.notes || '-'
      ]);

      // Generate table using autoTable (standalone function)
      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 65,
        theme: 'grid',
        headStyles: {
          fillColor: [79, 70, 229],
          textColor: 255,
          fontStyle: 'bold',
          halign: 'center'
        },
        alternateRowStyles: {
          fillColor: [245, 247, 255]
        },
        styles: {
          fontSize: 10,
          cellPadding: 5,
          textColor: 33,
          lineColor: [44, 62, 80],
          lineWidth: 0.1
        },
        columnStyles: {
          0: { cellWidth: 40, halign: 'center' },
          1: { cellWidth: 35, halign: 'center' },
          2: { cellWidth: 60 },
          3: { cellWidth: 55 }
        },
        margin: { top: 65, left: 14, right: 14 }
      });

      // Optional footer note
      const finalY = doc.lastAutoTable?.finalY || 65;
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text("Generated by School Management System • January 2026", 14, finalY + 15);

      // Save the PDF
      const fileName = `Attendance_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`;
      doc.save(fileName);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'present':  return <CheckCircle2 size={20} />;
      case 'absent':   return <XCircle size={20} />;
      case 'late':     return <Clock size={20} />;
      case 'excused':  return <UserCheck size={20} />;
      default:         return null;
    }
  };

  const stats = {
    total: history.length,
    present: history.filter(r => r.status?.toLowerCase() === 'present').length,
    absent: history.filter(r => r.status?.toLowerCase() === 'absent').length,
    late: history.filter(r => r.status?.toLowerCase() === 'late').length,
    excused: history.filter(r => r.status?.toLowerCase() === 'excused').length,
  };

  if (loading) {
    return (
      <PageContainer style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={60} className="animate-spin" color="white" />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <AlertCircle size={64} color="#ef4444" />
          <h2 style={{ margin: '1.5rem 0 1rem' }}>Error</h2>
          <p>{error}</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <HeaderSection>
        <BackButton onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Back to Attendance
        </BackButton>

        <ExportButton 
          onClick={exportToPDF}
          disabled={exporting || history.length === 0}
        >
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

      <Header>
        <Title>Attendance History</Title>
        <Subtitle>{studentName}'s Attendance Record</Subtitle>
      </Header>

      <StatsCard>
        <StatItem>
          <StatValue>{stats.total}</StatValue>
          <StatLabel>Total Days</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue style={{ color: '#34d399' }}>{stats.present}</StatValue>
          <StatLabel>Present</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue style={{ color: '#f87171' }}>{stats.absent}</StatValue>
          <StatLabel>Absent</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue style={{ color: '#fbbf24' }}>{stats.late}</StatValue>
          <StatLabel>Late</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue style={{ color: '#60a5fa' }}>{stats.excused}</StatValue>
          <StatLabel>Excused</StatLabel>
        </StatItem>
      </StatsCard>

      <HistoryContainer>
        {history.length === 0 ? (
          <NoData>No attendance records found for this student yet.</NoData>
        ) : (
          <Table>
            <Thead>
              <tr>
                <Th>Date</Th>
                <Th>Status</Th>
                <Th>Class</Th>
                <Th>Notes</Th>
              </tr>
            </Thead>
            <tbody>
              {history.map((record, index) => (
                <Tr key={record.id || index} index={index}>
                  <Td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CalendarDays size={18} />
                      {record.date}
                    </div>
                  </Td>
                  <Td>
                    <StatusBadge status={record.status?.toLowerCase()}>
                      {getStatusIcon(record.status)}
                      <span style={{ textTransform: 'capitalize' }}>
                        {record.status || 'Unknown'}
                      </span>
                    </StatusBadge>
                  </Td>
                  <Td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <BookOpen size={18} />
                      {record.class_name || '—'}
                    </div>
                  </Td>
                  <Td>{record.notes || '—'}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        )}
      </HistoryContainer>
    </PageContainer>
  );
};

export default StudentAttendanceHistory;



