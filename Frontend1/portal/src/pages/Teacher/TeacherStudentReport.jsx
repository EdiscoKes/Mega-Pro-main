
// // import React, { useEffect, useState, useRef } from 'react';
// // import styled from 'styled-components';
// // import { useParams, useNavigate } from 'react-router-dom';
// // import { FaArrowLeft, FaUserGraduate, FaFilePdf } from 'react-icons/fa';
// // import api from "../../api/api";
// // import jsPDF from 'jspdf';
// // import html2canvas from 'html2canvas';

// // // Styled Components - ALL defined properly
// // const PageContainer = styled.div`
// //   padding: 40px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// //   background: #f8f9fa;
// //   min-height: 100vh;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 40px;
// //   display: flex;
// //   align-items: center;
// //   gap: 20px;
// //   flex-wrap: wrap;
// // `;

// // const BackButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: #e67e72;
// //   font-size: 1.3rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   padding: 10px;
// //   border-radius: 8px;
// //   transition: background 0.2s;

// //   &:hover {
// //     background: #fff3e0;
// //   }
// // `;

// // const ExportButton = styled.button`
// //   background: #e74c3c;
// //   color: white;
// //   border: none;
// //   padding: 10px 18px;
// //   border-radius: 8px;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   font-size: 1.1rem;
// //   transition: all 0.2s;

// //   &:hover {
// //     background: #c0392b;
// //     transform: translateY(-2px);
// //   }

// //   &:disabled {
// //     background: #95a5a6;
// //     cursor: not-allowed;
// //     transform: none;
// //   }
// // `;

// // const Title = styled.h1`
// //   font-size: 2.4rem;
// //   color: #2c3e50;
// //   margin: 0;
// //   display: flex;
// //   align-items: center;
// //   gap: 12px;
// //   flex: 1;
// // `;

// // const ReportCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 8px 30px rgba(0,0,0,0.1);
// // `;

// // const StudentInfo = styled.div`
// //   margin-bottom: 30px;
// //   padding: 20px;
// //   background: #e8f5e8;
// //   border-radius: 12px;
// //   font-size: 1.2rem;
// //   color: #2c3e50;
// // `;

// // const ReportTableWrapper = styled.div`
// //   overflow-x: auto;
// //   margin: 30px 0;
// //   border-radius: 12px;
// //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // `;

// // const GradingScale = styled.div`
// //   margin-top: 40px;
// //   padding: 20px;
// //   background: #f0f8ff;
// //   border-radius: 12px;
// //   font-size: 1rem;
// //   color: #34495e;
// // `;

// // // Table cell styles
// // const thStyle = {
// //   padding: '16px 14px',
// //   textAlign: 'center',
// //   background: '#2c3e50',
// //   color: 'white',
// //   fontWeight: '600'
// // };

// // const tdStyle = {
// //   padding: '16px 14px',
// //   textAlign: 'center',
// //   color: '#34495e'
// // };

// // const tdStyleBold = {
// //   ...tdStyle,
// //   fontWeight: 'bold',
// //   color: '#2c3e50'
// // };

// // const TeacherStudentReport = () => {
// //   const { classId, studentId } = useParams();
// //   const navigate = useNavigate();
// //   const reportRef = useRef(null);

// //   const [studentName, setStudentName] = useState('Loading...');
// //   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
// //   const [subjectGrades, setSubjectGrades] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [exporting, setExporting] = useState(false);

// //   const getLetterGrade = (avg) => {
// //     if (avg >= 90) return "A";
// //     if (avg >= 85) return "A-";
// //     if (avg >= 80) return "B+";
// //     if (avg >= 75) return "B";
// //     if (avg >= 70) return "B-";
// //     if (avg >= 65) return "C+";
// //     if (avg >= 60) return "C";
// //     if (avg >= 55) return "C-";
// //     if (avg >= 50) return "D";
// //     return "F";
// //   };

// //   useEffect(() => {
// //     const fetchReport = async () => {
// //       try {
// //         const [classRes, studentRes, reportRes] = await Promise.all([
// //           api.get(`/api/classes/${classId}`),
// //           api.get(`/api/students/${studentId}`),
// //           api.get(`/grade-page/homeroom/${classId}/report/${studentId}`),
// //         ]);

// //         setClassInfo({
// //           name: classRes.data.name || 'Unknown Class',
// //           class_code: classRes.data.class_code || ''
// //         });

// //         const { first_name, last_name } = studentRes.data;
// //         setStudentName(`${first_name || ''} ${last_name || ''}`.trim() || 'Unknown Student');

// //         const { subjects } = reportRes.data;
// //         if (!subjects || subjects.length === 0) {
// //           alert("No grades recorded for this student yet.");
// //           navigate(-1);
// //           return;
// //         }

// //         setSubjectGrades(subjects);
// //       } catch (err) {
// //         console.error("Error loading report:", err);
// //         alert("Failed to load student report. Please try again.");
// //         navigate(-1);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchReport();
// //   }, [classId, studentId, navigate]);

// //   const exportToPDF = async () => {
// //     if (!reportRef.current) return;

// //     setExporting(true);
// //     try {
// //       const canvas = await html2canvas(reportRef.current, {
// //         scale: 2,
// //         useCORS: true,
// //         logging: false,
// //       });

// //       const imgData = canvas.toDataURL('image/png');
// //       const pdf = new jsPDF({
// //         orientation: 'portrait',
// //         unit: 'mm',
// //         format: 'a4'
// //       });

// //       const pdfWidth = pdf.internal.pageSize.getWidth();
// //       const pdfHeight = pdf.internal.pageSize.getHeight();
// //       const imgWidth = canvas.width;
// //       const imgHeight = canvas.height;
// //       const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
// //       const imgX = (pdfWidth - imgWidth * ratio) / 2;
// //       const imgY = 10;

// //       pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
// //       pdf.save(`Academic_Report_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`);
// //     } catch (error) {
// //       console.error('PDF generation failed:', error);
// //       alert('Failed to generate PDF. Please try again.');
// //     } finally {
// //       setExporting(false);
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <PageContainer>
// //         <p>Loading student report...</p>
// //       </PageContainer>
// //     );
// //   }

// //   const overallAverage = subjectGrades.length > 0
// //     ? (subjectGrades.reduce((sum, sg) => sum + parseFloat(sg.average || 0), 0) / subjectGrades.length).toFixed(1)
// //     : '0.0';

// //   const overallGrade = getLetterGrade(parseFloat(overallAverage));

