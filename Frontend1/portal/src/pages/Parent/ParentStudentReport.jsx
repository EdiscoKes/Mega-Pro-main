// import React, { useEffect, useState, useRef } from 'react';
// import styled from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaStar, FaAward } from 'react-icons/fa';
// import api from "../../api/api";
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const PageContainer = styled.div`
//   padding: 32px 16px;
//   max-width: 1100px;
//   margin: 0 auto;
//   background: linear-gradient(135deg, #f0f7fa 0%, #e8f5e9 100%);
//   min-height: 100vh;
//   font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   flex-wrap: wrap;
//   gap: 16px;
//   margin-bottom: 32px;
// `;

// const BackButton = styled.button`
//   background: white;
//   border: 1px solid #ddd;
//   color: #2c3e50;
//   font-size: 1.1rem;
//   padding: 10px 16px;
//   border-radius: 50px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   transition: all 0.2s;

//   &:hover {
//     background: #e3f2fd;
//     border-color: #90caf9;
//     transform: translateY(-2px);
//   }
// `;

// const ExportButton = styled.button`
//   background: linear-gradient(90deg, #42a5f5, #1976d2);
//   color: white;
//   border: none;
//   padding: 12px 24px;
//   border-radius: 50px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   font-weight: 600;
//   box-shadow: 0 4px 12px rgba(66, 165, 245, 0.3);
//   transition: all 0.3s;

//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 8px 20px rgba(66, 165, 245, 0.4);
//   }

//   &:disabled {
//     background: #ccc;
//     cursor: not-allowed;
//     transform: none;
//     box-shadow: none;
//   }
// `;

// const Title = styled.h1`
//   font-size: 2.2rem;
//   color: #1a3c34;
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   flex: 1;
// `;

// const ReportCard = styled.div`
//   background: white;
//   border-radius: 20px;
//   padding: 32px;
//   box-shadow: 0 10px 40px rgba(0,0,0,0.08);
//   margin-bottom: 32px;
// `;

// const StudentHeader = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 24px;
//   margin-bottom: 32px;
//   padding: 24px;
//   background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
//   border-radius: 16px;

//   @media (max-width: 768px) {
//     flex-direction: column;
//     text-align: center;
//   }
// `;

// const Avatar = styled.div`
//   width: 90px;
//   height: 90px;
//   background: #a5d6a7;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: white;
//   font-size: 2.5rem;
//   box-shadow: 0 4px 15px rgba(165, 214, 167, 0.4);
// `;

// const StudentInfo = styled.div`
//   h2 {
//     margin: 0 0 8px 0;
//     font-size: 1.8rem;
//     color: #1b5e20;
//   }

//   p {
//     margin: 6px 0;
//     color: #424242;
//     font-size: 1.1rem;
//   }

//   .highlight {
//     color: #2e7d32;
//     font-weight: 600;
//   }
// `;

// const SummaryBanner = styled.div`
//   background: linear-gradient(90deg, #66bb6a, #43a047);
//   color: white;
//   padding: 24px;
//   border-radius: 16px;
//   margin: 32px 0;
//   text-align: center;
//   box-shadow: 0 6px 20px rgba(102, 187, 106, 0.3);
// `;

// const PerformanceBadge = styled.div`
//   font-size: 3.5rem;
//   font-weight: bold;
//   margin: 8px 0;
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 12px;
//   margin: 32px 0;
// `;

// const StyledTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   background: white;

//   th, td {
//     padding: 16px 12px;
//     text-align: center;
//     border-bottom: 1px solid #e0e0e0;
//   }

//   th {
//     background: #2e7d32;
//     color: white;
//     font-weight: 600;
//     font-size: 0.95rem;
//     text-transform: uppercase;
//     letter-spacing: 0.5px;
//   }

//   tr:nth-child(even) {
//     background: #f9fbe7;
//   }

//   tr:hover {
//     background: #e8f5e9;
//   }

//   .subject {
//     font-weight: 600;
//     text-align: left;
//     color: #1b5e20;
//   }

//   .grade {
//     font-size: 1.3rem;
//     font-weight: bold;
//   }
// `;

// const GradingScale = styled.div`
//   background: #f1f8e9;
//   padding: 24px;
//   border-radius: 16px;
//   margin-top: 32px;
//   border: 1px solid #c8e6c9;

//   h3 {
//     margin-top: 0;
//     color: #1b5e20;
//   }

