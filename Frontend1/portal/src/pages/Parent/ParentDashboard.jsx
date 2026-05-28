



import React, { useEffect, useState } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import { Link } from 'react-router-dom';
import api from "../../api/api.js";
import {
  FaUserGraduate, FaCalendarCheck, FaMoneyBillWave,
  FaChartLine, FaBullseye, FaCalendarAlt, FaClock,
  FaExclamationCircle, FaTag, FaFilter, FaChevronDown, FaTimes
} from 'react-icons/fa';

/* ─── Animations ─────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

/* ─── Layout ──────────────────────────────────────── */
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 768px) { padding: 16px; }
`;

const PageHeader = styled.div`
  margin-bottom: 28px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;

  .left h1 {
    margin: 0 0 6px;
    font-size: clamp(1.4rem, 4vw, 2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    transition: color 0.35s;
  }
  .left p {
    margin: 0;
    font-size: 0.88rem;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

/* ─── Semester Selector ───────────────────────────── */
const SemesterSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const PillBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 18px;
  border-radius: 999px;
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active
    ? `linear-gradient(135deg, ${theme.primary}22, ${theme.primary}10)`
    : theme.surface};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.muted};
  font-size: 12.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
`;

const FilterLabel = styled.span`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.muted};
  white-space: nowrap;
`;

const ActiveDot = styled.span`
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  margin-left: 2px;
  flex-shrink: 0;
`;

/* ─── Filter Bar ────────────────────────────────────*/
const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 14px 20px;
  margin-bottom: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const Divider = styled.div`
  width: 1px;
  height: 28px;
  background: ${({ theme }) => theme.border};
  flex-shrink: 0;
  @media (max-width: 600px) { display: none; }
`;

/* ─── Ward Selector ──────────────────────────────── */
const WardSelectorGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 28px;
`;

const WardCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  border-radius: 16px;
  padding: 18px 20px;
  flex: 1;
  min-width: 220px;
  cursor: pointer;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: all 0.25s;
  &:hover { transform: translateY(-3px); box-shadow: ${({ theme }) => theme.shadow}; }
  h3 {
    margin: 0 0 6px; font-size: 1rem; font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
    transition: color 0.35s;
  }
  p {
    margin: 0; font-size: 12px; color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace; transition: color 0.35s;
  }
`;

/* ─── Empty / Loading ─────────────────────────────── */
const EmptyCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 48px 32px; text-align: center;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  h2 { margin: 0 0 10px; font-size: 1.2rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
  p  { margin: 0; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
`;

const LoadingWrap = styled.div`
  display: flex; align-items: center; justify-content: center;
  min-height: 40vh; color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif; font-size: 14px; gap: 10px;
`;

const ErrorBanner = styled.div`
  display: flex; align-items: center; gap: 10px;
  background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
  border-radius: 14px; padding: 16px 20px; color: #ef4444;
  font-family: 'Sora', sans-serif; font-size: 14px; margin-bottom: 20px;
`;

/* ─── Section Header ─────────────────────────────── */
const SectionHeader = styled.div`
  display: flex; align-items: center; gap: 10px; margin: 28px 0 16px;
  h2 {
    margin: 0; font-size: 1.1rem; font-weight: 800;
    font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
    transition: color 0.35s;
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }
`;

const SemesterChip = styled.span`
  font-size: 11px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  background: ${({ theme }) => theme.backgroundAlt || theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 2px 10px;
  border-radius: 20px;
`;

const TermChip = styled.span`
  font-size: 11px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  color: #f59e0b;
  background: #f59e0b18;
  border: 1px solid #f59e0b44;
  padding: 2px 10px;
  border-radius: 20px;
`;

/* ─── Stats Grid ──────────────────────────────────── */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin-bottom: 24px;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 4px solid ${({ $color }) => $color};
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
  &:hover { transform: translateY(-2px); }
  .icon { font-size: 2rem; color: ${({ $color }) => $color}; flex-shrink: 0; margin-top: 2px; }
  .label {
    margin: 0 0 4px; font-size: 11px; font-weight: 700;
    font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
    letter-spacing: 0.06em; color: ${({ theme }) => theme.muted}; transition: color 0.35s;
  }
  .value {
    margin: 0; font-size: 1.5rem; font-weight: 800;
    font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s;
  }
  .sub {
    margin: 3px 0 0; font-size: 11px; color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
  }
