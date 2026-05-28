

import React, { useState, useEffect, useContext } from "react";
import styled, { useTheme } from "styled-components";
import api from "../../api/api.js";
import { AuthContext } from "../Auth/AuthContext.jsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";
import {
  FaFilePdf,
  FaSearch,
  FaFilter,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaSave,
  FaHistory,
  FaUserCheck,
  FaUserTimes,
  FaClock,
  FaUsers,
} from "react-icons/fa";
import { useToast } from "../../components/Global/Toast.jsx";

const STATUS_OPTIONS = {
  Present: { color: "#10b981", icon: <FaUserCheck size={11} /> },
  Late: { color: "#f59e0b", icon: <FaClock size={11} /> },
  Absent: { color: "#ef4444", icon: <FaUserTimes size={11} /> },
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

const Header = styled.div`
  margin-bottom: 28px;
 
  h1 {
    margin: 0 0 6px 0;
    font-size: clamp(1.4rem, 4vw, 2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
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

const ControlsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin-bottom: 24px;
 
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
`;

const ControlCard = styled(Card)`
  padding: 16px;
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
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.35s;
`;

const Select = styled.select`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
 
  option { background: ${({ theme }) => theme.surface}; }
`;

const InputField = styled.input`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const PDFButton = styled.button`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s, transform 0.15s;
  align-self: flex-end;
  margin-top: auto;
 
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 20px;
 
  @media (max-width: 600px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 360px) { grid-template-columns: 1fr 1fr; }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;
  text-align: center;
  border-top: 3px solid ${({ color }) => color || '#6366f1'};
  transition: background 0.35s, border-color 0.35s;
 
  .stat-num {
    font-size: 1.7rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ color }) => color || '#6366f1'};
    line-height: 1;
  }
 
  .stat-lbl {
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    margin-top: 4px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const BulkActions = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const BulkBtn = styled.button`
  padding: 9px 16px;
  border: none;
  border-radius: 10px;
  background: ${({ bg }) => bg || '#10b981'}22;
  color: ${({ bg }) => bg || '#10b981'};
  font-size: 12.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  border: 1px solid ${({ bg }) => bg || '#10b981'}44;
  transition: background 0.2s, transform 0.15s;
 
  &:hover {
    background: ${({ bg }) => bg || '#10b981'}33;
    transform: translateY(-1px);
  }
 
  @media (max-width: 480px) { font-size: 12px; padding: 8px 12px; }
`;

const TableWrapper = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  overflow-x: auto;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const Table = styled.table`
  width: 100%;
  min-width: 780px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 14px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.35s, color 0.35s, border-color 0.35s;
  white-space: nowrap;
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;
 
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}; }
`;

const Td = styled.td`
  padding: 14px 16px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
  vertical-align: middle;
`;

const StudentName = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.text};
 
  span {
    display: block;
    font-size: 11.5px;
    font-weight: 400;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    margin-top: 2px;
  }
`;

const StatusButtons = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const StatusBtn = styled.button`
  padding: 6px 12px;
  border: 1.5px solid ${({ active, color }) => active === 'true' ? color : 'transparent'};
  border-radius: 8px;
  background: ${({ active, color }) => active === 'true' ? color + '22' : 'transparent'};
  color: ${({ active, color, theme }) => active === 'true' ? color : theme.muted};
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s;
  white-space: nowrap;
 
  &:hover {
    background: ${({ color }) => color + '22'};
    color: ${({ color }) => color};
    border-color: ${({ color }) => color + '44'};
  }
`;

const NotesInput = styled.input`
  width: 100%;
  min-width: 120px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 12.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const HistoryBtn = styled.button`
  padding: 7px 13px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: transparent;
  color: ${({ theme }) => theme.muted};
  font-size: 12px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
  white-space: nowrap;
 
  &:hover {
    background: ${({ theme }) => theme.primary}11;
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary}44;
  }
`;

const SubmitSection = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
 
  @media (max-width: 480px) { justify-content: stretch; }
