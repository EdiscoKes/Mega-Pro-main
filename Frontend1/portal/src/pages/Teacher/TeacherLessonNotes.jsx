// // src/pages/Teacher/TeacherLessonNotes.jsx
// import React, { useEffect, useState } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import {
//     FaBook, FaPlus, FaChevronRight, FaDownload,
//     FaLayerGroup, FaFileAlt, FaChalkboard, FaTrash,
//     FaCalendarAlt,
// } from 'react-icons/fa';
// import api from '../../api/api';
// import { useToast } from '../../components/Global/Toast';
// import CreateMonthModal from './components/CreateMonthModal';

// /* ══════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════ */
// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   @media (max-width: 768px) { padding: 18px 14px; }
// `;

// const TopBar = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 12px;
//   margin-bottom: 28px;
// `;

// const PageTitle = styled.h1`
//   margin: 0;
//   font-size: clamp(1.2rem, 3vw, 1.55rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   display: flex;
//   align-items: center;
//   gap: 10px;
// `;

// const TopActions = styled.div`
//   display: flex;
//   gap: 10px;
//   flex-wrap: wrap;
// `;

// const Btn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 7px;
//   padding: 10px 18px;
//   border-radius: 50px;
//   border: none;
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: opacity 0.2s, transform 0.15s;
//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
//   &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
// `;

// const PrimaryBtn = styled(Btn)`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
//   color: #fff;
//   box-shadow: 0 4px 14px rgba(59,130,246,0.3);
// `;

// const SecondaryBtn = styled(Btn)`
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.text};
//   border: 1px solid ${({ theme }) => theme.border};
//   box-shadow: ${({ theme }) => theme.shadowCard};
// `;

// const ClassSelector = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 20px 24px;
//   margin-bottom: 24px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
// `;

// const SelectorLabel = styled.p`
//   margin: 0 0 12px;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: ${({ theme }) => theme.muted};
// `;

// const ClassPills = styled.div`
//   display: flex;
//   gap: 10px;
//   flex-wrap: wrap;
// `;

// const ClassPill = styled.button`
//   padding: 8px 18px;
//   border-radius: 50px;
//   border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
//   background: ${({ $active, theme }) => $active ? theme.primary + '18' : theme.backgroundAlt};
//   color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;
//   display: flex;
//   align-items: center;
//   gap: 7px;

//   &:hover {
//     border-color: ${({ theme }) => theme.primary};
//     background: ${({ theme }) => theme.primary + '14'};
//   }
// `;

// const SectionHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 10px;
//   margin-bottom: 18px;
// `;

// const SectionTitle = styled.h2`
//   margin: 0;
//   font-size: 1rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const MonthGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
//   gap: 18px;
//   margin-bottom: 32px;
// `;

// const MonthCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   cursor: pointer;
//   transition: all 0.22s;
//   position: relative;
//   overflow: hidden;

//   &::before {
//     content: '';
//     position: absolute;
//     top: 0; left: 0; right: 0;
//     height: 3px;
//     background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
//     border-radius: 18px 18px 0 0;
//   }

//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 12px 32px rgba(0,0,0,0.12);
//     border-color: ${({ theme }) => theme.primary}55;
//   }
// `;

// const MonthName = styled.h3`
//   margin: 0 0 10px;
//   font-size: 1.05rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const MetaRow = styled.div`
//   display: flex;
//   gap: 16px;
//   margin-bottom: 14px;
//   flex-wrap: wrap;
// `;

// const MetaBadge = styled.span`
//   font-size: 11.5px;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
//   display: flex;
//   align-items: center;
//   gap: 5px;
// `;

// const MonthFooter = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// `;

// const OpenBtn = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   font-size: 12.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.primary};
// `;

// const DeleteIconBtn = styled.button`
//   background: none;
//   border: none;
//   color: ${({ theme }) => theme.muted};
//   cursor: pointer;
//   padding: 6px;
//   border-radius: 8px;
//   display: flex;
//   align-items: center;
//   transition: color 0.2s, background 0.2s;
//   &:hover { color: #ef4444; background: #ef444420; }
// `;

// const EmptyCard = styled.div`
//   grid-column: 1/-1;
//   background: ${({ theme }) => theme.surface};
//   border: 2px dashed ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 56px 24px;
//   text-align: center;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;

//   p { margin: 12px 0 0; font-size: 14px; }
// `;

