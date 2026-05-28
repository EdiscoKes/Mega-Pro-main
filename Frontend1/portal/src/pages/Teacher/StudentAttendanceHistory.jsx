



// src/pages/Parent/StudentAttendanceHistory.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { useTheme } from "styled-components";
import { useToast } from "../../components/Global/Toast.jsx";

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

import api from "../../api/api.js";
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