


// import React, { useState, useEffect, useContext } from 'react';
// import styled from 'styled-components';
// import { FaSave, FaFileExport } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// const WEIGHTS = { midterm: 0.20, project: 0.25, classwork: 0.15, homework: 0.15, finalExam: 0.25 };

// const calculateFinalGrade = (s) => {
//   return Object.entries(WEIGHTS)
//     .reduce((sum, [k, w]) => sum + ((s[k] || 0) * w), 0)
//     .toFixed(1);
// };

// const getLetterGrade = (p) => {
//   const num = parseFloat(p);
//   if (num >= 90) return 'A';
//   if (num >= 80) return 'B';
//   if (num >= 70) return 'C';
//   if (num >= 60) return 'D';
//   return 'F';
// };

// const TeacherGrading = () => {
//   const { user } = useContext(AuthContext);
//   const isTeacher = user?.role?.toLowerCase() === 'teacher';

//   const [classes, setClasses] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState('');
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     api.get('/grade-page/classes')
//       .then(res => {
//         setClasses(res.data);
//         if (res.data.length > 0) setSelectedClassId(res.data[0].id);
//       });
//   }, []);

//   useEffect(() => {
//     if (!selectedClassId) {
//       setStudents([]);
//       return;
//     }
//     setLoading(true);
//     api.get(`/grade-page/class/${selectedClassId}`)
//       .then(res => setStudents(res.data.students || []))
//       .finally(() => setLoading(false));
//   }, [selectedClassId]);

//   const handleChange = (id, field, val) => {
//     const num = val === '' ? 0 : Math.max(0, Math.min(100, parseFloat(val) || 0));
//     setStudents(prev => prev.map(s => s.id === id ? { ...s, [field]: num } : s));
//   };

//   const saveAll = () => {
//     api.post('/grade-page/save', { classId: selectedClassId, students })
//       .then(() => alert('Grades saved successfully!'))
//       .catch(() => alert('Save failed'));
//   };

//   const current = classes.find(c => c.id === selectedClassId);

//   if (!isTeacher) return <div>Access Denied</div>;

//   return (
//     <Container>
//       <Header>
//         <h1>Teacher Grading Dashboard</h1>
//         <p>Multi-Component Grading System</p>
//       </Header>
//       <Content>
//         <SelectWrapper>
//           <label>Select Class:</label>
//           <select value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)}>
//             <option value="">Choose...</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>
//                 {c.subject} - {c.className}
//               </option>
//             ))}
//           </select>
//         </SelectWrapper>

//         {loading && <p>Loading...</p>}

//         {selectedClassId && students.length > 0 && (
//           <>
//             <SectionTitle>{current.subject} - {current.className} Grades</SectionTitle>
//             <TableWrapper>
//               <Table>
//                 <thead>
//                   <tr>
//                     <th rowSpan="2">Name</th>
//                     <th>Midterm<br/>(20%)</th>
//                     <th>Project<br/>(25%)</th>
//                     <th>Classwork<br/>(15%)</th>
//                     <th>Homework<br/>(15%)</th>
//                     <th>Final Exam<br/>(25%)</th>
//                     <th rowSpan="2">Overall %</th>
//                     <th rowSpan="2">Letter</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {students.map(s => {
//                     const overall = calculateFinalGrade(s);
//                     return (
//                       <tr key={s.id}>
//                         <td><strong>{s.name}</strong></td>
//                         {['midterm','project','classwork','homework','finalExam'].map(comp => (
//                           <td key={comp}>
//                             <GradeInput
//                               type="number"
//                               value={s[comp] ?? ''}
//                               onChange={e => handleChange(s.id, comp, e.target.value)}
//                             />
//                           </td>
//                         ))}
//                         <td><strong>{overall}%</strong></td>
//                         <td><LetterBadge grade={getLetterGrade(overall)}>{getLetterGrade(overall)}</LetterBadge></td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </Table>
//             </TableWrapper>
//             <Actions>
//               <Button onClick={saveAll}><FaSave /> Save All</Button>
//               <Button onClick={() => {/* CSV export */}}><FaFileExport /> Export CSV</Button>
//             </Actions>
//           </>
//         )}
//       </Content>
//     </Container>
//   );
// };

// const Container = styled.div`
//   min-height: 100vh;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//   color: white;
//   padding: 20px;
//   font-family: 'Segoe UI', sans-serif;
// `;

// const Header = styled.header`
//   text-align: center;
//   margin-bottom: 30px;
//   h1 { margin: 0; font-size: 2.5rem; }
//   p { margin: 5px 0 0; opacity: 0.9; }
// `;

// const Content = styled.div`
//   max-width: 1100px;
//   margin: 0 auto;
//   background: rgba(255, 255, 255, 0.1);
//   border-radius: 16px;
//   padding: 30px;
//   backdrop-filter: blur(10px);
//   box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

//   @media (max-width: 768px) {
//     padding: 15px;
//   }
// `;

