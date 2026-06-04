



// import React, { useState, useEffect, useContext } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { FaSave, FaFileExport, FaChalkboard, FaPlus, FaGraduationCap } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext.jsx";
// import api from "../../api/api.js";
// import { useToast } from "../../components/Global/Toast.jsx";

// const WEIGHTS = {
//   midterm: 0.20,
//   project: 0.25,
//   classwork: 0.15,
//   homework: 0.15,
//   finalExam: 0.25,
// };

// const calculateFinalGrade = (s) =>
//   Object.entries(WEIGHTS)
//     .reduce((sum, [k, w]) => sum + ((s[k] || 0) * w), 0)
//     .toFixed(1);

// const getLetterGrade = (p) => {
//   const num = parseFloat(p);
//   if (num >= 90) return 'A';
//   if (num >= 80) return 'B';
//   if (num >= 70) return 'C';
//   if (num >= 60) return 'D';
//   return 'F';
// };

// const GRADE_COLORS = { A: '#10b981', B: '#3b82f6', C: '#f59e0b', D: '#f97316', F: '#ef4444' };

// /* ══════════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// const Header = styled.div`
//   margin-bottom: 28px;

//   h1 {
//     margin: 0 0 6px 0;
//     font-size: clamp(1.4rem, 4vw, 2rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 12px;
//     transition: color 0.35s;
//   }

//   p {
//     margin: 0;
//     color: ${({ theme }) => theme.muted};
//     font-size: 0.875rem;
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// const TopGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 16px;
//   margin-bottom: 20px;

//   @media (max-width: 700px) { grid-template-columns: 1fr; }
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 22px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;

//   @media (max-width: 480px) {
//     padding: 16px;
//     border-radius: 16px;
//   }
// `;

// const CardTitle = styled.h2`
//   margin: 0 0 16px 0;
//   font-size: 1rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: color 0.35s;
// `;

// const FormLabel = styled.label`
//   display: block;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 8px;
//   transition: color 0.35s;
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   cursor: pointer;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;
//   margin-bottom: 14px;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   option { background: ${({ theme }) => theme.surface}; }
// `;

// const NewSemRow = styled.div`
//   display: flex;
//   gap: 10px;

//   @media (max-width: 480px) { flex-direction: column; gap: 8px; }
// `;

// const Input = styled.input`
//   flex: 1;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const AddBtn = styled.button`
//   padding: 12px 18px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 7px;
//   white-space: nowrap;
//   transition: opacity 0.2s, transform 0.15s;

//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
// `;

// const SectionHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 12px;
//   margin-bottom: 16px;

//   h3 {
//     margin: 0;
//     font-size: 1.1rem;
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }

//   span {
//     font-size: 12px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     background: ${({ theme }) => theme.backgroundAlt};
//     padding: 4px 10px;
//     border-radius: 8px;
//     border: 1px solid ${({ theme }) => theme.border};
//     transition: color 0.35s, background 0.35s;
//   }
// `;

// const TableWrapper = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   overflow: hidden;
//   overflow-x: auto;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const Table = styled.table`
//   width: 100%;
//   min-width: 760px;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.muted};
//   padding: 14px 12px;
//   text-align: center;
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   white-space: nowrap;
//   transition: background 0.35s, color 0.35s, border-color 0.35s;

//   &:first-child { text-align: left; }
// `;

// const Tr = styled.tr`
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.2s;

//   &:last-child { border-bottom: none; }
//   &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
// `;

// const Td = styled.td`
//   padding: 12px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   text-align: center;
//   vertical-align: middle;
//   transition: color 0.35s;

//   &:first-child { text-align: left; padding-left: 18px; }
// `;

// const StudentCell = styled.div`
//   font-weight: 700;
//   font-size: 14px;
//   color: ${({ theme }) => theme.text};
// `;

// const GradeInput = styled.input`
//   width: 68px;
//   padding: 8px 6px;
//   border-radius: 8px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   text-align: center;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s;
//   box-sizing: border-box;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     background: ${({ theme }) => theme.surface};
//   }

//   /* Remove number input arrows */
//   &::-webkit-outer-spin-button,
//   &::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
//   &[type=number] { -moz-appearance: textfield; }
// `;

// const OverallCell = styled.span`
//   font-weight: 800;
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
// `;

// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 5px 14px;
//   border-radius: 8px;
//   font-weight: 800;
//   font-size: 13px;
//   font-family: 'Sora', sans-serif;
//   background: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'}22;
//   color: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'};
//   border: 1.5px solid ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'}44;
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 12px;
//   justify-content: flex-end;
//   margin-top: 20px;
//   flex-wrap: wrap;

//   @media (max-width: 480px) {
//     flex-direction: column;
//     gap: 10px;
//   }
// `;

// const SaveButton = styled.button`
//   padding: 13px 28px;
//   border: none;
//   border-radius: 12px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   font-size: 14px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 9px;
//   box-shadow: 0 6px 18px rgba(0,0,0,0.15);
//   transition: opacity 0.2s, transform 0.15s;

//   &:hover { opacity: 0.88; transform: translateY(-2px); }
//   &:active { transform: scale(0.97); }

//   @media (max-width: 480px) { justify-content: center; }
// `;

// const ExportButton = styled.button`
//   padding: 13px 24px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 9px;
//   transition: all 0.2s;

//   &:hover {
//     background: ${({ theme }) => theme.surface};
//     border-color: ${({ theme }) => theme.primary}66;
//     transform: translateY(-1px);
//   }

//   @media (max-width: 480px) { justify-content: center; }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
//   small { font-size: 13px; }
// `;

// const LoadingText = styled.div`
//   text-align: center;
//   padding: 32px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
// `;

// const Spinner = styled.div`
//   width: 16px;
//   height: 16px;
//   border-radius: 50%;
//   border: 2.5px solid currentColor;
//   border-top-color: transparent;
//   animation: spin 0.7s linear infinite;
//   @keyframes spin { to { transform: rotate(360deg); } }
// `;

// const WeightRow = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 8px;
//   margin-top: 14px;
// `;

// const WeightChip = styled.div`
//   padding: 5px 11px;
//   border-radius: 20px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   font-size: 11.5px;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
//   transition: background 0.35s, border-color 0.35s;
// `;

// /* ══════════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════════ */

// const TeacherGrading = () => {
//   const { user } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const theme = useTheme();
//   const isTeacher = user?.role?.toLowerCase() === 'teacher';

//   const [classes, setClasses] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState('');
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [semesters, setSemesters] = useState([]);
//   const [semesterId, setSemesterId] = useState('');
//   const [newSemester, setNewSemester] = useState('');
//   const [saving, setSaving] = useState(false);
//   const [addingSemester, setAddingSemester] = useState(false);

//   useEffect(() => {
//     api.get('/grade-page/classes').then((res) => {
//       setClasses(res.data);
//       if (res.data.length > 0) setSelectedClassId(res.data[0].id);
//     }).catch(() => addToast('Failed to load classes', 'error'));
//   }, []);

//   useEffect(() => {
//     api.get('/grade-page/semesters').then((res) => {
//       setSemesters(res.data);
//       if (res.data.length > 0) setSemesterId(res.data[0].id);
//     }).catch(() => addToast('Failed to load semesters', 'error'));
//   }, []);

//   useEffect(() => {
//     if (!selectedClassId || !semesterId) { setStudents([]); return; }

//     setLoading(true);
//     api.get(`/grade-page/class/${selectedClassId}`, { params: { semesterId } })
//       .then((res) => setStudents(res.data.students || []))
//       .catch(() => addToast('Failed to load students', 'error'))
//       .finally(() => setLoading(false));
//   }, [selectedClassId, semesterId]);

//   const handleChange = (id, field, val) => {
//     const num = val === '' ? 0 : Math.max(0, Math.min(100, parseFloat(val) || 0));
//     setStudents((prev) => prev.map((s) => s.id === id ? { ...s, [field]: num } : s));
//   };

//   const saveAll = async () => {
//     setSaving(true);
//     try {
//       await api.post('/grade-page/save', {
//         classId: selectedClassId,
//         students,
//         semesterId,
//       });
//       addToast('Grades saved successfully!', 'success');
//     } catch {
//       addToast('Failed to save grades', 'error');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const exportCSV = () => {
//     if (students.length === 0) {
//       addToast('No student data to export', 'warning');
//       return;
//     }