`;

/* ─── Fee Status Badge ────────────────────────────── */
const FeeBadge = styled.span`
  display: inline-block;
  font-size: 10px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.05em;
  padding: 2px 8px; border-radius: 20px; margin-top: 5px;
  background: ${({ $status }) =>
    $status === 'paid' ? '#d1fae5' :
      $status === 'partial' ? '#fef3c7' :
        $status === 'overdue' ? '#fee2e2' : '#f3f4f6'};
  color: ${({ $status }) =>
    $status === 'paid' ? '#065f46' :
      $status === 'partial' ? '#92400e' :
        $status === 'overdue' ? '#991b1b' : '#374151'};
`;

/* ─── Loading Skeleton for stat cards ────────────── */
const SkeletonPulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

const SkeletonVal = styled.div`
  width: 80px; height: 28px; border-radius: 8px;
  background: ${({ theme }) => theme.border};
  animation: ${SkeletonPulse} 1.4s ease infinite;
`;

/* ─── Events ──────────────────────────────────────── */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  @media (max-width: 480px) { padding: 14px; border-radius: 12px; }
`;

const EventsHead = styled.div`
  display: flex; align-items: center; gap: 8px;
  font-size: 0.88rem; font-weight: 700; font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text}; margin-bottom: 14px; padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: color 0.35s, border-color 0.35s;
  svg { color: #3b82f6; }
`;

const EventList = styled.div`
  display: flex; flex-direction: column; gap: 7px;
  max-height: 280px; overflow-y: auto; scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.border} transparent;
  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
`;

const EventCard = styled.div`
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 11px; animation: ${fadeUp} 0.28s ease both;
  animation-delay: ${({ $i }) => $i * 0.05}s;
  transition: background 0.18s, border-color 0.18s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; border-color: ${({ theme }) => theme.primary}; }
`;

const EventAccent = styled.div`width: 3px; min-height: 34px; align-self: stretch; border-radius: 3px; background: ${({ $c }) => $c}; flex-shrink: 0;`;
const EventBody = styled.div`flex: 1; min-width: 0;`;
const EventTitle = styled.p`font-size: 0.84rem; font-weight: 700; color: ${({ theme }) => theme.text}; margin: 0 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
const EventDesc = styled.p`font-size: 0.75rem; color: ${({ theme }) => theme.muted}; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'Sora', sans-serif; transition: color 0.35s;`;
const EventMeta = styled.div`display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0;`;
const EventDate = styled.span`font-size: 0.72rem; font-weight: 700; color: ${({ theme }) => theme.primary}; white-space: nowrap; font-family: 'JetBrains Mono', monospace; transition: color 0.35s;`;
const EventTime = styled.span`display: flex; align-items: center; gap: 3px; font-size: 0.7rem; color: ${({ theme }) => theme.muted}; transition: color 0.35s;`;
const AllDayBadge = styled.span`font-size: 0.62rem; font-weight: 700; color: #059669; background: #d1fae5; padding: 2px 7px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.04em;`;
const EmptyEvents = styled.div`
  display: flex; flex-direction: column; align-items: center; gap: 7px;
  padding: 28px 16px; text-align: center;
  svg { opacity: 0.2; color: ${({ theme }) => theme.muted}; }
  p { margin: 0; font-size: 0.84rem; font-weight: 600; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; }
  small { font-size: 0.73rem; color: ${({ theme }) => theme.muted}; }
`;

/* ─── Quick Links ─────────────────────────────────── */
const QuickLinksRow = styled.div`
  display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px;
  @media (max-width: 480px) { flex-direction: column; }
`;

