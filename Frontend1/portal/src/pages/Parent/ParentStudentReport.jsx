


// import React, { useEffect, useState, useRef } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   FaArrowLeft,
//   FaUserGraduate,
//   FaFilePdf,
//   FaAward,
//   FaBook,
//   FaChartBar,
// } from 'react-icons/fa';
// import api from "../../api/api.js";
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import { useToast } from "../../components/Global/Toast.jsx";

// const GRADE_COLORS = {
//   A: '#10b981', 'A-': '#10b981',
//   'B+': '#3b82f6', B: '#3b82f6', 'B-': '#3b82f6',
//   'C+': '#f59e0b', C: '#f59e0b', 'C-': '#f59e0b',
//   D: '#f97316', F: '#ef4444',
// };

// /* ══════════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// const TopBar = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 12px;
//   flex-wrap: wrap;
//   margin-bottom: 24px;
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 10px 18px;
//   border-radius: 50px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;
//   box-shadow: ${({ theme }) => theme.shadowCard};

//   &:hover {
//     background: ${({ theme }) => theme.backgroundAlt};
//     transform: translateY(-1px);
//   }
// `;

// const PageTitle = styled.h1`
//   flex: 1;
//   text-align: center;
//   margin: 0;
//   font-size: clamp(1.2rem, 3.5vw, 1.6rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
//   transition: color 0.35s;

//   @media (max-width: 600px) {
//     flex: 1 1 100%;
//     font-size: 1.2rem;
//   }
// `;

// const ExportBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 11px 20px;
//   border-radius: 50px;
//   border: none;
//   background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//   color: #fff;
//   font-size: 13.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 4px 14px rgba(59,130,246,0.3);

//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 24px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
//   margin-bottom: 20px;

//   @media (max-width: 480px) {
//     padding: 16px;
//     border-radius: 16px;
//   }
// `;

// const CardTitle = styled.h2`
//   margin: 0 0 16px 0;
//   font-size: 1rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: color 0.35s;
// `;

// const FormLabel = styled.label`
//   display: block;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 8px;
//   transition: color 0.35s;
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   cursor: pointer;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   option { background: ${({ theme }) => theme.surface}; }
// `;

// const StudentHeader = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 24px;
//   padding: 24px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border-radius: 16px;
//   margin-bottom: 24px;
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.35s, border-color 0.35s;

//   @media (max-width: 580px) {
//     flex-direction: column;
//     text-align: center;
//     gap: 16px;
//   }
// `;

// const Avatar = styled.div`
//   width: 80px;
//   height: 80px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   flex-shrink: 0;
//   font-size: 1.8rem;
//   box-shadow: 0 6px 20px rgba(0,0,0,0.15);

//   @media (max-width: 480px) { width: 64px; height: 64px; font-size: 1.4rem; }
// `;

// const StudentInfo = styled.div`
//   flex: 1;

//   h2 {
//     margin: 0 0 8px 0;
//     font-size: 1.4rem;
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;

//     @media (max-width: 480px) { font-size: 1.15rem; }
//   }
// `;

// const InfoRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   margin-bottom: 5px;
//   flex-wrap: wrap;

//   @media (max-width: 580px) { justify-content: center; }
// `;

// const InfoLabel = styled.span`
//   font-size: 12px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.primary};
//   transition: color 0.35s;
// `;

// const InfoValue = styled.span`
//   font-size: 13px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const SummaryBanner = styled.div`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   border-radius: 18px;
//   padding: 28px;
//   text-align: center;
//   color: #fff;
//   margin-bottom: 24px;
//   position: relative;
//   overflow: hidden;

//   &::before {
//     content: '';
//     position: absolute;
//     inset: 0;
//     background: rgba(255,255,255,0.05);
//     border-radius: inherit;
//   }

//   h3 {
//     margin: 0 0 12px;
//     font-size: 13px;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.08em;
//     opacity: 0.9;
//   }
// `;

// const BigGrade = styled.div`
//   font-size: 3.5rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   line-height: 1;
//   margin-bottom: 6px;

//   @media (max-width: 480px) { font-size: 2.8rem; }
// `;

// const LetterGrade = styled.div`
//   font-size: 2rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   opacity: 0.95;
//   margin-bottom: 10px;
// `;

