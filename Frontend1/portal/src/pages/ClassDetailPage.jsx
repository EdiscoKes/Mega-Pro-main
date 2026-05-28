

// src/pages/Teacher/TeacherStudentReport.jsx
import React, { useEffect, useState, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
import api from "../api/api.js";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useToast } from '../components/Global/Toast.jsx';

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
  margin-bottom: 24px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateX(-3px);
  }

  @media (max-width: 480px) {
    padding: 9px 14px;
    font-size: 13.5px;
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  border: none;
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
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

  @media (max-width: 480px) {
    padding: 9px 16px;
    font-size: 13.5px;
  }
`;

const Title = styled.h1`
  font-size: clamp(1.5rem, 5vw, 2.3rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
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
    padding: 20px 16px;
    border-radius: 16px;
  }
`;

const StudentInfo = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
  line-height: 1.75;
  font-size: 15px;

  @media (max-width: 480px) {
    padding: 16px;
    font-size: 14px;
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
    white-space: nowrap;
  }

  select {
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.text};
    font-size: 15px;
    min-width: 220px;
    flex: 1;
    max-width: 340px;
  }
`;

const ReportTableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  margin-bottom: 24px;
`;

const Table = styled.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;

  th, td {
    padding: 16px 12px;
    text-align: center;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    font-size: 14.5px;
  }

  th {
    background: ${({ theme }) => theme.primary};
    color: white;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  tr:last-child td {
    font-weight: 700;
    background: ${({ theme }) => theme.backgroundAlt};
  }

  @media (max-width: 480px) {
    th, td {
      padding: 12px 8px;
      font-size: 13px;
    }
  }
`;

const GradingScale = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 24px;

  @media (max-width: 480px) {
    padding: 18px;
  }
`;

const ScaleTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

const ScaleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const ScaleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.surface};
  border-radius: 12px;
  border-left: 5px solid ${({ color }) => color};
  font-size: 14.5px;
  font-weight: 500;

  @media (max-width: 480px) {
    padding: 11px 14px;
    font-size: 14px;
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

  // Fetch Semesters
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

  // Fetch Report Data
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
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: theme.background
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth - 20, pdfHeight);
      pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);
      addToast("Report exported successfully", "success");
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
        <p style={{ textAlign: 'center', padding: '60px 20px' }}>Loading student report...</p>
      </Page>
    );
  }

  const overallAverage = subjectGrades.length
    ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
    : "0.0";

  const overallGrade = getLetterGrade(parseFloat(overallAverage));

  return (
    <Page>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </BackButton>

        <Title>
          <FaUserGraduate color={theme.primary} />
          Academic Report
        </Title>

        <ExportButton onClick={exportToPDF} disabled={exporting}>
          {exporting ? (
            <><FaSpinner className="animate-spin" /> Exporting...</>
          ) : (
            <><FaFilePdf /> Export PDF</>
          )}
        </ExportButton>
      </Header>

      <SemesterSelector>
        <label>Semester:</label>
        <select value={semesterId} onChange={(e) => setSemesterId(e.target.value)}>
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
                <tr>
                  <td colSpan="6"><strong>Overall Average</strong></td>
                  <td><strong>{overallAverage}%</strong></td>
                  <td><strong>{overallGrade}</strong></td>
                </tr>
              </tbody>
            </Table>
          </ReportTableWrapper>

          <GradingScale>
            <ScaleTitle>Grading Scale</ScaleTitle>
            <ScaleGrid>
              <ScaleItem color="#10b981"><strong>A</strong> — 90–100 (Excellent)</ScaleItem>
              <ScaleItem color="#10b981"><strong>A-</strong> — 85–89 (Excellent)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B+</strong> — 80–84 (Very Good)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B</strong> — 75–79 (Good)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B-</strong> — 70–74 (Good)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C+</strong> — 65–69 (Satisfactory)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C</strong> — 60–64 (Satisfactory)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C-</strong> — 55–59 (Fair)</ScaleItem>
              <ScaleItem color="#f97316"><strong>D</strong> — 50–54 (Poor)</ScaleItem>
              <ScaleItem color="#ef4444"><strong>F</strong> — Below 50 (Failing)</ScaleItem>
            </ScaleGrid>
          </GradingScale>
        </Card>
      </div>
    </Page>
  );
};

export default TeacherStudentReport;