// const TemplateBar = styled.div`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary2 || theme.primary}12);
//   border: 1px solid ${({ theme }) => theme.primary}44;
//   border-radius: 16px;
//   padding: 16px 20px;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 14px;
//   flex-wrap: wrap;
//   margin-bottom: 28px;
// `;

// const TemplateMeta = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;

//   svg { color: ${({ theme }) => theme.primary}; }
// `;

// const TemplateInfo = styled.div`
//   h4 {
//     margin: 0 0 2px;
//     font-size: 13.5px;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//   }
//   span {
//     font-size: 11.5px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//   }
// `;

// const LoadingWrap = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 60vh;
//   gap: 14px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
// `;

// const Spinner = styled.div`
//   width: 38px; height: 38px;
//   border-radius: 50%;
//   border: 3px solid ${({ theme }) => theme.border};
//   border-top-color: ${({ theme }) => theme.primary};
//   animation: spin 0.8s linear infinite;
//   @keyframes spin { to { transform: rotate(360deg); } }
// `;

// /* ══════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════ */
// const TeacherLessonNotes = () => {
//     const navigate = useNavigate();
//     const theme = useTheme();
//     const { addToast } = useToast();

//     const [classes, setClasses] = useState([]);
//     const [selectedClass, setSelectedClass] = useState(null);
//     const [months, setMonths] = useState([]);
//     const [template, setTemplate] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [monthsLoading, setMonthsLoading] = useState(false);
//     const [showCreateModal, setShowCreateModal] = useState(false);

//     // ── load classes ──────────────────────────────────────
//     useEffect(() => {
//         const init = async () => {
//             try {
//                 const [classRes, tplRes] = await Promise.all([
//                     api.get('/api/lesson-notes/teacher/classes'),
//                     api.get('/api/lesson-notes/teacher/template'),
//                 ]);
//                 setClasses(classRes.data || []);
//                 setTemplate(tplRes.data);
//                 if (classRes.data?.length) setSelectedClass(classRes.data[0]);
//             } catch {
//                 addToast('Failed to load data', 'error');
//             } finally {
//                 setLoading(false);
//             }
//         };
//         init();
//     }, []);

//     // ── load months when class changes ────────────────────
//     useEffect(() => {
//         if (!selectedClass) return;
//         const load = async () => {
//             setMonthsLoading(true);
//             try {
//                 const res = await api.get('/api/lesson-notes/teacher/months', {
//                     params: { classId: selectedClass.id },
//                 });
//                 setMonths(res.data || []);
//             } catch {
//                 addToast('Failed to load months', 'error');
//             } finally {
//                 setMonthsLoading(false);
//             }
//         };
//         load();
//     }, [selectedClass]);

//     const handleMonthCreated = (month) => {
//         setMonths((prev) => [month, ...prev]);
//     };

//     const handleDeleteMonth = async (e, monthId) => {
//         e.stopPropagation();
//         if (!window.confirm('Delete this month and all its uploads?')) return;
//         try {
//             await api.delete(`/api/lesson-notes/teacher/months/${monthId}`);
//             setMonths((prev) => prev.filter((m) => m.id !== monthId));
//             addToast('Month deleted', 'success');
//         } catch {
//             addToast('Failed to delete month', 'error');
//         }
//     };

//     if (loading) {
//         return (
//             <LoadingWrap>
//                 <Spinner />
//                 Loading lesson notes…
//             </LoadingWrap>
//         );
//     }

//     return (
//         <Page>
//             <TopBar>
//                 <PageTitle>
//                     <FaBook size={22} color={theme.primary} />
//                     Lesson Notes
//                 </PageTitle>
//                 <TopActions>
//                     <PrimaryBtn onClick={() => setShowCreateModal(true)} disabled={!selectedClass}>
//                         <FaPlus size={13} /> New Month
//                     </PrimaryBtn>
//                 </TopActions>
//             </TopBar>

//             {/* Template Download Bar */}
//             {template && (
//                 <TemplateBar>
//                     <TemplateMeta>
//                         <FaFileAlt size={24} />
//                         <TemplateInfo>
//                             <h4>Lesson Note Template</h4>
//                             <span>Download and use this template to draft your lesson notes</span>
//                         </TemplateInfo>
//                     </TemplateMeta>
//                     <SecondaryBtn as="a" href={template.file_url} target="_blank" rel="noreferrer">
//                         <FaDownload size={12} /> Download Template
//                     </SecondaryBtn>
//                 </TemplateBar>
//             )}