// //   return (
// //     <PageContainer>
// //       <Header>
// //         <BackButton onClick={() => navigate(-1)}>
// //           <FaArrowLeft /> Back
// //         </BackButton>
// //         <Title>
// //           <FaUserGraduate /> Academic Report
// //         </Title>
// //         <ExportButton 
// //           onClick={exportToPDF} 
// //           disabled={exporting}
// //         >
// //           <FaFilePdf /> 
// //           {exporting ? 'Exporting...' : 'Export as PDF'}
// //         </ExportButton>
// //       </Header>

// //       {/* This div will be captured for PDF */}
// //       <div ref={reportRef}>
// //         <ReportCard>
// //           <StudentInfo>
// //             <strong>Student:</strong> {studentName}<br />
// //             <strong>Class:</strong> {classInfo.name} {classInfo.class_code && `(${classInfo.class_code})`}<br />
// //             <strong>Date:</strong> {new Date().toLocaleDateString('en-GB')}
// //           </StudentInfo>

// //           <ReportTableWrapper>
// //             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
// //               <thead>
// //                 <tr>
// //                   <th style={thStyle}>Subject</th>
// //                   <th style={thStyle}>Midterm</th>
// //                   <th style={thStyle}>Project</th>
// //                   <th style={thStyle}>Classwork</th>
// //                   <th style={thStyle}>Homework</th>
// //                   <th style={thStyle}>Final Exam</th>
// //                   <th style={thStyle}>Total</th>
// //                   <th style={thStyle}>Average</th>
// //                   <th style={thStyle}>Grade</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {subjectGrades.map((sg, i) => (
// //                   <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : 'white' }}>
// //                     <td style={tdStyleBold}>{sg.subject}</td>
// //                     <td style={tdStyle}>{sg.midterm || '-'}</td>
// //                     <td style={tdStyle}>{sg.project || '-'}</td>
// //                     <td style={tdStyle}>{sg.classwork || '-'}</td>
// //                     <td style={tdStyle}>{sg.homework || '-'}</td>
// //                     <td style={tdStyle}>{sg.finalExam || '-'}</td>
// //                     <td style={tdStyleBold}>{sg.total || '-'}</td>
// //                     <td style={tdStyleBold}>{sg.average ? `${sg.average}%` : '-'}</td>
// //                     <td style={{
// //                       ...tdStyleBold,
// //                       fontSize: '1.3rem',
// //                       color: sg.letterGrade?.startsWith('A') ? '#27ae60' :
// //                              sg.letterGrade?.startsWith('B') ? '#3498db' :
// //                              sg.letterGrade?.startsWith('C') ? '#f39c12' :
// //                              sg.letterGrade === 'D' ? '#e67e22' : '#e74c3c'
// //                     }}>
// //                       {sg.letterGrade || '-'}
// //                     </td>
// //                   </tr>
// //                 ))}

// //                 <tr style={{ background: '#e8f5e8', fontWeight: 'bold' }}>
// //                   <td style={{ ...thStyle, background: '#27ae60', color: 'white' }}>
// //                     Overall Performance
// //                   </td>
// //                   <td colSpan="6" style={{ textAlign: 'center', padding: '16px' }}></td>
// //                   <td style={tdStyleBold}>{overallAverage}%</td>
// //                   <td style={{
// //                     ...tdStyleBold,
// //                     fontSize: '1.5rem',
// //                     color: '#27ae60'
// //                   }}>
// //                     {overallGrade}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </ReportTableWrapper>


// //             {/* <strong>Grading Scale:</strong><br />
// //             A (90–100) • A- (85–89) • B+ (80–84) • B (75–79) • B- (70–74)<br />
// //             C+ (65–69) • C (60–64) • C- (55–59) • D (50–54) • F (&lt;50) */}
// //         <GradingScale>
// //   <strong>Grading Scale & Description</strong><br /><br />
// //   <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
// //     <tbody>
// //       <tr><td><strong>A</strong> (90–100)</td><td>→ Distinction / Excellent</td></tr>
// //       <tr><td><strong>A-</strong> (85–89)</td><td>→ Very Good</td></tr>
// //       <tr><td><strong>B+</strong> (80–84)</td><td>→ Good</td></tr>
// //       <tr><td><strong>B</strong> (75–79)</td><td>→ Good</td></tr>
// //       <tr><td><strong>B-</strong> (70–74)</td><td>→ Fairly Good</td></tr>
// //       <tr><td><strong>C+</strong> (65–69)</td><td>→ Credit / Satisfactory</td></tr>
// //       <tr><td><strong>C</strong> (60–64)</td><td>→ Credit / Average</td></tr>
// //       <tr><td><strong>C-</strong> (55–59)</td><td>→ Pass</td></tr>
// //       <tr><td><strong>D</strong> (50–54)</td><td>→ Marginal Pass</td></tr>
// //       <tr><td><strong>F</strong> (&lt;50)</td><td>→ Fail</td></tr>
// //     </tbody>
// //   </table>
// // </GradingScale>

// //         </ReportCard>
// //       </div>
// //     </PageContainer>
// //   );
// // };

// // export default TeacherStudentReport;











// // import React, { useEffect, useState, useRef } from 'react';
// // import styled from 'styled-components';
// // import { useParams, useNavigate } from 'react-router-dom';
// // import { FaArrowLeft, FaUserGraduate, FaFilePdf } from 'react-icons/fa';
// // import api from "../../api/api";
// // import jsPDF from 'jspdf';
// // import html2canvas from 'html2canvas';

// // /* ===================== STYLES (UNCHANGED) ===================== */
// // // (keep all your styled components exactly as you have)





// // // Styled Components - ALL defined properly
// // const PageContainer = styled.div`
// //   padding: 40px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// //   background: #f8f9fa;
// //   min-height: 100vh;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 40px;
// //   display: flex;
// //   align-items: center;
// //   gap: 20px;
// //   flex-wrap: wrap;
// // `;

// // const BackButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: #e67e72;
// //   font-size: 1.3rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   padding: 10px;
// //   border-radius: 8px;
// //   transition: background 0.2s;

// //   &:hover {
// //     background: #fff3e0;
// //   }
// // `;

// // const ExportButton = styled.button`
// //   background: #e74c3c;
// //   color: white;
// //   border: none;
// //   padding: 10px 18px;
// //   border-radius: 8px;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   font-size: 1.1rem;
// //   transition: all 0.2s;

// //   &:hover {
// //     background: #c0392b;
// //     transform: translateY(-2px);
// //   }

