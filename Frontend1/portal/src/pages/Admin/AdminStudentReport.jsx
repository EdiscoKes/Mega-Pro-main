


// src/pages/Admin/AdminStudentReport.jsx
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
    FaShieldAlt,
} from 'react-icons/fa';
import api from '../../api/api.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useToast } from '../../components/Global/Toast.jsx';

/* ─────────────────────────────────────────────
   GRADE HELPERS
───────────────────────────────────────────── */
const GRADE_COLORS = {
    A: '#10b981', 'A-': '#10b981',
    'B+': '#3b82f6', B: '#3b82f6', 'B-': '#3b82f6',
    'C+': '#f59e0b', C: '#f59e0b', 'C-': '#f59e0b',
    D: '#f97316', F: '#ef4444',
};

const getLetterGrade = (avg) => {
    if (!avg) return '-';
    if (avg >= 90) return 'A';
    if (avg >= 85) return 'A-';
    if (avg >= 80) return 'B+';
    if (avg >= 75) return 'B';
    if (avg >= 70) return 'B-';
    if (avg >= 65) return 'C+';
    if (avg >= 60) return 'C';
    if (avg >= 55) return 'C-';
    if (avg >= 50) return 'D';
    return 'F';
};

const getPerformanceMessage = (avg) => {
    if (avg >= 90) return 'Outstanding performance this semester!';
    if (avg >= 80) return 'Excellent work — keep it up!';
    if (avg >= 70) return 'Good effort and steady progress.';
    if (avg >= 60) return 'Fair performance with room for improvement.';
    return 'Needs additional support and improvement.';
};

/* ─────────────────────────────────────────────
   STYLED COMPONENTS
───────────────────────────────────────────── */
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  box-sizing: border-box;
  overflow-x: hidden;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 14px 12px; }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    flex-direction: row;
    align-items: center;
  }
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.backgroundAlt};
    transform: translateY(-1px);
  }
`;

const PageTitle = styled.h1`
  flex: 1;
  text-align: center;
  margin: 0;
  font-size: clamp(1rem, 3vw, 1.4rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    font-size: 1rem;
    text-align: left;
    justify-content: flex-start;
    flex: 1 1 auto;
  }
`;

const AdminBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 50px;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ theme }) => theme.primary}22;
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary}44;
  white-space: nowrap;
`;

const ExportBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: none;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(59, 130, 246, 0.3);
  white-space: nowrap;
  flex-shrink: 0;

  &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  @media (max-width: 480px) {
    padding: 9px 14px;
    font-size: 12px;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  margin-bottom: 16px;

  @media (max-width: 480px) { padding: 14px; border-radius: 14px; }
`;

const CardTitle = styled.h2`
  margin: 0 0 14px;
  font-size: 0.95rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 8px;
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
`;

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
//   transition: border-color 0.2s, background 0.35s;
//   box-sizing: border-box;
//   -webkit-appearance: none;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   option { background: ${({ theme }) => theme.surface}; }

//   @media (max-width: 480px) {
//     font-size: 13px;
//     padding: 11px 12px;
//   }
// `;

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow: visible;

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const Select = styled.select`
  width: 100%;
  max-width: 100%;
  padding: 12px 42px 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};

  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};

  font-size: 14px;
  font-family: 'Sora', sans-serif;

  outline: none;
  cursor: pointer;

  transition:
    border-color 0.2s,
    background 0.35s;

  box-sizing: border-box;

  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }

  /* MOBILE FIXES */
  @media (max-width: 768px) {
    font-size: 13px;
    padding: 11px 38px 11px 12px;
  }

  @media (max-width: 480px) {
    font-size: 12.5px;
    border-radius: 10px;
  }

  /* DROPDOWN OPTIONS */
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};

    font-size: 14px;
    padding: 10px;

    max-height: 200px;
  }
`;

const SelectIcon = styled.div`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;

  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`;



const StudentHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 18px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 14px;
  margin-bottom: 20px;
  border: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 520px) {
    flex-direction: column;
    text-align: center;
    gap: 14px;
    align-items: center;
  }
`;

const Avatar = styled.div`
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  font-size: 1.7rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);

  @media (max-width: 480px) { width: 58px; height: 58px; font-size: 1.3rem; }
`;

const StudentInfo = styled.div`
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0 0 8px;
    font-size: clamp(1.05rem, 3vw, 1.25rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  flex-wrap: wrap;

  @media (max-width: 520px) { justify-content: center; }
`;

const InfoLabel = styled.span`
  font-size: 12px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.primary};
  white-space: nowrap;
