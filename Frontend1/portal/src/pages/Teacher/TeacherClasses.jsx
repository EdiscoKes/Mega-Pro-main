// // import React, { useEffect, useState, useContext } from 'react';
// // import styled from 'styled-components';
// // import { FaUsers, FaBook, FaChevronRight, FaTimes } from 'react-icons/fa';
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";

// // // Styled Components
// // const PageContainer = styled.div`
// //   padding: 30px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.4rem;
// //     color: #2c3e50;
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //   }
// //   p {
// //     color: #7f8c8d;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const ClassesGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
// //   gap: 20px;
// //   margin-bottom: 40px;
// // `;

// // const ClassCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 24px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   border-left: 6px solid #3498db;
// //   &:hover {
// //     transform: translateY(-8px);
// //     box-shadow: 0 12px 30px rgba(0,0,0,0.12);
// //   }
// //   h3 {
// //     margin: 0 0 8px 0;
// //     color: #2c3e50;
// //     font-size: 1.4rem;
// //   }
// //   p {
// //     margin: 4px 0;
// //     color: #7f8c8d;
// //   }
// // `;

// // const StudentsSection = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// // `;

// // const SectionTitle = styled.h2`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   color: #2c3e50;
// //   margin-bottom: 20px;
// //   font-size: 1.8rem;
// // `;

// // const StudentTable = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// //   th, td {
// //     padding: 14px;
// //     text-align: left;
// //     border-bottom: 1px solid #eee;
// //   }
// //   th {
// //     background: #f8f9fa;
// //     color: #34495e;
// //     font-weight: 600;
// //   }
// //   tr:hover {
// //     background: #f1f8ff;
// //     cursor: pointer;
// //   }
// // `;

// // const ModalOverlay = styled.div`
// //   position: fixed;
// //   top: 0; left: 0; right: 0; bottom: 0;
// //   background: rgba(0,0,0,0.6);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 1000;
// // `;

// // const Modal = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   width: 90%;
// //   max-width: 800px;
// //   max-height: 90vh;
// //   overflow-y: auto;
// //   box-shadow: 0 20px 60px rgba(0,0,0,0.3);
// // `;