//   table {
//     width: 100%;
//     margin-top: 16px;

//     td:first-child {
//       font-weight: bold;
//       width: 120px;
//       color: #2e7d32;
//     }
//   }
// `;

// const Message = styled.div`
//   margin-top: 32px;
//   padding: 20px;
//   background: #fffde7;
//   border-radius: 12px;
//   border-left: 5px solid #fbc02d;
//   font-style: italic;
//   color: #5d4037;
//   line-height: 1.6;
// `;

// const ParentStudentReport = () => {
//   const { classId, studentId } = useParams(); // For parents, classId might be optional
//   const navigate = useNavigate();
//   const reportRef = useRef(null);

//   const [studentName, setStudentName] = useState('Loading...');
//   const [className, setClassName] = useState('');
//   const [subjectGrades, setSubjectGrades] = useState([]);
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
//     if (avg >= 90) return "Outstanding performance! Your child is truly excelling.";
//     if (avg >= 80) return "Excellent work! Keep up this strong momentum.";
//     if (avg >= 70) return "Good effort — there's great potential here!";
//     if (avg >= 60) return "Steady progress — a little more focus will go a long way.";
//     return "Areas to improve — let's work together to help your child shine!";
//   };

//   useEffect(() => {
//     const fetchReport = async () => {
//       try {
//         setLoading(true);

//         // Parent-safe endpoints (adjust to your actual routes)
//         const [studentRes, reportRes] = await Promise.all([
//           api.get(`/api/parents/parent/student/${studentId}/profile`), // or /my-wards if you want list
//           api.get(`/api/parents/student/${studentId}/report`),   // new parent-safe report endpoint

//         ]);

//         const student = studentRes.data;
//         setStudentName(`${student.first_name || ''} ${student.last_name || ''}`.trim() || 'Your Ward');
//         setClassName(student.class_name || 'Class not assigned');

//         const { subjects } = reportRes.data;
//         if (!subjects || subjects.length === 0) {
//           alert("No grades have been recorded for this term yet.");
//           navigate('/parent/dashboard');
//           return; 
//         }

//         // Enhance with letter grades
//         const enhanced = subjects.map(s => ({
//           ...s,
//           letterGrade: getLetterGrade(parseFloat(s.average || 0))
//         }));

//         setSubjectGrades(enhanced);
//       } catch (err) {
//         console.error("Report fetch error:", err);
//         alert("Unable to load your child's report right now. Please try again later.");
//         navigate('/parent/dashboard');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [studentId, navigate]);

//   const exportToPDF = async () => {
//     if (!reportRef.current) return;
//     setExporting(true);

//     try {
//       const canvas = await html2canvas(reportRef.current, {
//         scale: 2,
//         useCORS: true,
//         logging: false,
//       });

//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF({
//         orientation: 'portrait',
//         unit: 'mm',
//         format: 'a4'
//       });

//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = pdf.internal.pageSize.getHeight();
//       const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
//       const imgX = (pdfWidth - canvas.width * ratio) / 2;
//       const imgY = 10;

//       pdf.addImage(imgData, 'PNG', imgX, imgY, canvas.width * ratio, canvas.height * ratio);
//       pdf.save(`Report_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`);
//     } catch (err) {
//       console.error('PDF export failed:', err);
//       alert('Could not generate PDF. Please try again.');
//     } finally {
//       setExporting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <PageContainer>
//         <div style={{ textAlign: 'center', padding: '100px 0' }}>
//           <div className="spinner" style={{
//             width: '60px', height: '60px', border: '6px solid #e0e0e0',
//             borderTop: '6px solid #66bb6a', borderRadius: '50%', animation: 'spin 1s linear infinite',
//             margin: '0 auto 20px'
//           }} />
//           <p style={{ color: '#555', fontSize: '1.2rem' }}>Loading your child's report...</p>
//         </div>
//       </PageContainer>
//     );
//   }

//   const overallAverage = subjectGrades.length > 0
//     ? (subjectGrades.reduce((sum, sg) => sum + parseFloat(sg.average || 0), 0) / subjectGrades.length).toFixed(1)
//     : '0.0';

//   const overallGrade = getLetterGrade(parseFloat(overallAverage));
//   const message = getPerformanceMessage(parseFloat(overallAverage));