// const SelectWrapper = styled.div`
//   margin-bottom: 20px;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   font-size: 1.1rem;

//   select {
//     padding: 10px;
//     border-radius: 8px;
//     border: none;
//     background: white;
//     color: #333;
//     font-size: 1rem;
//     min-width: 300px;
//   }
// `;

// const SectionTitle = styled.h2`
//   margin: 30px 0 15px;
//   font-size: 1.6rem;
//   border-bottom: 2px solid rgba(255,255,255,0.3);
//   padding-bottom: 8px;
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 10px;
//   background: rgba(255,255,255,0.05);
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;

//   th {
//     background: rgba(0,0,0,0.3);
//     padding: 12px 8px;
//     text-align: center;
//     font-size: 0.9rem;
//   }

//   td {
//     padding: 10px 8px;
//     text-align: center;
//   }

//   tr:nth-child(even) {
//     background: rgba(255,255,255,0.05);
//   }
// `;

// const GradeInput = styled.input`
//   width: 70px;
//   padding: 8px;
//   border: none;
//   border-radius: 6px;
//   text-align: center;
//   font-size: 1rem;
//   background: rgba(255,255,255,0.9);
//   color: #333;

//   &:focus {
//     outline: 2px solid #4CAF50;
//     background: white;
//   }
// `;

// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 8px 16px;
//   border-radius: 20px;
//   font-weight: bold;
//   background: ${({ grade }) =>
//     grade === 'A' ? '#28a745' :
//     grade === 'B' ? '#007bff' :
//     grade === 'C' ? '#ffc107' :
//     grade === 'D' ? '#fd7e14' : '#dc3545'};
// `;

// const Button = styled.button`
//   background: #007bff;
//   color: white;
//   border: none;
//   padding: 14px 24px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-size: 1.1rem;
//   font-weight: bold;
//   display: flex;
//   align-items: center;
//   gap: 10px;

//   &:hover {
//     background: #0056b3;
//   }
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 20px;
//   justify-content: flex-end;
//   margin-top: 40px;

//   @media (max-width: 600px) {
//     flex-direction: column;
//   }
// `;

// const Message = styled.p`
//   text-align: center;
//   font-size: 1.4rem;
//   margin: 60px 0;
//   opacity: 0.9;
// `;

// // Keep your beautiful styles exactly as before...

// export default TeacherGrading;






import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { FaSave, FaFileExport } from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";

const WEIGHTS = {
  midterm: 0.20,
  project: 0.25,
  classwork: 0.15,
  homework: 0.15,
  finalExam: 0.25
};

const calculateFinalGrade = (s) => {
  return Object.entries(WEIGHTS)
    .reduce((sum, [k, w]) => sum + ((s[k] || 0) * w), 0)
    .toFixed(1);
};

const getLetterGrade = (p) => {
  const num = parseFloat(p);
  if (num >= 90) return 'A';
  if (num >= 80) return 'B';
  if (num >= 70) return 'C';
  if (num >= 60) return 'D';
  return 'F';
};