// // const ModalHeader = styled.div`
// //   padding: 24px;
// //   border-bottom: 1px solid #eee;
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   h2 {
// //     margin: 0;
// //     color: #2c3e50;
// //   }
// //   button {
// //     background: none;
// //     border: none;
// //     font-size: 1.8rem;
// //     cursor: pointer;
// //     color: #95a5a6;
// //     &:hover { color: #7f8c8d; }
// //   }
// // `;

// // const ModalBody = styled.div`
// //   padding: 30px;
// // `;

// // const GradesGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
// //   gap: 20px;
// // `;

// // const GradeItem = styled.div`
// //   background: #f8f9fa;
// //   padding: 20px;
// //   border-radius: 12px;
// //   text-align: center;
// //   border-left: 5px solid ${props => props.color || '#3498db'};
// //   h4 {
// //     margin: 0 0 10px 0;
// //     color: #34495e;
// //   }
// //   p {
// //     font-size: 2rem;
// //     font-weight: bold;
// //     margin: 0;
// //     color: ${props => props.color || '#3498db'};
// //   }
// // `;

// // const BackButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: #3498db;
// //   font-size: 1.1rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   margin-bottom: 20px;
// //   &:hover { text-decoration: underline; }
// // `;

// // // Main Component
// // const TeacherClasses = () => {
// //   const { user } = useContext(AuthContext);
// //   const [classes, setClasses] = useState([]);
// //   const [selectedClass, setSelectedClass] = useState(null);
// //   const [students, setStudents] = useState([]);
// //   const [selectedStudent, setSelectedStudent] = useState(null);
// //   const [studentGrades, setStudentGrades] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   // Fetch teacher's classes (from grade-page or class roster)
// //   useEffect(() => {
// //     const fetchClasses = async () => {
// //       try {
// //         // Option 1: Use grade-page classes (includes subjects)
// //         const res = await api.get("/grade-page/classes");
// //         setClasses(res.data);

// //         // Alternative: Use homeroom classes only
// //         // const res = await api.get("/api/classes/teacher");
// //       } catch (err) {
// //         console.error("Failed to load classes", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchClasses();
// //   }, []);

// //   // Fetch students when class is selected
// //   const loadStudents = async (classId, className, subject) => {
// //     try {
// //       const res = await api.get(`/api/class-roster/${classId}`);
// //       setStudents(res.data);
// //       setSelectedClass({ id: classId, name: className, subject });
// //     } catch (err) {
// //       alert("Failed to load students");
// //     }
// //   };

// //   // Fetch student grades (using grading system)
// //   const loadStudentReport = async (studentId, studentName) => {
// //     try {
// //       // We'll use the grade-page class ID (which links subject + class)
// //       // Find the grading class that matches our selected class + subject
// //       const gradingClassRes = await api.get("/grade-page/classes");
// //       const gradingClasses = gradingClassRes.data;

// //       const targetGradingClass = gradingClasses.find(gc =>
// //         gc.className === selectedClass.name &&
// //         gc.subject === selectedClass.subject
// //       );

// //       if (!targetGradingClass) {
// //         alert("No grade record found for this subject/class");
// //         return;
// //       }

// //       const gradesRes = await api.get(`/grade-page/class/${targetGradingClass.id}`);
// //       const student = gradesRes.data.students.find(s => s.id === studentId);

// //       if (student) {
// //         setStudentGrades(student);
// //         setSelectedStudent({ id: studentId, name: studentName });
// //       } else {
// //         alert("No grades recorded yet for this student");
// //       }
// //     } catch (err) {
// //       alert("Failed to load student report");
// //     }
// //   };

// //   const closeModal = () => {
// //     setSelectedStudent(null);
// //     setStudentGrades(null);
// //   };

// //   if (loading) return <PageContainer><p>Loading your classes...</p></PageContainer>;

// //   return (
// //     <PageContainer>
// //       <Header>
// //         <h1><FaBook /> My Classes</h1>
// //         <p>View students and their academic performance</p>
// //       </Header>

// //       {!selectedClass ? (
// //         <>
// //           <h2 style={{ color: '#34495e', marginBottom: '20px' }}>
// //             Select a Class ({classes.length})
// //           </h2>

// //           {classes.length === 0 ? (
// //             <p>No classes assigned yet.</p>
// //           ) : (
// //             <ClassesGrid>
// //               {classes.map(cls => (
// //                 <ClassCard
// //                   key={cls.id}
// //                   onClick={() => loadStudents(cls.id, cls.className, cls.subject)}
// //                 >
// //                   <h3>{cls.subject}</h3>
// //                   <p><strong>Class:</strong> {cls.className}</p>
// //                   <p style={{ marginTop: '12px', color: '#3498db', fontSize: '0.95rem' }}>
// //                     Click to view students <FaChevronRight />
// //                   </p>
// //                 </ClassCard>
// //               ))}
// //             </ClassesGrid>
// //           )}
// //         </>
// //       ) : (
// //         <StudentsSection>
// //           <BackButton onClick={() => {
// //             setSelectedClass(null);
// //             setStudents([]);
// //           }}>
// //             ← Back to Classes
// //           </BackButton>

// //           <SectionTitle>
// //             <FaUsers /> Students in {selectedClass.subject} – {selectedClass.name}
// //           </SectionTitle>

// //           {students.length === 0 ? (
// //             <p>No students enrolled in this class.</p>
// //           ) : (
// //             <StudentTable>
// //               <thead>
// //                 <tr>
// //                   <th>#</th>
// //                   <th>Student Name</th>
// //                   <th>Admission No</th>
// //                   <th>Academic Report</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {students.map((student, index) => (
// //                   <tr
// //                     key={student.id}
// //                     onClick={() => loadStudentReport(student.id, `${student.first_name} ${student.last_name}`)}
// //                   >
// //                     <td>{index + 1}</td>
// //                     <td><strong>{student.first_name} {student.last_name}</strong></td>
// //                     <td>{student.admission_no || '—'}</td>
// //                     <td style={{ color: '#3498db' }}>View Report →</td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </StudentTable>
// //           )}
// //         </StudentsSection>
// //       )}

// //       {/* Student Report Modal */}
// //       {selectedStudent && studentGrades && (
// //         <ModalOverlay onClick={closeModal}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <ModalHeader>
// //               <h2>Academic Report</h2>
// //               <button onClick={closeModal}><FaTimes /></button>
// //             </ModalHeader>
// //             <ModalBody>
// //               <h3 style={{ margin: '0 0 20px 0' }}>
// //                 {selectedStudent.name} • {selectedClass.subject} ({selectedClass.name})
// //               </h3>

// //               <GradesGrid>
// //                 <GradeItem color="#3498db">
// //                   <h4>Midterm</h4>
// //                   <p>{studentGrades.midterm || 0}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#9b59b6">
// //                   <h4>Project</h4>
// //                   <p>{studentGrades.project || 0}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#e67e22">
// //                   <h4>Classwork</h4>
// //                   <p>{studentGrades.classwork || 0}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#f1c40f">
// //                   <h4>Homework</h4>
// //                   <p>{studentGrades.homework || 0}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#e74c3c">
// //                   <h4>Final Exam</h4>
// //                   <p>{studentGrades.finalExam || 0}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#27ae60">
// //                   <h4>Overall Average</h4>
// //                   <p>
// //                     {(
// //                       (studentGrades.midterm +
// //                        studentGrades.project +
// //                        studentGrades.classwork +
// //                        studentGrades.homework +
// //                        studentGrades.finalExam) / 5
// //                     ).toFixed(1)}%
// //                   </p>
// //                 </GradeItem>
// //               </GradesGrid>
// //             </ModalBody>
// //           </Modal>
// //         </ModalOverlay>
// //       )}
// //     </PageContainer>
// //   );
// // };

// // export default TeacherClasses;



// // import React, { useEffect, useState, useContext } from 'react';
// // import styled from 'styled-components';
// // import { FaUsers, FaChevronRight, FaTimes, FaHome } from 'react-icons/fa';
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";

// // // Styled Components (same beautiful design)
// // const PageContainer = styled.div`
// //   padding: 30px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.4rem;
// //     color: #2c3e50;
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //   }
// //   p {
// //     color: #7f8c8d;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const ClassesGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
// //   gap: 25px;
// //   margin-bottom: 40px;
// // `;

// // const ClassCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 28px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   border-left: 8px solid #e67e22;
// //   &:hover {
// //     transform: translateY(-10px);
// //     box-shadow: 0 15px 35px rgba(0,0,0,0.12);
// //   }
// //   h3 {
// //     margin: 0 0 12px 0;
// //     color: #2c3e50;
// //     font-size: 1.6rem;
// //     display: flex;
// //     align-items: center;
// //     gap: 10px;
// //   }
// //   p {
// //     margin: 8px 0;
// //     color: #7f8c8d;
// //     font-size: 1.05rem;
// //   }
// // `;

// // const StudentsSection = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// // `;

// // const SectionTitle = styled.h2`
// //   display: flex;
// //   align-items: center;
// //   gap: 12px;
// //   color: #2c3e50;
// //   margin-bottom: 25px;
// //   font-size: 1.9rem;
// // `;

// // const StudentTable = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// //   th, td {
// //     padding: 16px;
// //     text-align: left;
// //     border-bottom: 1px solid #eee;
// //   }
// //   th {
// //     background: #f8f9fa;
// //     color: #34495e;
// //     font-weight: 600;
// //   }
// //   tr:hover {
// //     background: #fff8e1;
// //     cursor: pointer;
// //   }
// // `;

// // const ModalOverlay = styled.div`
// //   position: fixed;
// //   top: 0; left: 0; right: 0; bottom: 0;
// //   background: rgba(0,0,0,0.6);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 1000;
// // `;

// // const Modal = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   width: 90%;
// //   max-width: 900px;
// //   max-height: 90vh;
// //   overflow-y: auto;
// //   box-shadow: 0 20px 60px rgba(0,0,0,0.3);
// // `;

// // const ModalHeader = styled.div`
// //   padding: 24px;
// //   border-bottom: 1px solid #eee;
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   h2 {
// //     margin: 0;
// //     color: #2c3e50;
// //   }
// //   button {
// //     background: none;
// //     border: none;
// //     font-size: 1.8rem;
// //     cursor: pointer;
// //     color: #95a5a6;
// //     &:hover { color: #7f8c8d; }
// //   }
// // `;

// // const ModalBody = styled.div`
// //   padding: 30px;
// // `;

// // const GradesGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
// //   gap: 25px;
// // `;

// // const GradeItem = styled.div`
// //   background: #f8f9fa;
// //   padding: 25px;
// //   border-radius: 14px;
// //   text-align: center;
// //   border-left: 6px solid ${props => props.color || '#3498db'};
// //   box-shadow: 0 4px 15px rgba(0,0,0,0.05);
// //   h4 {
// //     margin: 0 0 12px 0;
// //     color: #34495e;
// //     font-size: 1.1rem;
// //   }
// //   p {
// //     font-size: 2.4rem;
// //     font-weight: bold;
// //     margin: 0;
// //     color: ${props => props.color || '#3498db'};
// //   }
// // `;

// // const BackButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: #e67e22;
// //   font-size: 1.1rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   margin-bottom: 20px;
// //   &:hover { text-decoration: underline; }
// // `;

// // // Main Component - Now Focused on Homeroom Classes Only
// // const TeacherClasses = () => {
// //   const { user } = useContext(AuthContext);
// //   const [homeroomClasses, setHomeroomClasses] = useState([]);
// //   const [selectedClass, setSelectedClass] = useState(null);
// //   const [students, setStudents] = useState([]);
// //   const [selectedStudent, setSelectedStudent] = useState(null);
// //   const [studentGrades, setStudentGrades] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   // Fetch teacher's homeroom classes from /teachers/me
// //   useEffect(() => {
// //     const fetchHomeroomClasses = async () => {
// //       try {
// //         const res = await api.get("/api/teachers/me");
// //         const teacherData = res.data;
// //         setHomeroomClasses(teacherData.homeroom_classes || []);
// //       } catch (err) {
// //         console.error("Failed to load homeroom classes", err);
// //         alert("Could not load your classes");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchHomeroomClasses();
// //   }, []);

// //   // Load students in selected homeroom class
// //   const loadStudents = async (classObj) => {
// //     try {
// //       const res = await api.get(`/api/class-roster/${classObj.id}`);
// //       setStudents(res.data);
// //       setSelectedClass(classObj);
// //     } catch (err) {
// //       alert("Failed to load students for this class");
// //     }
// //   };

// //   // Load student grades - using the grading system linked to this class
// //   const loadStudentReport = async (studentId, studentName) => {
// //     try {
// //       // Fetch all grading classes to find ones linked to this homeroom class
// //       const gradingRes = await api.get("/grade-page/classes");
// //       const gradingClasses = gradingRes.data;

// //       // Filter grading classes where className matches our homeroom class name
// //       const relevantGradingClasses = gradingClasses.filter(
// //         gc => gc.className === selectedClass.name
// //       );

// //       if (relevantGradingClasses.length === 0) {
// //         alert("No grade records set up for this class yet.");
// //         return;
// //       }

// //       // We'll collect grades from all subjects this teacher teaches in this class
// //       let allGrades = {
// //         midterm: 0, project: 0, classwork: 0, homework: 0, finalExam: 0,
// //         count: 0
// //       };

// //       for (const gc of relevantGradingClasses) {
// //         const gradesRes = await api.get(`/grade-page/class/${gc.id}`);
// //         const student = gradesRes.data.students.find(s => s.id === studentId);
// //         if (student) {
// //           allGrades.midterm += student.midterm || 0;
// //           allGrades.project += student.project || 0;
// //           allGrades.classwork += student.classwork || 0;
// //           allGrades.homework += student.homework || 0;
// //           allGrades.finalExam += student.finalExam || 0;
// //           allGrades.count += 1;
// //         }
// //       }

// //       if (allGrades.count > 0) {
// //         // Average across subjects
// //         allGrades.midterm /= allGrades.count;
// //         allGrades.project /= allGrades.count;
// //         allGrades.classwork /= allGrades.count;
// //         allGrades.homework /= allGrades.count;
// //         allGrades.finalExam /= allGrades.count;
// //       }

// //       setStudentGrades(allGrades);
// //       setSelectedStudent({ id: studentId, name: studentName });
// //     } catch (err) {
// //       alert("Failed to load student report");
// //     }
// //   };

// //   const closeModal = () => {
// //     setSelectedStudent(null);
// //     setStudentGrades(null);
// //   };

// //   if (loading) return <PageContainer><p>Loading your homeroom classes...</p></PageContainer>;

// //   return (
// //     <PageContainer>
// //       <Header>
// //         <h1><FaHome /> My Homeroom Classes</h1>
// //         <p>Manage your assigned classes, view students, and check academic performance</p>
// //       </Header>

// //       {!selectedClass ? (
// //         <>
// //           {homeroomClasses.length === 0 ? (
// //             <p>You have no homeroom classes assigned yet.</p>
// //           ) : (
// //             <ClassesGrid>
// //               {homeroomClasses.map(cls => (
// //                 <ClassCard
// //                   key={cls.id}
// //                   onClick={() => loadStudents(cls)}
// //                 >
// //                   <h3>{cls.name}</h3>
// //                   <p><strong>Code:</strong> {cls.class_code}</p>
// //                   <p><strong>Grade Level:</strong> {cls.grade_level}</p>
// //                   <p style={{ marginTop: '16px', color: '#e67e22', fontWeight: '600' }}>
// //                     View Students <FaChevronRight />
// //                   </p>
// //                 </ClassCard>
// //               ))}
// //             </ClassesGrid>
// //           )}
// //         </>
// //       ) : (
// //         <StudentsSection>
// //           <BackButton onClick={() => {
// //             setSelectedClass(null);
// //             setStudents([]);
// //           }}>
// //             ← Back to My Classes
// //           </BackButton>

// //           <SectionTitle>
// //             <FaUsers /> Students in {selectedClass.name} ({selectedClass.class_code})
// //           </SectionTitle>

// //           {students.length === 0 ? (
// //             <p>No students currently enrolled in this class.</p>
// //           ) : (
// //             <StudentTable>
// //               <thead>
// //                 <tr>
// //                   <th>#</th>
// //                   <th>Student Name</th>
// //                   <th>Admission No</th>
// //                   <th>Academic Report</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {students.map((student, index) => (
// //                   <tr
// //                     key={student.id}
// //                     onClick={() => loadStudentReport(student.id, `${student.first_name} ${student.last_name}`)}
// //                   >
// //                     <td>{index + 1}</td>
// //                     <td><strong>{student.first_name} {student.last_name}</strong></td>
// //                     <td>{student.admission_no || '—'}</td>
// //                     <td style={{ color: '#e67e22', fontWeight: '600' }}>View Report →</td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </StudentTable>
// //           )}
// //         </StudentsSection>
// //       )}

// //       {/* Student Academic Report Modal */}
// //       {selectedStudent && studentGrades && (
// //         <ModalOverlay onClick={closeModal}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <ModalHeader>
// //               <h2>Academic Report</h2>
// //               <button onClick={closeModal}><FaTimes /></button>
// //             </ModalHeader>
// //             <ModalBody>
// //               <h3 style={{ margin: '0 0 25px 0', color: '#2c3e50' }}>
// //                 {selectedStudent.name} • Class: {selectedClass.name}
// //               </h3>

// //               <GradesGrid>
// //                 <GradeItem color="#3498db">
// //                   <h4>Midterm Average</h4>
// //                   <p>{studentGrades.midterm.toFixed(1)}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#9b59b6">
// //                   <h4>Project Average</h4>
// //                   <p>{studentGrades.project.toFixed(1)}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#e67e22">
// //                   <h4>Classwork Average</h4>
// //                   <p>{studentGrades.classwork.toFixed(1)}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#f1c40f">
// //                   <h4>Homework Average</h4>
// //                   <p>{studentGrades.homework.toFixed(1)}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#e74c3c">
// //                   <h4>Final Exam Average</h4>
// //                   <p>{studentGrades.finalExam.toFixed(1)}%</p>
// //                 </GradeItem>
// //                 <GradeItem color="#27ae60">
// //                   <h4>Overall Average</h4>
// //                   <p>
// //                     {(
// //                       (studentGrades.midterm +
// //                        studentGrades.project +
// //                        studentGrades.classwork +
// //                        studentGrades.homework +
// //                        studentGrades.finalExam) / 5
// //                     ).toFixed(1)}%
// //                   </p>
// //                 </GradeItem>
// //               </GradesGrid>

// //               <p style={{ marginTop: '30px', fontStyle: 'italic', color: '#7f8c8d' }}>
// //                 Averages calculated across all subjects you teach in this class.
// //               </p>
// //             </ModalBody>
// //           </Modal>
// //         </ModalOverlay>
// //       )}
// //     </PageContainer>
// //   );
// // };

// // export default TeacherClasses;





// // import React, { useEffect, useState, useContext } from 'react';
// // import styled from 'styled-components';
// // import { FaUsers, FaChevronRight, FaTimes, FaHome } from 'react-icons/fa';
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";
// // import { useNavigate } from 'react-router-dom';



// // // Styled Components
// // const PageContainer = styled.div`
// //   padding: 30px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.4rem;
// //     color: #2c3e50;
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //   }
// //   p {
// //     color: #7f8c8d;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const ClassesGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
// //   gap: 25px;
// //   margin-bottom: 40px;
// // `;

// // const ClassCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 28px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   border-left: 8px solid #e67e22;
// //   &:hover {
// //     transform: translateY(-10px);
// //     box-shadow: 0 15px 35px rgba(0,0,0,0.12);
// //   }
// //   h3 {
// //     margin: 0 0 12px 0;
// //     color: #2c3e50;
// //     font-size: 1.6rem;
// //     display: flex;
// //     align-items: center;
// //     gap: 10px;
// //   }
// //   p {
// //     margin: 8px 0;
// //     color: #7f8c8d;
// //     font-size: 1.05rem;
// //   }
// // `;

// // const StudentsSection = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// // `;

// // const SectionTitle = styled.h2`
// //   display: flex;
// //   align-items: center;
// //   gap: 12px;
// //   color: #2c3e50;
// //   margin-bottom: 25px;
// //   font-size: 1.9rem;
// // `;

// // const StudentTable = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// //   th, td {
// //     padding: 16px;
// //     text-align: left;
// //     border-bottom: 1px solid #eee;
// //   }
// //   th {
// //     background: #f8f9fa;
// //     color: #34495e;
// //     font-weight: 600;
// //   }
// //   tr:hover {
// //     background: #fff8e1;
// //     cursor: pointer;
// //   }
// // `;

// // const ModalOverlay = styled.div`
// //   position: fixed;
// //   top: 0; left: 0; right: 0; bottom: 0;
// //   background: rgba(0,0,0,0.6);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 1000;
// // `;

// // const Modal = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   width: 95%;
// //   max-width: 1100px;
// //   max-height: 90vh;
// //   overflow-y: auto;
// //   box-shadow: 0 20px 60px rgba(0,0,0,0.3);
// // `;

// // const ModalHeader = styled.div`
// //   padding: 24px 30px;
// //   border-bottom: 1px solid #eee;
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   h2 {
// //     margin: 0;
// //     color: #2c3e50;
// //     font-size: 1.8rem;
// //   }
// //   button {
// //     background: none;
// //     border: none;
// //     font-size: 1.8rem;
// //     cursor: pointer;
// //     color: #95a5a6;
// //     &:hover { color: #7f8c8d; }
// //   }
// // `;

// // const ModalBody = styled.div`
// //   padding: 30px;
// // `;

// // const ReportTableWrapper = styled.div`
// //   overflow-x: auto;
// //   margin: 20px 0;
// //   border-radius: 12px;
// //   box-shadow: 0 4px 15px rgba(0,0,0,0.05);
// // `;

// // const BackButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: #e67e22;
// //   font-size: 1.1rem;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   margin-bottom: 20px;
// //   &:hover { text-decoration: underline; }
// // `;

// // // Table styles (inline for precision)
// // const thStyle = {
// //   padding: '16px 12px',
// //   textAlign: 'center',
// //   background: '#2c3e50',
// //   color: 'white',
// //   fontWeight: '600',
// //   fontSize: '1rem'
// // };

// // const tdStyle = {
// //   padding: '14px 12px',
// //   textAlign: 'center',
// //   color: '#34495e'
// // };

// // const tdStyleBold = {
// //   ...tdStyle,
// //   fontWeight: 'bold',
// //   color: '#2c3e50'
// // };

// // // Main Component - Homeroom Classes with Detailed Subject Report
// // const TeacherClasses = () => {
// //   const { user } = useContext(AuthContext);
// //   const navigate = useNavigate();
// //   const [homeroomClasses, setHomeroomClasses] = useState([]);
// //   const [selectedClass, setSelectedClass] = useState(null);
// //   const [students, setStudents] = useState([]);
// //   const [selectedStudent, setSelectedStudent] = useState(null);
// //   const [studentGrades, setStudentGrades] = useState(null); // Array of subject grades
// //   const [loading, setLoading] = useState(true);

// //   // Fetch teacher's homeroom classes
// //   useEffect(() => {
// //     const fetchHomeroomClasses = async () => {
// //       try {
// //         const res = await api.get("/api/teachers/me");
// //         const teacherData = res.data;
// //         setHomeroomClasses(teacherData.homeroom_classes || []);
// //       } catch (err) {
// //         console.error("Failed to load homeroom classes", err);
// //         alert("Could not load your classes");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchHomeroomClasses();
// //   }, []);

// //   // Load students in selected homeroom class
// //   const loadStudents = async (classObj) => {
// //     try {
// //       const res = await api.get(`/api/class-roster/${classObj.id}`);
// //       setStudents(res.data);
// //       setSelectedClass(classObj);
// //     } catch (err) {
// //       alert("Failed to load students for this class");
// //     }
// //   };

// //   // Detailed subject-by-subject report
// //   // const loadStudentReport = async (studentId, studentName) => {
// //   //   try {
// //   //     // Get all grading classes (subject + class combinations)
// //   //     const gradingRes = await api.get("/grade-page/classes");
// //   //     const allGradingClasses = gradingRes.data;

// //   //     // Filter for this homeroom class
// //   //     const relevantGradingClasses = allGradingClasses.filter(
// //   //       gc => gc.className === selectedClass.name
// //   //     );

// //   //     if (relevantGradingClasses.length === 0) {
// //   //       alert("No subjects or grades set up for this class yet.");
// //   //       return;
// //   //     }

// //   //     const subjectGrades = [];

// //   //     for (const gc of relevantGradingClasses) {
// //   //       const gradesRes = await api.get(`/grade-page/class/${gc.id}`);
// //   //       const student = gradesRes.data.students.find(s => s.id === studentId);

// //   //       if (student) {
// //   //         const total = 
// //   //           (student.midterm || 0) +
// //   //           (student.project || 0) +
// //   //           (student.classwork || 0) +
// //   //           (student.homework || 0) +
// //   //           (student.finalExam || 0);

// //   //         const average = total / 5;

// //   //         const letterGrade = getLetterGrade(average);

// //   //         subjectGrades.push({
// //   //           subject: gc.subject,
// //   //           midterm: student.midterm || 0,
// //   //           project: student.project || 0,
// //   //           classwork: student.classwork || 0,
// //   //           homework: student.homework || 0,
// //   //           finalExam: student.finalExam || 0,
// //   //           total,
// //   //           average: average.toFixed(1),
// //   //           letterGrade
// //   //         });
// //   //       }
// //   //     }

// //   //     if (subjectGrades.length === 0) {
// //   //       alert("No grades recorded for this student in any subject.");
// //   //       return;
// //   //     }

// //   //     setStudentGrades(subjectGrades);
// //   //     setSelectedStudent({ id: studentId, name: studentName });
// //   //   } catch (err) {
// //   //     console.error(err);
// //   //     alert("Failed to load detailed report");
// //   //   }
// //   // };
// //   const loadStudentReport = async (studentId, studentName) => {
// //   try {
// //     const res = await api.get(`/grade-page/homeroom/${selectedClass.id}/report/${studentId}`);
// //     const { subjects } = res.data;

// //     if (subjects.length === 0) {
// //       alert("No grades have been recorded for this student yet.");
// //       return;
// //     }

// //     setStudentGrades(subjects);
// //     setSelectedStudent({ id: studentId, name: studentName });
// //   } catch (err) {
// //     alert("Failed to load student report. Please try again.");
// //   }
// // };

// //   // Letter Grade Conversion
// //   const getLetterGrade = (avg) => {
// //     if (avg >= 90) return "A";
// //     if (avg >= 85) return "A-";
// //     if (avg >= 80) return "B+";
// //     if (avg >= 75) return "B";
// //     if (avg >= 70) return "B-";
// //     if (avg >= 65) return "C+";
// //     if (avg >= 60) return "C";
// //     if (avg >= 55) return "C-";
// //     if (avg >= 50) return "D";
// //     return "F";
// //   };

// //   const closeModal = () => {
// //     setSelectedStudent(null);
// //     setStudentGrades(null);
// //   };

// //   if (loading) return <PageContainer><p>Loading your homeroom classes...</p></PageContainer>;

// //   return (
// //     <PageContainer>
// //       <Header>
// //         <h1><FaHome /> My Homeroom Classes</h1>
// //         <p>Manage your assigned classes, view students, and review detailed academic performance</p>
// //       </Header>

// //       {!selectedClass ? (
// //         <>
// //           {homeroomClasses.length === 0 ? (
// //             <p>You have no homeroom classes assigned yet.</p>
// //           ) : (
// //             <ClassesGrid>
// //               {homeroomClasses.map(cls => (
// //                 <ClassCard
// //                   key={cls.id}
// //                   onClick={() => loadStudents(cls)}
// //                 >
// //                   <h3>{cls.name}</h3>
// //                   <p><strong>Code:</strong> {cls.class_code}</p>
// //                   <p><strong>Grade Level:</strong> {cls.grade_level}</p>
// //                   <p style={{ marginTop: '16px', color: '#e67e22', fontWeight: '600' }}>
// //                     View Students <FaChevronRight />
// //                   </p>
// //                 </ClassCard>
// //               ))}
// //             </ClassesGrid>
// //           )}
// //         </>
// //       ) : (
// //         <StudentsSection>
// //           <BackButton onClick={() => {
// //             setSelectedClass(null);
// //             setStudents([]);
// //           }}>
// //             ← Back to My Classes
// //           </BackButton>

// //           <SectionTitle>
// //             <FaUsers /> Students in {selectedClass.name} ({selectedClass.class_code})
// //           </SectionTitle>

// //           {students.length === 0 ? (
// //             <p>No students currently enrolled in this class.</p>
// //           ) : (
// //             <StudentTable>
// //               <thead>
// //                 <tr>
// //                   <th>#</th>
// //                   <th>Student Name</th>
// //                   <th>Admission No</th>
// //                   <th>Academic Report</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {students.map((student, index) => (
// //                   // <tr
// //                   //   key={student.id}
// //                   //   onClick={() => loadStudentReport(student.id, `${student.first_name} ${student.last_name}`)}
// //                   // >
// //                   //   <td>{index + 1}</td>
// //                   //   <td><strong>{student.first_name} {student.last_name}</strong></td>
// //                   //   <td>{student.admission_no || '—'}</td>
// //                   //   <td style={{ color: '#e67e22', fontWeight: '600' }}>View Detailed Report →</td>
// //                   // </tr>
// //                   <tr
// //   key={student.id}
// //   onClick={() => navigate(`/grades/report/${selectedClass.id}/${student.id}`)}
// // >
// //   <td>{index + 1}</td>
// //   <td><strong>{student.first_name} {student.last_name}</strong></td>
// //   <td>{student.admission_no || '—'}</td>
// //   <td style={{ color: '#e67e22', fontWeight: '600' }}>View Full Report →</td>
// // </tr>
// //                 ))}
// //               </tbody>
// //             </StudentTable>
// //           )}
// //         </StudentsSection>
// //       )}

// //       {/* Detailed Academic Report Modal */}
// //       {selectedStudent && studentGrades && (
// //         <ModalOverlay onClick={closeModal}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <ModalHeader>
// //               <h2>Detailed Academic Report</h2>
// //               <button onClick={closeModal}><FaTimes /></button>
// //             </ModalHeader>
// //             <ModalBody>
// //               <h3 style={{ margin: '0 0 25px 0', color: '#2c3e50', fontSize: '1.6rem' }}>
// //                 {selectedStudent.name} • Class: {selectedClass.name} ({selectedClass.class_code})
// //               </h3>

// //               <ReportTableWrapper>
// //                 <table style={{ width: '100%', borderCollapse: 'collapse' }}>
// //                   <thead>
// //                     <tr>
// //                       <th style={thStyle}>Subject</th>
// //                       <th style={thStyle}>Midterm</th>
// //                       <th style={thStyle}>Project</th>
// //                       <th style={thStyle}>Classwork</th>
// //                       <th style={thStyle}>Homework</th>
// //                       <th style={thStyle}>Final Exam</th>
// //                       <th style={thStyle}>Total (100)</th>
// //                       <th style={thStyle}>Average</th>
// //                       <th style={thStyle}>Letter Grade</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {studentGrades.map((sg, i) => (
// //                       <tr key={i} style={{ background: i % 2 === 0 ? '#f8f9fa' : 'white' }}>
// //                         <td style={tdStyleBold}>{sg.subject}</td>
// //                         <td style={tdStyle}>{sg.midterm}</td>
// //                         <td style={tdStyle}>{sg.project}</td>
// //                         <td style={tdStyle}>{sg.classwork}</td>
// //                         <td style={tdStyle}>{sg.homework}</td>
// //                         <td style={tdStyle}>{sg.finalExam}</td>
// //                         <td style={tdStyleBold}>{sg.total}</td>
// //                         <td style={tdStyleBold}>{sg.average}%</td>
// //                         <td style={{
// //                           ...tdStyleBold,
// //                           fontSize: '1.3rem',
// //                           color: sg.letterGrade.startsWith('A') ? '#27ae60' :
// //                                  sg.letterGrade.startsWith('B') ? '#3498db' :
// //                                  sg.letterGrade.startsWith('C') ? '#f39c12' :
// //                                  sg.letterGrade === 'D' ? '#e67e22' : '#e74c3c'
// //                         }}>
// //                           {sg.letterGrade}
// //                         </td>
// //                       </tr>
// //                     ))}
// //                     {/* Overall Row */}
// //                     <tr style={{ background: '#e8f5e8', fontWeight: 'bold', fontSize: '1.1rem' }}>
// //                       <td style={{ ...thStyle, background: '#27ae60', color: 'white' }}>Overall Performance</td>
// //                       <td colSpan="6" style={{ textAlign: 'center', padding: '16px' }}></td>
// //                       <td style={tdStyleBold}>
// //                         {(
// //                           studentGrades.reduce((sum, sg) => sum + parseFloat(sg.average), 0) /
// //                           studentGrades.length
// //                         ).toFixed(1)}%
// //                       </td>
// //                       <td style={{
// //                         ...tdStyleBold,
// //                         fontSize: '1.5rem',
// //                         color: '#27ae60'
// //                       }}>
// //                         {getLetterGrade(
// //                           studentGrades.reduce((sum, sg) => sum + parseFloat(sg.average), 0) /
// //                           studentGrades.length
// //                         )}
// //                       </td>
// //                     </tr>
// //                   </tbody>
// //                 </table>
// //               </ReportTableWrapper>

// //               <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '12px', fontSize: '0.95rem', color: '#555' }}>
// //                 <strong>Grading Scale:</strong><br />
// //                 A (90–100) • A- (85–89) • B+ (80–84) • B (75–79) • B- (70–74)<br />
// //                 C+ (65–69) • C (60–64) • C- (55–59) • D (50–54) • F (&lt;50)
// //               </div>
// //             </ModalBody>
// //           </Modal>
// //         </ModalOverlay>
// //       )}
// //     </PageContainer>
// //   );
// // };

// // export default TeacherClasses;



// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaUsers, FaChevronRight, FaHome } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { useNavigate } from 'react-router-dom'; // ← Import correctly

// // Styled Components (unchanged)
// const PageContainer = styled.div`
//   padding: 30px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;


// const Header = styled.div`
//   margin-bottom: 40px;
//   h1 {
//     font-size: 2.4rem;
//     color: #2c3e50;
//     display: flex;
//     align-items: center;
//     gap: 12px;
//   }
//   p {
//     color: #7f8c8d;
//     font-size: 1.1rem;
//   }
// `;

// const ClassesGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
//   gap: 25px;
//   margin-bottom: 40px;
// `;

// const ClassCard = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 28px;
//   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
//   cursor: pointer;
//   transition: all 0.3s ease;
//   border-left: 8px solid #e67e22;
//   &:hover {
//     transform: translateY(-10px);
//     box-shadow: 0 15px 35px rgba(0,0,0,0.12);
//   }
//   h3 {
//     margin: 0 0 12px 0;
//     color: #2c3e50;
//     font-size: 1.6rem;
//     display: flex;
//     align-items: center;
//     gap: 10px;
//   }
//   p {
//     margin: 8px 0;
//     color: #7f8c8d;
//     font-size: 1.05rem;
//   }
// `;

// const StudentsSection = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 30px;
//   box-shadow: 0 6px 20px rgba(0,0,0,0.08);
// `;

// const SectionTitle = styled.h2`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   color: #2c3e50;
//   margin-bottom: 25px;
//   font-size: 1.9rem;
// `;

// const StudentTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   th, td {
//     padding: 16px;
//     text-align: left;
//     border-bottom: 1px solid #eee;
//   }
//   th {
//     background: #f8f9fa;
//     color: #34495e;
//     font-weight: 600;
//   }
//   tr:hover {
//     background: #fff8e1;
//     cursor: pointer;
//   }
// `;

// const ModalOverlay = styled.div`
//   position: fixed;
//   top: 0; left: 0; right: 0; bottom: 0;
//   background: rgba(0,0,0,0.6);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 1000;
// `;

// const Modal = styled.div`
//   background: white;
//   border-radius: 16px;
//   width: 95%;
//   max-width: 1100px;
//   max-height: 90vh;
//   overflow-y: auto;
//   box-shadow: 0 20px 60px rgba(0,0,0,0.3);
// `;

// const ModalHeader = styled.div`
//   padding: 24px 30px;
//   border-bottom: 1px solid #eee;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   h2 {
//     margin: 0;
//     color: #2c3e50;
//     font-size: 1.8rem;
//   }
//   button {
//     background: none;
//     border: none;
//     font-size: 1.8rem;
//     cursor: pointer;
//     color: #95a5a6;
//     &:hover { color: #7f8c8d; }
//   }
// `;

// const ModalBody = styled.div`
//   padding: 30px;
// `;

// const ReportTableWrapper = styled.div`
//   overflow-x: auto;
//   margin: 20px 0;
//   border-radius: 12px;
//   box-shadow: 0 4px 15px rgba(0,0,0,0.05);
// `;

// const BackButton = styled.button`
//   background: none;
//   border: none;
//   color: #e67e22;
//   font-size: 1.1rem;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   margin-bottom: 20px;
//   &:hover { text-decoration: underline; }
// `;

// // Table styles (inline for precision)
// const thStyle = {
//   padding: '16px 12px',
//   textAlign: 'center',
//   background: '#2c3e50',
//   color: 'white',
//   fontWeight: '600',
//   fontSize: '1rem'
// };

// const tdStyle = {
//   padding: '14px 12px',
//   textAlign: 'center',
//   color: '#34495e'
// };

// const tdStyleBold = {
//   ...tdStyle,
//   fontWeight: 'bold',
//   color: '#2c3e50'
// };


// // ... (keep all your styled components exactly as they are)

// const TeacherClasses = () => {
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate(); // ← NOW CORRECT: inside the component

//   const [homeroomClasses, setHomeroomClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch homeroom classes
//   useEffect(() => {
//     const fetchHomeroomClasses = async () => {
//       try {
//         const res = await api.get("/api/teachers/me");
//         setHomeroomClasses(res.data.homeroom_classes || []);
//       } catch (err) {
//         console.error("Failed to load classes", err);
//         alert("Could not load your classes");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchHomeroomClasses();
//   }, []);

//   const loadStudents = async (classObj) => {
//     try {
//       const res = await api.get(`/api/class-roster/${classObj.id}`);
//       setStudents(res.data);
//       setSelectedClass(classObj);
//     } catch (err) {
//       alert("Failed to load students");
//     }
//   };

//   if (loading) return <PageContainer><p>Loading your homeroom classes...</p></PageContainer>;

//   return (
//     <PageContainer>
//       <Header>
//         <h1><FaHome /> My Homeroom Classes</h1>
//         <p>Manage your assigned classes, view students, and review academic performance</p>
//       </Header>

//       {!selectedClass ? (
//         <>
//           {homeroomClasses.length === 0 ? (
//             <p>You have no homeroom classes assigned yet.</p>
//           ) : (
//             <ClassesGrid>
//               {homeroomClasses.map(cls => (
//                 <ClassCard key={cls.id} onClick={() => loadStudents(cls)}>
//                   <h3>{cls.name}</h3>
//                   <p><strong>Code:</strong> {cls.class_code}</p>
//                   <p><strong>Grade Level:</strong> {cls.grade_level}</p>
//                   <p style={{ marginTop: '16px', color: '#e67e22', fontWeight: '600' }}>
//                     View Students <FaChevronRight />
//                   </p>
//                 </ClassCard>
//               ))}
//             </ClassesGrid>
//           )}
//         </>
//       ) : (
//         <StudentsSection>
//           <BackButton onClick={() => {
//             setSelectedClass(null);
//             setStudents([]);
//           }}>
//             ← Back to My Classes
//           </BackButton>

//           <SectionTitle>
//             <FaUsers /> Students in {selectedClass.name} ({selectedClass.class_code})
//           </SectionTitle>

//           {students.length === 0 ? (
//             <p>No students currently enrolled.</p>
//           ) : (
//             <StudentTable>
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Student Name</th>
//                   <th>Admission No</th>
//                   <th>Academic Report</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {students.map((student, index) => (
//                   <tr
//                     key={student.id}
//                     onClick={() => navigate(`/teacher/report/${selectedClass.id}/${student.id}`)}
//                   >
//                     <td>{index + 1}</td>
//                     <td><strong>{student.first_name} {student.last_name}</strong></td>
//                     <td>{student.admission_no || '—'}</td>
//                     <td style={{ color: '#e67e22', fontWeight: '600' }}>
//                       View Full Report →
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </StudentTable>
//           )}
//         </StudentsSection>
//       )}
//     </PageContainer>
//   );
// };

// export default TeacherClasses;



// // src/pages/Teacher/TeacherClasses.jsx
// import React, { useEffect, useState, useContext } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { FaUsers, FaChevronRight, FaHome, FaArrowLeft } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { useNavigate } from 'react-router-dom';
// import { useToast } from '../../components/Global/Toast';

// /* ══════════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px; }
//   @media (max-width: 480px) { padding: 16px; }
// `;

// const Header = styled.div`
//   margin-bottom: 40px;

//   h1 {
//     margin: 0 0 8px 0;
//     font-size: clamp(1.8rem, 5vw, 2.5rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 14px;
//   }

//   p {
//     margin: 0;
//     color: ${({ theme }) => theme.muted};
//     font-size: 1.02rem;
//     font-family: 'JetBrains Mono', monospace;
//   }
// `;

// const ClassesGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
//   gap: 24px;
//   margin-bottom: 40px;
// `;

// const ClassCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   cursor: pointer;
//   transition: all 0.35s ease;
//   border-left: 6px solid ${({ theme }) => theme.primary};

//   &:hover {
//     transform: translateY(-8px);
//     box-shadow: ${({ theme }) => theme.shadow};
//     border-color: ${({ theme }) => theme.primary};
//   }
// `;

// const CardTitle = styled.h3`
//   margin: 0 0 16px 0;
//   font-size: 1.55rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 10px;
// `;

// const CardInfo = styled.p`
//   margin: 8px 0;
//   color: ${({ theme }) => theme.muted};
//   font-size: 1rem;
// `;

// const StudentsSection = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 32px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
// `;

// const SectionTitle = styled.h2`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 28px;
//   font-size: 1.75rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: none;
//   border: none;
//   color: ${({ theme }) => theme.primary};
//   font-size: 1.05rem;
//   font-weight: 600;
//   cursor: pointer;
//   padding: 8px 0;
//   margin-bottom: 20px;

//   &:hover {
//     text-decoration: underline;
//   }
// `;

// const StudentTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;

//   th, td {
//     padding: 18px 14px;
//     text-align: left;
//     border-bottom: 1px solid ${({ theme }) => theme.border};
//   }

//   th {
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.text};
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//   }

//   tr {
//     transition: background 0.2s;
//     &:hover {
//       background: ${({ theme }) => theme.hoverBg};
//     }
//   }

//   @media (max-width: 768px) {
//     th, td {
//       padding: 14px 10px;
//       font-size: 14px;
//     }
//   }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: ${({ theme }) => theme.muted};

//   svg {
//     margin-bottom: 16px;
//     opacity: 0.4;
//   }
// `;

// /* ══════════════════════════════════════════════════════════
//    MAIN COMPONENT
// ══════════════════════════════════════════════════════════ */

// const TeacherClasses = () => {
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [homeroomClasses, setHomeroomClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [studentsLoading, setStudentsLoading] = useState(false);

//   // Fetch homeroom classes
//   useEffect(() => {
//     const fetchHomeroomClasses = async () => {
//       try {
//         const res = await api.get("/api/teachers/me");
//         setHomeroomClasses(res.data.homeroom_classes || []);
//       } catch (err) {
//         console.error("Failed to load classes", err);
//         addToast("Could not load your classes", "error");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchHomeroomClasses();
//   }, [addToast]);

//   const loadStudents = async (classObj) => {
//     setStudentsLoading(true);
//     try {
//       const res = await api.get(`/api/class-roster/${classObj.id}`);
//       setStudents(res.data);
//       setSelectedClass(classObj);
//     } catch (err) {
//       console.error(err);
//       addToast("Failed to load students", "error");
//     } finally {
//       setStudentsLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <Page>
//         <p>Loading your homeroom classes...</p>
//       </Page>
//     );
//   }

//   return (
//     <Page>
//       <Header>
//         <h1>
//           <FaHome color={theme.primary} />
//           My Homeroom Classes
//         </h1>
//         <p>Manage your assigned classes and view student performance</p>
//       </Header>

//       {!selectedClass ? (
//         <>
//           {homeroomClasses.length === 0 ? (
//             <EmptyState>
//               <FaUsers size={48} />
//               <p>You have no homeroom classes assigned yet.</p>
//             </EmptyState>
//           ) : (
//             <ClassesGrid>
//               {homeroomClasses.map(cls => (
//                 <ClassCard key={cls.id} onClick={() => loadStudents(cls)}>
//                   <CardTitle>
//                     {cls.name}
//                   </CardTitle>
//                   <CardInfo><strong>Code:</strong> {cls.class_code}</CardInfo>
//                   <CardInfo><strong>Grade Level:</strong> {cls.grade_level}</CardInfo>

//                   <p style={{ 
//                     marginTop: '20px', 
//                     color: theme.primary, 
//                     fontWeight: '700',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px'
//                   }}>
//                     View Students <FaChevronRight />
//                   </p>
//                 </ClassCard>
//               ))}
//             </ClassesGrid>
//           )}
//         </>
//       ) : (
//         <StudentsSection>
//           <BackButton onClick={() => {
//             setSelectedClass(null);
//             setStudents([]);
//           }}>
//             <FaArrowLeft /> Back to My Classes
//           </BackButton>

//           <SectionTitle>
//             <FaUsers color={theme.primary} />
//             Students in {selectedClass.name} ({selectedClass.class_code})
//           </SectionTitle>

//           {studentsLoading ? (
//             <p>Loading students...</p>
//           ) : students.length === 0 ? (
//             <EmptyState>
//               <p>No students currently enrolled in this class.</p>
//             </EmptyState>
//           ) : (
//             <StudentTable>
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Student Name</th>
//                   <th>Admission No</th>
//                   <th>Academic Report</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {students.map((student, index) => (
//                   <tr
//                     key={student.id}
//                     onClick={() => navigate(`/teacher/report/${selectedClass.id}/${student.id}`)}
//                   >
//                     <td>{index + 1}</td>
//                     <td>
//                       <strong>
//                         {student.first_name} {student.last_name}
//                       </strong>
//                     </td>
//                     <td>{student.admission_no || '—'}</td>
//                     <td style={{ 
//                       color: theme.primary, 
//                       fontWeight: '700',
//                       cursor: 'pointer'
//                     }}>
//                       View Full Report →
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </StudentTable>
//           )}
//         </StudentsSection>
//       )}
//     </Page>
//   );
// };

// export default TeacherClasses;





// src/pages/Teacher/TeacherClasses.jsx
import React, { useEffect, useState, useContext } from 'react';
import styled, { useTheme } from 'styled-components';
import { FaUsers, FaChevronRight, FaHome, FaArrowLeft } from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext.jsx";
import api from "../../api/api.js";
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../components/Global/Toast.jsx';

/* ══════════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  box-sizing: border-box;
  width: 100%;
  overflow-x: hidden;

  *, *::before, *::after { box-sizing: border-box; }

  @media (max-width: 768px) { padding: 16px; }
  @media (max-width: 480px) { padding: 12px 10px; }
`;

const Header = styled.div`
  margin-bottom: 32px;

  h1 {
    margin: 0 0 8px 0;
    font-size: clamp(1.4rem, 5vw, 2.5rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    font-size: 0.92rem;
    font-family: 'JetBrains Mono', monospace;
  }
`;

const ClassesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
  width: 100%;

  @media (max-width: 680px) { grid-template-columns: 1fr; gap: 14px; }
`;

const ClassCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 22px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 5px solid ${({ theme }) => theme.primary};
  width: 100%;
  min-width: 0;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow};
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 480px) {
    padding: 16px;
    border-radius: 14px;
    &:hover { transform: translateY(-3px); }
  }
`;

const CardTitle = styled.h3`
  margin: 0 0 14px 0;
  font-size: clamp(1.1rem, 3vw, 1.45rem);
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 8px;
  word-break: break-word;
`;

const CardInfo = styled.p`
  margin: 6px 0;
  color: ${({ theme }) => theme.muted};
  font-size: 0.92rem;
`;

/* Students section wrapper */
const StudentsSection = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  width: 100%;
  min-width: 0;

  @media (max-width: 480px) { padding: 14px 12px; border-radius: 14px; }
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 20px;
  font-size: clamp(1.1rem, 3vw, 1.6rem);
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  flex-wrap: wrap;
  word-break: break-word;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.primary};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  padding: 8px 0;
  margin-bottom: 16px;

  &:hover { text-decoration: underline; }
`;

/* Table replaced with a card-list on small screens */
const TableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
`;

const StudentTable = styled.table`
  width: 100%;
  min-width: 500px;          /* allows horizontal scroll on tiny screens */
  border-collapse: collapse;

  th, td {
    padding: 16px 14px;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    white-space: nowrap;
  }

  th {
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.text};
    font-weight: 600;
    font-family: 'Sora', sans-serif;
    font-size: 13px;
  }

  td {
    font-size: 13.5px;
  }

  tr {
    transition: background 0.2s;
    &:hover { background: ${({ theme }) => theme.hoverBg}; }
  }

  @media (max-width: 480px) {
    th, td { padding: 12px 10px; font-size: 12.5px; }
  }
`;

const ViewLink = styled.span`
  color: ${({ theme }) => theme.primary};
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;

  &:hover { text-decoration: underline; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 48px 20px;
  color: ${({ theme }) => theme.muted};

  svg { margin-bottom: 14px; opacity: 0.4; }
  p { font-size: 14px; }
`;

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════ */

const TeacherClasses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const { addToast } = useToast();

  const [homeroomClasses, setHomeroomClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);

  useEffect(() => {
    const fetchHomeroomClasses = async () => {
      try {
        const res = await api.get("/api/teachers/me");
        setHomeroomClasses(res.data.homeroom_classes || []);
      } catch (err) {
        console.error("Failed to load classes", err);
        addToast("Could not load your classes", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchHomeroomClasses();
  }, [addToast]);

  const loadStudents = async (classObj) => {
    setStudentsLoading(true);
    try {
      const res = await api.get(`/api/class-roster/${classObj.id}`);
      setStudents(res.data);
      setSelectedClass(classObj);
    } catch (err) {
      console.error(err);
      addToast("Failed to load students", "error");
    } finally {
      setStudentsLoading(false);
    }
  };

  if (loading) {
    return <Page><p>Loading your homeroom classes...</p></Page>;
  }

  return (
    <Page>
      <Header>
        <h1>
          <FaHome color={theme.primary} />
          My Homeroom Classes
        </h1>
        <p>Manage your assigned classes and view student performance</p>
      </Header>

      {!selectedClass ? (
        <>
          {homeroomClasses.length === 0 ? (
            <EmptyState>
              <FaUsers size={44} />
              <p>You have no homeroom classes assigned yet.</p>
            </EmptyState>
          ) : (
            <ClassesGrid>
              {homeroomClasses.map(cls => (
                <ClassCard key={cls.id} onClick={() => loadStudents(cls)}>
                  <CardTitle>{cls.name}</CardTitle>
                  <CardInfo><strong>Code:</strong> {cls.class_code}</CardInfo>
                  <CardInfo><strong>Grade Level:</strong> {cls.grade_level}</CardInfo>
                  <p style={{
                    marginTop: '16px',
                    color: theme.primary,
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '14px',
                  }}>
                    View Students <FaChevronRight size={12} />
                  </p>
                </ClassCard>
              ))}
            </ClassesGrid>
          )}
        </>
      ) : (
        <StudentsSection>
          <BackButton onClick={() => { setSelectedClass(null); setStudents([]); }}>
            <FaArrowLeft /> Back to My Classes
          </BackButton>

          <SectionTitle>
            <FaUsers color={theme.primary} />
            Students in {selectedClass.name} ({selectedClass.class_code})
          </SectionTitle>

          {studentsLoading ? (
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <EmptyState>
              <p>No students currently enrolled in this class.</p>
            </EmptyState>
          ) : (
            <TableWrap>
              <StudentTable>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student Name</th>
                    <th>Admission No</th>
                    <th>Academic Report</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr
                      key={student.id}
                      onClick={() => navigate(`/teacher/report/${selectedClass.id}/${student.id}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{index + 1}</td>
                      <td><strong>{student.first_name} {student.last_name}</strong></td>
                      <td>{student.admission_no || '—'}</td>
                      <td><ViewLink>View Full Report →</ViewLink></td>
                    </tr>
                  ))}
                </tbody>
              </StudentTable>
            </TableWrap>
          )}
        </StudentsSection>
      )}
    </Page>
  );
};

export default TeacherClasses;
