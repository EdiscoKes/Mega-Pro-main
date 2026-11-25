// src/pages/Admin/AdminLessonNoteMonth.jsx
import React, { useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
    FaArrowLeft, FaCalendarWeek, FaFileAlt, FaDownload,
    FaFilePdf, FaFileWord, FaChevronDown, FaChevronUp,
    FaUserTie, FaLayerGroup,
} from 'react-icons/fa';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';

/* ══════════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════════ */
const formatBytes = (b) => {
    if (!b) return '';
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(1)} MB`;
};

const FileIcon = ({ type }) => {
    if (type?.includes('pdf')) return <FaFilePdf size={15} color="#ef4444" />;
    if (type?.includes('word') || type?.includes('document'))
        return <FaFileWord size={15} color="#3b82f6" />;
    return <FaFileAlt size={15} color="#6b7280" />;
};

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════ */
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh; color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  @media (max-width: 768px) { padding: 18px 14px; }
`;

const TopBar = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 12px; margin-bottom: 28px;
`;

const BackBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 10px 18px; border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text}; font-size: 13px; font-weight: 600;
  font-family: 'Sora', sans-serif; cursor: pointer;
  box-shadow: ${({ theme }) => theme.shadowCard}; transition: all 0.2s;
  &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
`;

const PageTitle = styled.h1`
  flex: 1; text-align: center; margin: 0;
  font-size: clamp(1.1rem, 3vw, 1.45rem);
  font-weight: 800; font-family: 'Sora', sans-serif;
  display: flex; align-items: center; justify-content: center; gap: 10px;
`;

const MetaBar = styled.div`
  display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px;
`;

const MetaChip = styled.div`
  display: flex; align-items: center; gap: 7px;
  padding: 7px 14px; border-radius: 50px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 12px; font-family: 'Sora', sans-serif; font-weight: 600;
  color: ${({ theme }) => theme.text};
  box-shadow: ${({ theme }) => theme.shadowCard};
`;

const WeekCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ $open, theme }) => $open ? theme.primary + '55' : theme.border};
  border-radius: 18px; margin-bottom: 14px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow: hidden; transition: border-color 0.25s;
`;

const WeekHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 22px; cursor: pointer; gap: 12px;
  transition: background 0.2s;
  &:hover { background: ${({ theme }) => theme.backgroundAlt}44; }
`;

const WeekLeft = styled.div`
  display: flex; align-items: center; gap: 12px; flex: 1;
`;

const WeekBadge = styled.div`
  width: 38px; height: 38px; border-radius: 11px;
  background: ${({ $open, theme }) => $open ? theme.primary : theme.backgroundAlt};
  color: ${({ $open }) => $open ? '#fff' : 'inherit'};
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-family: 'JetBrains Mono', monospace; font-size: 13px;
  flex-shrink: 0; transition: background 0.25s, color 0.25s;
`;

const WeekInfo = styled.div`
  h3 { margin: 0 0 3px; font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif; }
  span { font-size: 11.5px; font-family: 'JetBrains Mono', monospace; color: ${({ theme }) => theme.muted}; }
`;

const WeekBody = styled.div`
  padding: 4px 22px 18px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const SectionLabel = styled.p`
  margin: 14px 0 10px; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
`;

const UploadGrid = styled.div`
  display: flex; flex-direction: column; gap: 10px;
`;

const UploadRow = styled.div`
  display: flex; align-items: center; gap: 12px;
  padding: 12px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 12px; border: 1px solid ${({ theme }) => theme.border};