//     const headers = ['Name', 'Midterm', 'Project', 'Classwork', 'Homework', 'Final Exam', 'Overall', 'Grade'];
//     const rows = students.map((s) => {
//       const overall = calculateFinalGrade(s);
//       return [
//         s.name,
//         s.midterm || 0, s.project || 0, s.classwork || 0, s.homework || 0, s.finalExam || 0,
//         `${overall}%`,
//         getLetterGrade(overall),
//       ];
//     });

//     const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
//     const blob = new Blob([csv], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `grades_${Date.now()}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//     addToast('CSV exported successfully!', 'success');
//   };

//   const addSemester = async () => {
//     if (!newSemester.trim()) {
//       addToast('Please enter a semester name', 'warning');
//       return;
//     }
//     setAddingSemester(true);
//     try {
//       const res = await api.post('/grade-page/semesters', { name: newSemester.trim() });
//       setSemesters((prev) => [...prev, res.data]);
//       setSemesterId(res.data.id);
//       setNewSemester('');
//       addToast('Semester added successfully!', 'success');
//     } catch {
//       addToast('Failed to add semester', 'error');
//     } finally {
//       setAddingSemester(false);
//     }
//   };

//   const current = classes.find((c) => c.id === selectedClassId);
//   const currentSemester = semesters.find((s) => s.id === semesterId);

//   if (!isTeacher) {
//     return (
//       <Page>
//         <EmptyState>
//           <p>Access Denied</p>
//           <small>You do not have permission to access this page</small>
//         </EmptyState>
//       </Page>
//     );
//   }

//   return (
//     <Page>
//       <Header>
//         <h1>
//           <FaGraduationCap size={24} color={theme.primary} />
//           Grading Dashboard
//         </h1>
//         <p>Manage grades across classes and semesters</p>
//       </Header>

//       <TopGrid>
//         {/* Semester Card */}
//         <Card>
//           <CardTitle>
//             <FaChalkboard size={15} color={theme.primary} />
//             Semester
//           </CardTitle>
//           <FormLabel>Active Semester</FormLabel>
//           <Select value={semesterId} onChange={(e) => setSemesterId(e.target.value)}>
//             {semesters.map((s) => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//           <FormLabel>Add New Semester</FormLabel>
//           <NewSemRow>
//             <Input
//               placeholder="e.g. Term 2, Second Semester"
//               value={newSemester}
//               onChange={(e) => setNewSemester(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && addSemester()}
//               disabled={addingSemester}
//             />
//             <AddBtn onClick={addSemester} disabled={addingSemester}>
//               <FaPlus size={12} /> Add
//             </AddBtn>
//           </NewSemRow>
//         </Card>

//         {/* Class Card */}
//         <Card>
//           <CardTitle>
//             <FaChalkboard size={15} color={theme.primary} />
//             Class Selection
//           </CardTitle>
//           <FormLabel>Select Class</FormLabel>
//           <Select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)}>
//             <option value="">-- Choose a class --</option>
//             {classes.map((c) => (
//               <option key={c.id} value={c.id}>{c.subject} - {c.className}</option>
//             ))}
//           </Select>

//           <FormLabel style={{ marginTop: '4px' }}>Grade Weights</FormLabel>
//           <WeightRow>
//             <WeightChip>Midterm 20%</WeightChip>
//             <WeightChip>Project 25%</WeightChip>
//             <WeightChip>Classwork 15%</WeightChip>
//             <WeightChip>Homework 15%</WeightChip>
//             <WeightChip>Final 25%</WeightChip>
//           </WeightRow>
//         </Card>
//       </TopGrid>

//       {/* Table */}
//       {selectedClassId && (
//         <>
//           <SectionHeader>
//             <h3>
//               {current?.subject} — {current?.className}
//             </h3>
//             {currentSemester && <span>{currentSemester.name}</span>}
//           </SectionHeader>