`;

const InfoValue = styled.span`
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const SummaryBanner = styled.div`
  background: ${({ theme }) => theme.primary};
  border-radius: 16px;
  padding: 24px 20px;
  text-align: center;
  color: #fff;
  margin-bottom: 20px;

  h3 {
    margin: 0 0 10px;
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    opacity: 0.9;
  }
`;

const BigGrade = styled.div`
  font-size: clamp(2.4rem, 8vw, 3.5rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  line-height: 1;
  margin-bottom: 6px;
`;

const LetterGradeDisplay = styled.div`
  font-size: clamp(1.5rem, 5vw, 2rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  opacity: 0.95;
  margin-bottom: 10px;
`;

const PerformanceMsg = styled.div`
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  opacity: 0.9;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex-wrap: wrap;
`;

const StatRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 20px;

  @media (max-width: 600px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 360px) { grid-template-columns: 1fr 1fr; gap: 8px; }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 14px 12px;
  text-align: center;

  .label {
    font-size: 10px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 5px;
  }
  .value {
    font-size: clamp(1.1rem, 3vw, 1.3rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme, $color }) => $color || theme.text};
  }
`;

const TableScrollOuter = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};

  &::-webkit-scrollbar { height: 5px; }
  &::-webkit-scrollbar-track { background: ${({ theme }) => theme.backgroundAlt}; }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.border};
    border-radius: 10px;
  }
`;

const Table = styled.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 12px 12px;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;

  &:first-child { text-align: left; padding-left: 16px; }
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.15s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;

const Td = styled.td`
  padding: 12px 12px;
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  text-align: center;
  vertical-align: middle;
  white-space: nowrap;

  &:first-child { text-align: left; font-weight: 700; padding-left: 16px; white-space: normal; }
`;

const ScoreCell = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
`;

const LetterBadge = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 12.5px;
  font-family: 'Sora', sans-serif;
  background: ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '22'};
  color: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'};
  border: 1.5px solid ${({ grade }) => (GRADE_COLORS[grade] || '#6b7280') + '44'};
`;

