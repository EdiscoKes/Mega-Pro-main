
// src/pages/students/StudentDetails.jsx
import React, { useContext, useEffect, useState, useRef } from "react";
import styled from "styled-components";
import api from "../../api/api.js";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Auth/AuthContext.jsx";
import { useToast } from "../../components/Global/Toast.jsx";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  FaUserGraduate, FaEdit, FaChalkboardTeacher, FaUserFriends,
  FaFileAlt, FaTimes, FaCheck,
} from "react-icons/fa";

const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

/* ── Searchable Dropdown ── */
const SearchableSelect = ({ options, value, onChange, placeholder, displayFn }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  const filtered = options.filter(opt =>
    displayFn(opt).toLowerCase().includes(query.toLowerCase())
  );
  const selectedDisplay = value ? displayFn(value) : "";

  return (
    <DropdownWrapper>
      <DropdownInput
        ref={inputRef}
        type="text"
        value={open ? query : selectedDisplay}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        placeholder={value ? "" : placeholder}
      />
      {open && (
        <DropdownList>
          {filtered.length === 0 ? (
            <DropdownItem disabled>No options found</DropdownItem>
          ) : (
            filtered.map((opt) => (
              <DropdownItem key={opt.id} onClick={() => {
                onChange(opt); setQuery(""); setOpen(false); inputRef.current?.blur();
              }}>
                {displayFn(opt)}
              </DropdownItem>
            ))
          )}
        </DropdownList>
      )}
      {open && <Overlay onClick={() => setOpen(false)} />}
    </DropdownWrapper>
  );
};