// //   &:disabled {
// //     background: #95a5a6;
// //     cursor: not-allowed;
// //     transform: none;
// //   }
// // `;

// // const Title = styled.h1`
// //   font-size: 2.4rem;
// //   color: #2c3e50;
// //   margin: 0;
// //   display: flex;
// //   align-items: center;
// //   gap: 12px;
// //   flex: 1;
// // `;

// // const ReportCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 8px 30px rgba(0,0,0,0.1);
// // `;

// // const StudentInfo = styled.div`
// //   margin-bottom: 30px;
// //   padding: 20px;
// //   background: #e8f5e8;
// //   border-radius: 12px;
// //   font-size: 1.2rem;
// //   color: #2c3e50;
// // `;

// // const ReportTableWrapper = styled.div`
// //   overflow-x: auto;
// //   margin: 30px 0;
// //   border-radius: 12px;
// //   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// // `;

// // const GradingScale = styled.div`
// //   margin-top: 40px;
// //   padding: 20px;
// //   background: #f0f8ff;
// //   border-radius: 12px;
// //   font-size: 1rem;
// //   color: #34495e;
// // `;

// // // Table cell styles
// // const thStyle = {
// //   padding: '16px 14px',
// //   textAlign: 'center',
// //   background: '#2c3e50',
// //   color: 'white',
// //   fontWeight: '600'
// // };

// // const tdStyle = {
// //   padding: '16px 14px',
// //   textAlign: 'center',
// //   color: '#34495e'
// // };

// // const tdStyleBold = {
// //   ...tdStyle,
// //   fontWeight: 'bold',
// //   color: '#2c3e50'
// // };


// // /* ===================== COMPONENT ===================== */

// // const TeacherStudentReport = () => {
// //   const { classId, studentId } = useParams();
// //   const navigate = useNavigate();
// //   const reportRef = useRef(null);

// //   const [studentName, setStudentName] = useState('Loading...');
// //   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
// //   const [subjectGrades, setSubjectGrades] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [exporting, setExporting] = useState(false);

// //   // =========================
// //   // NEW: SEMESTER STATE
// //   // =========================
// //   const [semesters, setSemesters] = useState([]);
// //   const [semesterId, setSemesterId] = useState('');

// //   /* ===================== LOAD SEMESTERS ===================== */
// //   useEffect(() => {
// //     api.get('/grade-page/semesters')
// //       .then(res => {
// //         setSemesters(res.data);
// //         if (res.data.length > 0) {
// //           setSemesterId(res.data[0].id);
// //         }
// //       });
// //   }, []);

// //   const getLetterGrade = (avg) => {
// //     if (avg >= 90) return "A";
// //     if (avg >= 85) return "A-";
// //     if (avg >= 80) return "B+";
// //     if (avg >= 75) return "B";
// //     if (avg >= 70) return "B-";
// //     if (avg >= 65) return "C+";
// //     if (avg >= 60) return "C";
// //     if (avg >= 55) return "C-";
// //     if (avg >= 50) return "D";
// //     return "F";
// //   };

// //   /* ===================== LOAD REPORT ===================== */
// //   useEffect(() => {
// //     if (!semesterId) return;

// //     const fetchReport = async () => {
// //       try {
// //         const [classRes, studentRes, reportRes] = await Promise.all([
// //           api.get(`/api/classes/${classId}`),
// //           api.get(`/api/students/${studentId}`),
// //           api.get(
// //             `/grade-page/homeroom/${classId}/report/${studentId}`,
// //             { params: { semesterId } }
// //           )
// //         ]);

// //         setClassInfo({
// //           name: classRes.data.name || 'Unknown Class',
// //           class_code: classRes.data.class_code || ''
// //         });

// //         const { first_name, last_name } = studentRes.data;
// //         setStudentName(`${first_name || ''} ${last_name || ''}`.trim());

// //         setSubjectGrades(reportRes.data.subjects || []);
// //       } catch (err) {
// //         console.error(err);
// //         alert("Failed to load report");
// //         navigate(-1);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchReport();
// //   }, [classId, studentId, semesterId]);

// //   /* ===================== PDF EXPORT ===================== */
// //   const exportToPDF = async () => {
// //     if (!reportRef.current) return;

// //     setExporting(true);

// //     try {
// //       const canvas = await html2canvas(reportRef.current, { scale: 2 });
// //       const imgData = canvas.toDataURL('image/png');

// //       const pdf = new jsPDF('p', 'mm', 'a4');
// //       const pdfWidth = pdf.internal.pageSize.getWidth();

// //       pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, 0);
// //       pdf.save(`report_${studentName}.pdf`);

// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setExporting(false);
// //     }
// //   };

// //   if (loading) return <PageContainer>Loading...</PageContainer>;

// //   const overallAverage = subjectGrades.length
// //     ? (subjectGrades.reduce((s, x) => s + Number(x.average || 0), 0) / subjectGrades.length).toFixed(1)
// //     : "0.0";

// //   const overallGrade = getLetterGrade(overallAverage);

// //   return (
// //     <PageContainer>

// //       {/* ================= HEADER ================= */}
// //       <Header>
// //         <BackButton onClick={() => navigate(-1)}>
// //           <FaArrowLeft /> Back
// //         </BackButton>

// //         <Title>
// //           <FaUserGraduate /> Academic Report
// //         </Title>

// //         <ExportButton onClick={exportToPDF} disabled={exporting}>
// //           <FaFilePdf /> {exporting ? "Exporting..." : "Export PDF"}
// //         </ExportButton>
// //       </Header>

// //       {/* ================= SEMESTER SELECTOR (NEW) ================= */}
// //       <div style={{ marginBottom: "20px" }}>
// //         <label><strong>Semester: </strong></label>

// //         <select
// //           value={semesterId}
// //           onChange={(e) => setSemesterId(e.target.value)}
// //           style={{ padding: "8px", marginLeft: "10px" }}
// //         >
// //           {semesters.map(s => (
// //             <option key={s.id} value={s.id}>
// //               {s.name}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       {/* ================= REPORT ================= */}
// //       <div ref={reportRef}>
// //         <ReportCard>

// //           <StudentInfo>
// //             <strong>Student:</strong> {studentName}<br />
// //             <strong>Class:</strong> {classInfo.name}<br />
// //             <strong>Semester:</strong>{" "}
// //             {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
// //             <strong>Date:</strong> {new Date().toLocaleDateString()}
// //           </StudentInfo>

