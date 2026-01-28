
// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import { FaArrowLeft, FaUserGraduate } from 'react-icons/fa';
// import api from "../../api/api";

// // Styled Components
// const PageContainer = styled.div`
//   padding: 40px;
//   max-width: 1200px;
//   margin: 0 auto;
//   background: #f8f9fa;
//   min-height: 100vh;
// `;

// const Header = styled.div`
//   margin-bottom: 40px;
//   display: flex;
//   align-items: center;
//   gap: 20px;
// `;

// const BackButton = styled.button`
//   background: none;
//   border: none;
//   color: #e67e72;
//   font-size: 1.3rem;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 10px;
//   border-radius: 8px;
//   transition: background 0.2s;

//   &:hover {
//     background: #fff3e0;
//   }
// `;

// const Title = styled.h1`
//   font-size: 2.4rem;
//   color: #2c3e50;
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const ReportCard = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 30px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.1);
// `;

// const StudentInfo = styled.div`
//   margin-bottom: 30px;
//   padding: 20px;
//   background: #e8f5e8;
//   border-radius: 12px;
//   font-size: 1.2rem;
//   color: #2c3e50;
// `;

// const ReportTableWrapper = styled.div`
//   overflow-x: auto;
//   margin: 30px 0;
//   border-radius: 12px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// `;

// const GradingScale = styled.div`
//   margin-top: 40px;
//   padding: 20px;
//   background: #f0f8ff;
//   border-radius: 12px;
//   font-size: 1rem;
//   color: #34495e;
// `;

// // Table cell styles
// const thStyle = {
//   padding: '16px 14px',
//   textAlign: 'center',
//   background: '#2c3e50',
//   color: 'white',
//   fontWeight: '600'
// };

// const tdStyle = {
//   padding: '16px 14px',
//   textAlign: 'center',
//   color: '#34495e'
// };

// const tdStyleBold = {
//   ...tdStyle,
//   fontWeight: 'bold',
//   color: '#2c3e50'
// };

// const TeacherStudentReport = () => {
//   const { classId, studentId } = useParams();
//   const navigate = useNavigate();

//   const [studentName, setStudentName] = useState('Loading...');
//   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
//   const [subjectGrades, setSubjectGrades] = useState([]);
//   const [loading, setLoading] = useState(true);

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

//   useEffect(() => {
//     const fetchReport = async () => {
//       try {
//         // Parallel requests - much better performance
//         const [classRes, studentRes, reportRes] = await Promise.all([
//           api.get(`/api/classes/${classId}`),
//           api.get(`/api/students/${studentId}`),
//           api.get(`/grade-page/homeroom/${classId}/report/${studentId}`),
//         ]);

//         // Class information
//         setClassInfo({
//           name: classRes.data.name || 'Unknown Class',
//           class_code: classRes.data.class_code || ''
//         });

//         // Student name - this is the most reliable way
//         const { first_name, last_name } = studentRes.data;
//         setStudentName(`${first_name || ''} ${last_name || ''}`.trim() || 'Unknown Student');

//         // Grades
//         const { subjects } = reportRes.data;

//         if (!subjects || subjects.length === 0) {
//           alert("No grades recorded for this student yet.");
//           navigate(-1);
//           return;
//         }

//         setSubjectGrades(subjects);

//       } catch (err) {
//         console.error("Error loading report:", err);
//         alert("Failed to load student report. Please try again.");
//         navigate(-1);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReport();
//   }, [classId, studentId, navigate]);

//   if (loading) {
//     return (
//       <PageContainer>
//         <p>Loading student report...</p>
//       </PageContainer>
//     );
//   }

//   const overallAverage = subjectGrades.length > 0
//     ? (subjectGrades.reduce((sum, sg) => sum + parseFloat(sg.average || 0), 0) / subjectGrades.length).toFixed(1)
//     : '0.0';

//   const overallGrade = getLetterGrade(parseFloat(overallAverage));

//   return (
//     <PageContainer>
//       <Header>
//         <BackButton onClick={() => navigate(-1)}>
//           <FaArrowLeft /> Back
//         </BackButton>
//         <Title>
//           <FaUserGraduate /> Academic Report
//         </Title>
//       </Header>

//       <ReportCard>
//         <StudentInfo>
//           <strong>Student:</strong> {studentName}<br />
//           <strong>Class:</strong> {classInfo.name} {classInfo.class_code && `(${classInfo.class_code})`}
//         </StudentInfo>