export default function StudentDetails() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const id = window.location.pathname.split("/").pop();

  const [student, setStudent] = useState(null);
  const [attendanceStats, setAttendanceStats] = useState([]);
  const [feeSummary, setFeeSummary] = useState(null);
  const [recentGrades, setRecentGrades] = useState([]);

  const [showAssignClass, setShowAssignClass] = useState(false);
  const [showLinkParent, setShowLinkParent] = useState(false);

  const [classes, setClasses] = useState([]);
  const [parents, setParents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedParent, setSelectedParent] = useState(null);

  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingParents, setLoadingParents] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [linking, setLinking] = useState(false);



  const formatDOB = (dob) => {
    if (!dob) return "—";

    const date = new Date(dob);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",   // e.g. December
      day: "numeric",  // e.g. 1
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = await api.get(`/api/students/${id}`);
        setStudent(studentRes.data);

        let attendanceRes = { data: { attendance: [] } };
        try {
          attendanceRes = await api.get(`/api/attendance/student/${id}/history`);
        } catch (err) {
          if (err.response?.status !== 404) console.error(err);
        }
        processAttendanceData(attendanceRes.data.attendance || []);

        const feeRes = await api.get(`/api/fees/student/${id}`);
        const fees = feeRes.data.fees || [];
        setFeeSummary(fees.length > 0 ? fees[0] : null);

        const gradesRes = await api.get(`/api/grades/report/student/${id}`);
        setRecentGrades(gradesRes.data.reports?.[0]?.report_json?.grades || []);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    if (id) fetchData();
  }, [id]);

  const fetchClasses = async () => {
    if (classes.length > 0) return;
    setLoadingClasses(true);
    try {
      const res = await api.get("/api/classes");
      let classList = Array.isArray(res.data) ? res.data : (res.data?.classes || res.data?.data || []);
      setClasses(Array.isArray(classList) ? classList : []);
    } catch (err) {
      addToast("Could not load classes", "error");
    } finally {
      setLoadingClasses(false);
    }
  };

  const fetchParents = async () => {
    if (parents.length > 0) return;
    setLoadingParents(true);
    try {
      const res = await api.get("/api/parents");
      setParents(res.data);
    } catch (err) {
      addToast("Could not load parents", "error");
    } finally {
      setLoadingParents(false);
    }
  };

  const processAttendanceData = (records) => {
    const monthly = records.reduce((acc, rec) => {
      const month = new Date(rec.date).toLocaleString("default", { month: "short" });
      acc[month] = acc[month] || { Present: 0, Late: 0, Absent: 0 };
      acc[month][rec.status] = (acc[month][rec.status] || 0) + 1;
      return acc;
    }, {});
    setAttendanceStats(Object.keys(monthly).map(m => ({ month: m, ...monthly[m] })).slice(-6));
  };

  const handleAssignClass = async () => {
    if (!selectedClass) { addToast("Please select a class", "warning"); return; }
    setAssigning(true);
    try {
      await api.patch(`/api/students/${id}/assign-class`, { class_id: selectedClass.id });
      setStudent(prev => ({ ...prev, class_id: selectedClass.id, class_name: selectedClass.name }));
      addToast("Class assigned successfully!", "success");
      setShowAssignClass(false);
      setSelectedClass(null);
    } catch (err) {
      addToast("Failed to assign class", "error");
    } finally {
      setAssigning(false);
    }
  };

  const handleLinkParent = async () => {
    if (!selectedParent) { addToast("Please select a parent", "warning"); return; }
    setLinking(true);
    try {
      await api.patch(`/api/students/${id}/link-parent`, { parent_id: selectedParent.id });
      setStudent(prev => ({ ...prev, parent_id: selectedParent.id }));
      addToast("Parent linked successfully!", "success");
      setShowLinkParent(false);
      setSelectedParent(null);
    } catch (err) {
      addToast("Failed to link parent", "error");
    } finally {
      setLinking(false);
    }
  };

  if (loading) return <Center>Verifying session…</Center>;
  if (!user || !["admin", "teacher"].includes(user.role)) return <Center>Unauthorized Access</Center>;
  if (!student) return <Center>Loading student details…</Center>;

  const pieData = feeSummary && (feeSummary.total_due > 0 || feeSummary.amount_paid > 0)
    ? [
      { name: "Paid", value: parseFloat(feeSummary.amount_paid || 0) },
      { name: "Due", value: parseFloat(feeSummary.outstanding_balance || 0) },
      { name: "Credit", value: parseFloat(feeSummary.credit || 0) },
    ].filter(d => d.value > 0)
    : [];

  const classDisplay = (cls) => {
    if (!cls?.name) return "Unnamed Class";
    return cls.name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  };
  const parentDisplay = (p) => `${p.first_name} ${p.last_name} (${p.email})`;

  return (
    <Page>
      <Container>

        {/* Header */}
        <ProfileHeader>
          <ProfileLeft>
            <BigAvatar>{student.first_name[0]}{student.last_name[0]}</BigAvatar>
            <ProfileMeta>
              <StudentFullName>{student.first_name} {student.last_name}</StudentFullName>
              <AdmissionTag>#{student.admission_no}</AdmissionTag>
              {/* <StatusBadge active={student.active}>
                {student.active ? "Active" : "Inactive"}
              </StatusBadge> */}
            </ProfileMeta>
          </ProfileLeft>
          <EditBtn onClick={() => navigate(`/admin/students/edit/${id}`)}>
            <FaEdit /> Edit Profile
          </EditBtn>
        </ProfileHeader>

        {/* Info Grid */}
        <SectionLabel>Personal Information</SectionLabel>
        <InfoGrid>
          <InfoCard>
            <InfoLabel>Gender</InfoLabel>
            <InfoValue>{student.gender || "—"}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Date of Birth</InfoLabel>
            {/* <InfoValue>{student.dob ? new Date(student.dob).toLocaleDateString() : "—"}</InfoValue> */}

            <InfoValue>
              {student.dob
                ? new Date(student.dob).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
                : "—"}
            </InfoValue>


          </InfoCard>
          <InfoCard>
            <InfoLabel>Assigned Class</InfoLabel>
            <InfoValue>
              {student.class_name
                ? <ClassChip>{student.class_name}</ClassChip>
                : <MutedVal>Not assigned</MutedVal>}
            </InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Linked Parent</InfoLabel>
            <InfoValue>
              {student.parent_name ? (
                <div>
                  <strong>{student.parent_name}</strong>
                  <ParentEmail>{student.parent_email}</ParentEmail>
                </div>
              ) : <MutedVal>Not linked</MutedVal>}
            </InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Allergies</InfoLabel>
            <InfoValue>{student.allergies || <MutedVal>None recorded</MutedVal>}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Hobbies</InfoLabel>
            <InfoValue>{student.hobbies || <MutedVal>None recorded</MutedVal>}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Medical Notes</InfoLabel>
            <InfoValue>{student.medical_notes || <MutedVal>None recorded</MutedVal>}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Special Needs</InfoLabel>
            <InfoValue>{student.special_needs || <MutedVal>None recorded</MutedVal>}</InfoValue>
          </InfoCard>
        </InfoGrid>

        {/* Charts */}
        <SectionLabel>Performance Overview</SectionLabel>
        <ChartsGrid>
          <ChartCard>
            <ChartTitle>Attendance — Last 6 Months</ChartTitle>
            {attendanceStats.length ? (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={attendanceStats}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Present" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Late" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyChart>No attendance data available</EmptyChart>}
          </ChartCard>

          <ChartCard>
            <ChartTitle>Fee Payment Status</ChartTitle>
            {feeSummary ? (
              pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `₵${v.toLocaleString()}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : <EmptyChart>No fees recorded yet</EmptyChart>
            ) : <EmptyChart>No fee data available</EmptyChart>}
          </ChartCard>
        </ChartsGrid>

        {/* Recent Grades */}
        {recentGrades.length > 0 && (
          <>
            <SectionLabel>Recent Grades</SectionLabel>
            <GradesList>
              {recentGrades.slice(0, 5).map((g, i) => (
                <GradeRow key={i}>
                  <GradeTitle>{g.title}</GradeTitle>
                  <GradeRight>
                    <GradePct>{g.percentage.toFixed(1)}%</GradePct>
                    <GradeBadge grade={g.letter_grade}>{g.letter_grade}</GradeBadge>
                  </GradeRight>
                </GradeRow>
              ))}
            </GradesList>
          </>
        )}

        {/* Action Row */}
        <ActionsRow>
          <ActionButton primary onClick={() => { setShowAssignClass(true); fetchClasses(); }}>
            <FaChalkboardTeacher /> Assign to Class
          </ActionButton>
          <ActionButton onClick={() => { setShowLinkParent(true); fetchParents(); }}>
            <FaUserFriends /> Link Parent
          </ActionButton>
          <ActionButton onClick={() => navigate(`/admin/students/${student.id}/academic-report`)}>
            <FaFileAlt /> Full Report
          </ActionButton>
        </ActionsRow>
      </Container>

      {/* Assign Class Modal */}
      {showAssignClass && (
        <ModalBackdrop onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Assign to Class</ModalTitle>
              <CloseBtn onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}><FaTimes /></CloseBtn>
            </ModalHeader>
            {loadingClasses ? (
              <ModalLoading>Loading classes…</ModalLoading>
            ) : (
              <SearchableSelect
                options={classes}
                value={selectedClass}
                onChange={setSelectedClass}
                placeholder="Type to search classes…"
                displayFn={classDisplay}
              />
            )}
            <ModalFooter>
              <ModalCancelBtn onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}>Cancel</ModalCancelBtn>
              <ModalConfirmBtn onClick={handleAssignClass} disabled={!selectedClass || assigning}>
                {assigning ? "Assigning…" : <><FaCheck /> Assign</>}
              </ModalConfirmBtn>
            </ModalFooter>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Link Parent Modal */}
      {showLinkParent && (
        <ModalBackdrop onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Link Parent Account</ModalTitle>
              <CloseBtn onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}><FaTimes /></CloseBtn>
            </ModalHeader>
            {loadingParents ? (
              <ModalLoading>Loading parents…</ModalLoading>
            ) : (
              <SearchableSelect
                options={parents}
                value={selectedParent}
                onChange={setSelectedParent}
                placeholder="Search parents by name or email…"
                displayFn={parentDisplay}
              />
            )}
            <ModalFooter>
              <ModalCancelBtn onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}>Cancel</ModalCancelBtn>
              <ModalConfirmBtn onClick={handleLinkParent} disabled={!selectedParent || linking}>
                {linking ? "Linking…" : <><FaCheck /> Link Parent</>}
              </ModalConfirmBtn>
            </ModalFooter>
          </Modal>
        </ModalBackdrop>
      )}
    </Page>
  );
}

/* ══════════════════════════════════════════
   STYLES
══════════════════════════════════════════ */

const Page = styled.div`
  min-height: 100vh;
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
`;

const ProfileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;
`;

const ProfileLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const BigAvatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 1.6rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: grid;
  place-items: center;
  flex-shrink: 0;

  @media (max-width: 480px) { width: 56px; height: 56px; font-size: 1.2rem; border-radius: 14px; }
`;

const ProfileMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const StudentFullName = styled.h1`
  margin: 0;
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const AdmissionTag = styled.span`
  font-size: 13px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  background: ${({ active }) => active ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)"};
  color: ${({ active }) => active ? "#10b981" : "#ef4444"};
  width: fit-content;
`;

const EditBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;

  &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
`;

const SectionLabel = styled.h2`
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.muted};
  margin: 0 0 14px;
  transition: color 0.35s;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
  margin-bottom: 36px;

  @media (max-width: 480px) { grid-template-columns: 1fr 1fr; gap: 10px; }
`;

const InfoCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;
  transition: background 0.35s, border-color 0.35s;
`;

const InfoLabel = styled.div`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 6px;
`;

const InfoValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  color: ${({ theme }) => theme.text};
  word-break: break-word;
`;

const ClassChip = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
`;

const MutedVal = styled.span`
  color: ${({ theme }) => theme.muted};
  font-style: italic;
  font-weight: 400;
`;

const ParentEmail = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  font-weight: 400;
  margin-top: 2px;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 36px;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const ChartCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: background 0.35s, border-color 0.35s;
`;

const ChartTitle = styled.h3`
  margin: 0 0 16px;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  text-align: center;
`;

const EmptyChart = styled.div`
  height: 200px;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  font-style: italic;
`;

const GradesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 36px;
`;

const GradeRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 14px 16px;
  transition: background 0.35s;
`;

const GradeTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

const GradeRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const GradePct = styled.span`
  font-size: 13px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
`;

const GradeBadge = styled.span`
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  background: ${({ grade }) =>
    grade === "A" ? "#10b981" :
      grade === "B" ? "#3b82f6" :
        grade === "C" ? "#f59e0b" : "#ef4444"};
`;

const ActionsRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 12px;
  border: 1px solid ${({ primary, theme }) => primary ? "transparent" : theme.border};
  background: ${({ primary, theme }) => primary
    ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
    : theme.surface};
  color: ${({ primary, theme }) => primary ? "#fff" : theme.text};
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  box-shadow: ${({ primary }) => primary ? "0 4px 14px rgba(0,0,0,0.15)" : "none"};
  transition: all 0.2s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: 480px) {
    flex: 1;
    justify-content: center;
    padding: 12px 12px;
    font-size: 13px;
  }
`;

/* Dropdown */
const DropdownWrapper = styled.div`position: relative; margin: 16px 0;`;

const DropdownInput = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const DropdownList = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  z-index: 20;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
`;

const DropdownItem = styled.div`
  padding: 11px 14px;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  cursor: ${({ disabled }) => disabled ? "not-allowed" : "pointer"};
  color: ${({ disabled, theme }) => disabled ? theme.muted : theme.text};
  transition: background 0.15s;

  &:hover { background: ${({ theme, disabled }) => disabled ? "none" : theme.hoverBg}; }
  &:not(:last-child) { border-bottom: 1px solid ${({ theme }) => theme.border}; }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10;
`;

/* Modals */
const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  z-index: 2000;
  padding: 16px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  width: 90%;
  max-width: 420px;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
`;

const ModalTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const CloseBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 13px;
  transition: all 0.15s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; color: ${({ theme }) => theme.text}; }
`;

const ModalLoading = styled.div`
  padding: 24px;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
`;

const ModalFooter = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 8px;
`;

const ModalCancelBtn = styled.button`
  padding: 11px 18px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ModalConfirmBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 11px 18px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

const Center = styled.div`
  min-height: 70vh;
  display: grid;
  place-items: center;
  font-size: 1rem;
  color: ${({ theme }) => theme.muted};
`;