// //           <ReportTableWrapper>
// //             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
// //               <thead>
// //                 <tr>
// //                   <th>Subject</th>
// //                   <th>Midterm</th>
// //                   <th>Project</th>
// //                   <th>Classwork</th>
// //                   <th>Homework</th>
// //                   <th>Final Exam</th>
// //                   <th>Average</th>
// //                   <th>Grade</th>
// //                 </tr>
// //               </thead>

// //               <tbody>
// //                 {subjectGrades.map((sg, i) => (
// //                   <tr key={i}>
// //                     <td><b>{sg.subject}</b></td>
// //                     <td>{sg.midterm}</td>
// //                     <td>{sg.project}</td>
// //                     <td>{sg.classwork}</td>
// //                     <td>{sg.homework}</td>
// //                     <td>{sg.finalExam}</td>
// //                     <td><b>{sg.average}%</b></td>
// //                     <td><b>{sg.letterGrade}</b></td>
// //                   </tr>
// //                 ))}

// //                 <tr>
// //                   <td colSpan="6"><b>Overall</b></td>
// //                   <td><b>{overallAverage}%</b></td>
// //                   <td><b>{overallGrade}</b></td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </ReportTableWrapper>

// //         </ReportCard>
// //       </div>

// //     </PageContainer>
// //   );
// // };

// // export default TeacherStudentReport;



// // src/pages/Teacher/TeacherStudentReport.jsx
// import React, { useEffect, useState, useRef } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
// import api from "../../api/api.js";
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import { useToast } from '../../components/Global/Toast.jsx';

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px; }
//   @media (max-width: 480px) { padding: 16px; }
// `;

// const Header = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 16px;
//   margin-bottom: 32px;
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};
//   padding: 12px 20px;
//   border-radius: 999px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//   }
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: linear-gradient(135deg, #e74c3c, #c0392b);
//   color: white;
//   border: none;
//   padding: 13px 24px;
//   border-radius: 999px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   box-shadow: 0 4px 14px rgba(231, 76, 60, 0.3);

//   &:hover:not(:disabled) {
//     transform: translateY(-2px);
//     box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
//   }

//   &:disabled {
//     opacity: 0.7;
//     cursor: not-allowed;
//   }
// `;

// const Title = styled.h1`
//   font-size: clamp(1.8rem, 5vw, 2.4rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 32px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   margin-bottom: 24px;
// `;

// const StudentInfo = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
//   padding: 24px;
//   margin-bottom: 32px;
//   font-size: 1.05rem;
//   line-height: 1.7;
// `;

// const SemesterSelector = styled.div`
//   margin-bottom: 24px;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   flex-wrap: wrap;

//   label {
//     font-weight: 600;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'Sora', sans-serif;
//   }

//   select {
//     padding: 12px 16px;
//     border-radius: 12px;
//     border: 1px solid ${({ theme }) => theme.border};
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.text};
//     font-size: 15px;
//     min-width: 220px;
//   }
// `;

// const ReportTableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 16px;
//   border: 1px solid ${({ theme }) => theme.border};
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;

//   th, td {
//     padding: 16px 12px;
//     text-align: center;
//     border-bottom: 1px solid ${({ theme }) => theme.border};
//   }

//   th {
//     background: ${({ theme }) => theme.primary};
//     color: white;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//   }

//   tr:last-child td {
//     font-weight: 700;
//     background: ${({ theme }) => theme.backgroundAlt};
//   }
// `;

// // const GradingScale = styled.div`
// //   margin-top: 40px;
// //   padding: 24px;
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   border-radius: 16px;
// //   border: 1px solid ${({ theme }) => theme.border};
// // `;

// const GradingScale = styled.div`
//   margin-top: 40px;
//   padding: 28px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
// `;

// const ScaleGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 12px;
//   margin-top: 16px;
// `;

// const ScaleItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   padding: 10px 14px;
//   background: ${({ theme }) => theme.surface};
//   border-radius: 10px;
//   border-left: 5px solid ${({ color }) => color};
//   font-size: 0.97rem;
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// const TeacherStudentReport = () => {
//   const { classId, studentId } = useParams();
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const { addToast } = useToast();
//   const reportRef = useRef(null);

//   const [studentName, setStudentName] = useState('Loading...');
//   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
//   const [subjectGrades, setSubjectGrades] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);

//   const [semesters, setSemesters] = useState([]);
//   const [semesterId, setSemesterId] = useState('');

//   // Load Semesters
//   useEffect(() => {
//     api.get('/grade-page/semesters')
//       .then(res => {
//         setSemesters(res.data || []);
//         if (res.data?.length > 0) setSemesterId(res.data[0].id);
//       })
//       .catch(() => addToast("Failed to load semesters", "error"));
//   }, [addToast]);

//   const getLetterGrade = (avg) => {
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

//   // Load Report Data
//   useEffect(() => {
//     if (!semesterId) return;

//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const [classRes, studentRes, reportRes] = await Promise.all([
//           api.get(`/api/classes/${classId}`),
//           api.get(`/api/students/${studentId}`),
//           api.get(`/grade-page/homeroom/${classId}/report/${studentId}`, {
//             params: { semesterId }
//           })
//         ]);

//         setClassInfo({
//           name: classRes.data.name || 'Unknown Class',
//           class_code: classRes.data.class_code || ''
//         });

//         const { first_name, last_name } = studentRes.data;
//         setStudentName(`${first_name || ''} ${last_name || ''}`.trim());

//         setSubjectGrades(reportRes.data.subjects || []);
//       } catch (err) {
//         console.error(err);
//         addToast("Failed to load student report", "error");
//         navigate(-1);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [classId, studentId, semesterId, navigate, addToast]);

//   const exportToPDF = async () => {
//     if (!reportRef.current) return;

//     setExporting(true);
//     try {
//       const canvas = await html2canvas(reportRef.current, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: theme.background
//       });

//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');
//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

//       pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
//       pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);

//       addToast("Report exported successfully", "success");
//     } catch (err) {
//       console.error(err);
//       addToast("Failed to export PDF", "error");
//     } finally {
//       setExporting(false);
//     }
//   };

//   if (loading) {
//     return <Page><p>Loading report...</p></Page>;
//   }

//   const overallAverage = subjectGrades.length
//     ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
//     : "0.0";

//   const overallGrade = getLetterGrade(parseFloat(overallAverage));

//   return (
//     <Page>
//       <Header>
//         <BackButton onClick={() => navigate(-1)}>
//           <FaArrowLeft /> Back
//         </BackButton>

//         <Title>
//           <FaUserGraduate color={theme.primary} />
//           Academic Report
//         </Title>