const QuickLink = styled(Link)`
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary}08);
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary}30;
  padding: 11px 20px; border-radius: 999px; text-decoration: none;
  font-size: 13px; font-weight: 700; font-family: 'Sora', sans-serif; transition: all 0.2s;
  &:hover { background: linear-gradient(135deg, ${({ theme }) => theme.primary}30, ${({ theme }) => theme.primary}15); transform: translateY(-1px); box-shadow: 0 4px 14px ${({ theme }) => theme.primary}22; }
  @media (max-width: 480px) { justify-content: center; }
`;

/* ─── Helpers ─────────────────────────────────────── */
const fmtDate = (str) => {
  const d = new Date(str);
  if (!str || isNaN(d)) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const fmtGHS = (val) => {
  const n = parseFloat(val);
  if (isNaN(n)) return '—';
  return `GHS ${n.toFixed(2)}`;
};

const feeColor = (status) => {
  if (status === 'paid') return '#10b981';
  if (status === 'partial') return '#f59e0b';
  if (status === 'overdue') return '#ef4444';
  return '#6b7280';
};

/* ─── Known terms fallback (matches your DB values) ── */
const KNOWN_TERMS = [''];

/* ─── Main Component ─────────────────────────────── */
const ParentDashboard = () => {
  const theme = useTheme();

  const [parentName, setParentName] = useState('Parent');
  const [wards, setWards] = useState([]);
  const [selectedWard, setSelectedWard] = useState(null);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState(null);

  // Term filter — drives the fee card
  const [selectedTerm, setSelectedTerm] = useState('');
  // Populated from real fee data after fetch
  const [availableTerms, setAvailableTerms] = useState([]);

  // Per-ward-per-semester data
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [feeSummary, setFeeSummary] = useState(null);
  const [reportSummary, setReportSummary] = useState(null);
  const [wardLoading, setWardLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ── 1. Profile + wards + semesters ─────────────── */
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        setError(null);

        const [profileRes, wardsRes, semRes] = await Promise.all([
          api.get('/api/parents/profile'),
          api.get('/api/parents/my-wards'),
          api.get('/grade-page/semesters'),
        ]);

        setParentName(profileRes.data.first_name || 'Parent');

        const loadedWards = wardsRes.data || [];
        setWards(loadedWards);
        if (loadedWards.length === 1) setSelectedWard(loadedWards[0]);

        const semList = semRes.data || [];
        setSemesters(semList);
        setSelectedSemester(semList.find(s => s.is_active) || semList[0] || null);

      } catch (err) {
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  /* ── 2. Events ───────────────────────────────────── */
  useEffect(() => {
    api.get("/api/upcomingEvents")
      .then(res => setEvents(res.data.filter(
        e => !e.role || e.role === "all" || e.role === "parent"
      )))
      .catch(() => { });
  }, []);

  /* ── 3. Ward details ─────────────────────────────── */
  useEffect(() => {
    if (!selectedWard || !selectedSemester) return;

    const studentId = selectedWard.id;
    const semesterId = selectedSemester.id;

    const fetchWardDetails = async () => {
      setWardLoading(true);
      setAttendanceSummary(null);
      setFeeSummary(null);
      setReportSummary(null);

      // ── Attendance ────────────────────────────────
      try {
        const attRes = await api.get(
          `api/attendance/student/${studentId}/history`,
          { params: { semesterId } }
        );
        const records = attRes.data.attendance || [];
        const present = records.filter(r => r.status?.toLowerCase() === 'present').length;
        const absent = records.filter(r => r.status?.toLowerCase() === 'absent').length;
        const late = records.filter(r => r.status?.toLowerCase() === 'late').length;
        const rate = records.length > 0
          ? ((present / records.length) * 100).toFixed(0) + '%'
          : '—';
        setAttendanceSummary({ rate, present, absent, late, total: records.length });
      } catch {
        setAttendanceSummary({ rate: '—', present: 0, absent: 0, late: 0, total: 0 });
      }

      // ── Fees ─────────────────────────────────────
      // Fetch ALL rows for the semester (no term param) so we can:
      // (a) build the term picker from real data
      // (b) filter client-side for the summary values
      try {
        const feeRes = await api.get(
          `/api/fees/parent/${studentId}/fees`,
          { params: { semesterId } }          // intentionally no term param here
        );

        const allRows = feeRes.data || [];

        // Derive available terms from real data
        const terms = [...new Set(allRows.map(r => r.term).filter(Boolean))].sort();
        setAvailableTerms(terms);

        // If selectedTerm no longer exists in new data, clear it
        const activeTerm = terms.includes(selectedTerm) ? selectedTerm : '';
        if (activeTerm !== selectedTerm) setSelectedTerm('');

        // Client-side filter
        const feeRows = activeTerm
          ? allRows.filter(r => r.term === activeTerm)
          : allRows;

        const totalDue = feeRows.reduce((s, r) => s + parseFloat(r.total_due || 0), 0);
        const totalPaid = feeRows.reduce((s, r) => s + parseFloat(r.amount_paid || 0), 0);
        const outstanding = feeRows.reduce((s, r) => s + parseFloat(r.outstanding_balance || 0), 0);
        const credit = feeRows.reduce((s, r) => s + parseFloat(r.credit || 0), 0);

        const statuses = feeRows.map(r => r.status);
        const overallStatus =
          statuses.includes('overdue') ? 'overdue' :
            statuses.includes('partial') ? 'partial' :
              statuses.length > 0 && statuses.every(s => s === 'paid') ? 'paid' : 'pending';

        setFeeSummary({
          outstanding: fmtGHS(outstanding),
          totalDue: fmtGHS(totalDue),
          totalPaid: fmtGHS(totalPaid),
          credit: credit > 0 ? fmtGHS(credit) : null,
          status: overallStatus,
          hasRecords: feeRows.length > 0,
          term: activeTerm || null,
          semester_id: semesterId,
        });
      } catch (err) {
        console.error('Fee summary fetch error:', err);
        setFeeSummary(null);
      }

      // ── Academic report ───────────────────────────
      try {
        const reportRes = await api.get(
          `/api/parents/student/${studentId}/report`,
          { params: { semesterId } }
        );
        const subjects = reportRes.data.subjects || [];
        const avg = subjects.length > 0
          ? (subjects.reduce((s, sub) => s + parseFloat(sub.average || 0), 0) / subjects.length).toFixed(1)
          : null;
        setReportSummary({
          average: avg ? avg + '%' : '—',
          grade: subjects[0]?.letterGrade || '—',
          subjectCount: subjects.length,
        });
      } catch {
        setReportSummary({ average: '—', grade: '—', subjectCount: 0 });
      }

      setWardLoading(false);
    };

    fetchWardDetails();
  }, [selectedWard, selectedSemester, selectedTerm]);

  /* ─────────────────────────────────────────────────── */

  if (loading) return <Page><LoadingWrap>Loading dashboard…</LoadingWrap></Page>;

  // Which term list to show: real data first, fallback to known list
  const termOptions = availableTerms.length > 0 ? availableTerms : KNOWN_TERMS;

  return (
    <Page>
      <PageHeader>
        <div className="left">
          <h1>Welcome back, {parentName}! 👋</h1>
          {wards.length > 0 && (
            <p>Monitoring {wards.length} child{wards.length !== 1 ? 'ren' : ''}</p>
          )}
        </div>

        {/* ── Semester Switcher ── */}
        {/* {semesters.length > 0 && (
          <SemesterSelector>
            <FilterLabel>Semester:</FilterLabel>
            {semesters.map(sem => (
              <PillBtn
                key={sem.id}
                $active={selectedSemester?.id === sem.id}
                onClick={() => {
                  setSelectedSemester(sem);
                  setSelectedTerm(''); // reset term on semester switch
                }}
              >
                {sem.name || `Semester ${sem.id}`}
                {sem.is_active && <ActiveDot title="Currently active" />}
              </PillBtn>
            ))}
          </SemesterSelector>
        )} */}

        {/* ── Semester Dropdown Filter ── */}
        {semesters.length > 0 && (
          <DropdownWrapper theme={theme}>
            <FilterLabel>Semester:</FilterLabel>

            <DropdownTrigger
              $active={!!selectedSemester}
              $open={dropdownOpen}
              onClick={() => setDropdownOpen(prev => !prev)}
              theme={theme}
            >
              <FaFilter size={11} />

              {selectedSemester
                ? selectedSemester.name || `Semester ${selectedSemester.id}`
                : 'Select Semester'}

              <FaChevronDown size={11} className="chevron" />
            </DropdownTrigger>

            {dropdownOpen && (
              <DropdownMenu theme={theme}>
                <DropdownSection theme={theme}>
                  <DropdownSectionLabel theme={theme}>
                    Choose Semester
                  </DropdownSectionLabel>

                  {semesters.map(sem => (
                    <DropdownItem
                      theme={theme}
                      key={sem.id}
                      $active={selectedSemester?.id === sem.id}
                      onClick={() => {
                        setSelectedSemester(sem);
                        setSelectedTerm('');
                        setDropdownOpen(false);
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <span>
                          {sem.name || `Semester ${sem.id}`}
                        </span>

                        {sem.is_active && (
                          <ActiveDot title="Currently active" />
                        )}
                      </div>

                      <span className="check" />
                    </DropdownItem>
                  ))}

                  {/* Clear selection */}
                  {/* {selectedSemester && (
                    <ClearBtn
                      onClick={() => {
                        setSelectedSemester(null);
                        setSelectedTerm('');
                        setDropdownOpen(false);
                      }}

                      theme={theme}
                    >
                      <FaTimes size={11} />
                      Clear Semester
                    </ClearBtn>
                  )} */}



                  {selectedSemester && (
                    <div
                      style={{
                        borderTop: `1px solid ${theme.border || 'rgba(255,255,255,0.08)'}`,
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
                          setSelectedSemester(null);
                          setSelectedTerm('');
                          setDropdownOpen(false);
                        }}
                      >
                        <FaTimes size={11} />
                        Clear Semester
                      </ClearBtn>
                    </div>
                  )}

                </DropdownSection>
              </DropdownMenu>
            )}
          </DropdownWrapper>
        )}

      </PageHeader>

      {error && (
        <ErrorBanner><FaExclamationCircle size={16} />{error}</ErrorBanner>
      )}

      {/* Ward Selector */}
      {wards.length > 1 && (
        <WardSelectorGrid>
          {wards.map(ward => (
            <WardCard
              key={ward.id}
              $active={selectedWard?.id === ward.id}
              onClick={() => {
                setSelectedWard(ward);
                setSelectedTerm(''); // reset term on ward switch
              }}
            >
              <h3>{ward.first_name} {ward.last_name}</h3>
              <p>{ward.code || ward.admission_no || '—'} • {ward.class_name || 'No class'}</p>
            </WardCard>
          ))}
        </WardSelectorGrid>
      )}

      {wards.length === 0 && (
        <EmptyCard>
          <h2>No wards linked yet</h2>
          <p>Contact the school admin to link your child(ren) to your account.</p>
        </EmptyCard>
      )}

      {selectedWard && (
        <>
          <SectionHeader>
            <FaUserGraduate size={18} color={theme.primary} />
            <h2>
              {selectedWard.first_name} {selectedWard.last_name}'s Overview
              {selectedSemester && (
                <SemesterChip>
                  {selectedSemester.name || `Semester ${selectedSemester.id}`}
                </SemesterChip>
              )}
              {selectedTerm && <TermChip>{selectedTerm}</TermChip>}
            </h2>
          </SectionHeader>

          {/* ── Term Filter Bar ── */}
          <FilterBar>
            <FilterGroup>
              <FaTag size={11} color={theme.muted} />
              <FilterLabel>Fee Term:</FilterLabel>
              {/* <PillBtn
                $active={selectedTerm === ''}
                onClick={() => setSelectedTerm('')}
                style={{ fontSize: '11.5px', padding: '7px 14px' }}
              >
                All Terms
              </PillBtn> */}
              {termOptions.map(term => (
                <PillBtn
                  key={term}
                  $active={selectedTerm === term}
                  onClick={() => setSelectedTerm(term)}
                  style={{ fontSize: '11.5px', padding: '7px 14px' }}
                >
                  {term}
                </PillBtn>
              ))}
            </FilterGroup>

            {selectedTerm && (
              <>
                <Divider />
                <FilterLabel style={{ color: '#f59e0b' }}>
                  Showing fees for: {selectedTerm}
                </FilterLabel>
              </>
            )}
          </FilterBar>

          <StatsGrid>

            {/* ── Attendance ── */}
            <StatCard $color="#10b981">
              <div className="icon"><FaCalendarCheck /></div>
              <div>
                <p className="label">Attendance Rate</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{attendanceSummary?.rate || '—'}</p>
                }
                {!wardLoading && attendanceSummary?.total > 0 && (
                  <>
                    <p className="sub">{attendanceSummary.present}/{attendanceSummary.total} days present</p>
                    {attendanceSummary.absent > 0 && (
                      <p className="sub" style={{ color: '#ef4444' }}>
                        {attendanceSummary.absent} absent{attendanceSummary.late > 0 ? `, ${attendanceSummary.late} late` : ''}
                      </p>
                    )}
                  </>
                )}
              </div>
            </StatCard>


            <StatCard $color={feeColor(feeSummary?.status)}>
              <div className="icon"><FaMoneyBillWave /></div>

              <div>
                <p className="label">
                  Fee Balance
                  {/* {feeSummary?.semester_id ? ` · Semester ${feeSummary.semester_id}` : ''} */}
                </p>

                {/* MAIN VALUE */}
                {wardLoading ? (
                  <SkeletonVal />
                ) : (
                  <p className="value">
                    {feeSummary?.hasRecords ? feeSummary?.outstanding : '—'}
                  </p>
                )}

                {/* DETAILS */}
                {!wardLoading && feeSummary?.hasRecords && (
                  <>
                    <p className="sub">Due: {feeSummary?.totalDue || '—'}</p>
                    <p className="sub">Paid: {feeSummary?.totalPaid || '—'}</p>

                    {feeSummary?.credit && (
                      <p className="sub" style={{ color: '#10b981' }}>
                        Credit: {feeSummary.credit}
                      </p>
                    )}

                    <FeeBadge $status={feeSummary?.status || 'pending'}>
                      {feeSummary?.status || 'pending'}
                    </FeeBadge>
                  </>
                )}

                {/* EMPTY STATE */}
                {!wardLoading && feeSummary !== null && !feeSummary?.hasRecords && (
                  <p className="sub">
                    No fee records for Semester {feeSummary?.semester_id || '—'}
                  </p>
                )}
              </div>
            </StatCard>

            {/* ── Overall Average ── */}
            <StatCard $color="#3b82f6">
              <div className="icon"><FaChartLine /></div>
              <div>
                <p className="label">Overall Average</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{reportSummary?.average || '—'}</p>
                }
                {!wardLoading && reportSummary?.subjectCount > 0 && (
                  <p className="sub">
                    {reportSummary.subjectCount} subject{reportSummary.subjectCount !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </StatCard>

            {/* ── Latest Grade ── */}
            <StatCard $color="#f59e0b">
              <div className="icon"><FaBullseye /></div>
              <div>
                <p className="label">Latest Grade</p>
                {wardLoading
                  ? <SkeletonVal />
                  : <p className="value">{reportSummary?.grade || '—'}</p>
                }
              </div>
            </StatCard>

          </StatsGrid>

          {/* ── Events ── */}
          <Card>
            <EventsHead>
              <FaCalendarAlt size={13} />
              Upcoming Events
            </EventsHead>
            {events.length === 0 ? (
              <EmptyEvents>
                <FaCalendarAlt size={28} />
                <p>No upcoming events scheduled.</p>
                <small>You'll be notified when new events are added.</small>
              </EmptyEvents>
            ) : (
              <EventList>
                {events.map((event, i) => {
                  const start = fmtDate(event?.event_date);
                  const end = fmtDate(event?.end_date);
                  const accent = ACCENTS[i % ACCENTS.length];
                  const dateLabel = start
                    ? (end && end !== start ? `${start} → ${end}` : start)
                    : null;
                  return (
                    <EventCard key={event.id} $i={i}>
                      <EventAccent $c={accent} />
                      <EventBody>
                        <EventTitle>{event.title}</EventTitle>
                        {event.description && <EventDesc>{event.description}</EventDesc>}
                      </EventBody>
                      <EventMeta>
                        {dateLabel && <EventDate>{dateLabel}</EventDate>}
                        {event.is_all_day ? (
                          <AllDayBadge>All Day</AllDayBadge>
                        ) : event.start_time ? (
                          <EventTime>
                            <FaClock size={9} />
                            {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
                          </EventTime>
                        ) : null}
                      </EventMeta>
                    </EventCard>
                  );
                })}
              </EventList>
            )}
          </Card>

          {/* ── Quick Links ── */}
          <QuickLinksRow>
            <QuickLink to={`/parent/student/${selectedWard.id}/attendance`}>
              <FaCalendarCheck size={13} /> Full Attendance
            </QuickLink>
            <QuickLink to={`/parent/student/${selectedWard.id}/fees`}>
              <FaMoneyBillWave size={13} /> Fee Details
            </QuickLink>
            <QuickLink to={`/parent/student/${selectedWard.id}/reports`}>
              <FaChartLine size={13} /> Academic Report
            </QuickLink>
          </QuickLinksRow>
        </>
      )}
    </Page>
  );
};


const DropdownWrapper = ({ children }) => (
  <div
    style={{
      position: 'relative',
      display: 'inline-block',
    }}
  >
    {children}
  </div>
);



const DropdownTrigger = ({ children, onClick, $active, $open, theme }) => (
  <button
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 14px',
      borderRadius: '12px',
      border: $active
        ? `1px solid ${theme.primary}`
        : `1px solid ${theme.border}`,
      background: $open
        ? `${theme.primary}20`
        : theme.surface,
      color: theme.text,
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: 500,
      minWidth: '200px',
      justifyContent: 'space-between',
    }}
  >
    {children}
  </button>
);



const DropdownMenu = ({ children, theme }) => (
  <div
    style={{
      position: 'absolute',
      top: '110%',
      left: 0,
      minWidth: '220px',
      background: theme.surface,
      border: `1px solid ${theme.border}`,
      borderRadius: '14px',
      padding: '8px',
      zIndex: 1000,
      boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
    }}
  >
    {children}
  </div>
);



const DropdownSection = ({ children, theme }) => (
  <div
    className="dropdown-scroll"
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      maxHeight: '220px',
      overflowY: 'auto',
      paddingRight: '4px',
    }}
  >
    {children}
  </div>
);

const DropdownSectionLabel = ({ children, theme }) => (
  <div
    style={{
      fontSize: '11px',
      textTransform: 'uppercase',
      color: theme.muted,
      padding: '6px 10px',
      fontWeight: 600,
      letterSpacing: '0.05em',
    }}
  >
    {children}
  </div>
);


const DropdownItem = ({ children, onClick, $active, theme }) => (
  <div
    onClick={onClick}
    style={{
      padding: '10px 12px',
      borderRadius: '10px',
      cursor: 'pointer',
      background: $active ? `${theme.primary}20` : 'transparent',
      color: $active ? theme.primary : theme.text,
      fontSize: '13px',
      transition: '0.2s',
    }}
  >
    {children}
  </div>
);


const ClearBtn = ({ children, onClick, theme }) => (
  <button
    onClick={onClick}
    style={{
      marginTop: '8px',
      width: '100%',
      border: 'none',
      borderRadius: '10px',
      padding: '10px',
      cursor: 'pointer',
      background: theme.border,
      color: theme.text,
      fontSize: '12px',
    }}
  >
    {children}
  </button>
);

export default ParentDashboard;