//           {loading ? (
//             <LoadingText><Spinner /> Loading students…</LoadingText>
//           ) : students.length === 0 ? (
//             <Card>
//               <EmptyState>
//                 <FaGraduationCap size={36} style={{ marginBottom: 12, opacity: 0.2 }} />
//                 <p>No students found</p>
//                 <small>No students enrolled in this class for the selected semester</small>
//               </EmptyState>
//             </Card>
//           ) : (
//             <>
//               <TableWrapper>
//                 <Table>
//                   <thead>
//                     <tr>
//                       <Th>Student</Th>
//                       <Th>Midterm</Th>
//                       <Th>Project</Th>
//                       <Th>Classwork</Th>
//                       <Th>Homework</Th>
//                       <Th>Final Exam</Th>
//                       <Th>Overall</Th>
//                       <Th>Grade</Th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {students.map((s) => {
//                       const overall = calculateFinalGrade(s);
//                       return (
//                         <Tr key={s.id}>
//                           <Td>
//                             <StudentCell>{s.name}</StudentCell>
//                           </Td>
//                           {['midterm', 'project', 'classwork', 'homework', 'finalExam'].map((comp) => (
//                             <Td key={comp}>
//                               <GradeInput
//                                 type="number"
//                                 min="0"
//                                 max="100"
//                                 value={s[comp] ?? ''}
//                                 onChange={(e) => handleChange(s.id, comp, e.target.value)}
//                               />
//                             </Td>
//                           ))}
//                           <Td>
//                             <OverallCell>{overall}%</OverallCell>
//                           </Td>
//                           <Td>
//                             <LetterBadge grade={getLetterGrade(overall)}>
//                               {getLetterGrade(overall)}
//                             </LetterBadge>
//                           </Td>
//                         </Tr>
//                       );
//                     })}
//                   </tbody>
//                 </Table>
//               </TableWrapper>

//               <Actions>
//                 <ExportButton onClick={exportCSV}>
//                   <FaFileExport size={14} /> Export CSV
//                 </ExportButton>
//                 <SaveButton onClick={saveAll} disabled={saving}>
//                   {saving ? <><Spinner /> Saving…</> : <><FaSave size={14} /> Save All Grades</>}
//                 </SaveButton>
//               </Actions>
//             </>
//           )}
//         </>
//       )}

//       {!selectedClassId && (
//         <Card>
//           <EmptyState>
//             <FaChalkboard size={36} style={{ marginBottom: 12, opacity: 0.2 }} />
//             <p>Select a class to view grades</p>
//             <small>Choose a class and semester from the controls above</small>
//           </EmptyState>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrading;


import React, { useState, useEffect, useContext } from 'react';
import styled, { useTheme } from 'styled-components';
import { FaSave, FaFileExport, FaChalkboard, FaGraduationCap } from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext.jsx";
import api from "../../api/api.js";
import { useToast } from "../../components/Global/Toast.jsx";

const WEIGHTS = {
  midterm: 0.20,
  project: 0.25,
  classwork: 0.15,
  homework: 0.15,
  finalExam: 0.25,
};

const calculateFinalGrade = (s) =>
  Object.entries(WEIGHTS)
    .reduce((sum, [k, w]) => sum + ((s[k] || 0) * w), 0)
    .toFixed(1);

const getLetterGrade = (p) => {
  const num = parseFloat(p);
  if (num >= 90) return 'A';
  if (num >= 80) return 'B';
  if (num >= 70) return 'C';
  if (num >= 60) return 'D';
  return 'F';
};

const GRADE_COLORS = { A: '#10b981', B: '#3b82f6', C: '#f59e0b', D: '#f97316', F: '#ef4444' };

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

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 22px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  @media (max-width: 480px) { padding: 16px; border-radius: 16px; }
`;

const CardTitle = styled.h2`
  margin: 0 0 16px 0;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.35s;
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
  transition: color 0.35s;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
  margin-bottom: 14px;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
  span {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    background: ${({ theme }) => theme.backgroundAlt};
    padding: 4px 10px;
    border-radius: 8px;
    border: 1px solid ${({ theme }) => theme.border};
    transition: color 0.35s, background 0.35s;
  }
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
  min-width: 760px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 14px 12px;
  text-align: center;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;
  transition: background 0.35s, color 0.35s, border-color 0.35s;
  &:first-child { text-align: left; }
`;

/* Sticky header cell for Student column */
const ThSticky = styled(Th)`
  position: sticky;
  left: 0;
  z-index: 3;
  text-align: left;
  &::after {
    content: '';
    position: absolute;
    top: 0; right: -8px; bottom: 0;
    width: 8px;
    background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
    pointer-events: none;
  }
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;

const Td = styled.td`
  padding: 12px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  text-align: center;
  vertical-align: middle;
  transition: color 0.35s;
  &:first-child { text-align: left; padding-left: 18px; }
`;