// const PerformanceMsg = styled.div`
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   opacity: 0.9;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 16px;
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: border-color 0.35s;
// `;

// const Table = styled.table`
//   width: 100%;
//   min-width: 700px;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.muted};
//   padding: 13px 14px;
//   text-align: center;
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   white-space: nowrap;
//   transition: background 0.35s, color 0.35s, border-color 0.35s;

//   &:first-child { text-align: left; }
// `;

// const Tr = styled.tr`
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.2s;

//   &:last-child { border-bottom: none; }
//   &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
// `;

// const Td = styled.td`
//   padding: 14px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   text-align: center;
//   vertical-align: middle;
//   transition: color 0.35s;

//   &:first-child { text-align: left; }
// `;

// const SubjectCell = styled.div`
//   font-weight: 700;
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
// `;

// const ScoreCell = styled.span`
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 13px;
//   color: ${({ theme }) => theme.text};
// `;

// const TotalCell = styled.span`
//   font-weight: 800;
//   font-size: 14px;
//   color: ${({ theme }) => theme.text};
// `;

// const AvgCell = styled.span`
//   font-weight: 800;
//   font-size: 14px;
//   color: ${({ theme }) => theme.primary};
// `;

// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 5px 12px;
//   border-radius: 8px;
//   font-weight: 800;
//   font-size: 13px;
//   font-family: 'Sora', sans-serif;
//   background: ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '22'};
//   color: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'};
//   border: 1.5px solid ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '44'};
// `;

// const RemarkCard = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border-radius: 14px;
//   padding: 20px;
//   border-left: 4px solid ${({ theme }) => theme.primary};
//   margin-top: 20px;
//   transition: background 0.35s;

//   h4 {
//     margin: 0 0 8px;
//     font-size: 12px;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.08em;
//     color: ${({ theme }) => theme.primary};
//     transition: color 0.35s;
//   }

//   p {
//     margin: 0;
//     font-size: 14px;
//     font-family: 'Sora', sans-serif;
//     line-height: 1.7;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 56px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
//   small { font-size: 13px; }
// `;

// const LoadingContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 60vh;
//   gap: 16px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 15px;
// `;

// const Spinner = styled.div`
//   width: 40px;
//   height: 40px;
//   border-radius: 50%;
//   border: 3px solid ${({ theme }) => theme.border};
//   border-top-color: ${({ theme }) => theme.primary};
//   animation: spin 0.8s linear infinite;

//   @keyframes spin { to { transform: rotate(360deg); } }
// `;

// /* ══════════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════════ */

// const ParentStudentReport = () => {
//   const { studentId } = useParams();
//   const navigate = useNavigate();
//   const reportRef = useRef(null);
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [studentName, setStudentName] = useState('Loading...');
//   const [className, setClassName] = useState('');
//   const [subjectGrades, setSubjectGrades] = useState([]);
//   const [semesters, setSemesters] = useState([]);
//   const [selectedSemester, setSelectedSemester] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);

//   const getLetterGrade = (avg) => {
//     if (!avg) return '-';
//     if (avg >= 90) return "A";
//     if (avg >= 85) return "A-";
//     if (avg >= 80) return "B+";
//     if (avg >= 75) return "B";
//     if (avg >= 70) return "B-";
//     if (avg >= 65) return "C+";
//     if (avg >= 60) return "C";
//     if (avg >= 55) return "C-";
//     if (avg >= 50) return "D";
//     return "F";
//   };

//   const getPerformanceMessage = (avg) => {
//     if (avg >= 90) return "Outstanding performance this semester!";
//     if (avg >= 80) return "Excellent work — keep it up!";
//     if (avg >= 70) return "Good effort and steady progress.";
//     if (avg >= 60) return "Fair performance with room for improvement.";
//     return "Needs additional support and improvement.";
//   };

//   useEffect(() => {
//     const fetchSemesters = async () => {
//       try {
//         setLoading(true);
//         const res = await api.get("/grade-page/semesters");
//         const semesterData = res.data || [];
//         setSemesters(semesterData);
//         if (semesterData.length > 0) {
//           setSelectedSemester(String(semesterData[0].id));
//         } else {
//           setLoading(false);
//         }
//       } catch (err) {
//         addToast('Failed to load semesters', 'error');
//         setLoading(false);
//       }
//     };
//     fetchSemesters();
//   }, []);

