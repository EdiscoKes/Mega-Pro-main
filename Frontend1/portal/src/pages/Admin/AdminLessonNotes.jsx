// src/pages/Admin/AdminLessonNotes.jsx
import React, { useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import {
    FaBook, FaChevronRight, FaCloudUploadAlt,
    FaUsers, FaLayerGroup, FaFileAlt, FaChalkboard,
    FaFilter, FaCog,
} from 'react-icons/fa';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import AdminTemplateManager from './AdminTemplateManager';

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════ */
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  @media (max-width: 768px) { padding: 18px 14px; }
`;

const TopBar = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 12px; margin-bottom: 28px;
`;

const PageTitle = styled.h1`
  margin: 0; font-size: clamp(1.2rem, 3vw, 1.55rem);
  font-weight: 800; font-family: 'Sora', sans-serif;
  display: flex; align-items: center; gap: 10px;
`;

const TabRow = styled.div`
  display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 28px;
`;

const Tab = styled.button`
  padding: 9px 20px; border-radius: 50px;
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active ? theme.primary + '18' : theme.surface};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
  font-size: 13px; font-weight: 700;
  font-family: 'Sora', sans-serif; cursor: pointer;
  transition: all 0.2s;
  display: flex; align-items: center; gap: 7px;
  &:hover { border-color: ${({ theme }) => theme.primary}; }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px; margin-bottom: 28px;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 20px 22px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  position: relative; overflow: hidden;
  transition: background 0.35s, border-color 0.35s;

  &::after {
    content: '';
    position: absolute;
    top: -30px; right: -30px;
    width: 90px; height: 90px;
    border-radius: 50%;
    background: ${({ $color }) => $color || '#3b82f6'}18;
  }
`;

const StatLabel = styled.p`
  margin: 0 0 6px; font-size: 10.5px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
`;

const StatValue = styled.h3`
  margin: 0; font-size: 2rem; font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ $color }) => $color || 'inherit'};
`;

const FilterRow = styled.div`
  display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 20px;
`;

const FilterSelect = styled.select`
  padding: 9px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13px; font-family: 'Sora', sans-serif;
  outline: none; cursor: pointer;
  transition: border-color 0.2s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; }
`;

const MonthsTable = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px; overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
`;

const TableHead = styled.div`
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr 80px;
  padding: 12px 20px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  gap: 12px;

  @media (max-width: 680px) {
    grid-template-columns: 2fr 1fr 60px;
  }
`;

const HeadCell = styled.span`
  font-size: 10.5px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};

  @media (max-width: 680px) {
    &.hide-mobile { display: none; }
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr 80px;
  padding: 14px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  align-items: center; gap: 12px;
  cursor: pointer; transition: background 0.2s;
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }

  @media (max-width: 680px) {
    grid-template-columns: 2fr 1fr 60px;
  }
`;

const MonthName = styled.div`
  font-weight: 700; font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  display: flex; align-items: center; gap: 8px;
`;

const TeacherBadge = styled.div`
  font-size: 12.5px; font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex; align-items: center; gap: 6px;
  @media (max-width: 680px) { &.hide-mobile { display: none; } }
`;

const CountBadge = styled.span`
  font-size: 12px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.text};
  @media (max-width: 680px) { &.hide-mobile { display: none; } }
`;

const ViewBtn = styled.div`
  display: flex; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.primary};
`;

const EmptyState = styled.div`
  padding: 60px 24px; text-align: center;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
  p { margin: 12px 0 0; font-size: 14px; }