//             {/* Class Selector */}
//             <ClassSelector>
//                 <SelectorLabel>Select Class to manage lesson notes</SelectorLabel>
//                 <ClassPills>
//                     {classes.map((cls) => (
//                         <ClassPill
//                             key={cls.id}
//                             $active={selectedClass?.id === cls.id}
//                             onClick={() => setSelectedClass(cls)}
//                         >
//                             <FaChalkboard size={13} />
//                             {cls.class_name}
//                         </ClassPill>
//                     ))}
//                     {!classes.length && (
//                         <span style={{ fontSize: 13, color: theme.muted, fontFamily: 'Sora, sans-serif' }}>
//                             No classes assigned yet.
//                         </span>
//                     )}
//                 </ClassPills>
//             </ClassSelector>

//             {/* Months Grid */}
//             <SectionHeader>
//                 <SectionTitle>
//                     <FaLayerGroup size={16} color={theme.primary} />
//                     {selectedClass ? `Months — ${selectedClass.class_name}` : 'Select a class'}
//                 </SectionTitle>
//                 <MetaBadge>
//                     {months.length} month{months.length !== 1 ? 's' : ''}
//                 </MetaBadge>
//             </SectionHeader>

//             <MonthGrid>
//                 {monthsLoading ? (
//                     <EmptyCard>
//                         <Spinner style={{ margin: '0 auto' }} />
//                         <p>Loading months…</p>
//                     </EmptyCard>
//                 ) : months.length === 0 ? (
//                     <EmptyCard>
//                         <FaCalendarAlt size={36} style={{ opacity: 0.18 }} />
//                         <p>No months yet — click <strong>New Month</strong> to get started.</p>
//                     </EmptyCard>
//                 ) : (
//                     months.map((month) => (
//                         <MonthCard
//                             key={month.id}
//                             onClick={() =>
//                                 navigate(`/teacher/lesson-notes/${month.id}`, {
//                                     state: { monthName: month.name, className: selectedClass?.class_name },
//                                 })
//                             }
//                         >
//                             <MonthName>
//                                 <FaCalendarAlt size={15} color={theme.primary} />
//                                 {month.name}
//                             </MonthName>
//                             <MetaRow>
//                                 <MetaBadge>
//                                     <FaLayerGroup size={11} />
//                                     {month.week_count} week{month.week_count !== 1 ? 's' : ''}
//                                 </MetaBadge>
//                                 <MetaBadge>
//                                     <FaFileAlt size={11} />
//                                     {month.upload_count} file{month.upload_count !== 1 ? 's' : ''}
//                                 </MetaBadge>
//                             </MetaRow>
//                             <MonthFooter>
//                                 <OpenBtn>
//                                     Open <FaChevronRight size={11} />
//                                 </OpenBtn>
//                                 <DeleteIconBtn
//                                     onClick={(e) => handleDeleteMonth(e, month.id)}
//                                     title="Delete month"
//                                 >
//                                     <FaTrash size={13} />
//                                 </DeleteIconBtn>
//                             </MonthFooter>
//                         </MonthCard>
//                     ))
//                 )}
//             </MonthGrid>

//             {showCreateModal && (
//                 <CreateMonthModal
//                     classId={selectedClass?.id}
//                     className={selectedClass?.class_name}
//                     onClose={() => setShowCreateModal(false)}
//                     onCreated={handleMonthCreated}
//                 />
//             )}
//         </Page>
//     );
// };

// export default TeacherLessonNotes;





// src/pages/Teacher/TeacherLessonNotes.jsx
import React, { useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import {
    FaBook, FaPlus, FaChevronRight, FaDownload,
    FaLayerGroup, FaFileAlt, FaChalkboard, FaTrash,
    FaCalendarAlt,
} from 'react-icons/fa';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import CreateMonthModal from './components/CreateMonthModal';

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

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.2rem, 3vw, 1.55rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const TopActions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 18px;
  border-radius: 50px;
  border: none;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  text-decoration: none;
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

const PrimaryBtn = styled(Btn)`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
  color: #fff;
  box-shadow: 0 4px 14px rgba(59,130,246,0.3);
`;

const SecondaryBtn = styled(Btn)`
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: ${({ theme }) => theme.shadowCard};
`;

const ClassSelector = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 20px 24px;
  margin-bottom: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
`;

const SelectorLabel = styled.p`
  margin: 0 0 12px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.muted};