//         <ExportButton onClick={exportToPDF} disabled={exporting}>
//           {exporting ? (
//             <><FaSpinner className="animate-spin" /> Exporting...</>
//           ) : (
//             <><FaFilePdf /> Export PDF</>
//           )}
//         </ExportButton>
//       </Header>

//       {/* Semester Selector */}
//       <SemesterSelector>
//         <label>Semester:</label>
//         <select
//           value={semesterId}
//           onChange={(e) => setSemesterId(e.target.value)}
//         >
//           {semesters.map(s => (
//             <option key={s.id} value={s.id}>
//               {s.name}
//             </option>
//           ))}
//         </select>
//       </SemesterSelector>

//       {/* Report Content */}
//       <div ref={reportRef}>
//         <Card>
//           <StudentInfo>
//             <strong>Student:</strong> {studentName}<br />
//             <strong>Class:</strong> {classInfo.name} ({classInfo.class_code})<br />
//             <strong>Semester:</strong> {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
//             <strong>Generated:</strong> {new Date().toLocaleDateString('en-GB')}
//           </StudentInfo>

//           <ReportTableWrapper>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>Subject</th>
//                   <th>Midterm</th>
//                   <th>Project</th>
//                   <th>Classwork</th>
//                   <th>Homework</th>
//                   <th>Final Exam</th>
//                   <th>Average</th>
//                   <th>Grade</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {subjectGrades.map((sg, i) => (
//                   <tr key={i}>
//                     <td><strong>{sg.subject}</strong></td>
//                     <td>{sg.midterm}</td>
//                     <td>{sg.project}</td>
//                     <td>{sg.classwork}</td>
//                     <td>{sg.homework}</td>
//                     <td>{sg.finalExam}</td>
//                     <td><strong>{sg.average}%</strong></td>
//                     <td><strong>{sg.letterGrade || getLetterGrade(sg.average)}</strong></td>
//                   </tr>
//                 ))}

//                 <tr>
//                   <td colSpan="6"><strong>Overall Average</strong></td>
//                   <td><strong>{overallAverage}%</strong></td>
//                   <td><strong>{overallGrade}</strong></td>
//                 </tr>
//               </tbody>
//             </Table>
//           </ReportTableWrapper>

//           {/* <GradingScale>
//             <strong>Grading Scale:</strong><br />
//             A (90-100) • A- (85-89) • B+ (80-84) • B (75-79) • B- (70-74) • 
//             C+ (65-69) • C (60-64) • C- (55-59) • D (50-54) • F (Below 50)
//           </GradingScale> */}


//           <GradingScale>
//             <strong style={{ fontSize: '1.1rem' }}>Grading Scale</strong>

//             <ScaleGrid>
//               <ScaleItem color="#10b981">
//                 <strong>A</strong> (90 - 100) — <span>Excellent</span>
//               </ScaleItem>
//               <ScaleItem color="#10b981">
//                 <strong>A-</strong> (85 - 89) — <span>Excellent</span>
//               </ScaleItem>

//               <ScaleItem color="#22c55e">
//                 <strong>B+</strong> (80 - 84) — <span>Very Good</span>
//               </ScaleItem>
//               <ScaleItem color="#22c55e">
//                 <strong>B</strong> (75 - 79) — <span>Good</span>
//               </ScaleItem>
//               <ScaleItem color="#22c55e">
//                 <strong>B-</strong> (70 - 74) — <span>Good</span>
//               </ScaleItem>

//               <ScaleItem color="#eab308">
//                 <strong>C+</strong> (65 - 69) — <span>Satisfactory</span>
//               </ScaleItem>
//               <ScaleItem color="#eab308">
//                 <strong>C</strong> (60 - 64) — <span>Satisfactory</span>
//               </ScaleItem>
//               <ScaleItem color="#eab308">
//                 <strong>C-</strong> (55 - 59) — <span>Fair</span>
//               </ScaleItem>

//               <ScaleItem color="#f97316">
//                 <strong>D</strong> (50 - 54) — <span>Poor</span>
//               </ScaleItem>
//               <ScaleItem color="#ef4444">
//                 <strong>F</strong> (Below 50) — <span>Failing</span>
//               </ScaleItem>
//             </ScaleGrid>
//           </GradingScale>

//         </Card>
//       </div>
//     </Page>
//   );
// };

// export default TeacherStudentReport;




// // src/pages/Teacher/TeacherStudentReport.jsx
// import React, { useEffect, useState, useRef } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
// import api from "../../api/api.js";
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import { useToast } from '../../components/Global/Toast.jsx';

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px; }
//   @media (max-width: 480px) { padding: 16px; }
// `;

// const Header = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 16px;
//   margin-bottom: 32px;
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};
//   padding: 10px 18px;
//   border-radius: 999px;
//   font-weight: 600;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     transform: translateY(-1px);
//   }
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: linear-gradient(135deg, #e74c3c, #c0392b);
//   color: white;
//   border: none;
//   padding: 11px 22px;
//   border-radius: 999px;
//   font-weight: 700;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   box-shadow: 0 4px 14px rgba(231, 76, 60, 0.3);

//   &:hover:not(:disabled) {
//     transform: translateY(-2px);
//     box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
//   }

//   &:disabled {
//     opacity: 0.7;
//     cursor: not-allowed;
//   }
// `;

// const Title = styled.h1`
//   font-size: clamp(1.4rem, 4vw, 2rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;

//   @media (max-width: 600px) {
//     flex: 1 1 100%;
//     justify-content: center;
//     font-size: 1.2rem;
//   }
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   margin-bottom: 24px;

//   @media (max-width: 480px) {
//     padding: 16px;
//     border-radius: 16px;
//   }
// `;

// const StudentInfo = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
//   padding: 20px 24px;
//   margin-bottom: 28px;
//   font-size: 0.97rem;
//   line-height: 1.8;

//   @media (max-width: 480px) {
//     padding: 16px;
//     font-size: 0.9rem;
//   }
// `;

// const SemesterSelector = styled.div`
//   margin-bottom: 24px;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   flex-wrap: wrap;

//   label {
//     font-weight: 600;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'Sora', sans-serif;
//     font-size: 14px;
//   }

//   select {
//     padding: 10px 14px;
//     border-radius: 12px;
//     border: 1px solid ${({ theme }) => theme.border};
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.text};
//     font-size: 14px;
//     font-family: 'Sora', sans-serif;
//     min-width: 200px;
//     outline: none;
//     cursor: pointer;
//     transition: border-color 0.2s;

//     &:focus { border-color: ${({ theme }) => theme.primary}; }