//   useEffect(() => {
//     if (!studentId || !selectedSemester) return;

//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         setSubjectGrades([]);

//         const [studentRes, reportRes] = await Promise.all([
//           api.get(`/api/parents/parent/student/${studentId}/profile`),
//           api.get(`/api/parents/student/${studentId}/report`, {
//             params: { semesterId: selectedSemester },
//           }),
//         ]);

//         const student = studentRes.data;
//         setStudentName(`${student.first_name || ''} ${student.last_name || ''}`.trim());
//         setClassName(student.class_name || 'Class not assigned');

//         const subjects = reportRes.data?.subjects || [];
//         setSubjectGrades(
//           subjects.map((s) => ({
//             ...s,
//             letterGrade: getLetterGrade(parseFloat(s.average || 0)),
//           }))
//         );
//       } catch (err) {
//         addToast('Failed to load student report', 'error');
//         setSubjectGrades([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [studentId, selectedSemester]);

//   // const exportToPDF = async () => {
//   //   if (!reportRef.current) return;
//   //   setExporting(true);
//   //   try {
//   //     const canvas = await html2canvas(reportRef.current, { scale: 2, useCORS: true });
//   //     const imgData = canvas.toDataURL('image/png');
//   //     const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
//   //     const pdfWidth = pdf.internal.pageSize.getWidth();
//   //     const pdfHeight = pdf.internal.pageSize.getHeight();
//   //     const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
//   //     const imgX = (pdfWidth - canvas.width * ratio) / 2;
//   //     pdf.addImage(imgData, 'PNG', imgX, 10, canvas.width * ratio, canvas.height * ratio);
//   //     pdf.save(`${studentName.replace(/\s+/g, '_')}_Report.pdf`);
//   //     addToast('Report exported successfully!', 'success');
//   //   } catch (err) {
//   //     addToast('Failed to export PDF', 'error');
//   //   } finally {
//   //     setExporting(false);
//   //   }
//   // };
//   const exportToPDF = async () => {
//     if (!reportRef.current) return;

//     setExporting(true);

//     const reportElement = reportRef.current;

//     // Store original styles
//     const originalWidth = reportElement.style.width;
//     const originalMaxWidth = reportElement.style.maxWidth;
//     const originalTransform = reportElement.style.transform;

//     try {
//       // Force desktop width before capture
//       reportElement.style.width = '1200px';
//       reportElement.style.maxWidth = '1200px';
//       reportElement.style.transform = 'scale(1)';

//       // Wait for layout to update
//       await new Promise(resolve => setTimeout(resolve, 300));

//       const canvas = await html2canvas(reportElement, {
//         scale: 2,
//         useCORS: true,
//         windowWidth: 1200,
//       });

//       const imgData = canvas.toDataURL('image/png');

//       const pdf = new jsPDF({
//         orientation: 'portrait',
//         unit: 'mm',
//         format: 'a4',
//       });

//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = pdf.internal.pageSize.getHeight();

//       const imgWidth = pdfWidth - 20;
//       const imgHeight = (canvas.height * imgWidth) / canvas.width;

//       let position = 10;

//       // Multi-page support
//       if (imgHeight > pdfHeight - 20) {
//         let heightLeft = imgHeight;
//         let pageHeight = pdfHeight - 20;

//         pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
//         heightLeft -= pageHeight;

//         while (heightLeft > 0) {
//           position = heightLeft - imgHeight + 10;
//           pdf.addPage();
//           pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
//           heightLeft -= pageHeight;
//         }
//       } else {
//         pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
//       }

//       pdf.save(`${studentName.replace(/\s+/g, '_')}_Report.pdf`);

//       addToast('Report exported successfully!', 'success');
//     } catch (err) {
//       console.error(err);
//       addToast('Failed to export PDF', 'error');
//     } finally {
//       // Restore original styles
//       reportElement.style.width = originalWidth;
//       reportElement.style.maxWidth = originalMaxWidth;
//       reportElement.style.transform = originalTransform;

//       setExporting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <LoadingContainer>
//         <Spinner />
//         Loading student report…
//       </LoadingContainer>
//     );
//   }

//   const overallAverage =
//     subjectGrades.length > 0
//       ? (subjectGrades.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjectGrades.length).toFixed(1)
//       : '0.0';