//   return (
//     <PageContainer>
//       <Header>
//         <BackButton onClick={() => navigate('/parent/dashboard')}>
//           <FaArrowLeft /> Back to Dashboard
//         </BackButton>

//         <Title>
//           <FaUserGraduate /> Your Child's Report Card
//         </Title>

//         <ExportButton onClick={exportToPDF} disabled={exporting}>
//           <FaFilePdf /> {exporting ? 'Preparing...' : 'Download PDF'}
//         </ExportButton>
//       </Header>

//       <div ref={reportRef}>
//         <ReportCard>
//           <StudentHeader>
//             <Avatar>
//               <FaUserGraduate />
//             </Avatar>
//             <div>
//               <h2>{studentName}</h2>
//               <p><span className="highlight">Class:</span> {className}</p>
//               <p><span className="highlight">Date:</span> {new Date().toLocaleDateString('en-GB')}</p>
//             </div>
//           </StudentHeader>

//           <SummaryBanner>
//             <h3>Overall Performance</h3>
//             <PerformanceBadge>{overallAverage}%</PerformanceBadge>
//             <div style={{ fontSize: '2.2rem', margin: '8px 0' }}>{overallGrade}</div>
//             <div style={{ fontSize: '1.3rem', opacity: 0.9, marginTop: '12px' }}>
//               {overallGrade === 'A' || overallGrade === 'A-' ? <FaAward style={{ marginRight: 8 }} /> : null}
//               {message}
//             </div>
//           </SummaryBanner>

//           <TableWrapper>
//             <StyledTable>
//               <thead>
//                 <tr>
//                   <th>Subject</th>
//                   <th>Midterm</th>
//                   <th>Project</th>
//                   <th>Classwork</th>
//                   <th>Homework</th>
//                   <th>Final Exam</th>
//                   <th>Total</th>
//                   <th>Average</th>
//                   <th>Grade</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {subjectGrades.map((sg, i) => (
//                   <tr key={i}>
//                     <td className="subject">{sg.subject}</td>
//                     <td>{sg.midterm || '-'}</td>
//                     <td>{sg.project || '-'}</td>
//                     <td>{sg.classwork || '-'}</td>
//                     <td>{sg.homework || '-'}</td>
//                     <td>{sg.finalExam || '-'}</td>
//                     <td className="grade">{sg.total || '-'}</td>
//                     <td className="grade">{sg.average ? `${sg.average}%` : '-'}</td>
//                     <td className="grade" style={{
//                       color: sg.letterGrade?.startsWith('A') ? '#2e7d32' :
//                              sg.letterGrade?.startsWith('B') ? '#1976d2' :
//                              sg.letterGrade?.startsWith('C') ? '#f57c00' :
//                              sg.letterGrade === 'D' ? '#ef6c00' : '#d32f2f'
//                     }}>
//                       {sg.letterGrade || '-'}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </StyledTable>
//           </TableWrapper>

//           <GradingScale>
//             <h3>Grading Scale & Meaning</h3>
//             <table>
//               <tbody>
//                 <tr><td>A (90–100)</td><td>→ Outstanding / Excellent</td></tr>
//                 <tr><td>A- (85–89)</td><td>→ Very Good</td></tr>
//                 <tr><td>B+ (80–84)</td><td>→ Good</td></tr>
//                 <tr><td>B (75–79)</td><td>→ Good</td></tr>
//                 <tr><td>B- (70–74)</td><td>→ Fairly Good</td></tr>
//                 <tr><td>C+ (65–69)</td><td>→ Credit / Satisfactory</td></tr>
//                 <tr><td>C (60–64)</td><td>→ Credit / Average</td></tr>
//                 <tr><td>C- (55–59)</td><td>→ Pass</td></tr>
//                 <tr><td>D (50–54)</td><td>→ Marginal Pass</td></tr>
//                 <tr><td>F (50)</td><td>→ Needs Improvement</td></tr>
//               </tbody>
//             </table>
//           </GradingScale>

//           <Message>
//             <strong>A note from the school:</strong><br />
//             {message}<br /><br />
//             We are proud of {studentName}'s efforts and look forward to continued growth and success!
//           </Message>
//         </ReportCard>
//       </div>
//     </PageContainer>
//   );
// };

// export default ParentStudentReport;




import React, { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaUserGraduate,
  FaFilePdf,
  FaAward
} from 'react-icons/fa';

import api from "../../api/api";

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/* ────────────────────────────────────────────────
   Styled Components
──────────────────────────────────────────────── */