//     @media (max-width: 480px) {
//       min-width: 0;
//       width: 100%;
//     }
//   }

//   @media (max-width: 480px) {
//     flex-direction: column;
//     align-items: flex-start;
//   }
// `;

// /* ── Table: compact + sticky subject column ── */
// const ReportTableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 16px;
//   border: 1px solid ${({ theme }) => theme.border};
//   -webkit-overflow-scrolling: touch;

//   /* Sticky first column shadow indicator */
//   &::before {
//     content: '';
//     position: absolute;
//     left: 0;
//     top: 0;
//     bottom: 0;
//     width: 4px;
//     pointer-events: none;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   min-width: 580px;
//   font-size: 13px;

//   th, td {
//     padding: 11px 10px;
//     text-align: center;
//     border-bottom: 1px solid ${({ theme }) => theme.border};
//     white-space: nowrap;
//   }

//   /* Sticky subject column */
//   th:first-child,
//   td:first-child {
//     position: sticky;
//     left: 0;
//     z-index: 2;
//     text-align: left;
//     min-width: 130px;
//     max-width: 160px;
//     white-space: normal;
//     word-break: break-word;
//   }

//   th {
//     background: ${({ theme }) => theme.primary};
//     color: white;
//     font-weight: 600;
//     font-size: 11.5px;
//     font-family: 'Sora', sans-serif;
//     text-transform: uppercase;
//     letter-spacing: 0.04em;
//   }

//   /* Keep sticky header cell styled */
//   th:first-child {
//     background: ${({ theme }) => theme.primary};
//     z-index: 3;
//   }

//   /* Sticky body cells */
//   td:first-child {
//     background: ${({ theme }) => theme.surface};
//     box-shadow: 2px 0 6px rgba(0,0,0,0.06);
//   }

//   tr:last-child td {
//     font-weight: 700;
//     background: ${({ theme }) => theme.backgroundAlt};
//   }

//   /* Override sticky for last row */
//   tr:last-child td:first-child {
//     background: ${({ theme }) => theme.backgroundAlt};
//   }

//   tr:not(:last-child):hover td {
//     background: ${({ theme }) => theme.backgroundAlt}88;
//   }

//   tr:not(:last-child):hover td:first-child {
//     background: ${({ theme }) => theme.backgroundAlt};
//   }

//   @media (max-width: 480px) {
//     font-size: 12px;

//     th, td {
//       padding: 9px 8px;
//     }

//     th:first-child,
//     td:first-child {
//       min-width: 110px;
//     }
//   }
// `;

// const GradingScale = styled.div`
//   margin-top: 32px;
//   padding: 24px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;

//   @media (max-width: 480px) {
//     padding: 16px;
//   }
// `;

// const ScaleGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//   gap: 10px;
//   margin-top: 14px;

//   @media (max-width: 480px) {
//     grid-template-columns: 1fr 1fr;
//     gap: 8px;
//   }
// `;

// const ScaleItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 9px 12px;
//   background: ${({ theme }) => theme.surface};
//   border-radius: 10px;
//   border-left: 4px solid ${({ color }) => color};
//   font-size: 0.88rem;

//   @media (max-width: 480px) {
//     font-size: 0.8rem;
//     padding: 7px 10px;
//     gap: 7px;
//   }
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// const TeacherStudentReport = () => {
//   const { classId, studentId } = useParams();
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const { addToast } = useToast();
//   const reportRef = useRef(null);

//   const [studentName, setStudentName] = useState('Loading...');
//   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
//   const [subjectGrades, setSubjectGrades] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);

//   const [semesters, setSemesters] = useState([]);
//   const [semesterId, setSemesterId] = useState('');

//   // Load Semesters
//   useEffect(() => {
//     api.get('/grade-page/semesters')
//       .then(res => {
//         setSemesters(res.data || []);
//         if (res.data?.length > 0) setSemesterId(res.data[0].id);
//       })
//       .catch(() => addToast("Failed to load semesters", "error"));
//   }, [addToast]);

//   const getLetterGrade = (avg) => {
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

//   // Load Report Data
//   useEffect(() => {
//     if (!semesterId) return;

//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const [classRes, studentRes, reportRes] = await Promise.all([
//           api.get(`/api/classes/${classId}`),
//           api.get(`/api/students/${studentId}`),
//           api.get(`/grade-page/homeroom/${classId}/report/${studentId}`, {
//             params: { semesterId }
//           })
//         ]);

//         setClassInfo({
//           name: classRes.data.name || 'Unknown Class',
//           class_code: classRes.data.class_code || ''
//         });

//         const { first_name, last_name } = studentRes.data;
//         setStudentName(`${first_name || ''} ${last_name || ''}`.trim());

//         setSubjectGrades(reportRes.data.subjects || []);
//       } catch (err) {
//         console.error(err);
//         addToast("Failed to load student report", "error");
//         navigate(-1);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [classId, studentId, semesterId, navigate, addToast]);

//   /* ── Improved PDF export (matches ParentStudentReport) ── */
//   const exportToPDF = async () => {
//     if (!reportRef.current) return;

//     setExporting(true);
//     const reportElement = reportRef.current;

//     // Save original inline styles
//     const originalWidth = reportElement.style.width;
//     const originalMaxWidth = reportElement.style.maxWidth;
//     const originalTransform = reportElement.style.transform;

//     try {
//       // Force desktop-width layout so the PDF looks clean
//       reportElement.style.width = '1200px';
//       reportElement.style.maxWidth = '1200px';
//       reportElement.style.transform = 'scale(1)';

//       // Allow browser to repaint
//       await new Promise(resolve => setTimeout(resolve, 300));

//       const canvas = await html2canvas(reportElement, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: theme.background,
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

//       // Multi-page support
//       if (imgHeight > pdfHeight - 20) {
//         let heightLeft = imgHeight;
//         const pageContentHeight = pdfHeight - 20;

//         pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
//         heightLeft -= pageContentHeight;

//         while (heightLeft > 0) {
//           const position = heightLeft - imgHeight + 10;
//           pdf.addPage();
//           pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
//           heightLeft -= pageContentHeight;
//         }
//       } else {
//         pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
//       }

//       pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);
//       addToast("Report exported successfully", "success");
//     } catch (err) {
//       console.error(err);
//       addToast("Failed to export PDF", "error");
//     } finally {
//       // Restore original styles
//       reportElement.style.width = originalWidth;
//       reportElement.style.maxWidth = originalMaxWidth;
//       reportElement.style.transform = originalTransform;

