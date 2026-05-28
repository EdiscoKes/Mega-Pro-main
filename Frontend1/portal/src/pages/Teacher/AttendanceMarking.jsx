

import React, {
  useState,
  useEffect,
  useContext,
  useMemo,
} from "react";

import { AuthContext } from "../Auth/AuthContext.jsx";
import api from "../../api/api.js";
import Flatpickr from "react-flatpickr";
import { useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";
import { useToast } from "../../components/Global/Toast.jsx";

import "flatpickr/dist/flatpickr.min.css";

import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  Loader2,
  History,
  ChevronDown,
  Save,
  Search,
  Download,
  ClipboardList,
} from "lucide-react";

import styled, { keyframes, css } from "styled-components";

/* =========================================================
   ANIMATIONS
========================================================= */

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;

/* =========================================================
   STYLED COMPONENTS — All theme-aware
========================================================= */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
 
  @media (max-width: 768px) { padding: 16px; }
`;

const PageHeader = styled.div`
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 6px;
 
  h1 {
    margin: 0;
    font-size: clamp(1.4rem, 4vw, 1.9rem);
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
    font-size: 0.85rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(0,0,0,0.18);
`;

const ControlsCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 22px 24px;
  margin-bottom: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  animation: ${fadeIn} 0.4s ease both;
  transition: background 0.35s, border-color 0.35s;
 
  @media (max-width: 480px) { padding: 16px; border-radius: 14px; }
`;

const FormGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
 
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;
`;

const SelectWrapper = styled.div`
  position: relative;
 
  svg.chevron {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.muted};
    pointer-events: none;
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 11px 38px 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  appearance: none;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
 
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }
`;

const StyledDatePicker = styled(Flatpickr)`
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
`;

const SearchWrap = styled.div`
  position: relative;
 
  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.muted};
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 11px 14px 11px 38px;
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

/* Stats Row */
const StatsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
`;

const StatPill = styled.div`
  flex: 1;
  min-width: 100px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 14px 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
 
  .val {
    font-size: 1.8rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ accent }) => accent || 'inherit'};
    line-height: 1;
  }
 
  .lbl {
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-top: 4px;
  }
`;

/* Actions row */
const ActionsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 14px;
`;

const ExportBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
 
  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
`;

/* Table */
const TableCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow-x: auto;
  transition: background 0.35s, border-color 0.35s;
 
  @media (max-width: 480px) { border-radius: 14px; }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
`;

const Thead = styled.thead`
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.35s;
`;

const Th = styled.th`
  padding: 14px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  white-space: nowrap;
  transition: color 0.35s;
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.18s;
 
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const Td = styled.td`
  padding: 14px 16px;
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
  vertical-align: middle;
`;

const StudentName = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  white-space: nowrap;
 
  ${({ status }) => {
    switch (status) {
      case "present": return css`background: rgba(16,185,129,0.15); color: #10b981;`;
      case "absent": return css`background: rgba(239,68,68,0.15);  color: #ef4444;`;
      case "late": return css`background: rgba(245,158,11,0.15); color: #f59e0b;`;
      default: return css`background: rgba(107,114,128,0.15);color: #6b7280;`;
    }
  }}
`;

const StatusSelect = styled.select`
  background: transparent;
  border: none;
  color: inherit;
  font-weight: 600;
  font-size: 12px;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  outline: none;
  padding: 0;
 
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }
`;

const NotesInput = styled.input`
  width: 100%;
  max-width: 200px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 12.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
 
  @media (max-width: 768px) { max-width: 120px; }
`;

const HistoryBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.15s;
 
  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
`;

/* Save Button */
const SaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  margin-left: auto;
  margin-top: 20px;
  box-shadow: 0 4px 14px rgba(0,0,0,0.18);
  transition: opacity 0.2s, transform 0.15s;
 
  &:hover:not(:disabled) {
    opacity: 0.88;
    transform: translateY(-2px);
  }
 
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
 
  @media (max-width: 480px) {
    width: 100%;
    justify-content: center;
    margin-left: 0;
  }
`;

const SpinIcon = styled(Loader2)`
  animation: ${spin} 0.8s linear infinite;
`;

const EmptyState = styled.div`
  padding: 60px 20px;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
 
  svg { margin-bottom: 12px; opacity: 0.3; }