const PageContainer = styled.div`
  padding: 32px 16px;
  max-width: 1100px;
  margin: 0 auto;

  background: linear-gradient(
    135deg,
    #f0f7fa 0%,
    #e8f5e9 100%
  );

  min-height: 100vh;

  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;

  gap: 16px;

  margin-bottom: 32px;
`;

const BackButton = styled.button`
  background: white;

  border: 1px solid #ddd;

  color: #2c3e50;

  font-size: 1.05rem;

  padding: 10px 16px;

  border-radius: 50px;

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 10px;

  transition: all 0.2s;

  &:hover {
    background: #e3f2fd;
    border-color: #90caf9;
    transform: translateY(-2px);
  }
`;

const ExportButton = styled.button`
  background: linear-gradient(
    90deg,
    #42a5f5,
    #1976d2
  );

  color: white;

  border: none;

  padding: 12px 24px;

  border-radius: 50px;

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 10px;

  font-weight: 600;

  transition: all 0.3s;

  &:hover {
    transform: translateY(-3px);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const Title = styled.h1`
  font-size: 2rem;

  color: #1a3c34;

  margin: 0;

  display: flex;
  align-items: center;
  gap: 12px;

  flex: 1;
`;

const SemesterCard = styled.div`
  background: white;

  padding: 20px;

  border-radius: 16px;

  margin-bottom: 24px;

  box-shadow: 0 4px 14px rgba(0,0,0,0.05);
`;

const Label = styled.label`
  display: block;

  margin-bottom: 10px;

  font-weight: 600;

  color: #2e7d32;
`;

const Select = styled.select`
  width: 100%;

  padding: 14px;

  border-radius: 12px;

  border: 1px solid #ccc;

  font-size: 1rem;

  outline: none;

  &:focus {
    border-color: #43a047;
  }
`;

const ReportCard = styled.div`
  background: white;

  border-radius: 20px;

  padding: 32px;

  box-shadow: 0 10px 40px rgba(0,0,0,0.08);

  margin-bottom: 32px;
`;

const StudentHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  margin-bottom: 32px;

  padding: 24px;

  background: linear-gradient(
    135deg,
    #e8f5e9 0%,
    #f1f8e9 100%
  );

  border-radius: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Avatar = styled.div`
  width: 90px;
  height: 90px;

  background: #a5d6a7;

  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;

  font-size: 2.5rem;
`;

const StudentInfo = styled.div`
  h2 {
    margin: 0 0 8px 0;
    font-size: 1.8rem;
    color: #1b5e20;
  }

  p {
    margin: 6px 0;
    color: #424242;
    font-size: 1.05rem;
  }

  .highlight {
    color: #2e7d32;
    font-weight: 600;
  }
`;

const SummaryBanner = styled.div`
  background: linear-gradient(
    90deg,
    #66bb6a,
    #43a047
  );

  color: white;

  padding: 24px;

  border-radius: 16px;

  margin: 32px 0;

  text-align: center;
`;

const PerformanceBadge = styled.div`
  font-size: 3.5rem;
  font-weight: bold;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 12px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    padding: 16px 12px;
    text-align: center;
    border-bottom: 1px solid #e0e0e0;
  }

  th {
    background: #2e7d32;
    color: white;
  }

  tr:nth-child(even) {
    background: #f9fbe7;
  }

  tr:hover {
    background: #e8f5e9;
  }

  .subject {
    font-weight: 600;
    text-align: left;
    color: #1b5e20;
  }

  .grade {
    font-weight: bold;
    font-size: 1.1rem;
  }
`;

const Message = styled.div`
  margin-top: 32px;

  padding: 20px;

  background: #fffde7;

  border-radius: 12px;

  border-left: 5px solid #fbc02d;

  line-height: 1.7;
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: 100px 20px;
`;

const EmptyContainer = styled.div`
  text-align: center;

  padding: 60px 20px;

  font-size: 1.1rem;

  color: #666;
