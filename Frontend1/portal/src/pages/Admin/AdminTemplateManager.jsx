// // src/pages/Admin/components/AdminTemplateManager.jsx
// import React, { useEffect, useState, useRef } from 'react';
// import styled, { useTheme } from 'styled-components';
// import {
//     FaCloudUploadAlt, FaTrash, FaDownload, FaFilePdf,
//     FaFileWord, FaFileAlt, FaCheckCircle,
// } from 'react-icons/fa';
// // import api from '../../../api/api';

// import api from '../../api/api'
// // import { useToast } from '../../../components/Global/Toast';
// import { useToast } from '../../components/Global/Toast';
// /* ══════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════ */
// const Section = styled.div``;

// const SectionTitle = styled.h2`
//   margin: 0 0 6px; font-size: 1rem; font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   display: flex; align-items: center; gap: 8px;
// `;

// const SectionSub = styled.p`
//   margin: 0 0 20px; font-size: 13px; font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.muted};
// `;

// const UploadArea = styled.div`
//   border: 2px dashed ${({ $active, theme }) => $active ? theme.primary : theme.border};
//   border-radius: 18px; padding: 36px 24px; text-align: center;
//   cursor: pointer; background: ${({ $active, theme }) => $active ? theme.primary + '08' : theme.backgroundAlt};
//   transition: all 0.22s; margin-bottom: 28px;
//   &:hover { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.primary + '06'}; }
// `;

// const UploadIcon = styled.div`
//   margin-bottom: 12px; color: ${({ theme }) => theme.primary};
// `;

// const UploadText = styled.p`
//   margin: 0 0 5px; font-size: 15px; font-weight: 700;
//   font-family: 'Sora', sans-serif;
// `;

// const UploadSub = styled.p`
//   margin: 0; font-size: 12px; font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
// `;

// const UploadingBar = styled.div`
//   display: flex; align-items: center; gap: 12px;
//   padding: 14px 18px; border-radius: 14px;
//   background: ${({ theme }) => theme.primary + '10'};
//   border: 1px solid ${({ theme }) => theme.primary + '44'};
//   margin-bottom: 28px;
//   font-family: 'Sora', sans-serif; font-size: 13.5px; font-weight: 600;
//   color: ${({ theme }) => theme.primary};
// `;

// const Progress = styled.div`
//   flex: 1; height: 5px; border-radius: 5px;
//   background: ${({ theme }) => theme.border};
//   overflow: hidden;

//   div {
//     height: 100%; border-radius: 5px;
//     background: ${({ theme }) => theme.primary};
//     width: ${({ $pct }) => $pct}%;
//     transition: width 0.3s;
//   }
// `;

// const TemplateList = styled.div`
//   display: flex; flex-direction: column; gap: 12px;
// `;

// const TemplateCard = styled.div`
//   display: flex; align-items: center; gap: 14px;
//   padding: 16px 18px;
//   background: ${({ $latest, theme }) => $latest ? theme.primary + '08' : theme.surface};
//   border: 1px solid ${({ $latest, theme }) => $latest ? theme.primary + '44' : theme.border};
//   border-radius: 16px; box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.2s;
// `;

// const TemplateIconWrap = styled.div`
//   width: 44px; height: 44px; border-radius: 12px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   display: flex; align-items: center; justify-content: center;
//   flex-shrink: 0;
// `;

// const TemplateMeta = styled.div`
//   flex: 1; min-width: 0;
//   h4 { margin: 0 0 3px; font-size: 14px; font-weight: 700;
//        font-family: 'Sora', sans-serif;
//        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
//   span { font-size: 11.5px; font-family: 'JetBrains Mono', monospace; color: ${({ theme }) => theme.muted}; }
// `;

// const LatestBadge = styled.span`
//   font-size: 10px; font-weight: 800;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase; letter-spacing: 0.06em;
//   background: ${({ theme }) => theme.primary};
//   color: #fff; padding: 3px 8px; border-radius: 6px;
//   white-space: nowrap;
// `;

// const ActionBtn = styled.button`
//   background: none; border: none; cursor: pointer;
//   padding: 7px; border-radius: 9px; display: flex; align-items: center;
//   color: ${({ $danger, theme }) => $danger ? '#ef4444' : theme.primary};
//   transition: background 0.2s;
//   &:hover { background: ${({ $danger }) => $danger ? '#ef444420' : 'rgba(59,130,246,0.12)'}; }
// `;

// const EmptyState = styled.div`
//   text-align: center; padding: 40px 24px;
//   color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
//   border: 2px dashed ${({ theme }) => theme.border}; border-radius: 16px;
//   p { margin: 10px 0 0; font-size: 13.5px; }
// `;