//   const overallGrade = getLetterGrade(parseFloat(overallAverage));
//   const performanceMsg = getPerformanceMessage(parseFloat(overallAverage));
//   const selectedSemesterName = semesters.find((s) => String(s.id) === String(selectedSemester))?.name || '';

//   return (
//     <Page>
//       <TopBar>
//         <BackButton onClick={() => navigate('/parent/dashboard')}>
//           <FaArrowLeft size={13} /> Back
//         </BackButton>
//         <PageTitle>
//           <FaUserGraduate size={22} color={theme.primary} />
//           Student Report
//         </PageTitle>
//         <ExportBtn onClick={exportToPDF} disabled={exporting}>
//           <FaFilePdf size={14} />
//           {exporting ? 'Preparing…' : 'Download PDF'}
//         </ExportBtn>
//       </TopBar>

//       {/* Semester Selector */}
//       <Card>
//         <CardTitle>
//           <FaChartBar size={15} color={theme.primary} />
//           Select Semester
//         </CardTitle>
//         <FormLabel>Semester</FormLabel>
//         <Select
//           value={selectedSemester}
//           onChange={(e) => setSelectedSemester(e.target.value)}
//         >
//           {semesters.map((semester) => (
//             <option key={semester.id} value={semester.id}>
//               {semester.name}
//             </option>
//           ))}
//         </Select>
//       </Card>

//       <div ref={reportRef}>
//         <Card>
//           {/* Student Header */}
//           <StudentHeader>
//             <Avatar>
//               <FaUserGraduate size={28} />
//             </Avatar>
//             <StudentInfo>
//               <h2>{studentName}</h2>
//               <InfoRow>
//                 <InfoLabel>Class:</InfoLabel>
//                 <InfoValue>{className}</InfoValue>
//               </InfoRow>
//               <InfoRow>
//                 <InfoLabel>Semester:</InfoLabel>
//                 <InfoValue>{selectedSemesterName}</InfoValue>
//               </InfoRow>
//               <InfoRow>
//                 <InfoLabel>Date:</InfoLabel>
//                 <InfoValue>{new Date().toLocaleDateString('en-GB')}</InfoValue>
//               </InfoRow>
//             </StudentInfo>
//           </StudentHeader>

//           {subjectGrades.length === 0 ? (
//             <EmptyState>
//               <FaBook size={36} style={{ marginBottom: 14, opacity: 0.2 }} />
//               <p>No grades found</p>
//               <small>No grade records exist for this semester</small>
//             </EmptyState>
//           ) : (
//             <>
//               {/* Summary Banner */}
//               <SummaryBanner>
//                 <h3>Overall Performance</h3>
//                 <BigGrade>{overallAverage}%</BigGrade>
//                 <LetterGrade>{overallGrade}</LetterGrade>
//                 <PerformanceMsg>
//                   {(overallGrade === 'A' || overallGrade === 'A-') && <FaAward size={16} />}
//                   {performanceMsg}
//                 </PerformanceMsg>
//               </SummaryBanner>

//               {/* Grades Table */}
//               <TableWrapper>
//                 <Table>
//                   <thead>
//                     <tr>
//                       <Th>Subject</Th>
//                       <Th>Midterm</Th>
//                       <Th>Project</Th>
//                       <Th>Classwork</Th>
//                       <Th>Homework</Th>
//                       <Th>Final</Th>
//                       <Th>Total</Th>
//                       <Th>Average</Th>
//                       <Th>Grade</Th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {subjectGrades.map((sg, index) => (
//                       <Tr key={index}>
//                         <Td><SubjectCell>{sg.subject}</SubjectCell></Td>
//                         <Td><ScoreCell>{sg.midterm}</ScoreCell></Td>
//                         <Td><ScoreCell>{sg.project}</ScoreCell></Td>
//                         <Td><ScoreCell>{sg.classwork}</ScoreCell></Td>
//                         <Td><ScoreCell>{sg.homework}</ScoreCell></Td>
//                         <Td><ScoreCell>{sg.finalExam}</ScoreCell></Td>
//                         <Td><TotalCell>{sg.total}</TotalCell></Td>
//                         <Td><AvgCell>{sg.average}%</AvgCell></Td>
//                         <Td>
//                           <LetterBadge grade={sg.letterGrade}>{sg.letterGrade}</LetterBadge>
//                         </Td>
//                       </Tr>
//                     ))}
//                   </tbody>
//                 </Table>
//               </TableWrapper>