//       setExporting(false);
//     }
//   };

//   if (loading) {
//     return <Page><p>Loading report...</p></Page>;
//   }

//   const overallAverage = subjectGrades.length
//     ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
//     : "0.0";

//   const overallGrade = getLetterGrade(parseFloat(overallAverage));

//   return (
//     <Page>
//       <Header>
//         <BackButton onClick={() => navigate(-1)}>
//           <FaArrowLeft size={13} /> Back
//         </BackButton>

//         <Title>
//           <FaUserGraduate color={theme.primary} />
//           Academic Report
//         </Title>

//         <ExportButton onClick={exportToPDF} disabled={exporting}>
//           {exporting ? (
//             <><FaSpinner className="animate-spin" size={13} /> Exporting…</>
//           ) : (
//             <><FaFilePdf size={13} /> Export PDF</>
//           )}
//         </ExportButton>
//       </Header>

//       {/* Semester Selector */}
//       <SemesterSelector>
//         <label>Semester:</label>
//         <select
//           value={semesterId}
//           onChange={(e) => setSemesterId(e.target.value)}
//         >
//           {semesters.map(s => (
//             <option key={s.id} value={s.id}>
//               {s.name}
//             </option>
//           ))}
//         </select>
//       </SemesterSelector>

//       {/* Report Content */}
//       <div ref={reportRef}>
//         <Card>
//           <StudentInfo>
//             <strong>Student:</strong> {studentName}<br />
//             <strong>Class:</strong> {classInfo.name} ({classInfo.class_code})<br />
//             <strong>Semester:</strong> {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
//             <strong>Generated:</strong> {new Date().toLocaleDateString('en-GB')}
//           </StudentInfo>

//           <ReportTableWrapper>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>Subject</th>
//                   <th>Midterm</th>
//                   <th>Project</th>
//                   <th>Classwork</th>
//                   <th>Homework</th>
//                   <th>Final Exam</th>
//                   <th>Average</th>
//                   <th>Grade</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {subjectGrades.map((sg, i) => (
//                   <tr key={i}>
//                     <td><strong>{sg.subject}</strong></td>
//                     <td>{sg.midterm}</td>
//                     <td>{sg.project}</td>
//                     <td>{sg.classwork}</td>
//                     <td>{sg.homework}</td>
//                     <td>{sg.finalExam}</td>
//                     <td><strong>{sg.average}%</strong></td>
//                     <td><strong>{sg.letterGrade || getLetterGrade(sg.average)}</strong></td>
//                   </tr>
//                 ))}

//                 <tr>
//                   <td colSpan="6"><strong>Overall Average</strong></td>
//                   <td><strong>{overallAverage}%</strong></td>
//                   <td><strong>{overallGrade}</strong></td>
//                 </tr>
//               </tbody>
//             </Table>
//           </ReportTableWrapper>

//           <GradingScale>
//             <strong style={{ fontSize: '1rem' }}>Grading Scale</strong>
//             <ScaleGrid>
//               <ScaleItem color="#10b981"><strong>A</strong> (90–100) — Excellent</ScaleItem>
//               <ScaleItem color="#10b981"><strong>A-</strong> (85–89) — Excellent</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B+</strong> (80–84) — Very Good</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B</strong> (75–79) — Good</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B-</strong> (70–74) — Good</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C+</strong> (65–69) — Satisfactory</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C</strong> (60–64) — Satisfactory</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C-</strong> (55–59) — Fair</ScaleItem>
//               <ScaleItem color="#f97316"><strong>D</strong> (50–54) — Poor</ScaleItem>
//               <ScaleItem color="#ef4444"><strong>F</strong> (Below 50) — Failing</ScaleItem>
//             </ScaleGrid>
//           </GradingScale>
//         </Card>
//       </div>
//     </Page>
//   );
// };

// export default TeacherStudentReport;