/* Sticky data cell for Student column */
const TdSticky = styled(Td)`
  position: sticky;
  left: 0;
  z-index: 2;
  background: ${({ theme }) => theme.surface};
  text-align: left;
  padding-left: 18px;
  ${Tr}:hover & { background: ${({ theme }) => theme.backgroundAlt}55; }
  &::after {
    content: '';
    position: absolute;
    top: 0; right: -8px; bottom: 0;
    width: 8px;
    background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
    pointer-events: none;
  }
`;

const StudentCell = styled.div`
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
`;

const GradeInput = styled.input`
  width: 68px;
  padding: 8px 6px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  text-align: center;
  outline: none;
  transition: border-color 0.2s, background 0.35s;
  box-sizing: border-box;
  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
  }
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
  &[type=number] { -moz-appearance: textfield; }
`;

const OverallCell = styled.span`
  font-weight: 800;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const LetterBadge = styled.span`
  display: inline-block;
  padding: 5px 14px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 13px;
  font-family: 'Sora', sans-serif;
  background: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'}22;
  color: ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'};
  border: 1.5px solid ${({ grade }) => GRADE_COLORS[grade] || '#6b7280'}44;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 20px;
  flex-wrap: wrap;
  @media (max-width: 480px) { flex-direction: column; gap: 10px; }
`;

const SaveButton = styled.button`
  padding: 13px 28px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.15);
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-2px); }
  &:active { transform: scale(0.97); }
  @media (max-width: 480px) { justify-content: center; }