//               {/* School Remark */}
//               <RemarkCard>
//                 <h4>School Remark</h4>
//                 <p>{performanceMsg}</p>
//               </RemarkCard>
//             </>
//           )}
//         </Card>
//       </div>
//     </Page>
//   );
// };

// export default ParentStudentReport;


// src/pages/Parent/ParentStudentReport.jsx
import React, { useEffect, useState, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaUserGraduate,
  FaFilePdf,
  FaAward,
  FaBook,
  FaChartBar,
} from 'react-icons/fa';
import api from "../../api/api.js";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useToast } from "../../components/Global/Toast.jsx";

const GRADE_COLORS = {
  A: '#10b981', 'A-': '#10b981',
  'B+': '#3b82f6', B: '#3b82f6', 'B-': '#3b82f6',
  'C+': '#f59e0b', C: '#f59e0b', 'C-': '#f59e0b',
  D: '#f97316', F: '#ef4444',
};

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

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};

  &:hover {
    background: ${({ theme }) => theme.backgroundAlt};
    transform: translateY(-1px);
  }
`;

const PageTitle = styled.h1`
  flex: 1;
  text-align: center;
  margin: 0;
  font-size: clamp(1.2rem, 3.5vw, 1.6rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: color 0.35s;

  @media (max-width: 600px) {
    flex: 1 1 100%;
    font-size: 1.2rem;
  }
`;

const ExportBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 50px;
  border: none;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(59,130,246,0.3);

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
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

const StudentHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 24px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 16px;
  margin-bottom: 24px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 580px) {
    flex-direction: column;
    text-align: center;
    gap: 16px;
    padding: 18px;
  }
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  font-size: 1.8rem;
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);

  @media (max-width: 480px) { width: 64px; height: 64px; font-size: 1.4rem; }
`;

const StudentInfo = styled.div`
  flex: 1;

  h2 {
    margin: 0 0 8px 0;
    font-size: 1.4rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;

    @media (max-width: 480px) { font-size: 1.15rem; }
  }
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 5px;
  flex-wrap: wrap;

  @media (max-width: 580px) { justify-content: center; }
`;

const InfoLabel = styled.span`
  font-size: 12px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.primary};
  transition: color 0.35s;
`;

const InfoValue = styled.span`
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const SummaryBanner = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 18px;
  padding: 28px;
  text-align: center;
  color: #fff;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.05);
    border-radius: inherit;
  }

  h3 {
    margin: 0 0 12px;
    font-size: 13px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    opacity: 0.9;
  }

  @media (max-width: 480px) {
    padding: 20px 16px;
  }
`;

const BigGrade = styled.div`
  font-size: 3.5rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  line-height: 1;
  margin-bottom: 6px;

  @media (max-width: 480px) { font-size: 2.8rem; }
`;

const LetterGrade = styled.div`
  font-size: 2rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  opacity: 0.95;
  margin-bottom: 10px;
`;

const PerformanceMsg = styled.div`
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  opacity: 0.9;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 24px;

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const StatValue = styled.div`
  font-size: 1.6rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ color, theme }) => color || theme.primary};
  line-height: 1.1;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
`;

/* ── Table with sticky subject column ── */
const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;
  -webkit-overflow-scrolling: touch;
`;

const Table = styled.table`
  width: 100%;
  min-width: 600px;
  border-collapse: collapse;
  font-size: 13px;

  /* Sticky first column */
  th:first-child,
  td:first-child {
    position: sticky;
    left: 0;
    z-index: 2;
    text-align: left;
    min-width: 130px;
    max-width: 170px;
    white-space: normal;
    word-break: break-word;
  }

  th:first-child {
    z-index: 3;
  }

  @media (max-width: 480px) {
    font-size: 12px;

    th:first-child,
    td:first-child {
      min-width: 110px;
    }
  }
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 12px 13px;
  text-align: center;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;
  transition: background 0.35s, color 0.35s, border-color 0.35s;

  /* Sticky header gets same background */
  &:first-child {
    background: ${({ theme }) => theme.backgroundAlt};
    text-align: left;
  }

  @media (max-width: 480px) {
    padding: 10px 8px;
    font-size: 9.5px;
  }
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }

  /* Sticky cell inherits row hover */
  &:hover td:first-child {
    background: ${({ theme }) => theme.backgroundAlt};
  }
`;