`;

const LoadingWrap = styled.div`
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; min-height: 60vh; gap: 14px;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const Spinner = styled.div`
  width: 38px; height: 38px; border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */
const AdminLessonNotes = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { addToast } = useToast();

    const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'templates'
    const [months, setMonths] = useState([]);
    const [overview, setOverview] = useState([]);
    const [classes, setClasses] = useState([]);
    const [filterClass, setFilterClass] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [monthsRes, overviewRes] = await Promise.all([
                    api.get('/api/lesson-notes/admin/months'),
                    api.get('/api/lesson-notes/admin/overview'),
                ]);
                const monthData = monthsRes.data || [];
                setMonths(monthData);
                setOverview(overviewRes.data || []);

                // derive unique classes
                const seen = new Set();
                const cls = [];
                monthData.forEach((m) => {
                    if (!seen.has(m.class_id)) {
                        seen.add(m.class_id);
                        cls.push({ id: m.class_id, name: m.class_name });
                    }
                });
                setClasses(cls);
            } catch {
                addToast('Failed to load data', 'error');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const filtered = filterClass
        ? months.filter((m) => String(m.class_id) === filterClass)
        : months;

    const totalUploads = months.reduce((s, m) => s + (m.upload_count || 0), 0);
    const totalWeeks = months.reduce((s, m) => s + (m.week_count || 0), 0);
    const uniqueTeachers = new Set(months.map((m) => m.teacher_id)).size;

    if (loading) {
        return (
            <LoadingWrap>
                <Spinner />
                Loading lesson notes…
            </LoadingWrap>
        );
    }

    return (
        <Page>
            <TopBar>
                <PageTitle>
                    <FaBook size={22} color={theme.primary} />
                    Lesson Notes
                </PageTitle>
            </TopBar>

            {/* Tabs */}
            <TabRow>
                <Tab $active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
                    <FaLayerGroup size={13} /> Overview
                </Tab>
                <Tab $active={activeTab === 'templates'} onClick={() => setActiveTab('templates')}>
                    <FaCog size={13} /> Templates
                </Tab>
            </TabRow>

            {activeTab === 'templates' && (
                <AdminTemplateManager />
            )}

            {activeTab === 'overview' && (
                <>
                    {/* Stats */}
                    <StatsGrid>
                        <StatCard $color="#3b82f6">
                            <StatLabel>Total Months</StatLabel>
                            <StatValue $color="#3b82f6">{months.length}</StatValue>
                        </StatCard>
                        <StatCard $color="#10b981">
                            <StatLabel>Total Uploads</StatLabel>
                            <StatValue $color="#10b981">{totalUploads}</StatValue>
                        </StatCard>
                        <StatCard $color="#f59e0b">
                            <StatLabel>Total Weeks</StatLabel>
                            <StatValue $color="#f59e0b">{totalWeeks}</StatValue>
                        </StatCard>
                        <StatCard $color="#8b5cf6">
                            <StatLabel>Active Teachers</StatLabel>
                            <StatValue $color="#8b5cf6">{uniqueTeachers}</StatValue>
                        </StatCard>
                    </StatsGrid>

                    {/* Filter */}
                    <FilterRow>
                        <FilterSelect
                            value={filterClass}
                            onChange={(e) => setFilterClass(e.target.value)}
                        >
                            <option value="">All Classes</option>
                            {classes.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </FilterSelect>
                    </FilterRow>

                    {/* Months Table */}
                    <MonthsTable>
                        <TableHead>
                            <HeadCell>Month</HeadCell>
                            <HeadCell>Teacher</HeadCell>
                            <HeadCell className="hide-mobile">Weeks</HeadCell>
                            <HeadCell className="hide-mobile">Files</HeadCell>
                            <HeadCell></HeadCell>
                        </TableHead>

                        {filtered.length === 0 ? (
                            <EmptyState>
                                <FaBook size={38} style={{ opacity: 0.15 }} />
                                <p>No lesson notes found.</p>
                            </EmptyState>
                        ) : (
                            filtered.map((month) => (
                                <TableRow
                                    key={month.id}
                                    onClick={() =>
                                        navigate(`/admin/lesson-notes/${month.id}`, {
                                            state: {
                                                monthName: month.name,
                                                teacherName: `${month.first_name} ${month.last_name}`,
                                                className: month.class_name,
                                            },
                                        })
                                    }
                                >
                                    <MonthName>
                                        <FaLayerGroup size={13} color={theme.primary} />
                                        {month.name}
                                        <span style={{ fontSize: 11, opacity: 0.5, fontFamily: 'JetBrains Mono, monospace' }}>
                                            · {month.class_name}
                                        </span>
                                    </MonthName>

                                    <TeacherBadge>
                                        <FaUsers size={12} color={theme.muted} />
                                        {month.first_name} {month.last_name}
                                    </TeacherBadge>

                                    <CountBadge className="hide-mobile">
                                        {month.week_count} wk
                                    </CountBadge>

                                    <CountBadge className="hide-mobile">
                                        {month.upload_count} file{month.upload_count !== 1 ? 's' : ''}
                                    </CountBadge>

                                    <ViewBtn>
                                        View <FaChevronRight size={11} />
                                    </ViewBtn>
                                </TableRow>
                            ))
                        )}
                    </MonthsTable>
                </>
            )}
        </Page>
    );
};

export default AdminLessonNotes;