`;

const SaveButton = styled.button`
  padding: 14px 32px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
 
  &:hover { opacity: 0.88; transform: translateY(-2px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
 
  @media (max-width: 480px) { width: 100%; justify-content: center; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
 
  svg { opacity: 0.2; margin-bottom: 16px; }
  p { margin: 0 0 8px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;

const LoadingRow = styled.div`
  text-align: center;
  padding: 48px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Spinner = styled.div`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2.5px solid currentColor;
  border-top-color: transparent;
  animation: spin 0.7s linear infinite;
 
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const UnauthorizedBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  font-size: 1.2rem;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
`;

const IndexBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
`;

/* ══════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════ */

export default function AdminAttendance() {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [roster, setRoster] = useState([]);
  const [filteredRoster, setFilteredRoster] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = user?.role === "teacher"
          ? await api.get("/api/classes/teacher")
          : await api.get("/api/classes");
        setClasses(res.data);
      } catch (err) {
        addToast("Failed to load classes", "error");
      }
    };
    fetchClasses();
  }, [user]);

  useEffect(() => {
    const fetchSemesters = async () => {
      try {
        const res = await api.get("/grade-page/semesters");
        setSemesters(res.data);
        const active = res.data.find((s) => s.is_active);
        if (active) setSelectedSemester(active.id);
        else if (res.data.length > 0) setSelectedSemester(res.data[0].id);
      } catch (err) {
        addToast("Failed to load semesters", "error");
      }
    };
    fetchSemesters();
  }, []);

  useEffect(() => {
    if (!selectedClass || !selectedSemester || !selectedDate) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [rosterRes, attRes] = await Promise.all([
          api.get(`/api/class-roster/${selectedClass}`),
          api.get(`/api/attendance/class/${selectedClass}/attendance`, {
            params: { date: selectedDate, semesterId: selectedSemester },
          }),
        ]);

        const students = rosterRes.data || [];
        const attendanceMap = {};
        attRes.data.forEach((rec) => {
          attendanceMap[rec.student_id] = {
            status: rec.status || "Present",
            notes: rec.notes || "",
          };
        });

        const initialAttendance = {};
        students.forEach((student) => {
          initialAttendance[student.id] = attendanceMap[student.id] || {
            status: "Present",
            notes: "",
          };
        });

        setRoster(students);
        setFilteredRoster(students);
        setAttendance(initialAttendance);
      } catch (err) {
        addToast("Failed to load attendance data", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedClass, selectedSemester, selectedDate]);

  useEffect(() => {
    let filtered = [...roster];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          `${s.first_name} ${s.last_name}`.toLowerCase().includes(q) ||
          s.admission_no?.toLowerCase()?.includes(q)
      );
    }
    if (statusFilter) {
      filtered = filtered.filter(
        (s) => attendance[s.id]?.status === statusFilter
      );
    }
    setFilteredRoster(filtered);
  }, [roster, searchQuery, statusFilter, attendance]);

  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }));
  };

  const handleNotesChange = (studentId, notes) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], notes },
    }));
  };

  const bulkAction = (status) => {
    const updated = { ...attendance };
    filteredRoster.forEach((s) => {
      updated[s.id] = { ...updated[s.id], status };
    });
    setAttendance(updated);
    addToast(`Marked ${filteredRoster.length} students as ${status}`, "success");
  };

  const handleSubmit = async () => {
    if (!selectedClass || !selectedSemester) {
      addToast("Please select a class and semester", "warning");
      return;
    }

    setSaving(true);
    try {
      const records = roster.map((student) => ({
        studentId: student.id,
        status: attendance[student.id]?.status || "Present",
        notes: attendance[student.id]?.notes || "",
      }));

      await api.post(`/api/attendance/class/${selectedClass}/attendance`, {
        records,
        date: selectedDate,
        semesterId: selectedSemester,
      });

      addToast("Attendance saved successfully!", "success");
    } catch (err) {
      addToast("Failed to save attendance", "error");
    } finally {
      setSaving(false);
    }
  };

  const exportToPDF = () => {
    if (filteredRoster.length === 0) {
      addToast("No students available to export", "warning");
      return;
    }

    const doc = new jsPDF("landscape", "mm", "a4");
    const className = classes.find((c) => c.id === selectedClass)?.name || "Class";
    const semesterName = semesters.find((s) => s.id === selectedSemester)?.name || "Semester";

    doc.setFontSize(20);
    doc.text("Attendance Report", 14, 20);
    doc.setFontSize(12);
    doc.text(`Class: ${className}`, 14, 30);
    doc.text(`Semester: ${semesterName}`, 14, 38);
    doc.text(`Date: ${selectedDate}`, 14, 46);

    autoTable(doc, {
      startY: 55,
      head: [["#", "Student Name", "Admission No", "Status", "Notes"]],
      body: filteredRoster.map((student, index) => [
        index + 1,
        `${student.first_name} ${student.last_name}`,
        student.admission_no || "-",
        attendance[student.id]?.status,
        attendance[student.id]?.notes || "-",
      ]),
      theme: "grid",
      headStyles: { fillColor: [15, 23, 42] },
    });

    doc.save(`${className}_${semesterName}_${selectedDate}.pdf`);
    addToast("PDF exported successfully!", "success");
  };

  const stats = filteredRoster.reduce(
    (acc, student) => {
      const status = attendance[student.id]?.status || "Present";
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    },
    { Present: 0, Late: 0, Absent: 0 }
  );

  if (!["admin", "teacher"].includes(user?.role)) {
    return <UnauthorizedBox>Unauthorized Access</UnauthorizedBox>;
  }

  return (
    <Page>
      <Header>
        <h1>
          <FaChalkboardTeacher size={24} color={theme.primary} />
          Attendance Management
        </h1>
        <p>Record and track daily attendance by semester</p>
      </Header>

      <ControlsGrid>
        <ControlCard>
          <FormLabel><FaChalkboardTeacher size={11} /> Select Class</FormLabel>
          <Select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option value="">-- Select Class --</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
        </ControlCard>

        <ControlCard>
          <FormLabel><FaCalendarAlt size={11} /> Select Semester</FormLabel>
          <Select value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value)}>
            <option value="">-- Select Semester --</option>
            {semesters.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </Select>
        </ControlCard>

        <ControlCard>
          <FormLabel><FaCalendarAlt size={11} /> Attendance Date</FormLabel>
          <InputField
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </ControlCard>

        <ControlCard>
          <FormLabel><FaSearch size={11} /> Search Student</FormLabel>
          <InputField
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </ControlCard>

        <ControlCard>
          <FormLabel><FaFilter size={11} /> Filter by Status</FormLabel>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {Object.keys(STATUS_OPTIONS).map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </Select>
        </ControlCard>

        <ControlCard style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <FormLabel><FaFilePdf size={11} /> Export</FormLabel>
          <PDFButton onClick={exportToPDF}>
            <FaFilePdf size={13} /> Export PDF
          </PDFButton>
        </ControlCard>
      </ControlsGrid>

      {loading && (
        <LoadingRow>
          <Spinner /> Loading attendance data…
        </LoadingRow>
      )}

      {!loading && filteredRoster.length > 0 && (
        <>
          <StatsGrid>
            <StatCard color="#10b981">
              <div className="stat-num">{stats.Present || 0}</div>
              <div className="stat-lbl">Present</div>
            </StatCard>
            <StatCard color="#f59e0b">
              <div className="stat-num">{stats.Late || 0}</div>
              <div className="stat-lbl">Late</div>
            </StatCard>
            <StatCard color="#ef4444">
              <div className="stat-num">{stats.Absent || 0}</div>
              <div className="stat-lbl">Absent</div>
            </StatCard>
            <StatCard color="#6366f1">
              <div className="stat-num">{filteredRoster.length}</div>
              <div className="stat-lbl">Total</div>
            </StatCard>
          </StatsGrid>

          <BulkActions>
            <BulkBtn bg="#10b981" onClick={() => bulkAction("Present")}>
              <FaUserCheck size={11} /> Mark All Present
            </BulkBtn>
            <BulkBtn bg="#ef4444" onClick={() => bulkAction("Absent")}>
              <FaUserTimes size={11} /> Mark All Absent
            </BulkBtn>
            <BulkBtn bg="#f59e0b" onClick={() => bulkAction("Late")}>
              <FaClock size={11} /> Mark All Late
            </BulkBtn>
          </BulkActions>

          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <Th>#</Th>
                  <Th>Student</Th>
                  <Th>Admission No</Th>
                  <Th>Status</Th>
                  <Th>Notes</Th>
                  <Th>History</Th>
                </tr>
              </thead>
              <tbody>
                {filteredRoster.map((student, index) => (
                  <Tr key={student.id}>
                    <Td>
                      <IndexBadge>{index + 1}</IndexBadge>
                    </Td>
                    <Td>
                      <StudentName>
                        {student.first_name} {student.last_name}
                        <span>{student.admission_no}</span>
                      </StudentName>
                    </Td>
                    <Td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12.5px' }}>
                      {student.admission_no || "—"}
                    </Td>
                    <Td>
                      <StatusButtons>
                        {Object.entries(STATUS_OPTIONS).map(([status, value]) => (
                          <StatusBtn
                            key={status}
                            color={value.color}
                            active={(attendance[student.id]?.status === status).toString()}
                            onClick={() => handleStatusChange(student.id, status)}
                          >
                            {value.icon} {status}
                          </StatusBtn>
                        ))}
                      </StatusButtons>
                    </Td>
                    <Td>
                      <NotesInput
                        type="text"
                        placeholder="Add notes…"
                        value={attendance[student.id]?.notes || ""}
                        onChange={(e) => handleNotesChange(student.id, e.target.value)}
                      />
                    </Td>
                    <Td>
                      <HistoryBtn onClick={() => navigate(`/admin/attendance/history/${student.id}`)}>
                        <FaHistory size={11} /> History
                      </HistoryBtn>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>

          <SubmitSection>
            <SaveButton onClick={handleSubmit} disabled={saving}>
              {saving ? <><Spinner /> Saving…</> : <><FaSave size={14} /> Save Attendance</>}
            </SaveButton>
          </SubmitSection>
        </>
      )}

      {!loading && selectedClass && filteredRoster.length === 0 && (
        <Card>
          <EmptyState>
            <FaUsers size={40} />
            <p>No students found</p>
            <small>
              {searchQuery || statusFilter
                ? "Try clearing your search or filter"
                : "No students enrolled in this class"}
            </small>
          </EmptyState>
        </Card>
      )}

      {!loading && !selectedClass && (
        <Card>
          <EmptyState>
            <FaChalkboardTeacher size={40} />
            <p>Select a class to begin</p>
            <small>Choose a class, semester and date to manage attendance</small>
          </EmptyState>
        </Card>
      )}
    </Page>
  );
}