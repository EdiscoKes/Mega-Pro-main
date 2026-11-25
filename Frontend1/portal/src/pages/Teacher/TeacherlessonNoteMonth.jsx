// src/pages/Teacher/TeacherLessonNoteMonth.jsx
import React, { useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
    FaArrowLeft, FaPlus, FaUpload, FaFileAlt, FaTrash,
    FaFilePdf, FaFileWord, FaFileAlt as FaFileGeneric,
    FaCalendarWeek, FaDownload, FaChevronDown, FaChevronUp,
} from 'react-icons/fa';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import CreateWeekModal from './components/CreateWeekModal';
import UploadNoteModal from './components/UploadNoteModal';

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
    if (type?.includes('pdf')) return <FaFilePdf size={16} color="#ef4444" />;
    if (type?.includes('word') || type?.includes('document'))
        return <FaFileWord size={16} color="#3b82f6" />;
    return <FaFileGeneric size={16} color="#6b7280" />;
};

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
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
`;

const BackBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 10px 18px; border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13px; font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer; transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};
  &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
`;

const PageTitle = styled.h1`
  flex: 1; text-align: center; margin: 0;
  font-size: clamp(1.1rem, 3vw, 1.5rem);
  font-weight: 800; font-family: 'Sora', sans-serif;
  display: flex; align-items: center; justify-content: center; gap: 10px;
`;

const AddWeekBtn = styled.button`
  display: flex; align-items: center; gap: 7px;
  padding: 10px 18px; border-radius: 50px; border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
  color: #fff; font-size: 13px; font-weight: 700;
  font-family: 'Sora', sans-serif; cursor: pointer;
  box-shadow: 0 4px 14px rgba(59,130,246,0.3);
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
`;

const WeekCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ $expanded, theme }) => $expanded ? theme.primary + '66' : theme.border};
  border-radius: 18px;
  margin-bottom: 16px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow: hidden;
  transition: border-color 0.25s;
`;

const WeekHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  cursor: pointer;
  transition: background 0.2s;
  gap: 12px;

  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;

const WeekLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
`;

const WeekNumber = styled.div`
  width: 40px; height: 40px;
  border-radius: 12px;
  background: ${({ $active, theme }) => $active ? theme.primary : theme.backgroundAlt};
  color: ${({ $active }) => $active ? '#fff' : 'inherit'};
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-family: 'JetBrains Mono', monospace; font-size: 14px;
  flex-shrink: 0;
  transition: background 0.25s, color 0.25s;
`;

const WeekInfo = styled.div`
  h3 {
    margin: 0 0 3px;
    font-size: 14px; font-weight: 700;
    font-family: 'Sora', sans-serif;
  }
  span {
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
  }
`;

const WeekActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconBtn = styled.button`
  background: none; border: none;
  color: ${({ $danger, theme }) => $danger ? '#ef4444' : theme.primary};
  cursor: pointer; padding: 7px; border-radius: 8px;
  display: flex; align-items: center;
  transition: background 0.2s, color 0.2s;
  font-size: 13px;

  &:hover {
    background: ${({ $danger }) => $danger ? '#ef444420' : 'rgba(59,130,246,0.12)'};
  }
`;

const UploadBtnInline = styled.button`
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 10px; border: none;
  background: ${({ theme }) => theme.primary};
  color: #fff; font-size: 12px; font-weight: 700;
  font-family: 'Sora', sans-serif; cursor: pointer;
  transition: opacity 0.2s;
  &:hover { opacity: 0.85; }
`;

const WeekBody = styled.div`
  padding: 0 22px 18px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const UploadsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0 10px;
`;

const UploadsLabel = styled.span`
  font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
`;