// const getIcon = (url = '') => {
//     if (url.includes('.pdf')) return <FaFilePdf size={20} color="#ef4444" />;
//     if (url.includes('.doc')) return <FaFileWord size={20} color="#3b82f6" />;
//     return <FaFileAlt size={20} color="#6b7280" />;
// };

// /* ══════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════ */
// const AdminTemplateManager = () => {
//     const theme = useTheme();
//     const { addToast } = useToast();
//     const inputRef = useRef();

//     const [templates, setTemplates] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [uploading, setUploading] = useState(false);
//     const [progress, setProgress] = useState(0);
//     const [dragActive, setDragActive] = useState(false);

//     useEffect(() => {
//         api.get('/api/lesson-notes/admin/templates')
//             .then((res) => setTemplates(res.data || []))
//             .catch(() => addToast('Failed to load templates', 'error'))
//             .finally(() => setLoading(false));
//     }, []);

//     const handleFile = async (file) => {
//         if (!file) return;
//         setUploading(true);
//         setProgress(15);

//         const fd = new FormData();
//         fd.append('file', file);

//         try {
//             const tick = setInterval(() => setProgress((p) => Math.min(p + 15, 85)), 300);
//             const res = await api.post('/api/lesson-notes/admin/templates', fd, {
//                 headers: { 'Content-Type': 'multipart/form-data' },
//             });
//             clearInterval(tick);
//             setProgress(100);
//             setTimeout(() => {
//                 setTemplates((prev) => [res.data, ...prev]);
//                 addToast('Template uploaded!', 'success');
//                 setUploading(false);
//                 setProgress(0);
//             }, 400);
//         } catch (err) {
//             addToast(err?.response?.data?.message || 'Upload failed', 'error');
//             setUploading(false);
//             setProgress(0);
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Delete this template?')) return;
//         try {
//             await api.delete(`/api/lesson-notes/admin/templates/${id}`);
//             setTemplates((prev) => prev.filter((t) => t.id !== id));
//             addToast('Template deleted', 'success');
//         } catch {
//             addToast('Failed to delete template', 'error');
//         }
//     };

//     return (
//         <Section>
//             <SectionTitle>
//                 <FaCloudUploadAlt size={18} color={theme.primary} />
//                 Lesson Note Templates
//             </SectionTitle>
//             <SectionSub>
//                 Upload a template that teachers can download as a guide for writing their lesson notes.
//                 The latest template will appear on the teacher's lesson notes page.
//             </SectionSub>

//             {/* Upload Area */}
//             {uploading ? (
//                 <UploadingBar>
//                     <FaCloudUploadAlt size={18} />
//                     Uploading template… {progress}%
//                     <Progress $pct={progress}>
//                         <div />
//                     </Progress>
//                 </UploadingBar>
//             ) : (
//                 <UploadArea
//                     $active={dragActive}
//                     onClick={() => inputRef.current?.click()}
//                     onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
//                     onDragLeave={() => setDragActive(false)}
//                     onDragOver={(e) => e.preventDefault()}
//                     onDrop={(e) => {
//                         e.preventDefault();
//                         setDragActive(false);
//                         handleFile(e.dataTransfer.files[0]);
//                     }}
//                 >
//                     <UploadIcon>
//                         <FaCloudUploadAlt size={38} />
//                     </UploadIcon>
//                     <UploadText>Drop template here or click to upload</UploadText>
//                     <UploadSub>PDF, DOC, DOCX · Max 50 MB</UploadSub>
//                     <input
//                         ref={inputRef}
//                         type="file"
//                         accept=".pdf,.doc,.docx"
//                         style={{ display: 'none' }}
//                         onChange={(e) => handleFile(e.target.files[0])}
//                     />
//                 </UploadArea>
//             )}