const Td = styled.td`
  padding: 12px 13px;
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  text-align: center;
  vertical-align: middle;
  transition: color 0.35s;

  /* Sticky cell needs explicit background */
  &:first-child {
    background: ${({ theme }) => theme.surface};
    text-align: left;
    box-shadow: 2px 0 6px rgba(0,0,0,0.06);
  }

  @media (max-width: 480px) {
    padding: 10px 8px;
    font-size: 12px;
  }
`;

const SubjectCell = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  font-size: 13px;
`;

const ScoreCell = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  color: ${({ theme }) => theme.text};
`;

const TotalCell = styled.span`
  font-weight: 800;
  font-size: 13px;
  color: ${({ theme }) => theme.text};
`;

const AvgCell = styled.span`
  font-weight: 800;
  font-size: 13px;
  color: ${({ theme }) => theme.primary};
`;

const LetterBadge = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 7px;
  font-weight: 800;
  font-size: 12px;
  font-family: 'Sora', sans-serif;
  background: ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '22'};
  color: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'};
  border: 1.5px solid ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '44'};
`;

const RemarkCard = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 14px;
  padding: 20px;
  border-left: 4px solid ${({ theme }) => theme.primary};
  margin-top: 20px;
  transition: background 0.35s;

  h4 {
    margin: 0 0 8px;
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.primary};
    transition: color 0.35s;
  }

  p {
    margin: 0;
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    line-height: 1.7;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 56px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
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



const GradingScale = styled.div`
  margin-top: 32px;
  padding: 24px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

const ScaleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
  margin-top: 14px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
`;

const ScaleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  background: ${({ theme }) => theme.surface};
  border-radius: 10px;
  border-left: 4px solid ${({ color }) => color};
  font-size: 0.88rem;

  @media (max-width: 480px) {
    font-size: 0.8rem;
    padding: 7px 10px;
    gap: 7px;
  }
`;

/* ══════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════ */