`;

const ExportButton = styled.button`
  padding: 13px 24px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;
  transition: all 0.2s;
  &:hover {
    background: ${({ theme }) => theme.surface};
    border-color: ${({ theme }) => theme.primary}66;
    transform: translateY(-1px);
  }
  @media (max-width: 480px) { justify-content: center; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;

const LoadingText = styled.div`
  text-align: center;
  padding: 32px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2.5px solid currentColor;
  border-top-color: transparent;
  animation: spin 0.7s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const WeightRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`;

const WeightChip = styled.div`
  padding: 5px 11px;
  border-radius: 20px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  transition: background 0.35s, border-color 0.35s;
`;

/* ══════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════ */

const TeacherGrading = () => {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const isTeacher = user?.role?.toLowerCase() === 'teacher';

  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [semesters, setSemesters] = useState([]);
  const [semesterId, setSemesterId] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/grade-page/classes').then((res) => {
      setClasses(res.data);
      if (res.data.length > 0) setSelectedClassId(res.data[0].id);
    }).catch(() => addToast('Failed to load classes', 'error'));
  }, []);

  useEffect(() => {
    api.get('/grade-page/semesters').then((res) => {
      setSemesters(res.data);
      if (res.data.length > 0) setSemesterId(res.data[0].id);
    }).catch(() => addToast('Failed to load semesters', 'error'));
  }, []);

  useEffect(() => {
    if (!selectedClassId || !semesterId) { setStudents([]); return; }
    setLoading(true);
    api.get(`/grade-page/class/${selectedClassId}`, { params: { semesterId } })
      .then((res) => setStudents(res.data.students || []))
      .catch(() => addToast('Failed to load students', 'error'))
      .finally(() => setLoading(false));
  }, [selectedClassId, semesterId]);

  const handleChange = (id, field, val) => {
    const num = val === '' ? 0 : Math.max(0, Math.min(100, parseFloat(val) || 0));
    setStudents((prev) => prev.map((s) => s.id === id ? { ...s, [field]: num } : s));
  };

  const saveAll = async () => {
    setSaving(true);
    try {
      await api.post('/grade-page/save', { classId: selectedClassId, students, semesterId });
      addToast('Grades saved successfully!', 'success');
    } catch {
      addToast('Failed to save grades', 'error');
    } finally {
      setSaving(false);
    }
  };

  const exportCSV = () => {
    if (students.length === 0) {
      addToast('No student data to export', 'warning');
      return;
    }
    const headers = ['Name', 'Midterm', 'Project', 'Classwork', 'Homework', 'Final Exam', 'Overall', 'Grade'];
    const rows = students.map((s) => {
      const overall = calculateFinalGrade(s);
      return [
        s.name,
        s.midterm || 0, s.project || 0, s.classwork || 0, s.homework || 0, s.finalExam || 0,
        `${overall}%`, getLetterGrade(overall),
      ];
    });
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('CSV exported successfully!', 'success');
  };

  const current = classes.find((c) => c.id === selectedClassId);
  const currentSemester = semesters.find((s) => s.id === semesterId);

  if (!isTeacher) {
    return (
      <Page>
        <EmptyState>
          <p>Access Denied</p>
          <small>You do not have permission to access this page</small>
        </EmptyState>
      </Page>
    );
  }

  return (
    <Page>
      <Header>
        <h1>
          <FaGraduationCap size={24} color={theme.primary} />
          Grading Dashboard
        </h1>
        <p>Manage grades across classes and semesters</p>
      </Header>

      <TopGrid>
        {/* Semester Card */}
        <Card>
          <CardTitle>
            <FaChalkboard size={15} color={theme.primary} />
            Semester
          </CardTitle>
          <FormLabel>Active Semester</FormLabel>
          <Select value={semesterId} onChange={(e) => setSemesterId(e.target.value)}>
            {semesters.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </Select>
        </Card>

        {/* Class Card */}
        <Card>
          <CardTitle>
            <FaChalkboard size={15} color={theme.primary} />
            Class Selection
          </CardTitle>
          <FormLabel>Select Class</FormLabel>
          <Select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)}>
            <option value="">-- Choose a class --</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.subject} - {c.className}</option>
            ))}
          </Select>
          <FormLabel style={{ marginTop: '4px' }}>Grade Weights</FormLabel>
          <WeightRow>
            <WeightChip>Midterm 20%</WeightChip>
            <WeightChip>Project 25%</WeightChip>
            <WeightChip>Classwork 15%</WeightChip>
            <WeightChip>Homework 15%</WeightChip>
            <WeightChip>Final 25%</WeightChip>
          </WeightRow>
        </Card>
      </TopGrid>

      {/* Table */}
      {selectedClassId && (
        <>
          <SectionHeader>
            <h3>{current?.subject} — {current?.className}</h3>
            {currentSemester && <span>{currentSemester.name}</span>}
          </SectionHeader>

          {loading ? (
            <LoadingText><Spinner /> Loading students…</LoadingText>
          ) : students.length === 0 ? (
            <Card>
              <EmptyState>
                <FaGraduationCap size={36} style={{ marginBottom: 12, opacity: 0.2 }} />
                <p>No students found</p>
                <small>No students enrolled in this class for the selected semester</small>
              </EmptyState>
            </Card>
          ) : (
            <>
              <TableWrapper>
                <Table>
                  <thead>
                    <tr>
                      <ThSticky>Student</ThSticky>
                      <Th>Midterm</Th>
                      <Th>Project</Th>
                      <Th>Classwork</Th>
                      <Th>Homework</Th>
                      <Th>Final Exam</Th>
                      <Th>Overall</Th>
                      <Th>Grade</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => {
                      const overall = calculateFinalGrade(s);
                      return (
                        <Tr key={s.id}>
                          <TdSticky>
                            <StudentCell>{s.name}</StudentCell>
                          </TdSticky>
                          {['midterm', 'project', 'classwork', 'homework', 'finalExam'].map((comp) => (
                            <Td key={comp}>
                              <GradeInput
                                type="number"
                                min="0"
                                max="100"
                                value={s[comp] ?? ''}
                                onChange={(e) => handleChange(s.id, comp, e.target.value)}
                              />
                            </Td>
                          ))}
                          <Td><OverallCell>{overall}%</OverallCell></Td>
                          <Td>
                            <LetterBadge grade={getLetterGrade(overall)}>
                              {getLetterGrade(overall)}
                            </LetterBadge>
                          </Td>
                        </Tr>
                      );
                    })}
                  </tbody>
                </Table>
              </TableWrapper>

              <Actions>
                <ExportButton onClick={exportCSV}>
                  <FaFileExport size={14} /> Export CSV
                </ExportButton>
                <SaveButton onClick={saveAll} disabled={saving}>
                  {saving ? <><Spinner /> Saving…</> : <><FaSave size={14} /> Save All Grades</>}
                </SaveButton>
              </Actions>
            </>
          )}
        </>
      )}

      {!selectedClassId && (
        <Card>
          <EmptyState>
            <FaChalkboard size={36} style={{ marginBottom: 12, opacity: 0.2 }} />
            <p>Select a class to view grades</p>
            <small>Choose a class and semester from the controls above</small>
          </EmptyState>
        </Card>
      )}
    </Page>
  );
};

export default TeacherGrading;