//             {/* Templates List */}
//             {loading ? (
//                 <EmptyState><p>Loading templates…</p></EmptyState>
//             ) : templates.length === 0 ? (
//                 <EmptyState>
//                     <FaFileAlt size={32} style={{ opacity: 0.18 }} />
//                     <p>No templates uploaded yet.</p>
//                 </EmptyState>
//             ) : (
//                 <TemplateList>
//                     {templates.map((tpl, idx) => (
//                         <TemplateCard key={tpl.id} $latest={idx === 0}>
//                             <TemplateIconWrap>
//                                 {getIcon(tpl.file_url)}
//                             </TemplateIconWrap>
//                             <TemplateMeta>
//                                 <h4>{tpl.name}</h4>
//                                 <span>
//                                     Uploaded by {tpl.first_name} {tpl.last_name} ·{' '}
//                                     {new Date(tpl.created_at).toLocaleDateString('en-GB')}
//                                 </span>
//                             </TemplateMeta>
//                             {idx === 0 && (
//                                 <LatestBadge>
//                                     <FaCheckCircle size={9} style={{ marginRight: 4 }} />
//                                     Active
//                                 </LatestBadge>
//                             )}
//                             <ActionBtn
//                                 as="a"
//                                 href={tpl.file_url}
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 title="Download"
//                             >
//                                 <FaDownload size={14} />
//                             </ActionBtn>
//                             <ActionBtn $danger onClick={() => handleDelete(tpl.id)} title="Delete">
//                                 <FaTrash size={14} />
//                             </ActionBtn>
//                         </TemplateCard>
//                     ))}
//                 </TemplateList>
//             )}
//         </Section>
//     );
// };

// export default AdminTemplateManager;