const ParentStudentReport = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const reportRef = useRef(null);
  const { addToast } = useToast();
  const theme = useTheme();

  const [studentName, setStudentName] = useState('Loading...');
  const [className, setClassName] = useState('');
  const [subjectGrades, setSubjectGrades] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState('');
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const getLetterGrade = (avg) => {
    if (!avg) return '-';
    if (avg >= 90) return "A";
    if (avg >= 85) return "A-";
    if (avg >= 80) return "B+";
    if (avg >= 75) return "B";
    if (avg >= 70) return "B-";
    if (avg >= 65) return "C+";
    if (avg >= 60) return "C";
    if (avg >= 55) return "C-";
    if (avg >= 50) return "D";
    return "F";
  };

  const getPerformanceMessage = (avg) => {
    if (avg >= 90) return "Outstanding performance this semester!";
    if (avg >= 80) return "Excellent work — keep it up!";
    if (avg >= 70) return "Good effort and steady progress.";
    if (avg >= 60) return "Fair performance with room for improvement.";
    return "Needs additional support and improvement.";
  };

  useEffect(() => {
    const fetchSemesters = async () => {
      try {
        setLoading(true);
        const res = await api.get("/grade-page/semesters");
        const semesterData = res.data || [];
        setSemesters(semesterData);
        if (semesterData.length > 0) {
          setSelectedSemester(String(semesterData[0].id));
        } else {
          setLoading(false);
        }
      } catch (err) {
        addToast('Failed to load semesters', 'error');
        setLoading(false);
      }
    };
    fetchSemesters();
  }, []);

  useEffect(() => {
    if (!studentId || !selectedSemester) return;

    const fetchReport = async () => {
      try {
        setLoading(true);
        setSubjectGrades([]);

        const [studentRes, reportRes] = await Promise.all([
          api.get(`/api/parents/parent/student/${studentId}/profile`),
          api.get(`/api/parents/student/${studentId}/report`, {
            params: { semesterId: selectedSemester },
          }),
        ]);

        const student = studentRes.data;
        setStudentName(`${student.first_name || ''} ${student.last_name || ''}`.trim());
        setClassName(student.class_name || 'Class not assigned');

        const subjects = reportRes.data?.subjects || [];
        setSubjectGrades(
          subjects.map((s) => ({
            ...s,
            letterGrade: getLetterGrade(parseFloat(s.average || 0)),
          }))
        );
      } catch (err) {
        addToast('Failed to load student report', 'error');
        setSubjectGrades([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [studentId, selectedSemester]);

  const exportToPDF = async () => {
    if (!reportRef.current) return;

    setExporting(true);
    const reportElement = reportRef.current;

    const originalWidth = reportElement.style.width;
    const originalMaxWidth = reportElement.style.maxWidth;
    const originalTransform = reportElement.style.transform;

    try {
      reportElement.style.width = '1200px';
      reportElement.style.maxWidth = '1200px';
      reportElement.style.transform = 'scale(1)';

      await new Promise(resolve => setTimeout(resolve, 300));

      // const canvas = await html2canvas(reportElement, {
      //   scale: 2,
      //   useCORS: true,
      //   windowWidth: 1200,
      // });

      const canvas = await html2canvas(reportElement, {
        scale: 1.2,
        useCORS: true,
        windowWidth: 1200,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.75);
      // const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (imgHeight > pdfHeight - 20) {
        let heightLeft = imgHeight;
        const pageContentHeight = pdfHeight - 20;

        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
        heightLeft -= pageContentHeight;

        while (heightLeft > 0) {
          const position = heightLeft - imgHeight + 10;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
          heightLeft -= pageContentHeight;
        }
      } else {
        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      }

      pdf.save(`${studentName.replace(/\s+/g, '_')}_Report.pdf`);
      addToast('Report exported successfully!', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to export PDF', 'error');
    } finally {
      reportElement.style.width = originalWidth;
      reportElement.style.maxWidth = originalMaxWidth;
      reportElement.style.transform = originalTransform;

      setExporting(false);
    }
  };

  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
        Loading student report…
      </LoadingContainer>
    );
  }

  const overallAverage =
    subjectGrades.length > 0
      ? (subjectGrades.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) / subjectGrades.length).toFixed(1)
      : '0.0';

  const overallGrade = getLetterGrade(parseFloat(overallAverage));
  const performanceMsg = getPerformanceMessage(parseFloat(overallAverage));

  const highest = subjectGrades.length > 0
    ? Math.max(...subjectGrades.map((s) => parseFloat(s.average || 0))).toFixed(1)
    : '0.0';

  const lowest = subjectGrades.length > 0
    ? Math.min(...subjectGrades.map((s) => parseFloat(s.average || 0))).toFixed(1)
    : '0.0';
  const selectedSemesterName = semesters.find((s) => String(s.id) === String(selectedSemester))?.name || '';

  return (
    <Page>
      <TopBar>
        <BackButton onClick={() => navigate('/parent/dashboard')}>
          <FaArrowLeft size={13} /> Back
        </BackButton>
        <PageTitle>
          <FaUserGraduate size={22} color={theme.primary} />
          Student Report
        </PageTitle>
        <ExportBtn onClick={exportToPDF} disabled={exporting}>
          <FaFilePdf size={14} />
          {exporting ? 'Preparing…' : 'Download PDF'}
        </ExportBtn>
      </TopBar>

      {/* Semester Selector */}
      <Card>
        <CardTitle>
          <FaChartBar size={15} color={theme.primary} />
          Select Semester
        </CardTitle>
        <FormLabel>Semester</FormLabel>
        <Select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          {semesters.map((semester) => (
            <option key={semester.id} value={semester.id}>
              {semester.name}
            </option>
          ))}
        </Select>
      </Card>

      <div ref={reportRef}>
        <Card>
          {/* Student Header */}
          <StudentHeader>
            <Avatar>
              <FaUserGraduate size={28} />
            </Avatar>
            <StudentInfo>
              <h2>{studentName}</h2>
              <InfoRow>
                <InfoLabel>Class:</InfoLabel>
                <InfoValue>{className}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Semester:</InfoLabel>
                <InfoValue>{selectedSemesterName}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Date:</InfoLabel>
                <InfoValue>{new Date().toLocaleDateString('en-GB')}</InfoValue>
              </InfoRow>
            </StudentInfo>
          </StudentHeader>

          {subjectGrades.length === 0 ? (
            <EmptyState>
              <FaBook size={36} style={{ marginBottom: 14, opacity: 0.2 }} />
              <p>No grades found</p>
              <small>No grade records exist for this semester</small>
            </EmptyState>
          ) : (
            <>
              {/* Summary Banner */}
              {/* <SummaryBanner>
                <h3>Overall Performance</h3>
                <BigGrade>{overallAverage}%</BigGrade>
                <LetterGrade>{overallGrade}</LetterGrade>
                <PerformanceMsg>
                  {(overallGrade === 'A' || overallGrade === 'A-') && <FaAward size={16} />}
                  {performanceMsg}
                </PerformanceMsg>
              </SummaryBanner> */}

              {/* Summary Banner */}
              <SummaryBanner>
                <h3>Overall Performance</h3>
                <BigGrade>{overallAverage}%</BigGrade>
                <LetterGrade>{overallGrade}</LetterGrade>
                <PerformanceMsg>
                  {(overallGrade === 'A' || overallGrade === 'A-') && <FaAward size={16} />}
                  {performanceMsg}
                </PerformanceMsg>
              </SummaryBanner>

              {/* Stats Row */}
              <StatsGrid>
                <StatCard>
                  <StatValue>{subjectGrades.length}</StatValue>
                  <StatLabel>Subjects</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue>{overallAverage}%</StatValue>
                  <StatLabel>Overall Avg</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue color="#10b981">{highest}%</StatValue>
                  <StatLabel>Highest</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue color="#ef4444">{lowest}%</StatValue>
                  <StatLabel>Lowest</StatLabel>
                </StatCard>
              </StatsGrid>

              {/* Grades Table */}
              <TableWrapper>
                <Table>
                  <thead>
                    <tr>
                      <Th>Subject</Th>
                      <Th>Midterm</Th>
                      <Th>Project</Th>
                      <Th>Classwork</Th>
                      <Th>Homework</Th>
                      <Th>Final</Th>
                      <Th>Total</Th>
                      <Th>Average</Th>
                      <Th>Grade</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectGrades.map((sg, index) => (
                      <Tr key={index}>
                        <Td><SubjectCell>{sg.subject}</SubjectCell></Td>
                        <Td><ScoreCell>{sg.midterm}</ScoreCell></Td>
                        <Td><ScoreCell>{sg.project}</ScoreCell></Td>
                        <Td><ScoreCell>{sg.classwork}</ScoreCell></Td>
                        <Td><ScoreCell>{sg.homework}</ScoreCell></Td>
                        <Td><ScoreCell>{sg.finalExam}</ScoreCell></Td>
                        <Td><TotalCell>{sg.total}</TotalCell></Td>
                        <Td><AvgCell>{sg.average}%</AvgCell></Td>
                        <Td>
                          <LetterBadge grade={sg.letterGrade}>{sg.letterGrade}</LetterBadge>
                        </Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              </TableWrapper>

              {/* School Remark */}
              <RemarkCard>
                <h4>School Remark</h4>
                <p>{performanceMsg}</p>
              </RemarkCard>
            </>
          )}


          <GradingScale>
            <strong style={{ fontSize: '1rem' }}>Grading Scale</strong>
            <ScaleGrid>
              <ScaleItem color="#10b981"><strong>A</strong> (90–100) — Excellent</ScaleItem>
              <ScaleItem color="#10b981"><strong>A-</strong> (85–89) — Excellent</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B+</strong> (80–84) — Very Good</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B</strong> (75–79) — Good</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B-</strong> (70–74) — Good</ScaleItem>
              <ScaleItem color="#eab308"><strong>C+</strong> (65–69) — Satisfactory</ScaleItem>
              <ScaleItem color="#eab308"><strong>C</strong> (60–64) — Satisfactory</ScaleItem>
              <ScaleItem color="#eab308"><strong>C-</strong> (55–59) — Fair</ScaleItem>
              <ScaleItem color="#f97316"><strong>D</strong> (50–54) — Poor</ScaleItem>
              <ScaleItem color="#ef4444"><strong>F</strong> (Below 50) — Failing</ScaleItem>
            </ScaleGrid>
          </GradingScale>


        </Card>
      </div>
    </Page>
  );
};

export default ParentStudentReport;