const TeacherGrading = () => {
  const { user } = useContext(AuthContext);
  const isTeacher = user?.role?.toLowerCase() === 'teacher';

  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // SEMESTER STATE (NEW)
  // =========================
  const [semesters, setSemesters] = useState([]);
  const [semesterId, setSemesterId] = useState('');
  const [newSemester, setNewSemester] = useState('');

  // =========================
  // LOAD CLASSES
  // =========================
  useEffect(() => {
    api.get('/grade-page/classes')
      .then(res => {
        setClasses(res.data);
        if (res.data.length > 0) {
          setSelectedClassId(res.data[0].id);
        }
      });
  }, []);

  // =========================
  // LOAD SEMESTERS (NEW)
  // =========================
  useEffect(() => {
    api.get('/grade-page/semesters')
      .then(res => {
        setSemesters(res.data);
        if (res.data.length > 0) {
          setSemesterId(res.data[0].id);
        }
      });
  }, []);

  // =========================
  // LOAD STUDENTS + GRADES
  // =========================
  useEffect(() => {
    if (!selectedClassId || !semesterId) {
      setStudents([]);
      return;
    }

    setLoading(true);

    api.get(`/grade-page/class/${selectedClassId}`, {
      params: { semesterId }
    })
      .then(res => setStudents(res.data.students || []))
      .finally(() => setLoading(false));

  }, [selectedClassId, semesterId]);

  // =========================
  // HANDLE GRADE CHANGE
  // =========================
  const handleChange = (id, field, val) => {
    const num = val === ''
      ? 0
      : Math.max(0, Math.min(100, parseFloat(val) || 0));

    setStudents(prev =>
      prev.map(s =>
        s.id === id ? { ...s, [field]: num } : s
      )
    );
  };

  // =========================
  // SAVE GRADES (UPDATED)
  // =========================
  const saveAll = () => {
    api.post('/grade-page/save', {
      classId: selectedClassId,
      students,
      semesterId
    })
      .then(() => alert('Grades saved successfully!'))
      .catch(() => alert('Save failed'));
  };

  const current = classes.find(c => c.id === selectedClassId);

  if (!isTeacher) return <div>Access Denied</div>;

  return (
    <Container>
      <Header>
        <h1>Teacher Grading Dashboard</h1>
        <p>Multi-Semester Grading System</p>
      </Header>

      <Content>

        {/* ================= SEMESTER SELECTOR ================= */}
        <SelectWrapper>
          <label>Semester:</label>

          <select
            value={semesterId}
            onChange={e => setSemesterId(e.target.value)}
          >
            {semesters.map(s => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="New semester"
            value={newSemester}
            onChange={e => setNewSemester(e.target.value)}
          />

          <button
            onClick={async () => {
              if (!newSemester) return;

              const res = await api.post('/grade-page/semesters', {
                name: newSemester
              });

              setSemesters(prev => [...prev, res.data]);
              setSemesterId(res.data.id);
              setNewSemester('');
            }}
          >
            Add
          </button>
        </SelectWrapper>

        {/* ================= CLASS SELECTOR ================= */}
        <SelectWrapper>
          <label>Select Class:</label>

          <select
            value={selectedClassId}
            onChange={e => setSelectedClassId(e.target.value)}
          >
            <option value="">Choose...</option>

            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.subject} - {c.className}
              </option>
            ))}
          </select>
        </SelectWrapper>

        {loading && <p>Loading...</p>}

        {/* ================= TABLE ================= */}
        {selectedClassId && students.length > 0 && (
          <>
            <SectionTitle>
              {current?.subject} - {current?.className} ({semesters.find(s => s.id === semesterId)?.name})
            </SectionTitle>

            <TableWrapper>
              <Table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Midterm</th>
                    <th>Project</th>
                    <th>Classwork</th>
                    <th>Homework</th>
                    <th>Final Exam</th>
                    <th>Overall</th>
                    <th>Letter</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map(s => {
                    const overall = calculateFinalGrade(s);

                    return (
                      <tr key={s.id}>
                        <td><strong>{s.name}</strong></td>

                        {['midterm','project','classwork','homework','finalExam'].map(comp => (
                          <td key={comp}>
                            <GradeInput
                              type="number"
                              value={s[comp] ?? ''}
                              onChange={e =>
                                handleChange(s.id, comp, e.target.value)
                              }
                            />
                          </td>
                        ))}

                        <td><strong>{overall}%</strong></td>

                        <td>
                          <LetterBadge grade={getLetterGrade(overall)}>
                            {getLetterGrade(overall)}
                          </LetterBadge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </TableWrapper>

            <Actions>
              <Button onClick={saveAll}>
                <FaSave /> Save All
              </Button>

              <Button>
                <FaFileExport /> Export CSV
              </Button>
            </Actions>
          </>
        )}

      </Content>
    </Container>
  );
};




const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  font-family: 'Segoe UI', sans-serif;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 30px;
  h1 { margin: 0; font-size: 2.5rem; }
  p { margin: 5px 0 0; opacity: 0.9; }
`;

const Content = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 30px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    padding: 15px;
  }
`;

const SelectWrapper = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;

  select {
    padding: 10px;
    border-radius: 8px;
    border: none;
    background: white;
    color: #333;
    font-size: 1rem;
    min-width: 300px;
  }
`;

const SectionTitle = styled.h2`
  margin: 30px 0 15px;
  font-size: 1.6rem;
  border-bottom: 2px solid rgba(255,255,255,0.3);
  padding-bottom: 8px;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 10px;
  background: rgba(255,255,255,0.05);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th {
    background: rgba(0,0,0,0.3);
    padding: 12px 8px;
    text-align: center;
    font-size: 0.9rem;
  }

  td {
    padding: 10px 8px;
    text-align: center;
  }

  tr:nth-child(even) {
    background: rgba(255,255,255,0.05);
  }
`;

const GradeInput = styled.input`
  width: 70px;
  padding: 8px;
  border: none;
  border-radius: 6px;
  text-align: center;
  font-size: 1rem;
  background: rgba(255,255,255,0.9);
  color: #333;

  &:focus {
    outline: 2px solid #4CAF50;
    background: white;
  }
`;

const LetterBadge = styled.span`
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
  background: ${({ grade }) =>
    grade === 'A' ? '#28a745' :
    grade === 'B' ? '#007bff' :
    grade === 'C' ? '#ffc107' :
    grade === 'D' ? '#fd7e14' : '#dc3545'};
`;

const Button = styled.button`
  background: #007bff;
  color: white;
  border: none;
  padding: 14px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;

  &:hover {
    background: #0056b3;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 20px;
  justify-content: flex-end;
  margin-top: 40px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Message = styled.p`
  text-align: center;
  font-size: 1.4rem;
  margin: 60px 0;
  opacity: 0.9;
`;
export default TeacherGrading;