// src/pages/Teacher/TeacherStudentReport.jsx
import React, { useEffect, useState, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
import api from "../../api/api.js";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useToast } from '../../components/Global/Toast.jsx';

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

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 10px 18px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  border: none;
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 14px rgba(231, 76, 60, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Title = styled.h1`
  font-size: clamp(1.4rem, 4vw, 2rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 600px) {
    flex: 1 1 100%;
    justify-content: center;
    font-size: 1.2rem;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  margin-bottom: 24px;

  @media (max-width: 480px) {
    padding: 16px;
    border-radius: 16px;
  }
`;

const StudentInfo = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px 24px;
  margin-bottom: 28px;
  font-size: 0.97rem;
  line-height: 1.8;

  @media (max-width: 480px) {
    padding: 16px;
    font-size: 0.9rem;
  }
`;

const SemesterSelector = styled.div`
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  label {
    font-weight: 600;
    color: ${({ theme }) => theme.muted};
    font-family: 'Sora', sans-serif;
    font-size: 14px;
  }

  select {
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.text};
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    min-width: 200px;
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s;

    &:focus { border-color: ${({ theme }) => theme.primary}; }

    @media (max-width: 480px) {
      min-width: 0;
      width: 100%;
    }
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

/* ── Table wrapper with proper scroll ── */
const ReportTableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  -webkit-overflow-scrolling: touch;
  position: relative;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  /* FIX: reduced min-width so overall row fits on smaller screens */
  min-width: 520px;
  font-size: 13px;
  table-layout: auto;

  th, td {
    padding: 11px 10px;
    text-align: center;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    white-space: nowrap;
  }

  /* Sticky subject column */
  th:first-child,
  td:first-child {
    position: sticky;
    left: 0;
    z-index: 2;
    text-align: left;
    min-width: 120px;
    max-width: 150px;
    white-space: normal;
    word-break: break-word;
  }

  th {
    background: ${({ theme }) => theme.primary};
    color: white;
    font-weight: 600;
    font-size: 11.5px;
    font-family: 'Sora', sans-serif;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  th:first-child {
    background: ${({ theme }) => theme.primary};
    z-index: 3;
  }

  td:first-child {
    background: ${({ theme }) => theme.surface};
    box-shadow: 2px 0 6px rgba(0,0,0,0.06);
  }

  /* Overall row — highlighted differently */
  tr.overall-row td {
    font-weight: 700;
    background: ${({ theme }) => theme.backgroundAlt};
    border-top: 2px solid ${({ theme }) => theme.border};
  }

  tr.overall-row td:first-child {
    background: ${({ theme }) => theme.backgroundAlt};
    box-shadow: 2px 0 6px rgba(0,0,0,0.06);
  }

  tr:not(.overall-row):hover td {
    background: ${({ theme }) => theme.backgroundAlt}88;
  }

  tr:not(.overall-row):hover td:first-child {
    background: ${({ theme }) => theme.backgroundAlt};
  }

  @media (max-width: 480px) {
    font-size: 12px;
    min-width: 460px;

    th, td {
      padding: 9px 7px;
    }

    th:first-child,
    td:first-child {
      min-width: 100px;
    }
  }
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

/* =========================================================
   MAIN COMPONENT
========================================================= */

const TeacherStudentReport = () => {
  const { classId, studentId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { addToast } = useToast();
  const reportRef = useRef(null);

  const [studentName, setStudentName] = useState('Loading...');
  const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
  const [subjectGrades, setSubjectGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const [semesters, setSemesters] = useState([]);
  const [semesterId, setSemesterId] = useState('');

  useEffect(() => {
    api.get('/grade-page/semesters')
      .then(res => {
        setSemesters(res.data || []);
        if (res.data?.length > 0) setSemesterId(res.data[0].id);
      })
      .catch(() => addToast("Failed to load semesters", "error"));
  }, [addToast]);

  const getLetterGrade = (avg) => {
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

  useEffect(() => {
    if (!semesterId) return;

    const fetchReport = async () => {
      try {
        setLoading(true);
        const [classRes, studentRes, reportRes] = await Promise.all([
          api.get(`/api/classes/${classId}`),
          api.get(`/api/students/${studentId}`),
          api.get(`/grade-page/homeroom/${classId}/report/${studentId}`, {
            params: { semesterId }
          })
        ]);

        setClassInfo({
          name: classRes.data.name || 'Unknown Class',
          class_code: classRes.data.class_code || ''
        });

        const { first_name, last_name } = studentRes.data;
        setStudentName(`${first_name || ''} ${last_name || ''}`.trim());

        setSubjectGrades(reportRes.data.subjects || []);
      } catch (err) {
        console.error(err);
        addToast("Failed to load student report", "error");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [classId, studentId, semesterId, navigate, addToast]);

  const exportToPDF = async () => {
    if (!reportRef.current) return;
    setExporting(true);
    const el = reportRef.current;
    const origWidth = el.style.width;
    const origMax = el.style.maxWidth;
    const origTransform = el.style.transform;

    try {
      el.style.width = '1200px';
      el.style.maxWidth = '1200px';
      el.style.transform = 'scale(1)';
      await new Promise(resolve => setTimeout(resolve, 300));

      const canvas = await html2canvas(el, {
        scale: 1.2,
        useCORS: true,
        backgroundColor: theme.background,
        windowWidth: 1200,
      });

      // const imgData = canvas.toDataURL('image/png');
      const imgData = canvas.toDataURL('image/jpeg', 0.75);

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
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
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 10, heightLeft - imgHeight + 10, imgWidth, imgHeight);
          heightLeft -= pageContentHeight;
        }
      } else {
        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      }

      pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);
      addToast("Report exported successfully", "success");
    } catch (err) {
      console.error(err);
      addToast("Failed to export PDF", "error");
    } finally {
      el.style.width = origWidth;
      el.style.maxWidth = origMax;
      el.style.transform = origTransform;
      setExporting(false);
    }
  };

  if (loading) {
    return <Page><p>Loading report...</p></Page>;
  }

  const overallAverage = subjectGrades.length
    ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
    : "0.0";

  const overallGrade = getLetterGrade(parseFloat(overallAverage));

  // Total columns = 8 (Subject, Midterm, Project, Classwork, Homework, Final Exam, Average, Grade)
  // Overall row: sticky "Overall Average" cell (col 1) + empty cols 2-6 (5 cols) + Average + Grade
  // FIX: colSpan must cover exactly columns 1–6 (Subject through Final Exam) = 6 columns
  // BUT because col 1 is the sticky <td>, we need colSpan on it to be 6, then 2 more cells.
  // The original had colSpan="6" which only reached col 6, leaving Average (col 7) and Grade (col 8)
  // unrendered because the total would be 6+1+1=8 — that's actually correct column-count wise.
  // The real bug: the sticky td:first-child with colSpan > 1 breaks on mobile because
  // the browser can't sticky a multi-span cell reliably. Fix: use a single label cell + empty
  // spacer cells so the sticky column stays as a single-cell td.

  return (
    <Page>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft size={13} /> Back
        </BackButton>

        <Title>
          <FaUserGraduate color={theme.primary} />
          Academic Report
        </Title>

        <ExportButton onClick={exportToPDF} disabled={exporting}>
          {exporting
            ? <><FaSpinner className="animate-spin" size={13} /> Exporting…</>
            : <><FaFilePdf size={13} /> Export PDF</>}
        </ExportButton>
      </Header>

      <SemesterSelector>
        <label>Semester:</label>
        <select value={semesterId} onChange={e => setSemesterId(e.target.value)}>
          {semesters.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </SemesterSelector>

      <div ref={reportRef}>
        <Card>
          <StudentInfo>
            <strong>Student:</strong> {studentName}<br />
            <strong>Class:</strong> {classInfo.name} ({classInfo.class_code})<br />
            <strong>Semester:</strong> {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
            <strong>Generated:</strong> {new Date().toLocaleDateString('en-GB')}
          </StudentInfo>

          <ReportTableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Midterm</th>
                  <th>Project</th>
                  <th>Classwork</th>
                  <th>Homework</th>
                  <th>Final Exam</th>
                  <th>Average</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjectGrades.map((sg, i) => (
                  <tr key={i}>
                    <td><strong>{sg.subject}</strong></td>
                    <td>{sg.midterm}</td>
                    <td>{sg.project}</td>
                    <td>{sg.classwork}</td>
                    <td>{sg.homework}</td>
                    <td>{sg.finalExam}</td>
                    <td><strong>{sg.average}%</strong></td>
                    <td><strong>{sg.letterGrade || getLetterGrade(sg.average)}</strong></td>
                  </tr>
                ))}

                {/*
                  FIX: Instead of one td with colSpan="6" (which breaks sticky + mobile rendering),
                  use individual cells — one sticky label cell + 4 empty spacer cells + the two
                  value cells. This guarantees the Average and Grade columns always render and align.
                */}
                <tr className="overall-row">
                  <td><strong>Overall Average</strong></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td><strong>{overallAverage}%</strong></td>
                  <td><strong>{overallGrade}</strong></td>
                </tr>
              </tbody>
            </Table>
          </ReportTableWrapper>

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

export default TeacherStudentReport;