`;

const UploadMeta = styled.div`
  flex: 1; min-width: 0;
  p { margin: 0 0 3px; font-size: 13px; font-weight: 600; font-family: 'Sora', sans-serif;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  span { font-size: 11px; font-family: 'JetBrains Mono', monospace; color: ${({ theme }) => theme.muted}; }
`;

const TeacherTag = styled.div`
  display: flex; align-items: center; gap: 5px;
  padding: 4px 10px; border-radius: 20px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 11.5px; font-weight: 700;
  font-family: 'Sora', sans-serif; white-space: nowrap;
`;

const DownloadBtn = styled.a`
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #fff; font-size: 12px; font-weight: 700;
  font-family: 'Sora', sans-serif; text-decoration: none;
  transition: opacity 0.2s;
  &:hover { opacity: 0.85; }
`;

const EmptyUploads = styled.div`
  text-align: center; padding: 28px 16px;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; font-size: 13px;
  border: 2px dashed ${({ theme }) => theme.border}; border-radius: 12px;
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
const AdminLessonNoteMonth = () => {
    const { monthId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const { addToast } = useToast();

    const { monthName = 'Month', teacherName = '', className = '' } = location.state || {};

    const [weeks, setWeeks] = useState([]);
    const [uploads, setUploads] = useState({});
    const [expanded, setExpanded] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/api/lesson-notes/admin/months/${monthId}/weeks`);
                const data = res.data || [];
                setWeeks(data);
                if (data.length) {
                    setExpanded({ [data[0].id]: true });
                    loadUploads(data[0].id);
                }
            } catch {
                addToast('Failed to load weeks', 'error');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [monthId]);

    const loadUploads = async (weekId) => {
        if (uploads[weekId]) return;
        try {
            const res = await api.get(`/api/lesson-notes/admin/weeks/${weekId}/uploads`);
            setUploads((prev) => ({ ...prev, [weekId]: res.data || [] }));
        } catch {
            addToast('Failed to load uploads', 'error');
        }
    };

    const toggle = (weekId) => {
        const next = !expanded[weekId];
        setExpanded((prev) => ({ ...prev, [weekId]: next }));
        if (next) loadUploads(weekId);
    };

    if (loading) {
        return (
            <LoadingWrap>
                <Spinner />
                Loading weeks…
            </LoadingWrap>
        );
    }

    return (
        <Page>
            <TopBar>
                <BackBtn onClick={() => navigate('/admin/lesson-notes')}>
                    <FaArrowLeft size={13} /> Back
                </BackBtn>
                <PageTitle>
                    <FaCalendarWeek size={20} color={theme.primary} />
                    {monthName}
                </PageTitle>
                <div style={{ width: 90 }} /> {/* spacer */}
            </TopBar>

            {/* Meta */}
            <MetaBar>
                {className && (
                    <MetaChip>
                        <FaLayerGroup size={12} color={theme.primary} />
                        {className}
                    </MetaChip>
                )}
                {teacherName && (
                    <MetaChip>
                        <FaUserTie size={12} color={theme.primary} />
                        {teacherName}
                    </MetaChip>
                )}
                <MetaChip>
                    <FaCalendarWeek size={12} color={theme.muted} />
                    {weeks.length} week{weeks.length !== 1 ? 's' : ''}
                </MetaChip>
            </MetaBar>

            {weeks.length === 0 ? (
                <EmptyUploads style={{ padding: '60px 24px', borderRadius: 18 }}>
                    <FaCalendarWeek size={38} style={{ opacity: 0.15, marginBottom: 12 }} />
                    <p style={{ margin: '0 0 4px', fontWeight: 600 }}>No weeks found</p>
                    <p style={{ margin: 0, fontSize: 12 }}>The teacher hasn't added any weeks yet.</p>
                </EmptyUploads>
            ) : (
                weeks.map((week) => {
                    const isOpen = !!expanded[week.id];
                    const weekUploads = uploads[week.id] || [];

                    return (
                        <WeekCard key={week.id} $open={isOpen}>
                            <WeekHeader onClick={() => toggle(week.id)}>
                                <WeekLeft>
                                    <WeekBadge $open={isOpen}>W{week.week_number}</WeekBadge>
                                    <WeekInfo>
                                        <h3>{week.label}</h3>
                                        <span>{week.upload_count} file{week.upload_count !== 1 ? 's' : ''} uploaded</span>
                                    </WeekInfo>
                                </WeekLeft>
                                {isOpen
                                    ? <FaChevronUp size={14} color={theme.muted} />
                                    : <FaChevronDown size={14} color={theme.muted} />
                                }
                            </WeekHeader>

                            {isOpen && (
                                <WeekBody>
                                    <SectionLabel>Uploaded Files</SectionLabel>

                                    {weekUploads.length === 0 ? (
                                        <EmptyUploads>
                                            <FaFileAlt size={26} style={{ opacity: 0.2, marginBottom: 8 }} />
                                            <p>No files uploaded for this week yet.</p>
                                        </EmptyUploads>
                                    ) : (
                                        <UploadGrid>
                                            {weekUploads.map((upload) => (
                                                <UploadRow key={upload.id}>
                                                    <FileIcon type={upload.file_type} />
                                                    <UploadMeta>
                                                        <p>{upload.file_name}</p>
                                                        <span>
                                                            {upload.subject_name && `${upload.subject_name} · `}
                                                            {formatBytes(upload.file_size)} ·{' '}
                                                            {new Date(upload.created_at).toLocaleDateString('en-GB')}
                                                        </span>
                                                    </UploadMeta>
                                                    <TeacherTag>
                                                        <FaUserTie size={10} />
                                                        {upload.first_name} {upload.last_name}
                                                    </TeacherTag>
                                                    <DownloadBtn href={upload.file_url} target="_blank" rel="noreferrer">
                                                        <FaDownload size={12} /> Open
                                                    </DownloadBtn>
                                                </UploadRow>
                                            ))}
                                        </UploadGrid>
                                    )}
                                </WeekBody>
                            )}
                        </WeekCard>
                    );
                })
            )}
        </Page>
    );
};

export default AdminLessonNoteMonth;