// src/pages/Admin/components/AdminTemplateManager.jsx
import React, { useEffect, useState, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import {
    FaCloudUploadAlt, FaTrash, FaDownload, FaFilePdf,
    FaFileWord, FaFileAlt,
} from 'react-icons/fa';
// import api from '../../../api/api';

import api from '../../api/api'
// import { useToast } from '../../../components/Global/Toast';
import { useToast } from '../../components/Global/Toast';
/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════ */
const Section = styled.div``;

const SectionTitle = styled.h2`
  margin: 0 0 6px; font-size: 1rem; font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: flex; align-items: center; gap: 8px;
`;

const SectionSub = styled.p`
  margin: 0 0 20px; font-size: 13px; font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
`;

const UploadArea = styled.div`
  border: 2px dashed ${({ $active, theme }) => $active ? theme.primary : theme.border};
  border-radius: 18px; padding: 36px 24px; text-align: center;
  cursor: pointer; background: ${({ $active, theme }) => $active ? theme.primary + '08' : theme.backgroundAlt};
  transition: all 0.22s; margin-bottom: 28px;
  &:hover { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.primary + '06'}; }
`;

const UploadIcon = styled.div`
  margin-bottom: 12px; color: ${({ theme }) => theme.primary};
`;

const UploadText = styled.p`
  margin: 0 0 5px; font-size: 15px; font-weight: 700;
  font-family: 'Sora', sans-serif;
`;

const UploadSub = styled.p`
  margin: 0; font-size: 12px; font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
`;

const UploadingBar = styled.div`
  display: flex; align-items: center; gap: 12px;
  padding: 14px 18px; border-radius: 14px;
  background: ${({ theme }) => theme.primary + '10'};
  border: 1px solid ${({ theme }) => theme.primary + '44'};
  margin-bottom: 28px;
  font-family: 'Sora', sans-serif; font-size: 13.5px; font-weight: 600;
  color: ${({ theme }) => theme.primary};
`;

const Progress = styled.div`
  flex: 1; height: 5px; border-radius: 5px;
  background: ${({ theme }) => theme.border};
  overflow: hidden;

  div {
    height: 100%; border-radius: 5px;
    background: ${({ theme }) => theme.primary};
    width: ${({ $pct }) => $pct}%;
    transition: width 0.3s;
  }
`;

const TemplateList = styled.div`
  display: flex; flex-direction: column; gap: 12px;
`;

const TemplateCard = styled.div`
  display: flex; align-items: center; gap: 14px;
  padding: 16px 18px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px; box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.2s;
`;

const TemplateIconWrap = styled.div`
  width: 44px; height: 44px; border-radius: 12px;
  background: ${({ theme }) => theme.backgroundAlt};
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
`;

const TemplateMeta = styled.div`
  flex: 1; min-width: 0;
  h4 { margin: 0 0 3px; font-size: 14px; font-weight: 700;
       font-family: 'Sora', sans-serif;
       white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  span { font-size: 11.5px; font-family: 'JetBrains Mono', monospace; color: ${({ theme }) => theme.muted}; }
`;

const ActionBtn = styled.button`
  background: none; border: none; cursor: pointer;
  padding: 7px; border-radius: 9px; display: flex; align-items: center;
  color: ${({ $danger, theme }) => $danger ? '#ef4444' : theme.primary};
  transition: background 0.2s;
  &:hover { background: ${({ $danger }) => $danger ? '#ef444420' : 'rgba(59,130,246,0.12)'}; }
`;

const EmptyState = styled.div`
  text-align: center; padding: 40px 24px;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
  border: 2px dashed ${({ theme }) => theme.border}; border-radius: 16px;
  p { margin: 10px 0 0; font-size: 13.5px; }
`;

// Pick the icon from the file name (the download URL is a signed link now).
const getIcon = (name = '') => {
    const n = name.toLowerCase();
    if (n.endsWith('.pdf')) return <FaFilePdf size={20} color="#ef4444" />;
    if (n.endsWith('.doc') || n.endsWith('.docx')) return <FaFileWord size={20} color="#3b82f6" />;
    return <FaFileAlt size={20} color="#6b7280" />;
};

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */
const AdminTemplateManager = () => {
    const theme = useTheme();
    const { addToast } = useToast();
    const inputRef = useRef();

    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [dragActive, setDragActive] = useState(false);

    useEffect(() => {
        api.get('/api/lesson-notes/admin/templates')
            .then((res) => setTemplates(res.data || []))
            .catch(() => addToast('Failed to load templates', 'error'))
            .finally(() => setLoading(false));
    }, []);

    const handleFile = async (file) => {
        if (!file) return;
        setUploading(true);
        setProgress(15);

        const fd = new FormData();
        fd.append('file', file);

        try {
            const tick = setInterval(() => setProgress((p) => Math.min(p + 15, 85)), 300);
            const res = await api.post('/api/lesson-notes/admin/templates', fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            clearInterval(tick);
            setProgress(100);
            setTimeout(() => {
                setTemplates((prev) => [res.data, ...prev]);
                addToast('Template uploaded!', 'success');
                setUploading(false);
                setProgress(0);
            }, 400);
        } catch (err) {
            addToast(err?.response?.data?.message || 'Upload failed', 'error');
            setUploading(false);
            setProgress(0);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this template? Teachers will no longer see it.')) return;
        try {
            await api.delete(`/api/lesson-notes/admin/templates/${id}`);
            setTemplates((prev) => prev.filter((t) => t.id !== id));
            addToast('Template deleted', 'success');
        } catch {
            addToast('Failed to delete template', 'error');
        }
    };

    return (
        <Section>
            <SectionTitle>
                <FaCloudUploadAlt size={18} color={theme.primary} />
                Lesson Note Templates
            </SectionTitle>
            <SectionSub>
                Upload templates that teachers can download as a guide for writing their lesson notes.
                All uploaded templates appear on the teacher's lesson notes page.
            </SectionSub>

            {/* Upload Area */}
            {uploading ? (
                <UploadingBar>
                    <FaCloudUploadAlt size={18} />
                    Uploading template… {progress}%
                    <Progress $pct={progress}>
                        <div />
                    </Progress>
                </UploadingBar>
            ) : (
                <UploadArea
                    $active={dragActive}
                    onClick={() => inputRef.current?.click()}
                    onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
                    onDragLeave={() => setDragActive(false)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        setDragActive(false);
                        handleFile(e.dataTransfer.files[0]);
                    }}
                >
                    <UploadIcon>
                        <FaCloudUploadAlt size={38} />
                    </UploadIcon>
                    <UploadText>Drop template here or click to upload</UploadText>
                    <UploadSub>PDF, DOC, DOCX · Max 50 MB</UploadSub>
                    <input
                        ref={inputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                            handleFile(e.target.files[0]);
                            e.target.value = ''; // allow re-selecting the same file
                        }}
                    />
                </UploadArea>
            )}

            {/* Templates List */}
            {loading ? (
                <EmptyState><p>Loading templates…</p></EmptyState>
            ) : templates.length === 0 ? (
                <EmptyState>
                    <FaFileAlt size={32} style={{ opacity: 0.18 }} />
                    <p>No templates uploaded yet.</p>
                </EmptyState>
            ) : (
                <TemplateList>
                    {templates.map((tpl) => (
                        <TemplateCard key={tpl.id}>
                            <TemplateIconWrap>
                                {getIcon(tpl.name)}
                            </TemplateIconWrap>
                            <TemplateMeta>
                                <h4>{tpl.name}</h4>
                                <span>
                                    Uploaded by {tpl.first_name} {tpl.last_name} ·{' '}
                                    {new Date(tpl.created_at).toLocaleDateString('en-GB')}
                                </span>
                            </TemplateMeta>
                            <ActionBtn
                                as="a"
                                href={tpl.file_url}
                                target="_blank"
                                rel="noreferrer"
                                title="Download"
                            >
                                <FaDownload size={14} />
                            </ActionBtn>
                            <ActionBtn $danger onClick={() => handleDelete(tpl.id)} title="Delete">
                                <FaTrash size={14} />
                            </ActionBtn>
                        </TemplateCard>
                    ))}
                </TemplateList>
            )}
        </Section>
    );
};

export default AdminTemplateManager;