`;

/* =========================================================
   COMPONENT
========================================================= */

const AttendanceMarking = () => {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedClassId, setSelectedClassId] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [roster, setRoster] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (user?.role === "teacher") fetchTeacherClasses();
  }, [user]);

  const fetchTeacherClasses = async () => {
    try {
      const res = await api.get("/api/classes/teacher");
      setClasses(res.data || []);
      if (res.data?.length > 0) setSelectedClassId(res.data[0].id);
    } catch (err) {
      console.error("Error fetching classes:", err);
      addToast("Failed to load classes", "error");
    }
  };

  useEffect(() => { fetchSemesters(); }, []);

  const fetchSemesters = async () => {
    try {
      const res = await api.get("/grade-page/semesters");
      setSemesters(res.data || []);
      if (res.data?.length > 0) {
        const active = res.data.find((s) => s.is_active === true);
        setSelectedSemester(active?.id || res.data[0].id);
      }
    } catch (err) {
      console.error("Error fetching semesters:", err);
      addToast("Failed to load semesters", "error");
    }
  };

  useEffect(() => {
    if (selectedClassId && selectedSemester && selectedDate) {
      loadRosterAndAttendance();
    }
  }, [selectedClassId, selectedSemester, selectedDate]);

  const loadRosterAndAttendance = async () => {
    setLoading(true);
    try {
      const dateStr = selectedDate.toISOString().split("T")[0];
      const [rosterRes, attendanceRes] = await Promise.all([
        api.get(`/api/class-roster/${selectedClassId}`),
        api.get(`/api/attendance/class/${selectedClassId}/attendance`, {
          params: { date: dateStr, semesterId: selectedSemester },
        }),
      ]);
      const students = rosterRes.data || [];
      const attendance = attendanceRes.data || [];
      setRoster(students);
      const formattedData = {};
      students.forEach((student) => {
        const existing = attendance.find((a) => a.student_id === student.id);
        formattedData[student.id] = {
          status: existing?.status?.toLowerCase() || "present",
          notes: existing?.notes || "",
        };
      });
      setAttendanceData(formattedData);
    } catch (err) {
      console.error("Error loading attendance:", err);
      addToast("Failed to load attendance data", "error");
    } finally {
      setLoading(false);
    }
  };

  const filteredRoster = useMemo(() => {
    if (!searchQuery) return roster;
    return roster.filter((s) =>
      `${s.first_name} ${s.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, roster]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: { ...prev[studentId], status } }));
  };

  const handleNotesChange = (studentId, notes) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: { ...prev[studentId], notes } }));
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const dateStr = selectedDate.toISOString().split("T")[0];
      const records = roster.map((student) => ({
        studentId: student.id,
        status: attendanceData[student.id]?.status || "present",
        notes: attendanceData[student.id]?.notes || "",
      }));
      await api.post(`/api/attendance/class/${selectedClassId}/attendance`, {
        records,
        date: dateStr,
        semesterId: selectedSemester,
      });
      addToast("Attendance saved successfully!", "success");
      await loadRosterAndAttendance();
    } catch (err) {
      console.error("Error saving attendance:", err);
      addToast(err?.response?.data?.message || "Failed to save attendance", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "present": return <CheckCircle2 size={14} />;
      case "absent": return <XCircle size={14} />;
      case "late": return <Clock size={14} />;
      default: return <UserCheck size={14} />;
    }
  };

  const stats = useMemo(() => {
    const values = Object.values(attendanceData);
    return {
      total: roster.length,
      present: values.filter((x) => x.status === "present").length,
      absent: values.filter((x) => x.status === "absent").length,
      late: values.filter((x) => x.status === "late").length,
    };
  }, [attendanceData, roster]);

  const exportToPDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const autoTable = (await import("jspdf-autotable")).default;
      const doc = new jsPDF();
      const className = classes.find((c) => c.id === selectedClassId)?.name || "Class";
      const semesterName = semesters.find((s) => s.id === selectedSemester)?.name || "Semester";
      doc.text("Attendance Report", 14, 20);
      doc.text(`Class: ${className}`, 14, 30);
      doc.text(`Semester: ${semesterName}`, 14, 40);
      doc.text(`Date: ${selectedDate.toISOString().split("T")[0]}`, 14, 50);
      autoTable(doc, {
        startY: 60,
        head: [["#", "Student", "Status", "Notes"]],
        body: roster.map((student, i) => [
          i + 1,
          `${student.first_name} ${student.last_name}`,
          attendanceData[student.id]?.status || "present",
          attendanceData[student.id]?.notes || "",
        ]),
      });
      doc.save(`${className}_${semesterName}.pdf`);
      addToast("PDF exported successfully!", "success");
    } catch (err) {
      console.error("PDF Export Error:", err);
      addToast("Failed to export PDF", "error");
    }
  };

  return (
    <Page>
      <PageHeader>
        <h1>
          <IconBox><ClipboardList size={22} /></IconBox>
          Attendance Management
        </h1>
        <p>Mark and track student attendance by class and semester</p>
      </PageHeader>

      {/* Controls */}
      <ControlsCard>
        <FormGrid>
          <FieldGroup>
            <FieldLabel>Select Class</FieldLabel>
            <SelectWrapper>
              <StyledSelect
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </StyledSelect>
              <ChevronDown size={15} className="chevron" />
            </SelectWrapper>
          </FieldGroup>

          <FieldGroup>
            <FieldLabel>Semester</FieldLabel>
            <SelectWrapper>
              <StyledSelect
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
              >
                {semesters.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </StyledSelect>
              <ChevronDown size={15} className="chevron" />
            </SelectWrapper>
          </FieldGroup>

          <FieldGroup>
            <FieldLabel>Attendance Date</FieldLabel>
            <StyledDatePicker
              value={selectedDate}
              onChange={(dates) => setSelectedDate(dates[0])}
              options={{ dateFormat: "Y-m-d" }}
            />
          </FieldGroup>

          <FieldGroup>
            <FieldLabel>Search Student</FieldLabel>
            <SearchWrap>
              <Search size={15} />
              <SearchInput
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </SearchWrap>
          </FieldGroup>
        </FormGrid>
      </ControlsCard>

      {/* Stats */}
      <StatsRow>
        <StatPill accent={theme.text}>
          <div className="val">{stats.total}</div>
          <div className="lbl">Total</div>
        </StatPill>
        <StatPill accent="#10b981">
          <div className="val">{stats.present}</div>
          <div className="lbl">Present</div>
        </StatPill>
        <StatPill accent="#ef4444">
          <div className="val">{stats.absent}</div>
          <div className="lbl">Absent</div>
        </StatPill>
        <StatPill accent="#f59e0b">
          <div className="val">{stats.late}</div>
          <div className="lbl">Late</div>
        </StatPill>
      </StatsRow>

      {/* Export */}
      <ActionsRow>
        <ExportBtn onClick={exportToPDF}>
          <Download size={15} />
          Export PDF
        </ExportBtn>
      </ActionsRow>

      {/* Table */}
      <TableCard>
        {loading ? (
          <EmptyState>
            <SpinIcon size={36} color={theme.primary} />
            <p style={{ marginTop: 12 }}>Loading attendance…</p>
          </EmptyState>
        ) : filteredRoster.length === 0 ? (
          <EmptyState>
            <ClipboardList size={36} />
            <p>No students found</p>
          </EmptyState>
        ) : (
          <Table>
            <Thead>
              <tr>
                <Th>Student</Th>
                <Th>Status</Th>
                <Th>Notes</Th>
                <Th>History</Th>
              </tr>
            </Thead>
            <tbody>
              {filteredRoster.map((student) => {
                const data = attendanceData[student.id];
                return (
                  <Tr key={student.id}>
                    <Td>
                      <StudentName>{student.first_name} {student.last_name}</StudentName>
                    </Td>
                    <Td>
                      <StatusBadge status={data?.status}>
                        {getStatusIcon(data?.status)}
                        <StatusSelect
                          value={data?.status}
                          onChange={(e) => handleStatusChange(student.id, e.target.value)}
                        >
                          <option value="present">Present</option>
                          <option value="absent">Absent</option>
                          <option value="late">Late</option>
                        </StatusSelect>
                      </StatusBadge>
                    </Td>
                    <Td>
                      <NotesInput
                        value={data?.notes || ""}
                        onChange={(e) => handleNotesChange(student.id, e.target.value)}
                        placeholder="Notes…"
                      />
                    </Td>
                    <Td>
                      <HistoryBtn
                        onClick={() =>
                          navigate(`/admin/attendance/history/${student.id}?semesterId=${selectedSemester}`)
                        }
                        title="View history"
                      >
                        <History size={16} />
                      </HistoryBtn>
                    </Td>
                  </Tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </TableCard>

      {/* Save */}
      <SaveButton onClick={handleSubmit} disabled={submitting || !selectedSemester}>
        {submitting ? (
          <><SpinIcon size={16} /> Saving…</>
        ) : (
          <><Save size={16} /> Save Attendance</>
        )}
      </SaveButton>
    </Page>
  );
};

export default AttendanceMarking;