const UploadList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const UploadItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.backgroundAlt}cc; }
`;

const UploadMeta = styled.div`
  flex: 1;
  min-width: 0;

  p {
    margin: 0 0 3px;
    font-size: 13px; font-weight: 600;
    font-family: 'Sora', sans-serif;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  span {
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
  }
`;

const EmptyUploads = styled.div`
  text-align: center;
  padding: 28px 16px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  border: 2px dashed ${({ theme }) => theme.border};
  border-radius: 12px;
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
const TeacherLessonNoteMonth = () => {
    const { monthId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const { addToast } = useToast();

    const monthName = location.state?.monthName || 'Month';
    const className = location.state?.className || '';

    const [weeks, setWeeks] = useState([]);
    const [uploads, setUploads] = useState({});   // weekId → []
    const [expanded, setExpanded] = useState({});
    const [loading, setLoading] = useState(true);
    const [showWeekModal, setShowWeekModal] = useState(false);
    const [uploadWeek, setUploadWeek] = useState(null); // week for UploadModal

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/api/lesson-notes/teacher/months/${monthId}/weeks`);
                const data = res.data || [];
                setWeeks(data);
                // auto-expand first week and load its uploads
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
        if (uploads[weekId]) return; // cached
        try {
            const res = await api.get(`/api/lesson-notes/teacher/weeks/${weekId}/uploads`);
            setUploads((prev) => ({ ...prev, [weekId]: res.data || [] }));
        } catch {
            addToast('Failed to load uploads', 'error');
        }
    };

    const toggleWeek = (weekId) => {
        const next = !expanded[weekId];
        setExpanded((prev) => ({ ...prev, [weekId]: next }));
        if (next) loadUploads(weekId);
    };

    const handleWeekCreated = (week) => {
        setWeeks((prev) => [...prev, week].sort((a, b) => a.week_number - b.week_number));
    };

    const handleDeleteWeek = async (e, weekId) => {
        e.stopPropagation();
        if (!window.confirm('Delete this week and all its uploads?')) return;
        try {
            await api.delete(`/api/lesson-notes/teacher/weeks/${weekId}`);
            setWeeks((prev) => prev.filter((w) => w.id !== weekId));
            setUploads((prev) => { const n = { ...prev }; delete n[weekId]; return n; });
            addToast('Week deleted', 'success');
        } catch {
            addToast('Failed to delete week', 'error');
        }
    };

    const handleUploadDone = (weekId, upload) => {
        setUploads((prev) => ({
            ...prev,
            [weekId]: [upload, ...(prev[weekId] || [])],
        }));
        setWeeks((prev) =>
            prev.map((w) =>
                w.id === weekId ? { ...w, upload_count: (w.upload_count || 0) + 1 } : w
            )
        );
        setUploadWeek(null);
    };

    const handleDeleteUpload = async (e, uploadId, weekId) => {
        e.stopPropagation();
        if (!window.confirm('Remove this file?')) return;
        try {
            await api.delete(`/api/lesson-notes/teacher/uploads/${uploadId}`);
            setUploads((prev) => ({
                ...prev,
                [weekId]: (prev[weekId] || []).filter((u) => u.id !== uploadId),
            }));
            setWeeks((prev) =>
                prev.map((w) =>
                    w.id === weekId ? { ...w, upload_count: Math.max(0, (w.upload_count || 1) - 1) } : w
                )
            );
            addToast('File removed', 'success');
        } catch {
            addToast('Failed to remove file', 'error');
        }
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
                <BackBtn onClick={() => navigate('/teacher/lesson-notes')}>
                    <FaArrowLeft size={13} /> Back
                </BackBtn>
                <PageTitle>
                    <FaCalendarWeek size={20} color={theme.primary} />
                    {monthName}
                    {className && (
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, opacity: 0.6 }}>
                            · {className}
                        </span>
                    )}
                </PageTitle>
                <AddWeekBtn onClick={() => setShowWeekModal(true)}>
                    <FaPlus size={12} /> Add Week
                </AddWeekBtn>
            </TopBar>

            {weeks.length === 0 ? (
                <EmptyUploads style={{ padding: '60px 20px', borderRadius: 18 }}>
                    <FaCalendarWeek size={36} style={{ opacity: 0.18, marginBottom: 12 }} />
                    <p style={{ margin: '0 0 4px', fontWeight: 600 }}>No weeks yet</p>
                    <p style={{ margin: 0, fontSize: 12 }}>Click <strong>Add Week</strong> to create your first week.</p>
                </EmptyUploads>
            ) : (
                weeks.map((week) => {
                    const isExpanded = !!expanded[week.id];
                    const weekUploads = uploads[week.id] || [];

                    return (
                        <WeekCard key={week.id} $expanded={isExpanded}>
                            <WeekHeader onClick={() => toggleWeek(week.id)}>
                                <WeekLeft>
                                    <WeekNumber $active={isExpanded}>W{week.week_number}</WeekNumber>
                                    <WeekInfo>
                                        <h3>{week.label}</h3>
                                        <span>{week.upload_count} file{week.upload_count !== 1 ? 's' : ''} uploaded</span>
                                    </WeekInfo>
                                </WeekLeft>
                                <WeekActions>
                                    <UploadBtnInline
                                        onClick={(e) => { e.stopPropagation(); setUploadWeek(week); }}
                                    >
                                        <FaUpload size={11} /> Upload
                                    </UploadBtnInline>
                                    <IconBtn
                                        $danger
                                        onClick={(e) => handleDeleteWeek(e, week.id)}
                                        title="Delete week"
                                    >
                                        <FaTrash size={13} />
                                    </IconBtn>
                                    {isExpanded
                                        ? <FaChevronUp size={14} color={theme.muted} />
                                        : <FaChevronDown size={14} color={theme.muted} />
                                    }
                                </WeekActions>
                            </WeekHeader>

                            {isExpanded && (
                                <WeekBody>
                                    <UploadsHeader>
                                        <UploadsLabel>Uploaded Files</UploadsLabel>
                                        <UploadBtnInline onClick={() => setUploadWeek(week)}>
                                            <FaUpload size={11} /> Upload File
                                        </UploadBtnInline>
                                    </UploadsHeader>

                                    {weekUploads.length === 0 ? (
                                        <EmptyUploads>
                                            <FaFileAlt size={28} style={{ opacity: 0.2, marginBottom: 8 }} />
                                            <p>No files yet — upload your lesson note for this week.</p>
                                        </EmptyUploads>
                                    ) : (
                                        <UploadList>
                                            {weekUploads.map((upload) => (
                                                <UploadItem key={upload.id}>
                                                    <FileIcon type={upload.file_type} />
                                                    <UploadMeta>
                                                        <p>{upload.file_name}</p>
                                                        <span>
                                                            {upload.subject_name && `${upload.subject_name} · `}
                                                            {formatBytes(upload.file_size)} ·{' '}
                                                            {new Date(upload.created_at).toLocaleDateString('en-GB')}
                                                        </span>
                                                    </UploadMeta>
                                                    <IconBtn
                                                        as="a"
                                                        href={upload.file_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        title="Download"
                                                    >
                                                        <FaDownload size={13} />
                                                    </IconBtn>
                                                    <IconBtn
                                                        $danger
                                                        onClick={(e) => handleDeleteUpload(e, upload.id, week.id)}
                                                        title="Delete"
                                                    >
                                                        <FaTrash size={13} />
                                                    </IconBtn>
                                                </UploadItem>
                                            ))}
                                        </UploadList>
                                    )}
                                </WeekBody>
                            )}
                        </WeekCard>
                    );
                })
            )}

            {showWeekModal && (
                <CreateWeekModal
                    monthId={monthId}
                    existingCount={weeks.length}
                    onClose={() => setShowWeekModal(false)}
                    onCreated={handleWeekCreated}
                />
            )}

            {uploadWeek && (
                <UploadNoteModal
                    week={uploadWeek}
                    onClose={() => setUploadWeek(null)}
                    onUploaded={(upload) => handleUploadDone(uploadWeek.id, upload)}
                />
            )}
        </Page>
    );
};

export default TeacherLessonNoteMonth;