const RemarkCard = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 14px;
  padding: 18px;
  border-left: 4px solid ${({ theme }) => theme.primary};
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  margin-top: 18px;

  h4 {
    margin: 0 0 7px;
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.primary};
  }

  p {
    margin: 0;
    font-size: 13.5px;
    font-family: 'Sora', sans-serif;
    line-height: 1.7;
    color: ${({ theme }) => theme.text};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 48px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;

  p { margin: 0 0 6px; font-size: 14px; font-weight: 600; }
  small { font-size: 12.5px; }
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

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
const AdminStudentReport = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const reportRef = useRef(null);
    const { addToast } = useToast();
    const theme = useTheme();

    const [studentName, setStudentName] = useState('Loading...');
    const [className, setClassName] = useState('');
    const [studentIndex, setStudentIndex] = useState('');
    const [subjectGrades, setSubjectGrades] = useState([]);
    const [semesters, setSemesters] = useState([]);
    const [selectedSemester, setSelectedSemester] = useState('');
    const [loading, setLoading] = useState(true);
    const [exporting, setExporting] = useState(false);

    const [dropdownOpen, setDropdownOpen] = useState(false);

    const selectedSemesterData = semesters.find(
        (s) => String(s.id) === String(selectedSemester)
    );

    useEffect(() => {
        const fetchSemesters = async () => {
            try {
                setLoading(true);
                const res = await api.get('/grade-page/semesters');
                const data = res.data || [];
                setSemesters(data);
                if (data.length > 0) setSelectedSemester(String(data[0].id));
                else setLoading(false);
            } catch {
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

                const [profileRes, reportRes] = await Promise.all([
                    api.get(`/api/admin/students/${studentId}/profile`),
                    api.get(`/api/admin/students/${studentId}/report`, {
                        params: { semesterId: selectedSemester },
                    }),
                ]);

                const s = profileRes.data;
                setStudentName(`${s.first_name || ''} ${s.last_name || ''}`.trim());
                setClassName(s.class_name || 'Class not assigned');
                setStudentIndex(s.index_number || s.student_id || '');

                const subjects = reportRes.data?.subjects || [];
                setSubjectGrades(
                    subjects.map((sub) => ({
                        ...sub,
                        letterGrade: getLetterGrade(parseFloat(sub.average || 0)),
                    }))
                );
            } catch {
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
        const el = reportRef.current;
        const origWidth = el.style.width;
        const origMaxWidth = el.style.maxWidth;
        const origTransform = el.style.transform;
        const origOverflow = el.style.overflow;

        try {
            el.style.width = '1200px';
            el.style.maxWidth = '1200px';
            el.style.transform = 'scale(1)';
            el.style.overflow = 'visible';
            await new Promise((r) => setTimeout(r, 300));

            const canvas = await html2canvas(el, {
                scale: 1.2,
                useCORS: true,
                allowTaint: true,
                logging: false,
                windowWidth: 1200,
                scrollX: 0,
                scrollY: 0,
            });



            const imgData = canvas.toDataURL('image/jpeg', 0.75);

            const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
            const pdfW = pdf.internal.pageSize.getWidth();
            const pdfH = pdf.internal.pageSize.getHeight();
            const margin = 10;
            const imgW = pdfW - margin * 2;
            const imgH = (canvas.height * imgW) / canvas.width;
            const pageContentH = pdfH - margin * 2;

            if (imgH <= pageContentH) {
                pdf.addImage(imgData, 'PNG', margin, margin, imgW, imgH);
            } else {
                let remainingH = imgH;
                let offsetY = 0;
                let pageNum = 0;

                while (remainingH > 0) {
                    if (pageNum > 0) pdf.addPage();

                    const sourceY = (offsetY / imgH) * canvas.height;
                    const sourceH = Math.min(
                        (pageContentH / imgH) * canvas.height,
                        canvas.height - sourceY
                    );

                    const pageCanvas = document.createElement('canvas');
                    pageCanvas.width = canvas.width;
                    pageCanvas.height = sourceH;
                    const ctx = pageCanvas.getContext('2d');
                    ctx.drawImage(canvas, 0, sourceY, canvas.width, sourceH, 0, 0, canvas.width, sourceH);

                    const sliceH = (sourceH / canvas.height) * imgH;
                    pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', margin, margin, imgW, sliceH);

                    offsetY += pageContentH;
                    remainingH -= pageContentH;
                    pageNum++;
                }
            }

            pdf.save(`${studentName.replace(/\s+/g, '_')}_Report.pdf`);
            addToast('Report exported successfully!', 'success');
        } catch {
            addToast('Failed to export PDF', 'error');
        } finally {
            el.style.width = origWidth;
            el.style.maxWidth = origMaxWidth;
            el.style.transform = origTransform;
            el.style.overflow = origOverflow;
            setExporting(false);
        }
    };

    if (loading) {
        return (
            <Page>
                <LoadingContainer>
                    <Spinner />
                    Loading student report…
                </LoadingContainer>
            </Page>
        );
    }

    const overallAverage =
        subjectGrades.length > 0
            ? (
                subjectGrades.reduce((sum, s) => sum + parseFloat(s.average || 0), 0) /
                subjectGrades.length
            ).toFixed(1)
            : '0.0';

    const overallGrade = getLetterGrade(parseFloat(overallAverage));
    const performanceMsg = getPerformanceMessage(parseFloat(overallAverage));
    const selectedSemesterName =
        semesters.find((s) => String(s.id) === String(selectedSemester))?.name || '';

    const highestAvg = subjectGrades.length
        ? Math.max(...subjectGrades.map((s) => parseFloat(s.average || 0))).toFixed(1)
        : '—';
    const lowestAvg = subjectGrades.length
        ? Math.min(...subjectGrades.map((s) => parseFloat(s.average || 0))).toFixed(1)
        : '—';

    return (
        <Page>
            {/* ── Top Bar ── */}
            <TopBar>
                <BackButton onClick={() => navigate(-1)}>
                    <FaArrowLeft size={12} /> Back
                </BackButton>

                <PageTitle>
                    <FaUserGraduate size={18} color={theme.primary} />
                    Student Report
                    <AdminBadge>
                        <FaShieldAlt size={9} /> Admin
                    </AdminBadge>
                </PageTitle>

                <ExportBtn onClick={exportToPDF} disabled={exporting || !subjectGrades.length}>
                    <FaFilePdf size={13} />
                    {exporting ? 'Preparing…' : 'Download PDF'}
                </ExportBtn>
            </TopBar>

            {/* ── Semester Selector ── */}
            <Card>
                <CardTitle>
                    <FaChartBar size={14} color={theme.primary} />
                    Select semester
                </CardTitle>
                <FormLabel>Semester</FormLabel>
                {/* <Select value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value)}>
                    {semesters.map((sem) => (
                        <option key={sem.id} value={sem.id}>
                            {sem.name}
                        </option>
                    ))}
                </Select> */}


                {/* <SelectWrapper>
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

                    <SelectIcon>▼</SelectIcon>
                </SelectWrapper> */}

                <DropdownWrapper>
                    <DropdownTrigger
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        $active={!!selectedSemester}
                        $open={dropdownOpen}
                        theme={theme}
                    >
                        <span>
                            {selectedSemesterData
                                ? selectedSemesterData.name
                                : 'Select Semester'}
                        </span>

                        <span
                            style={{
                                transform: dropdownOpen
                                    ? 'rotate(180deg)'
                                    : 'rotate(0deg)',
                                transition: '0.2s',
                            }}
                        >
                            ▼
                        </span>
                    </DropdownTrigger>

                    {dropdownOpen && (
                        <DropdownMenu theme={theme}>
                            <DropdownSection theme={theme}>
                                <DropdownSectionLabel theme={theme}>
                                    Semesters
                                </DropdownSectionLabel>

                                {semesters.map((sem) => (
                                    <DropdownItem
                                        key={sem.id}
                                        theme={theme}
                                        $active={
                                            String(selectedSemester) === String(sem.id)
                                        }
                                        onClick={() => {
                                            setSelectedSemester(sem.id);
                                            setDropdownOpen(false);
                                        }}
                                    >
                                        {sem.name}
                                    </DropdownItem>
                                ))}

                                {selectedSemester && (
                                    <div
                                        style={{
                                            borderTop: `1px solid ${theme.border || 'rgba(255,255,255,0.08)'
                                                }`,
                                            padding: '8px',
                                            marginTop: '6px',
                                            background: theme.surface,
                                            position: 'sticky',
                                            bottom: 0,
                                        }}
                                    >
                                        <ClearBtn
                                            theme={theme}
                                            onClick={() => {
                                                setSelectedSemester('');
                                                setDropdownOpen(false);
                                            }}
                                        >
                                            Clear Semester
                                        </ClearBtn>
                                    </div>
                                )}
                            </DropdownSection>
                        </DropdownMenu>
                    )}
                </DropdownWrapper>


            </Card>

            {/* ── Report (PDF target) ── */}
            <div ref={reportRef}>
                <Card>
                    <StudentHeader>
                        <Avatar>
                            <FaUserGraduate size={26} />
                        </Avatar>
                        <StudentInfo>
                            <h2>{studentName}</h2>
                            <InfoRow>
                                <InfoLabel>Class:</InfoLabel>
                                <InfoValue>{className}</InfoValue>
                            </InfoRow>
                            {studentIndex && (
                                <InfoRow>
                                    <InfoLabel>Index:</InfoLabel>
                                    <InfoValue>{studentIndex}</InfoValue>
                                </InfoRow>
                            )}
                            <InfoRow>
                                <InfoLabel>Semester:</InfoLabel>
                                <InfoValue>{selectedSemesterName}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Report date:</InfoLabel>
                                <InfoValue>{new Date().toLocaleDateString('en-GB')}</InfoValue>
                            </InfoRow>
                        </StudentInfo>
                    </StudentHeader>

                    {subjectGrades.length === 0 ? (
                        <EmptyState>
                            <FaBook size={34} style={{ marginBottom: 14, opacity: 0.2 }} />
                            <p>No grades found</p>
                            <small>No grade records exist for this semester</small>
                        </EmptyState>
                    ) : (
                        <>
                            <SummaryBanner>
                                <h3>Overall performance</h3>
                                <BigGrade>{overallAverage}%</BigGrade>
                                <LetterGradeDisplay>{overallGrade}</LetterGradeDisplay>
                                <PerformanceMsg>
                                    {(overallGrade === 'A' || overallGrade === 'A-') && (
                                        <FaAward size={15} />
                                    )}
                                    {performanceMsg}
                                </PerformanceMsg>
                            </SummaryBanner>

                            <StatRow>
                                <StatCard>
                                    <div className="label">Subjects</div>
                                    <div className="value">{subjectGrades.length}</div>
                                </StatCard>
                                <StatCard>
                                    <div className="label">Overall avg</div>
                                    <div className="value" style={{ color: theme.primary }}>
                                        {overallAverage}%
                                    </div>
                                </StatCard>
                                <StatCard>
                                    <div className="label">Highest</div>
                                    <div className="value" style={{ color: '#10b981' }}>
                                        {highestAvg}%
                                    </div>
                                </StatCard>
                                <StatCard>
                                    <div className="label">Lowest</div>
                                    <div
                                        className="value"
                                        style={{ color: parseFloat(lowestAvg) < 50 ? '#ef4444' : '#f59e0b' }}
                                    >
                                        {lowestAvg}%
                                    </div>
                                </StatCard>
                            </StatRow>

                            <TableScrollOuter>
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
                                        {subjectGrades.map((sg, i) => (
                                            <Tr key={i}>
                                                <Td>{sg.subject}</Td>
                                                <Td><ScoreCell>{sg.midterm}</ScoreCell></Td>
                                                <Td><ScoreCell>{sg.project}</ScoreCell></Td>
                                                <Td><ScoreCell>{sg.classwork}</ScoreCell></Td>
                                                <Td><ScoreCell>{sg.homework}</ScoreCell></Td>
                                                <Td><ScoreCell>{sg.finalExam}</ScoreCell></Td>
                                                <Td style={{ fontWeight: 800 }}>{sg.total}</Td>
                                                <Td style={{ color: theme.primary, fontWeight: 800 }}>
                                                    {sg.average}%
                                                </Td>
                                                <Td>
                                                    <LetterBadge grade={sg.letterGrade}>{sg.letterGrade}</LetterBadge>
                                                </Td>
                                            </Tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </TableScrollOuter>

                            <RemarkCard>
                                <h4>School remark</h4>
                                <p>{performanceMsg}</p>
                            </RemarkCard>
                        </>
                    )}
                </Card>
            </div>
        </Page>
    );
};

const DropdownWrapper = ({ children }) => (
    <div
        style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px',
        }}
    >
        {children}
    </div>
);

const DropdownTrigger = ({
    children,
    onClick,
    $active,
    $open,
    theme,
}) => (
    <button
        onClick={onClick}
        type="button"
        style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',

            padding: '12px 14px',

            borderRadius: '12px',

            border: $active
                ? `1px solid ${theme.primary}`
                : `1px solid ${theme.border}`,

            background: $open
                ? `${theme.primary}15`
                : theme.surface,

            color: theme.text,

            cursor: 'pointer',

            fontSize: '13px',
            fontWeight: 500,

            minHeight: '48px',

            transition: '0.2s',

            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
        }}
    >
        {children}
    </button>
);


const DropdownMenu = ({ children, theme }) => (
    <div
        style={{
            position: 'absolute',

            top: 'calc(100% + 8px)',
            left: 0,

            width: '100%',

            background: theme.surface,

            border: `1px solid ${theme.border}`,

            borderRadius: '14px',

            padding: '8px',

            zIndex: 2000,

            boxShadow: '0 10px 30px rgba(0,0,0,0.18)',

            overflow: 'hidden',

            animation: 'fadeIn 0.15s ease',
        }}
    >
        {children}
    </div>
);



const DropdownSection = ({ children }) => (
    <div
        className="dropdown-scroll"
        style={{
            display: 'flex',
            flexDirection: 'column',

            maxHeight: '240px',

            overflowY: 'auto',

            gap: '4px',

            paddingRight: '2px',
        }}
    >
        {children}
    </div>
);


const DropdownSectionLabel = ({
    children,
    theme,
}) => (
    <div
        style={{
            fontSize: '11px',

            textTransform: 'uppercase',

            color: theme.muted,

            padding: '6px 10px',

            fontWeight: 700,

            letterSpacing: '0.05em',
        }}
    >
        {children}
    </div>
);

const DropdownItem = ({
    children,
    onClick,
    $active,
    theme,
}) => (
    <div
        onClick={onClick}
        style={{
            padding: '11px 12px',

            borderRadius: '10px',

            cursor: 'pointer',

            background: $active
                ? `${theme.primary}18`
                : 'transparent',

            color: $active
                ? theme.primary
                : theme.text,

            fontSize: '13px',

            fontWeight: $active ? 600 : 500,

            transition: '0.2s',

            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
        }}
    >
        {children}
    </div>
);

const ClearBtn = ({
    children,
    onClick,
    theme,
}) => (
    <button
        onClick={onClick}
        type="button"
        style={{
            width: '100%',

            border: 'none',

            borderRadius: '10px',

            padding: '10px',

            cursor: 'pointer',

            background: theme.backgroundAlt,

            color: theme.text,

            fontSize: '12px',

            fontWeight: 600,

            transition: '0.2s',
        }}
    >
        {children}
    </button>
);

export default AdminStudentReport;