`;

const ClassPills = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const ClassPill = styled.button`
  padding: 8px 18px;
  border-radius: 50px;
  border: 2px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active ? theme.primary + '18' : theme.backgroundAlt};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.text};
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 7px;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primary + '14'};
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
`;

const SectionTitle = styled.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 18px;
  margin-bottom: 32px;
`;

const MonthCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  cursor: pointer;
  transition: all 0.22s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
    border-radius: 18px 18px 0 0;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.12);
    border-color: ${({ theme }) => theme.primary}55;
  }
`;

const MonthName = styled.h3`
  margin: 0 0 10px;
  font-size: 1.05rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MetaRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 14px;
  flex-wrap: wrap;
`;

const MetaBadge = styled.span`
  font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  gap: 5px;
`;

const MonthFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const OpenBtn = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.primary};
`;

const DeleteIconBtn = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  transition: color 0.2s, background 0.2s;
  &:hover { color: #ef4444; background: #ef444420; }
`;

const EmptyCard = styled.div`
  grid-column: 1/-1;
  background: ${({ theme }) => theme.surface};
  border: 2px dashed ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 56px 24px;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;

  p { margin: 12px 0 0; font-size: 14px; }
`;

/* ── Templates section ─────────────────────────────── */
const TemplatesBox = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}18, ${({ theme }) => theme.primary2 || theme.primary}12);
  border: 1px solid ${({ theme }) => theme.primary}44;
  border-radius: 16px;
  padding: 18px 20px;
  margin-bottom: 28px;
`;

const TemplatesHeading = styled.h3`
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;

  svg { color: ${({ theme }) => theme.primary}; }
`;

const TemplatesSub = styled.p`
  margin: 0 0 14px;
  font-size: 12px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
`;

const TemplateRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const TemplateRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  padding: 12px 14px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
`;

const TemplateMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;

  svg { color: ${({ theme }) => theme.primary}; flex-shrink: 0; }
`;

const TemplateInfo = styled.div`
  min-width: 0;

  h4 {
    margin: 0 0 2px;
    font-size: 13.5px;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  span {
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
  }
`;

const LoadingWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 14px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
`;

const Spinner = styled.div`
  width: 38px; height: 38px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */
const TeacherLessonNotes = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { addToast } = useToast();

    const [classes, setClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [months, setMonths] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [monthsLoading, setMonthsLoading] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);

    // ── load classes + templates ──────────────────────────
    useEffect(() => {
        const init = async () => {
            try {
                const [classRes, tplRes] = await Promise.all([
                    api.get('/api/lesson-notes/teacher/classes'),
                    api.get('/api/lesson-notes/teacher/template'),
                ]);
                setClasses(classRes.data || []);
                setTemplates(Array.isArray(tplRes.data) ? tplRes.data : []);
                if (classRes.data?.length) setSelectedClass(classRes.data[0]);
            } catch {
                addToast('Failed to load data', 'error');
            } finally {
                setLoading(false);
            }
        };
        init();
    }, []);

    // ── load months when class changes ────────────────────
    useEffect(() => {
        if (!selectedClass) return;
        const load = async () => {
            setMonthsLoading(true);
            try {
                const res = await api.get('/api/lesson-notes/teacher/months', {
                    params: { classId: selectedClass.id },
                });
                setMonths(res.data || []);
            } catch {
                addToast('Failed to load months', 'error');
            } finally {
                setMonthsLoading(false);
            }
        };
        load();
    }, [selectedClass]);

    const handleMonthCreated = (month) => {
        setMonths((prev) => [month, ...prev]);
    };

    const handleDeleteMonth = async (e, monthId) => {
        e.stopPropagation();
        if (!window.confirm('Delete this month and all its uploads?')) return;
        try {
            await api.delete(`/api/lesson-notes/teacher/months/${monthId}`);
            setMonths((prev) => prev.filter((m) => m.id !== monthId));
            addToast('Month deleted', 'success');
        } catch {
            addToast('Failed to delete month', 'error');
        }
    };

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
                <TopActions>
                    <PrimaryBtn onClick={() => setShowCreateModal(true)} disabled={!selectedClass}>
                        <FaPlus size={13} /> New Month
                    </PrimaryBtn>
                </TopActions>
            </TopBar>

            {/* Templates (all uploaded by admin) */}
            {templates.length > 0 && (
                <TemplatesBox>
                    <TemplatesHeading>
                        <FaFileAlt size={16} />
                        Lesson Note Templates ({templates.length})
                    </TemplatesHeading>
                    <TemplatesSub>
                        Download and use these templates to draft your lesson notes.
                    </TemplatesSub>
                    <TemplateRows>
                        {templates.map((tpl) => (
                            <TemplateRow key={tpl.id}>
                                <TemplateMeta>
                                    <FaFileAlt size={20} />
                                    <TemplateInfo>
                                        <h4>{tpl.name}</h4>
                                        <span>
                                            Added {new Date(tpl.created_at).toLocaleDateString('en-GB')}
                                        </span>
                                    </TemplateInfo>
                                </TemplateMeta>
                                <SecondaryBtn as="a" href={tpl.file_url} target="_blank" rel="noreferrer">
                                    <FaDownload size={12} /> Download
                                </SecondaryBtn>
                            </TemplateRow>
                        ))}
                    </TemplateRows>
                </TemplatesBox>
            )}

            {/* Class Selector */}
            <ClassSelector>
                <SelectorLabel>Select Class to manage lesson notes</SelectorLabel>
                <ClassPills>
                    {classes.map((cls) => (
                        <ClassPill
                            key={cls.id}
                            $active={selectedClass?.id === cls.id}
                            onClick={() => setSelectedClass(cls)}
                        >
                            <FaChalkboard size={13} />
                            {cls.class_name}
                        </ClassPill>
                    ))}
                    {!classes.length && (
                        <span style={{ fontSize: 13, color: theme.muted, fontFamily: 'Sora, sans-serif' }}>
                            No classes assigned yet.
                        </span>
                    )}
                </ClassPills>
            </ClassSelector>

            {/* Months Grid */}
            <SectionHeader>
                <SectionTitle>
                    <FaLayerGroup size={16} color={theme.primary} />
                    {selectedClass ? `Months — ${selectedClass.class_name}` : 'Select a class'}
                </SectionTitle>
                <MetaBadge>
                    {months.length} month{months.length !== 1 ? 's' : ''}
                </MetaBadge>
            </SectionHeader>

            <MonthGrid>
                {monthsLoading ? (
                    <EmptyCard>
                        <Spinner style={{ margin: '0 auto' }} />
                        <p>Loading months…</p>
                    </EmptyCard>
                ) : months.length === 0 ? (
                    <EmptyCard>
                        <FaCalendarAlt size={36} style={{ opacity: 0.18 }} />
                        <p>No months yet — click <strong>New Month</strong> to get started.</p>
                    </EmptyCard>
                ) : (
                    months.map((month) => (
                        <MonthCard
                            key={month.id}
                            onClick={() =>
                                navigate(`/teacher/lesson-notes/${month.id}`, {
                                    state: { monthName: month.name, className: selectedClass?.class_name },
                                })
                            }
                        >
                            <MonthName>
                                <FaCalendarAlt size={15} color={theme.primary} />
                                {month.name}
                            </MonthName>
                            <MetaRow>
                                <MetaBadge>
                                    <FaLayerGroup size={11} />
                                    {month.week_count} week{month.week_count !== 1 ? 's' : ''}
                                </MetaBadge>
                                <MetaBadge>
                                    <FaFileAlt size={11} />
                                    {month.upload_count} file{month.upload_count !== 1 ? 's' : ''}
                                </MetaBadge>
                            </MetaRow>
                            <MonthFooter>
                                <OpenBtn>
                                    Open <FaChevronRight size={11} />
                                </OpenBtn>
                                <DeleteIconBtn
                                    onClick={(e) => handleDeleteMonth(e, month.id)}
                                    title="Delete month"
                                >
                                    <FaTrash size={13} />
                                </DeleteIconBtn>
                            </MonthFooter>
                        </MonthCard>
                    ))
                )}
            </MonthGrid>

            {showCreateModal && (
                <CreateMonthModal
                    classId={selectedClass?.id}
                    className={selectedClass?.class_name}
                    onClose={() => setShowCreateModal(false)}
                    onCreated={handleMonthCreated}
                />
            )}
        </Page>
    );
};

export default TeacherLessonNotes;