//         <ReportTableWrapper>
//           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//             <thead>
//               <tr>
//                 <th style={thStyle}>Subject</th>
//                 <th style={thStyle}>Midterm</th>
//                 <th style={thStyle}>Project</th>
//                 <th style={thStyle}>Classwork</th>
//                 <th style={thStyle}>Homework</th>
//                 <th style={thStyle}>Final Exam</th>
//                 <th style={thStyle}>Total</th>
//                 <th style={thStyle}>Average</th>
//                 <th style={thStyle}>Grade</th>
//               </tr>
//             </thead>
//             <tbody>
//               {subjectGrades.map((sg, i) => (
//                 <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : 'white' }}>
//                   <td style={tdStyleBold}>{sg.subject}</td>
//                   <td style={tdStyle}>{sg.midterm || '-'}</td>
//                   <td style={tdStyle}>{sg.project || '-'}</td>
//                   <td style={tdStyle}>{sg.classwork || '-'}</td>
//                   <td style={tdStyle}>{sg.homework || '-'}</td>
//                   <td style={tdStyle}>{sg.finalExam || '-'}</td>
//                   <td style={tdStyleBold}>{sg.total || '-'}</td>
//                   <td style={tdStyleBold}>{sg.average ? `${sg.average}%` : '-'}</td>
//                   <td style={{
//                     ...tdStyleBold,
//                     fontSize: '1.3rem',
//                     color: sg.letterGrade?.startsWith('A') ? '#27ae60' :
//                            sg.letterGrade?.startsWith('B') ? '#3498db' :
//                            sg.letterGrade?.startsWith('C') ? '#f39c12' :
//                            sg.letterGrade === 'D' ? '#e67e22' : '#e74c3c'
//                   }}>
//                     {sg.letterGrade || '-'}
//                   </td>
//                 </tr>
//               ))}

//               <tr style={{ background: '#e8f5e8', fontWeight: 'bold' }}>
//                 <td style={{ ...thStyle, background: '#27ae60', color: 'white' }}>
//                   Overall Performance
//                 </td>
//                 <td colSpan="6" style={{ textAlign: 'center', padding: '16px' }}></td>
//                 <td style={tdStyleBold}>{overallAverage}%</td>
//                 <td style={{
//                   ...tdStyleBold,
//                   fontSize: '1.5rem',
//                   color: '#27ae60'
//                 }}>
//                   {overallGrade}
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </ReportTableWrapper>

//         <GradingScale>
//           <strong>Grading Scale:</strong><br />
//           A (90–100) • A- (85–89) • B+ (80–84) • B (75–79) • B- (70–74)<br />
//           C+ (65–69) • C (60–64) • C- (55–59) • D (50–54) • F (&lt;50)
//         </GradingScale>
//       </ReportCard>
//     </PageContainer>
//   );
// };

// export default TeacherStudentReport;






import React, { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUserGraduate, FaFilePdf } from 'react-icons/fa';
import api from "../../api/api";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Styled Components - ALL defined properly
const PageContainer = styled.div`
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
  background: #f8f9fa;
  min-height: 100vh;
`;

const Header = styled.div`
  margin-bottom: 40px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: #e67e72;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 8px;
  transition: background 0.2s;

  &:hover {
    background: #fff3e0;
  }
`;

const ExportButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  transition: all 0.2s;

  &:hover {
    background: #c0392b;
    transform: translateY(-2px);
  }

  &:disabled {
    background: #95a5a6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Title = styled.h1`
  font-size: 2.4rem;
  color: #2c3e50;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
`;

const ReportCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.1);
`;

const StudentInfo = styled.div`
  margin-bottom: 30px;
  padding: 20px;
  background: #e8f5e8;
  border-radius: 12px;
  font-size: 1.2rem;
  color: #2c3e50;
`;

const ReportTableWrapper = styled.div`
  overflow-x: auto;
  margin: 30px 0;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
`;

const GradingScale = styled.div`
  margin-top: 40px;
  padding: 20px;
  background: #f0f8ff;
  border-radius: 12px;
  font-size: 1rem;
  color: #34495e;
`;

// Table cell styles
const thStyle = {
  padding: '16px 14px',
  textAlign: 'center',
  background: '#2c3e50',
  color: 'white',
  fontWeight: '600'
};

const tdStyle = {
  padding: '16px 14px',
  textAlign: 'center',
  color: '#34495e'
};

const tdStyleBold = {
  ...tdStyle,
  fontWeight: 'bold',
  color: '#2c3e50'
};

const TeacherStudentReport = () => {
  const { classId, studentId } = useParams();
  const navigate = useNavigate();
  const reportRef = useRef(null);

  const [studentName, setStudentName] = useState('Loading...');
  const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
  const [subjectGrades, setSubjectGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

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
    const fetchReport = async () => {
      try {
        const [classRes, studentRes, reportRes] = await Promise.all([
          api.get(`/api/classes/${classId}`),
          api.get(`/api/students/${studentId}`),
          api.get(`/grade-page/homeroom/${classId}/report/${studentId}`),
        ]);

        setClassInfo({
          name: classRes.data.name || 'Unknown Class',
          class_code: classRes.data.class_code || ''
        });

        const { first_name, last_name } = studentRes.data;
        setStudentName(`${first_name || ''} ${last_name || ''}`.trim() || 'Unknown Student');

        const { subjects } = reportRes.data;
        if (!subjects || subjects.length === 0) {
          alert("No grades recorded for this student yet.");
          navigate(-1);
          return;
        }

        setSubjectGrades(subjects);
      } catch (err) {
        console.error("Error loading report:", err);
        alert("Failed to load student report. Please try again.");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [classId, studentId, navigate]);

  const exportToPDF = async () => {
    if (!reportRef.current) return;

    setExporting(true);
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`Academic_Report_${studentName.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <PageContainer>
        <p>Loading student report...</p>
      </PageContainer>
    );
  }

  const overallAverage = subjectGrades.length > 0
    ? (subjectGrades.reduce((sum, sg) => sum + parseFloat(sg.average || 0), 0) / subjectGrades.length).toFixed(1)
    : '0.0';

  const overallGrade = getLetterGrade(parseFloat(overallAverage));

  return (
    <PageContainer>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </BackButton>
        <Title>
          <FaUserGraduate /> Academic Report
        </Title>
        <ExportButton 
          onClick={exportToPDF} 
          disabled={exporting}
        >
          <FaFilePdf /> 
          {exporting ? 'Exporting...' : 'Export as PDF'}
        </ExportButton>
      </Header>

      {/* This div will be captured for PDF */}
      <div ref={reportRef}>
        <ReportCard>
          <StudentInfo>
            <strong>Student:</strong> {studentName}<br />
            <strong>Class:</strong> {classInfo.name} {classInfo.class_code && `(${classInfo.class_code})`}<br />
            <strong>Date:</strong> {new Date().toLocaleDateString('en-GB')}
          </StudentInfo>

          <ReportTableWrapper>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={thStyle}>Subject</th>
                  <th style={thStyle}>Midterm</th>
                  <th style={thStyle}>Project</th>
                  <th style={thStyle}>Classwork</th>
                  <th style={thStyle}>Homework</th>
                  <th style={thStyle}>Final Exam</th>
                  <th style={thStyle}>Total</th>
                  <th style={thStyle}>Average</th>
                  <th style={thStyle}>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjectGrades.map((sg, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : 'white' }}>
                    <td style={tdStyleBold}>{sg.subject}</td>
                    <td style={tdStyle}>{sg.midterm || '-'}</td>
                    <td style={tdStyle}>{sg.project || '-'}</td>
                    <td style={tdStyle}>{sg.classwork || '-'}</td>
                    <td style={tdStyle}>{sg.homework || '-'}</td>
                    <td style={tdStyle}>{sg.finalExam || '-'}</td>
                    <td style={tdStyleBold}>{sg.total || '-'}</td>
                    <td style={tdStyleBold}>{sg.average ? `${sg.average}%` : '-'}</td>
                    <td style={{
                      ...tdStyleBold,
                      fontSize: '1.3rem',
                      color: sg.letterGrade?.startsWith('A') ? '#27ae60' :
                             sg.letterGrade?.startsWith('B') ? '#3498db' :
                             sg.letterGrade?.startsWith('C') ? '#f39c12' :
                             sg.letterGrade === 'D' ? '#e67e22' : '#e74c3c'
                    }}>
                      {sg.letterGrade || '-'}
                    </td>
                  </tr>
                ))}

                <tr style={{ background: '#e8f5e8', fontWeight: 'bold' }}>
                  <td style={{ ...thStyle, background: '#27ae60', color: 'white' }}>
                    Overall Performance
                  </td>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '16px' }}></td>
                  <td style={tdStyleBold}>{overallAverage}%</td>
                  <td style={{
                    ...tdStyleBold,
                    fontSize: '1.5rem',
                    color: '#27ae60'
                  }}>
                    {overallGrade}
                  </td>
                </tr>
              </tbody>
            </table>
          </ReportTableWrapper>

        
            {/* <strong>Grading Scale:</strong><br />
            A (90–100) • A- (85–89) • B+ (80–84) • B (75–79) • B- (70–74)<br />
            C+ (65–69) • C (60–64) • C- (55–59) • D (50–54) • F (&lt;50) */}
        <GradingScale>
  <strong>Grading Scale & Description</strong><br /><br />
  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
    <tbody>
      <tr><td><strong>A</strong> (90–100)</td><td>→ Distinction / Excellent</td></tr>
      <tr><td><strong>A-</strong> (85–89)</td><td>→ Very Good</td></tr>
      <tr><td><strong>B+</strong> (80–84)</td><td>→ Good</td></tr>
      <tr><td><strong>B</strong> (75–79)</td><td>→ Good</td></tr>
      <tr><td><strong>B-</strong> (70–74)</td><td>→ Fairly Good</td></tr>
      <tr><td><strong>C+</strong> (65–69)</td><td>→ Credit / Satisfactory</td></tr>
      <tr><td><strong>C</strong> (60–64)</td><td>→ Credit / Average</td></tr>
      <tr><td><strong>C-</strong> (55–59)</td><td>→ Pass</td></tr>
      <tr><td><strong>D</strong> (50–54)</td><td>→ Marginal Pass</td></tr>
      <tr><td><strong>F</strong> (&lt;50)</td><td>→ Fail</td></tr>
    </tbody>
  </table>
</GradingScale>
          
        </ReportCard>
      </div>
    </PageContainer>
  );
};

export default TeacherStudentReport;