`;

/* ────────────────────────────────────────────────
   COMPONENT
──────────────────────────────────────────────── */

const ParentStudentReport = () => {

  const { studentId } = useParams();

  const navigate = useNavigate();

  const reportRef = useRef(null);

  const [studentName, setStudentName] = useState('Loading...');
  const [className, setClassName] = useState('');

  const [subjectGrades, setSubjectGrades] = useState([]);

  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState('');

  const [loading, setLoading] = useState(true);

  const [exporting, setExporting] = useState(false);

  /* ────────────────────────────────────────────────
     HELPERS
  ──────────────────────────────────────────────── */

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

    if (avg >= 90)
      return "Outstanding performance!";

    if (avg >= 80)
      return "Excellent work!";

    if (avg >= 70)
      return "Good effort and steady progress.";

    if (avg >= 60)
      return "Fair performance with room for improvement.";

    return "Needs improvement.";
  };

 /* ────────────────────────────────────────────────
   FETCH SEMESTERS
──────────────────────────────────────────────── */

useEffect(() => {

  const fetchSemesters = async () => {

    try {

      setLoading(true);

      const res = await api.get(
        "/grade-page/semesters"
      );

      // console.log(
      //   "SEMESTERS:",
      //   res.data
      // );

      const semesterData =
        res.data || [];

      setSemesters(semesterData);

      // SET FIRST SEMESTER AUTOMATICALLY
      if (semesterData.length > 0) {

        setSelectedSemester(
          String(semesterData[0].id)
        );

      } else {

        setLoading(false);

      }

    } catch (err) {

      console.error(
        "Semester fetch failed:",
        err
      );

      setLoading(false);

    }
  };

  fetchSemesters();

}, []);


/* ────────────────────────────────────────────────
   FETCH REPORT WHEN SEMESTER CHANGES
──────────────────────────────────────────────── */

useEffect(() => {

  // VERY IMPORTANT
  if (
    !studentId ||
    !selectedSemester
  ) {
    return;
  }

  const fetchReport = async () => {

    try {

      setLoading(true);

      // CLEAR OLD DATA FIRST
      setSubjectGrades([]);

      // console.log(
      //   "Fetching report for semester:",
      //   selectedSemester
      // );

      const [studentRes, reportRes] =
        await Promise.all([

          api.get(
            `/api/parents/parent/student/${studentId}/profile`
          ),

          api.get(
            `/api/parents/student/${studentId}/report`,
            {
              params: {
                semesterId:
                  selectedSemester
              }
            }
          )

        ]);

      // console.log(
      //   "REPORT RESPONSE:",
      //   reportRes.data
      // );

      const student =
        studentRes.data;

      setStudentName(
        `${student.first_name || ''} ${student.last_name || ''}`.trim()
      );

      setClassName(
        student.class_name ||
        'Class not assigned'
      );

      // GET SUBJECTS
      const subjects =
        reportRes.data?.subjects || [];

      // console.log(
      //   "SUBJECTS:",
      //   subjects
      // );

      // ENHANCE DATA
      const enhanced =
        subjects.map((s) => ({

          ...s,

          letterGrade:
            getLetterGrade(
              parseFloat(
                s.average || 0
              )
            )

        }));

      // UPDATE STATE
      setSubjectGrades(
        enhanced
      );

    } catch (err) {

      console.error(
        "Report fetch failed:",
        err
      );

      setSubjectGrades([]);

    } finally {

      setLoading(false);

    }
  };

  fetchReport();

}, [studentId, selectedSemester]);


/* ────────────────────────────────────────────────
   PDF EXPORT
──────────────────────────────────────────────── */

const exportToPDF = async () => {

  if (!reportRef.current) return;

  setExporting(true);

  try {

    const canvas =
      await html2canvas(
        reportRef.current,
        {
          scale: 2,
          useCORS: true
        }
      );

    const imgData =
      canvas.toDataURL(
        'image/png'
      );

    const pdf =
      new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      pdf.internal.pageSize.getHeight();

    const ratio = Math.min(
      pdfWidth / canvas.width,
      pdfHeight / canvas.height
    );

    const imgX =
      (pdfWidth -
        canvas.width * ratio) / 2;

    pdf.addImage(
      imgData,
      'PNG',
      imgX,
      10,
      canvas.width * ratio,
      canvas.height * ratio
    );

    pdf.save(
      `${studentName.replace(/\s+/g, '_')}_Report.pdf`
    );

  } catch (err) {

    console.error(
      "PDF export failed:",
      err
    );

    alert(
      "Failed to export PDF"
    );

  } finally {

    setExporting(false);

  }
};


/* ────────────────────────────────────────────────
   LOADING
──────────────────────────────────────────────── */

if (loading) {

  return (

    <LoadingContainer>

      <h2>
        Loading report...
      </h2>

    </LoadingContainer>

  );
}

  /* ────────────────────────────────────────────────
     CALCULATIONS
  ──────────────────────────────────────────────── */

  const overallAverage =
    subjectGrades.length > 0
      ? (
          subjectGrades.reduce(
            (sum, s) =>
              sum +
              parseFloat(s.average || 0),
            0
          ) / subjectGrades.length
        ).toFixed(1)
      : '0.0';

  const overallGrade =
    getLetterGrade(
      parseFloat(overallAverage)
    );

  const message =
    getPerformanceMessage(
      parseFloat(overallAverage)
    );

  const selectedSemesterName =
    semesters.find(
      (s) =>
        String(s.id) ===
        String(selectedSemester)
    )?.name || '';

  return (
    <PageContainer>

      <Header>

        <BackButton
          onClick={() =>
            navigate('/parent/dashboard')
          }
        >
          <FaArrowLeft />
          Back
        </BackButton>

        <Title>
          <FaUserGraduate />
          Student Report
        </Title>

        <ExportButton
          onClick={exportToPDF}
          disabled={exporting}
        >
          <FaFilePdf />

          {exporting
            ? 'Preparing...'
            : 'Download PDF'}
        </ExportButton>

      </Header>

      {/* SEMESTER SELECT */}

      <SemesterCard>

        <Label>
          Select Semester
        </Label>

        <Select
          value={selectedSemester}
          onChange={(e) =>
            setSelectedSemester(
              e.target.value
            )
          }
        >

          {semesters.map((semester) => (

            <option
              key={semester.id}
              value={semester.id}
            >
              {semester.name}
            </option>

          ))}

        </Select>

      </SemesterCard>

      <div ref={reportRef}>

        <ReportCard>

          <StudentHeader>

            <Avatar>
              <FaUserGraduate />
            </Avatar>

            <StudentInfo>

              <h2>{studentName}</h2>

              <p>
                <span className="highlight">
                  Class:
                </span>{' '}
                {className}
              </p>

              <p>
                <span className="highlight">
                  Semester:
                </span>{' '}
                {selectedSemesterName}
              </p>

              <p>
                <span className="highlight">
                  Date:
                </span>{' '}
                {new Date().toLocaleDateString(
                  'en-GB'
                )}
              </p>

            </StudentInfo>

          </StudentHeader>

          {subjectGrades.length === 0 ? (

            <EmptyContainer>
              No grades found for this semester.
            </EmptyContainer>

          ) : (

            <>
              <SummaryBanner>

                <h3>
                  Overall Performance
                </h3>

                <PerformanceBadge>
                  {overallAverage}%
                </PerformanceBadge>

                <div
                  style={{
                    fontSize: '2rem',
                    marginTop: '10px'
                  }}
                >
                  {overallGrade}
                </div>

                <div
                  style={{
                    marginTop: '12px'
                  }}
                >
                  {overallGrade === 'A' ||
                  overallGrade === 'A-' ? (
                    <FaAward />
                  ) : null}

                  {' '}
                  {message}
                </div>

              </SummaryBanner>

              <TableWrapper>

                <StyledTable>

                  <thead>

                    <tr>
                      <th>Subject</th>
                      <th>Midterm</th>
                      <th>Project</th>
                      <th>Classwork</th>
                      <th>Homework</th>
                      <th>Final Exam</th>
                      <th>Total</th>
                      <th>Average</th>
                      <th>Grade</th>
                    </tr>

                  </thead>

                  <tbody>

                    {subjectGrades.map(
                      (sg, index) => (

                        <tr key={index}>

                          <td className="subject">
                            {sg.subject}
                          </td>

                          <td>{sg.midterm}</td>

                          <td>{sg.project}</td>

                          <td>{sg.classwork}</td>

                          <td>{sg.homework}</td>

                          <td>{sg.finalExam}</td>

                          <td className="grade">
                            {sg.total}
                          </td>

                          <td className="grade">
                            {sg.average}%
                          </td>

                          <td
                            className="grade"
                          >
                            {sg.letterGrade}
                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </StyledTable>

              </TableWrapper>

              <Message>

                <strong>
                  School Remark:
                </strong>

                <br /><br />

                {message}

              </Message>
            </>

          )}

        </ReportCard>

      </div>

    </PageContainer>
  );
};

export default ParentStudentReport;