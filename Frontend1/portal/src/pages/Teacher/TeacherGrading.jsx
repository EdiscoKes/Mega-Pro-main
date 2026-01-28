

// import React, { useContext, useState, useEffect } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// // ================== Styled Components ==================
// const Container = styled.div`
//   padding: 2rem;
//   max-width: 1200px;
//   margin: 0 auto;
//   font-family: Arial, sans-serif;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: #1976d2;
//   color: white;
//   padding: 1rem 2rem;
//   border-radius: 8px 8px 0 0;
//   margin-bottom: 2rem;
// `;

// const Section = styled.div`
//   background: white;
//   padding: 1.5rem;
//   border-radius: 8px;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.1);
//   margin-bottom: 2rem;
// `;

// const Select = styled.select`
//   padding: 0.7rem;
//   border-radius: 5px;
//   border: 1px solid #ccc;
//   width: 100%;
//   font-size: 1rem;
// `;

// const Input = styled.input`
//   padding: 0.7rem;
//   border-radius: 5px;
//   border: 1px solid #ccc;
//   width: 100px;
//   text-align: center;
// `;

// const Button = styled.button`
//   background: #1976d2;
//   color: white;
//   padding: 0.7rem 1.2rem;
//   border: none;
//   border-radius: 5px;
//   cursor: pointer;
//   font-size: 1rem;

//   &:hover {
//     background: #1565c0;
//   }

//   &:disabled {
//     background: #aaa;
//     cursor: not-allowed;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   margin-top: 1rem;
// `;

// const Th = styled.th`
//   background: #f5f5f5;
//   padding: 0.8rem;
//   text-align: left;
//   border-bottom: 2px solid #ddd;
// `;

// const Td = styled.td`
//   padding: 0.8rem;
//   border-bottom: 1px solid #eee;
//   text-align: center;
// `;

// // ================== Main Component ==================
// const TeacherGrading = () => {
//   const { user } = useContext(AuthContext);

//   // Selection states
//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");
//   const [subjects, setSubjects] = useState([]);
//   const [selectedSubject, setSelectedSubject] = useState("");

//   // Data states
//   const [students, setStudents] = useState([]);
//   const [components, setComponents] = useState([]); // Grade components (Quiz, Test, etc.)
//   const [grades, setGrades] = useState({}); // { `${studentId}_${componentId}`: score }

//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);

//   // Fetch teacher's classes on mount
//   useEffect(() => {
//     if (user?.role === "teacher" || user?.role === "admin") {
//       api.get("/api/classes/teacher").then((res) => {
//         setClasses(res.data);
//       }).catch((err) => console.error("Failed to load classes", err));
//     }
//   }, [user]);

//   // Fetch subjects when class is selected
//   useEffect(() => {
//     if (selectedClass) {
//       api.get(`/api/classes/${selectedClass}/subjects`).then((res) => {
//         setSubjects(res.data);
//         setSelectedSubject(""); // reset
//       });
//     } else {
//       setSubjects([]);
//       setSelectedSubject("");
//     }
//   }, [selectedClass]);

//   // Fetch students, components, and existing grades when subject is selected
//   useEffect(() => {
//     if (selectedClass && selectedSubject) {
//       setLoading(true);

//       Promise.all([
//         api.get(`/api/classes/${selectedClass}/students`),
//         api.get(`/api/grade-components/subject/${selectedSubject}`),
//         api.get(`/api/grades/class/${selectedClass}/subject/${selectedSubject}`),
//       ])
//         .then(([studentsRes, componentsRes, gradesRes]) => {
//           setStudents(studentsRes.data);
//           setComponents(componentsRes.data);

//           // Map existing grades into state: key = studentId_componentId
//           const gradesMap = {};
//           gradesRes.data.forEach((g) => {
//             gradesMap[`${g.student_id}_${g.component_id}`] = {
//               score: g.score,
//               id: g.id, // for updates/deletes if needed
//               remarks: g.remarks || "",
//             };
//           });
//           setGrades(gradesMap);
//         })
//         .catch((err) => {
//           console.error(err);
//           alert("Failed to load data");
//         })
//         .finally(() => setLoading(false));
//     } else {
//       setStudents([]);
//       setComponents([]);
//       setGrades({});
//     }
//   }, [selectedClass, selectedSubject]);

//   const handleGradeChange = (studentId, componentId, value) => {
//     const key = `${studentId}_${componentId}`;
//     setGrades((prev) => ({
//       ...prev,
//       [key]: { ...prev[key], score: value === "" ? null : Number(value) },
//     }));
//   };

//   const handleSaveGrades = async () => {
//     const payload = Object.keys(grades)
//       .filter((key) => grades[key].score !== undefined && grades[key].score !== null)
//       .map((key) => {
//         const [student_id, component_id] = key.split("_");
//         const existing = grades[key].id ? grades[key] : {};
//         return {
//           student_id,
//           class_id: selectedClass,
//           subject_id: selectedSubject,
//           component_id,
//           score: grades[key].score,
//           remarks: grades[key].remarks || "",
//           ...(existing.id && { id: existing.id }), // include ID for update
//         };
//       });

//     if (payload.length === 0) {
//       alert("No grades to save.");
//       return;
//     }

//     setSaving(true);
//     try {
//       await api.post("/api/grades/batch", { grades: payload });
//       alert("All grades saved successfully!");
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.error || "Failed to save grades");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const calculateOverallGrade = (studentId) => {
//     let totalWeighted = 0;
//     let totalWeight = 0;

//     components.forEach((comp) => {
//       const key = `${studentId}_${comp.id}`;
//       const score = grades[key]?.score || 0;
//       const percentage = comp.max_score > 0 ? (score / comp.max_score) * 100 : 0;
//       totalWeighted += percentage * (comp.weight / 100);
//       totalWeight += comp.weight / 100;
//     });

//     return totalWeight > 0 ? totalWeighted.toFixed(1) + "%" : "N/A";
//   };

//   if (!user || (user.role !== "teacher" && user.role !== "admin")) {
//     return <Container><h2>Access Denied</h2></Container>;
//   }

//   return (
//     <Container>
//       <Header>
//         <h1>Teacher Grading System</h1>
//         <div>Welcome, {user.first_name} {user.last_name}</div>
//       </Header>

//       <Section>
//         <h2>Select Class and Subject</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
//           <div>
//             <label><strong>Class</strong></label>
//             <Select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
//               <option value="">-- Select Class --</option>
//               {classes.map((cls) => (
//                 <option key={cls.id} value={cls.id}>
//                   {cls.name}
//                 </option>
//               ))}
//             </Select>
//           </div>

//           <div>
//             <label><strong>Subject</strong></label>
//             <Select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} disabled={!selectedClass}>
//               <option value="">-- Select Subject --</option>
//               {subjects.map((sub) => (
//                 <option key={sub.id} value={sub.id}>
//                   {sub.name}
//                 </option>
//               ))}
//             </Select>
//           </div>
//         </div>
//       </Section>

//       {loading && <Section><p>Loading data...</p></Section>}

//       {selectedClass && selectedSubject && !loading && students.length > 0 && (
//         <>
//           <Section>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//               <h2>Enter Grades</h2>
//               <Button onClick={handleSaveGrades} disabled={saving}>
//                 {saving ? "Saving..." : "Save All Grades"}
//               </Button>
//             </div>

//             <Table>
//               <thead>
//                 <tr>
//                   <Th style={{ textAlign: "left" }}>Student</Th>
//                   {components.map((comp) => (
//                     <Th key={comp.id}>
//                       {comp.name}<br />
//                       <small>({comp.weight}% – Max: {comp.max_score})</small>
//                     </Th>
//                   ))}
//                   <Th>Overall Grade</Th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {students.map((student) => (
//                   <tr key={student.id}>
//                     <Td style={{ textAlign: "left", fontWeight: "500" }}>
//                       {student.first_name} {student.last_name}
//                     </Td>
//                     {components.map((comp) => {
//                       const key = `${student.id}_${comp.id}`;
//                       const currentScore = grades[key]?.score || "";
//                       return (
//                         <Td key={comp.id}>
//                           <Input
//                             type="number"
//                             min="0"
//                             max={comp.max_score}
//                             value={currentScore}
//                             onChange={(e) => handleGradeChange(student.id, comp.id, e.target.value)}
//                             placeholder="0"
//                           />
//                         </Td>
//                       );
//                     })}
//                     <Td style={{ fontWeight: "bold" }}>
//                       {calculateOverallGrade(student.id)}
//                     </Td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Section>
//         </>
//       )}

//       {selectedClass && selectedSubject && !loading && students.length === 0 && (
//         <Section><p>No students enrolled in this class.</p></Section>
//       )}
//     </Container>
//   );
// };

// export default TeacherGrading;




// // src/pages/TeacherGrading.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { useParams } from "react-router-dom";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";

// const TeacherGrading = () => {
//   const { classId } = useParams();
//   const { user } = useContext(AuthContext);

//   const [data, setData] = useState({
//     students: [],
//     gradeItems: [],
//     grades: {},
//   });

//   const [localGrades, setLocalGrades] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState(null);
//   const [saveCount, setSaveCount] = useState(0);

//   // Fetch grading grid
//   useEffect(() => {
//     const fetchGradingGrid = async () => {
//       if (!classId) {
//         setError("No class ID provided in URL");
//         setLoading(false);
//         return;
//       }

//       try {
//         console.log("Fetching grading grid for classId:", classId);
//         setLoading(true);
//         setError(null);

//         // CORRECT URL: No extra "api" if your api.js already includes /api in baseURL
//         const response = await api.get(`api/grades/grid/${classId}`);

//         console.log("SUCCESS! Received data:", response.data);

//         setData(response.data);
//         setLocalGrades(response.data.grades || {});
//         setSaveCount(0);
//       } catch (err) {
//         console.error("FETCH FAILED:", err);
//         console.error("Status:", err.response?.status);
//         console.error("Error data:", err.response?.data);

//         const backendMsg = err.response?.data?.error || err.message || "Unknown error";
//         setError(`Failed to load grades: ${backendMsg}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGradingGrid();
//   }, [classId]);

//   const handleScoreChange = (studentId, itemId, value) => {
//     const score = value === "" ? null : parseFloat(value);
//     const key = `${studentId}_${itemId}`;

//     setLocalGrades((prev) => ({
//       ...prev,
//       [key]: {
//         ...prev[key],
//         score,
//       },
//     }));
//     setSaveCount((prev) => prev + 1);
//   };

//   const handleSaveAll = async () => {
//     const updates = Object.keys(localGrades)
//       .filter((key) => {
//         const server = data.grades[key];
//         const local = localGrades[key];
//         return (server?.score ?? null) !== local.score;
//       })
//       .map((key) => {
//         const [student_id, grade_item_id] = key.split("_");
//         return {
//           student_id,
//           grade_item_id,
//           score: localGrades[key].score,
//           feedback: "",
//         };
//       });

//     if (updates.length === 0) {
//       alert("No changes to save!");
//       return;
//     }

//     try {
//       console.log("Saving grades:", updates);
//       setSaving(true);

//       await api.post("api/grades/bulk", {
//         class_id: classId,
//         updates,
//       });

//       setData((prev) => ({ ...prev, grades: localGrades }));
//       setSaveCount(0);
//       alert(`Successfully saved ${updates.length} grade(s)!`);
//     } catch (err) {
//       console.error("SAVE FAILED:", err);
//       console.error("Response:", err.response?.data);
//       alert("Failed to save grades: " + (err.response?.data?.error || err.message));
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Loading State
//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-2xl text-gray-600 animate-pulse">Loading grades...</div>
//       </div>
//     );
//   }

//   // Error State
//   if (error) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-center max-w-lg p-8 bg-white rounded-xl shadow-lg border border-red-200">
//           <p className="text-3xl mb-4">Error</p>
//           <p className="text-red-600 text-lg mb-6">{error}</p>
//           <p className="text-sm text-gray-500">
//             Check the browser console (F12 → Console) for detailed error logs.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const hasAssignments = data.gradeItems.length > 0;

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4">
//       <div className="max-w-full mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">Grade Entry</h1>
//               <p className="text-gray-600 mt-2">
//                 Class ID: <span className="font-semibold text-indigo-600">{classId}</span> • 
//                 Teacher: <span className="font-medium">{user?.name || "Unknown"}</span>
//               </p>
//             </div>
//             <button
//               onClick={handleSaveAll}
//               disabled={saving || saveCount === 0}
//               className={`px-8 py-4 rounded-lg font-bold text-white transition-all transform hover:scale-105 shadow-md ${
//                 saving || saveCount === 0
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
//               }`}
//             >
//               {saving ? "Saving..." : `Save Changes (${saveCount})`}
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
//           {hasAssignments ? (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-max">
//                 <thead className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
//                   <tr>
//                     <th className="sticky left-0 z-20 bg-gray-900 px-8 py-5 text-left font-semibold uppercase tracking-wider">
//                       Student Name
//                     </th>
//                     {data.gradeItems.map((item) => (
//                       <th key={item.id} className="px-6 py-5 text-center min-w-48">
//                         <div className="space-y-1">
//                           <div className="font-bold text-base">{item.name}</div>
//                           <div className="text-xs opacity-90 space-y-0.5">
//                             <div>{item.max_points} points</div>
//                             {item.due_date && (
//                               <div>Due: {new Date(item.due_date).toLocaleDateString()}</div>
//                             )}
//                             {item.component_name && (
//                               <div className="text-indigo-300">{item.component_name}</div>
//                             )}
//                           </div>
//                         </div>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {data.students.map((student) => (
//                     <tr key={student.id} className="hover:bg-gray-50 transition">
//                       <td className="sticky left-0 z-10 bg-white px-8 py-5 font-medium text-gray-900 border-r border-gray-200 shadow-sm">
//                         {student.last_name}, {student.first_name}
//                       </td>
//                       {data.gradeItems.map((item) => {
//                         const key = `${student.id}_${item.id}`;
//                         const grade = localGrades[key];
//                         const score = grade?.score ?? "";
//                         const isMissing = score === "" || score === null;

//                         return (
//                           <td key={item.id} className="px-6 py-4 text-center">
//                             <div className="relative">
//                               <input
//                                 type="number"
//                                 min="0"
//                                 max={item.max_points * 2}
//                                 step="0.1"
//                                 value={score}
//                                 onChange={(e) => handleScoreChange(student.id, item.id, e.target.value)}
//                                 placeholder="—"
//                                 className={`w-24 px-4 py-3 text-lg font-medium rounded-lg border-2 text-center focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all ${
//                                   isMissing
//                                     ? "border-red-300 bg-red-50 placeholder-red-400"
//                                     : "border-green-300 bg-green-50"
//                                 }`}
//                               />
//                               <div className="text-xs text-gray-500 mt-1">/ {item.max_points}</div>
//                             </div>
//                           </td>
//                         );
//                       })}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="text-center py-20">
//               <div className="text-2xl text-gray-500">No assignments created yet</div>
//               <p className="mt-4 text-gray-400">
//                 Go to Grade Items to create quizzes, tests, homework, etc.
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="text-center mt-10 text-sm text-gray-500">
//           Tip: Click any cell to enter a grade • Leave blank if not graded • Click Save when done
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TeacherGrading;




// // src/pages/Teacher/TeacherDashboard.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext"; // Adjust path if needed
// import { Link } from "react-router-dom";

// // Styled Components (exact match to your design)
// const Container = styled.div`
//   background: #f9fafb;
//   min-height: 100vh;
//   padding: 32px;
//   font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 32px;
// `;

// const ClassTabs = styled.div`
//   display: flex;
//   gap: 16px;
//   flex-wrap: wrap;
// `;

// const Tab = styled.button`
//   padding: 12px 24px;
//   border-radius: 999px;
//   background: ${props => props.active ? '#fff7ed' : 'transparent'};
//   color: ${props => props.active ? '#ea580c' : '#4b5563'};
//   border: 1px solid ${props => props.active ? '#fb923c' : '#e5e7eb'};
//   font-weight: ${props => props.active ? '600' : '500'};
//   font-size: 16px;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   transition: all 0.2s;
//   &:hover { background: #fff7ed; }
// `;

// const GenerateButton = styled.button`
//   padding: 14px 28px;
//   background: white;
//   border: 1px solid #e5e7eb;
//   border-radius: 12px;
//   font-weight: 600;
//   font-size: 16px;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   box-shadow: 0 1px 3px rgba(0,0,0,0.1);
//   transition: all 0.2s;
//   &:hover { background: #f3f4f6; transform: translateY(-1px); }
// `;

// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//   gap: 24px;
//   margin-bottom: 48px;
// `;

// const StatCard = styled.div`
//   background: white;
//   border-radius: 20px;
//   padding: 28px;
//   box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
//   border: 1px solid #e5e7eb;
// `;

// const CardTitle = styled.p`
//   color: #6b7280;
//   font-size: 16px;
//   margin-bottom: 16px;
// `;

// const CardValue = styled.div`
//   font-size: 40px;
//   font-weight: 800;
//   color: #111827;
//   display: flex;
//   align-items: center;
//   gap: 16px;
// `;

// const Trend = styled.span`
//   font-size: 16px;
//   color: #10b981;
//   font-weight: 600;
// `;

// const FilterSection = styled.div`
//   margin-bottom: 32px;
// `;

// const FilterTabs = styled.div`
//   display: flex;
//   gap: 12px;
//   margin-bottom: 20px;
//   flex-wrap: wrap;
// `;

// const FilterPill = styled.button`
//   padding: 12px 24px;
//   border-radius: 999px;
//   background: ${props => props.active ? '#fff7ed' : 'white'};
//   border: 1px solid ${props => props.active ? '#fb923c' : '#e5e7eb'};
//   color: ${props => props.active ? '#ea580c' : '#374151'};
//   font-weight: ${props => props.active ? '600' : '500'};
//   font-size: 15px;
//   transition: all 0.2s;
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const MainContent = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 400px;
//   gap: 40px;
// `;

// const Table = styled.div`
//   background: white;
//   border-radius: 20px;
//   overflow: hidden;
//   box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
//   border: 1px solid #e5e7eb;
// `;

// const TableHeader = styled.div`
//   background: #f3f4f6;
//   padding: 20px 32px;
//   font-weight: 700;
//   font-size: 18px;
//   color: #374151;
// `;

// const StudentRow = styled.div`
//   display: grid;
//   grid-template-columns: 340px repeat(auto-fit, minmax(100px, 1fr));
//   align-items: center;
//   padding: 24px 32px;
//   border-bottom: 1px solid #e5e7eb;
//   &:last-child { border-bottom: none; }
//   &:hover { background: #fffbeb; }
// `;

// const StudentInfo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 20px;
// `;

// const Avatar = styled.div`
//   width: 56px;
//   height: 56px;
//   border-radius: 50%;
//   background: ${props => props.bg || '#6b7280'};
//   color: white;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-weight: 700;
//   font-size: 20px;
// `;

// const StudentDetails = styled.div`
//   line-height: 1.4;
// `;

// const StudentName = styled.div`
//   font-weight: 600;
//   font-size: 18px;
//   color: #111827;
// `;

// const StudentEmail = styled.div`
//   font-size: 14px;
//   color: #6b7280;
// `;

// const ScoreCircle = styled.div`
//   width: 56px;
//   height: 56px;
//   border-radius: 50%;
//   background: ${props => props.bg};
//   color: white;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-weight: 700;
//   font-size: 18px;
//   margin: 0 auto;
// `;

// const DistributionCard = styled.div`
//   background: white;
//   border-radius: 20px;
//   padding: 32px;
//   box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
//   border: 1px solid #e5e7eb;
//   height: fit-content;
// `;

// const DistributionTitle = styled.h3`
//   font-size: 22px;
//   font-weight: 700;
//   margin-bottom: 32px;
//   color: #111827;
// `;

// const GradeBar = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 24px;
// `;

// const GradeLabel = styled.span`
//   font-weight: 600;
//   color: #374151;
// `;

// const BarWrapper = styled.div`
//   flex: 1;
//   height: 40px;
//   background: #f3f4f6;
//   border-radius: 999px;
//   margin: 0 20px;
//   overflow: hidden;
// `;

// const BarFill = styled.div`
//   height: 100%;
//   width: ${props => props.width || '0%'};
//   background: ${props => props.color};
//   border-radius: 999px;
//   transition: width 0.6s ease;
// `;

// const Percent = styled.span`
//   font-weight: 700;
//   color: #374151;
//   min-width: 60px;
//   text-align: right;
// `;

// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [gradeItems, setGradeItems] = useState([]);
//   const [grades, setGrades] = useState({});
//   const [loading, setLoading] = useState(true);

//   // Fetch teacher's classes
//   useEffect(() => {
//     const fetchClasses = async () => {
//       try {
//         const res = await api.get("/api/subjects/teacher"); // Uses your existing route: GET /teacher
//         setClasses(res.data); // Assuming it returns array of classes with subjects
//         if (res.data.length > 0) setSelectedClass(res.data[0]);
//       } catch (err) {
//         console.error("Failed to load classes", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchClasses();
//   }, []);

//   // Fetch data when class changes
//   useEffect(() => {
//     if (!selectedClass) return;

//     const fetchClassData = async () => {
//       try {
//         setLoading(true);

//         // Fetch students in class
//         const studentsRes = await api.get(`/api/class-roster/${selectedClass.id}`);
//         setStudents(studentsRes.data);

//         // Fetch subjects for class
//         const subjectsRes = await api.get(`/api/subjects/class/${selectedClass.id}`);
//         setSubjects(subjectsRes.data);

//         // Fetch grade items and grades
//         const gridRes = await api.get(`/api/grades/grid/${selectedClass.id}`);
//         setGradeItems(gridRes.data.gradeItems);
//         setGrades(gridRes.data.grades);

//       } catch (err) {
//         console.error("Failed to load class data", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchClassData();
//   }, [selectedClass]);

//   if (loading) {
//     return <div className="text-center py-20 text-2xl">Loading dashboard...</div>;
//   }

//   const subjectColors = ["#f97316", "#3b82f6", "#10b981", "#8b5cf6", "#ef4444"];

//   // Calculate stats
//   const totalStudents = students.length;
//   const totalSubjects = subjects.length;
//   const avgScore = 82; // You can calculate from grades later
//   const topPerformers = students.filter(s => {
//     // Example logic
//     return true;
//   }).length;

//   return (
//     <Container>
//       <Header>
//         <ClassTabs>
//           {classes.map((cls, i) => (
//             <Tab
//               key={cls.id}
//               active={selectedClass?.id === cls.id}
//               onClick={() => setSelectedClass(cls)}
//             >
//               📚 {cls.name} {cls.year}
//             </Tab>
//           ))}
//         </ClassTabs>
//         <GenerateButton>
//           📄 Generate Semester Report
//         </GenerateButton>
//       </Header>

//       <StatsGrid>
//         <StatCard>
//           <CardTitle>Class Students</CardTitle>
//           <CardValue>
//             {totalStudents}
//             <span style={{fontSize: '20px', color: '#6b7280'}}>{selectedClass?.name || ''}</span>
//           </CardValue>
//         </StatCard>
//         <StatCard>
//           <CardTitle>My Subjects</CardTitle>
//           <CardValue>
//             {totalSubjects}
//             <span style={{fontSize: '20px', color: '#6b7280'}}>Assigned to you</span>
//           </CardValue>
//         </StatCard>
//         <StatCard>
//           <CardTitle>Class Average</CardTitle>
//           <CardValue>
//             {avgScore}%
//             <Trend>↑ 1.32% from last month</Trend>
//           </CardValue>
//         </StatCard>
//         <StatCard>
//           <CardTitle>Top Performers</CardTitle>
//           <CardValue>
//             {topPerformers}
//             <span style={{fontSize: '20px', color: '#6b7280'}}>Students with A grade</span>
//           </CardValue>
//         </StatCard>
//       </StatsGrid>

//       <FilterSection>
//         <FilterTabs>
//           <FilterPill active>All Subjects</FilterPill>
//           {subjects.map((sub, i) => (
//             <FilterPill key={sub.id}>
//               <span style={{
//                 width: '12px',
//                 height: '12px',
//                 borderRadius: '50%',
//                 background: subjectColors[i % subjectColors.length],
//                 display: 'inline-block'
//               }}></span>
//               {sub.name}
//             </FilterPill>
//           ))}
//         </FilterTabs>

//         <FilterTabs>
//           <FilterPill active>All Categories</FilterPill>
//           {["Exams", "Projects", "Exercises", "Mid-Semester", "Assignments"].map((cat) => (
//             <FilterPill key={cat}>📌 {cat}</FilterPill>
//           ))}
//         </FilterTabs>
//       </FilterSection>

//       <MainContent>
//         <Table>
//           <TableHeader>Student # {students.length}</TableHeader>
//           {students.map((student) => (
//             <StudentRow key={student.id}>
//               <StudentInfo>
//                 <Avatar bg="#6b7280">
//                   {student.first_name[0]}{student.last_name[0]}
//                 </Avatar>
//                 <StudentDetails>
//                   <StudentName>{student.first_name} {student.last_name}</StudentName>
//                   <StudentEmail>{student.email || "student@school.edu"}</StudentEmail>
//                 </StudentDetails>
//               </StudentInfo>
//               {gradeItems.slice(0, 7).map((item, i) => {
//                 const key = `${student.id}_${item.id}`;
//                 const score = grades[key]?.score || "-";
//                 return (
//                   <ScoreCircle key={item.id} bg={subjectColors[i % subjectColors.length]}>
//                     {score}
//                   </ScoreCircle>
//                 );
//               })}
//             </StudentRow>
//           ))}
//         </Table>

//         <DistributionCard>
//           <DistributionTitle>Grade Distribution</DistributionTitle>
//           {[
//             { label: "A (90-100)", percent: 33, color: "#10b981" },
//             { label: "B (75-89)", percent: 33, color: "#3b82f6" },
//             { label: "C (60-74)", percent: 33, color: "#f59e0b" },
//             { label: "D (50-59)", percent: 0, color: "#ef4444" },
//             { label: "F (0-49)", percent: 0, color: "#991b1b" },
//           ].map((g) => (
//             <GradeBar key={g.label}>
//               <GradeLabel>{g.label}</GradeLabel>
//               <BarWrapper>
//                 <BarFill width={`${g.percent}%`} color={g.color} />
//               </BarWrapper>
//               <Percent>{g.percent}%</Percent>
//             </GradeBar>
//           ))}
//         </DistributionCard>
//       </MainContent>
//     </Container>
//   );
// };

// export default TeacherDashboard;





// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
//   background: #f4f6f9;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   margin-bottom: 1.5rem;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// `;

// const Title = styled.h2`
//   margin-bottom: 1rem;
//   color: #1f2937;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 1rem;
//   flex-wrap: wrap;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
//   min-width: 200px;
// `;

// const Input = styled.input`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
// `;

// const Button = styled.button`
//   background: #2563eb;
//   color: white;
//   border: none;
//   padding: 0.7rem 1.2rem;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;

//   &:hover {
//     background: #1d4ed8;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 0.7rem;
//   background: #f3f4f6;
// `;

// const Td = styled.td`
//   padding: 0.7rem;
//   border-bottom: 1px solid #e5e7eb;
// `;

// const ScoreInput = styled.input`
//   width: 70px;
//   padding: 0.4rem;
// `;

// /* ================= COMPONENT ================= */

// const TeacherGrades = () => {
//   const { user } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [grades, setGrades] = useState([]);

//   const [classId, setClassId] = useState("");
//   const [subjectId, setSubjectId] = useState("");

//   const [gradeItem, setGradeItem] = useState({
//     name: "",
//     max_points: 100,
//     component_id: ""
//   });

//   /* ================= FETCH ASSIGNMENTS ================= */

//   useEffect(() => {
//     const fetchAssignments = async () => {
//       const { data } = await api.get("/api/grades/teacher/assignments");
//       setClasses(data.classes);
//       setSubjects(data.subjects);
//     };
//     fetchAssignments();
//   }, []);

//   /* ================= FETCH GRADES ================= */

//   const fetchGrades = async () => {
//     if (!classId || !subjectId) return;

//     const { data } = await api.get(
//       `/api/grades/teacher/${classId}/${subjectId}`
//     );
//     setGrades(data);
//   };

//   useEffect(() => {
//     fetchGrades();
//   }, [classId, subjectId]);

//   /* ================= CREATE GRADE ITEM ================= */

//   const createGradeItem = async () => {
//     await api.post("api/grades/items", {
//       ...gradeItem,
//       class_id: classId,
//       subject_id: subjectId
//     });

//     alert("Grade item created");
//     fetchGrades();
//   };

//   /* ================= SAVE GRADE ================= */

//   const saveGrade = async (student_id, grade_item_id, score) => {
//     await api.post("/api/grades/grade", {
//       student_id,
//       grade_item_id,
//       score
//     });
//   };

//   return (
//     <Page>
//       <Title>Welcome, {user.first_name}</Title>

//       {/* ================= FILTER ================= */}
//       <Card>
//         <Row>
//           <Select onChange={e => setClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </Select>

//           <Select onChange={e => setSubjectId(e.target.value)}>
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//         </Row>
//       </Card>

//       {/* ================= CREATE GRADE ITEM ================= */}
//       {classId && subjectId && (
//         <Card>
//           <Title>Create Grade Item</Title>
//           <Row>
//             <Input
//               placeholder="Assignment / Test name"
//               value={gradeItem.name}
//               onChange={e => setGradeItem({ ...gradeItem, name: e.target.value })}
//             />
//             <Input
//               type="number"
//               placeholder="Max Points"
//               value={gradeItem.max_points}
//               onChange={e => setGradeItem({ ...gradeItem, max_points: e.target.value })}
//             />
//             <Button onClick={createGradeItem}>Create</Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= GRADES TABLE ================= */}
//       {grades.length > 0 && (
//         <Card>
//           <Title>Student Grades</Title>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Student</Th>
//                 <Th>Grade Item</Th>
//                 <Th>Score</Th>
//                 <Th>Max</Th>
//                 <Th>Action</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {grades.map(g => (
//                 <tr key={`${g.student_id}-${g.grade_item}`}>
//                   <Td>{g.first_name} {g.last_name}</Td>
//                   <Td>{g.grade_item}</Td>
//                   <Td>
//                     <ScoreInput
//                       type="number"
//                       defaultValue={g.score || ""}
//                       onBlur={e =>
//                         saveGrade(
//                           g.student_id,
//                           g.grade_item_id,
//                           e.target.value
//                         )
//                       }
//                     />
//                   </Td>
//                   <Td>{g.max_points}</Td>
//                   <Td>✔ Saved</Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrades;


// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
//   background: #f4f6f9;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   margin-bottom: 1.5rem;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// `;

// const Title = styled.h2`
//   margin-bottom: 1rem;
//   color: #1f2937;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 1rem;
//   flex-wrap: wrap;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
//   min-width: 200px;
// `;

// const Input = styled.input`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
// `;

// const Button = styled.button`
//   background: #2563eb;
//   color: white;
//   border: none;
//   padding: 0.7rem 1.2rem;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;

//   &:hover {
//     background: #1d4ed8;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 0.7rem;
//   background: #f3f4f6;
// `;

// const Td = styled.td`
//   padding: 0.7rem;
//   border-bottom: 1px solid #e5e7eb;
// `;

// const ScoreInput = styled.input`
//   width: 70px;
//   padding: 0.4rem;
// `;

// /* ================= COMPONENT ================= */

// const TeacherGrades = () => {
//   const { user } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [grades, setGrades] = useState([]);

//   const [classId, setClassId] = useState("");
//   const [subjectId, setSubjectId] = useState("");

//   const [gradeItem, setGradeItem] = useState({
//     name: "",
//     max_points: 100,
//     component_id: null
//   });

//   /* ================= FETCH INITIAL DATA ================= */
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const assignments = await api.get("/api/grades/teacher/assignments");
//         setClasses(assignments.data.classes);
//         setSubjects(assignments.data.subjects);
//       } catch (err) {
//         console.error("Error fetching classes/subjects", err);
//       }
//     };
//     fetchData();
//   }, []);

//   /* ================= FETCH COMPONENTS WHEN SUBJECT CHANGES ================= */
//   useEffect(() => {
//     const fetchComponents = async () => {
//       if (!subjectId) {
//         setComponents([]);
//         return;
//       }
//       try {
//         const { data } = await api.get(`/api/grades/components/${subjectId}`);
//         setComponents(data);
//       } catch (err) {
//         console.error("Error fetching grade components", err);
//         setComponents([]);
//       }
//     };
//     fetchComponents();
//   }, [subjectId]);

//   /* ================= FETCH GRADES ================= */
//   const fetchGrades = async () => {
//     if (!classId || !subjectId) return;
//     try {
//       const { data } = await api.get(`/api/grades/teacher/${classId}/${subjectId}`);
//       setGrades(data);
//     } catch (err) {
//       console.error("Error fetching grades", err);
//       setGrades([]);
//     }
//   };

//   useEffect(() => {
//     fetchGrades();
//   }, [classId, subjectId]);

//   /* ================= CREATE GRADE ITEM ================= */
//   const createGradeItem = async () => {
//     if (!gradeItem.name || !gradeItem.component_id) {
//       alert("Please enter grade name and select a component");
//       return;
//     }

//     try {
//       await api.post("/api/grades/items", {
//         name: gradeItem.name,
//         max_points: gradeItem.max_points,
//         component_id: gradeItem.component_id,
//         class_id: classId,
//         subject_id: subjectId
//       });

//       alert("Grade item created");

//       setGradeItem({ name: "", max_points: 100, component_id: null });
//       fetchGrades();
//     } catch (err) {
//       console.error("Error creating grade item", err);
//       alert(err.response?.data?.message || "Failed to create grade item");
//     }
//   };

//   /* ================= SAVE GRADE ================= */
//   const saveGrade = async (student_id, grade_item_id, score) => {
//     if (score === "") return;

//     try {
//       await api.post("/api/grades/grade", {
//         student_id,
//         grade_item_id,
//         score
//       });
//     } catch (err) {
//       console.error("Error saving grade", err);
//       alert("Failed to save grade");
//     }
//   };

//   return (
//     <Page>
//       <Title>Welcome, {user.first_name}</Title>

//       {/* ================= FILTER ================= */}
//       <Card>
//         <Row>
//           <Select value={classId} onChange={e => setClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </Select>

//           <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//         </Row>
//       </Card>

//       {/* ================= CREATE GRADE ITEM ================= */}
//       {classId && subjectId && (
//         <Card>
//           <Title>Create Grade Item</Title>
//           <Row>
//             <Input
//               placeholder="Assignment / Test name"
//               value={gradeItem.name}
//               onChange={e => setGradeItem({ ...gradeItem, name: e.target.value })}
//             />

//             <Select
//               value={gradeItem.component_id || ""}
//               onChange={e => setGradeItem({ ...gradeItem, component_id: e.target.value || null })}
//             >
//               <option value="">Select Component</option>
//               {components.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name} ({c.weight}%)
//                 </option>
//               ))}
//             </Select>

//             <Input
//               type="number"
//               placeholder="Max Points"
//               value={gradeItem.max_points}
//               onChange={e => setGradeItem({ ...gradeItem, max_points: Number(e.target.value) })}
//             />

//             <Button onClick={createGradeItem}>Create</Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= GRADES TABLE ================= */}
//       {grades.length > 0 && (
//         <Card>
//           <Title>Student Grades</Title>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Student</Th>
//                 <Th>Grade Item</Th>
//                 <Th>Score</Th>
//                 <Th>Max</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {grades.map(g => (
//                 <tr key={`${g.student_id}-${g.grade_item_id}`}>
//                   <Td>{g.first_name} {g.last_name}</Td>
//                   <Td>{g.grade_item}</Td>
//                   <Td>
//                     <ScoreInput
//                       type="number"
//                       defaultValue={g.score ?? ""}
//                       onBlur={e => saveGrade(g.student_id, g.grade_item_id, e.target.value)}
//                     />
//                   </Td>
//                   <Td>{g.max_points}</Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrades;



// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
//   background: #f4f6f9;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   margin-bottom: 1.5rem;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// `;

// const Title = styled.h2`
//   margin-bottom: 1rem;
//   color: #1f2937;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 1rem;
//   flex-wrap: wrap;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
//   min-width: 200px;
// `;

// const Input = styled.input`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
// `;

// const Button = styled.button`
//   background: #2563eb;
//   color: white;
//   border: none;
//   padding: 0.7rem 1.2rem;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;

//   &:hover {
//     background: #1d4ed8;
//   }

//   &:disabled {
//     background: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 0.7rem;
//   background: #f3f4f6;
// `;

// const Td = styled.td`
//   padding: 0.7rem;
//   border-bottom: 1px solid #e5e7eb;
// `;

// const ScoreInput = styled.input`
//   width: 70px;
//   padding: 0.4rem;
// `;

// /* ================= COMPONENT ================= */

// const TeacherGrades = () => {
//   const { user } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [grades, setGrades] = useState([]);

//   const [classId, setClassId] = useState("");
//   const [subjectId, setSubjectId] = useState("");

//   const [gradeItem, setGradeItem] = useState({
//     name: "",
//     max_points: 100,
//     component_id: null
//   });

//   /* ================= FETCH CLASSES & SUBJECTS ================= */
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await api.get("/api/grades/teacher/assignments");
//         setClasses(res.data.classes);
//         setSubjects(res.data.subjects);
//       } catch (err) {
//         console.error("Error fetching classes/subjects", err);
//         alert("Failed to load classes and subjects.");
//       }
//     };
//     fetchData();
//   }, []);

//   /* ================= FETCH COMPONENTS WHEN SUBJECT CHANGES ================= */
//   useEffect(() => {
//     const fetchComponents = async () => {
//       if (!subjectId) {
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//         return;
//       }
//       try {
//         const { data } = await api.get(`/api/gradecomponents/${subjectId}`);
//         setComponents(data);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       } catch (err) {
//         console.error("Error fetching grade components", err);
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       }
//     };
//     fetchComponents();
//   }, [subjectId]);

//   /* ================= FETCH GRADES ================= */
//   const fetchGrades = async () => {
//     if (!classId || !subjectId) return;
//     try {
//       const { data } = await api.get(`/api/grades/teacher/${classId}/${subjectId}`);
//       setGrades(data);
//     } catch (err) {
//       console.error("Error fetching grades", err);
//       setGrades([]);
//     }
//   };

//   useEffect(() => {
//     fetchGrades();
//   }, [classId, subjectId]);

//   /* ================= CREATE GRADE ITEM ================= */
//   const createGradeItem = async () => {
//     if (!gradeItem.name || !gradeItem.component_id) {
//       alert("Please enter grade name and select a component");
//       return;
//     }

//     try {
//       await api.post("/api/grades/items", {
//         name: gradeItem.name,
//         max_points: gradeItem.max_points,
//         component_id: gradeItem.component_id,
//         class_id: classId,
//         subject_id: subjectId
//       });

//       alert("Grade item created successfully!");
//       setGradeItem({ name: "", max_points: 100, component_id: null });
//       fetchGrades();
//     } catch (err) {
//       console.error("Error creating grade item", err);
//       alert(err.response?.data?.message || "Failed to create grade item");
//     }
//   };

//   /* ================= SAVE GRADE ================= */
//   const saveGrade = async (student_id, grade_item_id, score) => {
//     if (score === "") return;
//     try {
//       await api.post("/api/grades/grade", { student_id, grade_item_id, score });
//     } catch (err) {
//       console.error("Error saving grade", err);
//       alert("Failed to save grade");
//     }
//   };

//   return (
//     <Page>
//       <Title>Welcome, {user.first_name}</Title>

//       {/* ================= FILTER ================= */}
//       <Card>
//         <Row>
//           <Select value={classId} onChange={e => setClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </Select>

//           <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//         </Row>
//       </Card>

//       {/* ================= CREATE GRADE ITEM ================= */}
//       {classId && subjectId && (
//         <Card>
//           <Title>Create Grade Item</Title>
//           <Row>
//             <Input
//               placeholder="Assignment / Test name"
//               value={gradeItem.name}
//               onChange={e => setGradeItem({ ...gradeItem, name: e.target.value })}
//             />

//             <Select
//               value={gradeItem.component_id || ""}
//               onChange={e => setGradeItem({ ...gradeItem, component_id: e.target.value || null })}
//             >
//               <option value="">Select Component</option>
//               {components.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name} ({c.weight}%)
//                 </option>
//               ))}
//             </Select>

//             <Input
//               type="number"
//               placeholder="Max Points"
//               value={gradeItem.max_points}
//               onChange={e => setGradeItem({ ...gradeItem, max_points: Number(e.target.value) })}
//             />

//             <Button
//               onClick={createGradeItem}
//               disabled={!gradeItem.name || !gradeItem.component_id}
//             >
//               Create
//             </Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= GRADES TABLE ================= */}
//       {grades.length > 0 && (
//         <Card>
//           <Title>Student Grades</Title>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Student</Th>
//                 <Th>Grade Item</Th>
//                 <Th>Score</Th>
//                 <Th>Max</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {grades.map(g => (
//                 <tr key={`${g.student_id}-${g.grade_item_id}`}>
//                   <Td>{g.first_name} {g.last_name}</Td>
//                   <Td>{g.grade_item}</Td>
//                   <Td>
//                     <ScoreInput
//                       type="number"
//                       defaultValue={g.score ?? ""}
//                       onBlur={e => saveGrade(g.student_id, g.grade_item_id, e.target.value)}
//                     />
//                   </Td>
//                   <Td>{g.max_points}</Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrades;


// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
//   background: #f4f6f9;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   margin-bottom: 1.5rem;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// `;

// const Title = styled.h2`
//   margin-bottom: 1rem;
//   color: #1f2937;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 1rem;
//   flex-wrap: wrap;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
//   min-width: 200px;
// `;

// const Input = styled.input`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
// `;

// const Button = styled.button`
//   background: #2563eb;
//   color: white;
//   border: none;
//   padding: 0.7rem 1.2rem;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;

//   &:hover {
//     background: #1d4ed8;
//   }

//   &:disabled {
//     background: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 0.7rem;
//   background: #f3f4f6;
// `;

// const Td = styled.td`
//   padding: 0.7rem;
//   border-bottom: 1px solid #e5e7eb;
// `;

// const ScoreInput = styled.input`
//   width: 70px;
//   padding: 0.4rem;
// `;

// /* ================= COMPONENT ================= */

// const DEFAULT_COMPONENTS = [
//   "Assignment",
//   "Project",
//   "Exam",
//   "Test",
//   "Mid-Sem"
// ];

// const TeacherGrades = () => {
//   const { user } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [grades, setGrades] = useState([]);

//   const [classId, setClassId] = useState("");
//   const [subjectId, setSubjectId] = useState("");

//   const [gradeItem, setGradeItem] = useState({
//     name: "",
//     max_points: 100,
//     component_id: null
//   });

//   const [newComponentName, setNewComponentName] = useState("");

//   /* ================= FETCH CLASSES & SUBJECTS ================= */
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await api.get("/api/grades/teacher/assignments");
//         setClasses(res.data.classes);
//         setSubjects(res.data.subjects);
//       } catch (err) {
//         console.error("Error fetching classes/subjects", err);
//         alert("Failed to load classes and subjects.");
//       }
//     };
//     fetchData();
//   }, []);

//   /* ================= FETCH COMPONENTS ================= */
//   useEffect(() => {
//     const fetchComponents = async () => {
//       if (!subjectId) {
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//         return;
//       }
//       try {
//         const { data } = await api.get(`/api/grades/components/${subjectId}`);
//         setComponents(data);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       } catch (err) {
//         console.error("Error fetching grade components", err);
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       }
//     };
//     fetchComponents();
//   }, [subjectId]);

//   /* ================= FETCH GRADES ================= */
//   const fetchGrades = async () => {
//     if (!classId || !subjectId) return;
//     try {
//       const { data } = await api.get(`/api/grades/teacher/${classId}/${subjectId}`);
//       setGrades(data);
//     } catch (err) {
//       console.error("Error fetching grades", err);
//       setGrades([]);
//     }
//   };

//   useEffect(() => {
//     fetchGrades();
//   }, [classId, subjectId]);

//   /* ================= CREATE GRADE ITEM ================= */
//   const createGradeItem = async () => {
//     if (!gradeItem.name || !gradeItem.component_id) {
//       alert("Please enter grade name and select a component");
//       return;
//     }
//     try {
//       await api.post("/api/grades/items", {
//         name: gradeItem.name,
//         max_points: gradeItem.max_points,
//         component_id: gradeItem.component_id,
//         class_id: classId,
//         subject_id: subjectId
//       });
//       alert("Grade item created successfully!");
//       setGradeItem({ name: "", max_points: 100, component_id: null });
//       fetchGrades();
//     } catch (err) {
//       console.error("Error creating grade item", err);
//       alert(err.response?.data?.message || "Failed to create grade item");
//     }
//   };

//   /* ================= CREATE NEW GRADE COMPONENT ================= */
//   const createComponent = async () => {
//     if (!newComponentName) return;
//     try {
//       await api.post("/api/grade-components/", {
//         name: newComponentName,
//         weight: 0, // You can let teacher edit weight later
//         subject_id: subjectId
//       });
//       alert(`Component '${newComponentName}' created!`);
//       setNewComponentName("");
//       // Refresh components
//       const { data } = await api.get(`/api/grade-components/${subjectId}`);
//       setComponents(data);
//     } catch (err) {
//       console.error("Error creating component", err);
//       alert("Failed to create component");
//     }
//   };

//   /* ================= SAVE GRADE ================= */
//   const saveGrade = async (student_id, grade_item_id, score) => {
//     if (score === "") return;
//     try {
//       await api.post("/api/grades/grade", { student_id, grade_item_id, score });
//     } catch (err) {
//       console.error("Error saving grade", err);
//       alert("Failed to save grade");
//     }
//   };

//   return (
//     <Page>
//       <Title>Welcome, {user.first_name}</Title>

//       {/* ================= FILTER ================= */}
//       <Card>
//         <Row>
//           <Select value={classId} onChange={e => setClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </Select>

//           <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//         </Row>
//       </Card>

//       {/* ================= CREATE COMPONENT IF NONE ================= */}
//       {classId && subjectId && components.length === 0 && (
//         <Card>
//           <Title>No Grade Components Found</Title>
//           <Row>
//             <Select
//               value={newComponentName}
//               onChange={e => setNewComponentName(e.target.value)}
//             >
//               <option value="">Select Component to Add</option>
//               {DEFAULT_COMPONENTS.map(c => (
//                 <option key={c} value={c}>{c}</option>
//               ))}
//             </Select>
//             <Button onClick={createComponent} disabled={!newComponentName}>
//               Create Component
//             </Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= CREATE GRADE ITEM ================= */}
//       {classId && subjectId && components.length > 0 && (
//         <Card>
//           <Title>Create Grade Item</Title>
//           <Row>
//             <Input
//               placeholder="Grade Item Name"
//               value={gradeItem.name}
//               onChange={e => setGradeItem({ ...gradeItem, name: e.target.value })}
//             />

//             <Select
//               value={gradeItem.component_id || ""}
//               onChange={e => setGradeItem({ ...gradeItem, component_id: e.target.value || null })}
//             >
//               <option value="">Select Component</option>
//               {components.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name} ({c.weight}%)
//                 </option>
//               ))}
//             </Select>

//             <Input
//               type="number"
//               placeholder="Max Points"
//               value={gradeItem.max_points}
//               onChange={e => setGradeItem({ ...gradeItem, max_points: Number(e.target.value) })}
//             />

//             <Button
//               onClick={createGradeItem}
//               disabled={!gradeItem.name || !gradeItem.component_id}
//             >
//               Create
//             </Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= GRADES TABLE ================= */}
//       {grades.length > 0 && (
//         <Card>
//           <Title>Student Grades</Title>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Student</Th>
//                 <Th>Grade Item</Th>
//                 <Th>Score</Th>
//                 <Th>Max</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {grades.map(g => (
//                 <tr key={`${g.student_id}-${g.grade_item_id}`}>
//                   <Td>{g.first_name} {g.last_name}</Td>
//                   <Td>{g.grade_item}</Td>
//                   <Td>
//                     <ScoreInput
//                       type="number"
//                       defaultValue={g.score ?? ""}
//                       onBlur={e => saveGrade(g.student_id, g.grade_item_id, e.target.value)}
//                     />
//                   </Td>
//                   <Td>{g.max_points}</Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrades;




// import React, { useEffect, useState, useContext } from "react";
// import styled from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
//   background: #f4f6f9;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   margin-bottom: 1.5rem;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.05);
// `;

// const Title = styled.h2`
//   margin-bottom: 1rem;
//   color: #1f2937;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 1rem;
//   flex-wrap: wrap;
// `;

// const Select = styled.select`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
//   min-width: 200px;
// `;

// const Input = styled.input`
//   padding: 0.6rem;
//   border-radius: 8px;
//   border: 1px solid #d1d5db;
// `;

// const Button = styled.button`
//   background: #2563eb;
//   color: white;
//   border: none;
//   padding: 0.7rem 1.2rem;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;

//   &:hover {
//     background: #1d4ed8;
//   }

//   &:disabled {
//     background: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 0.7rem;
//   background: #f3f4f6;
// `;

// const Td = styled.td`
//   padding: 0.7rem;
//   border-bottom: 1px solid #e5e7eb;
// `;

// const ScoreInput = styled.input`
//   width: 70px;
//   padding: 0.4rem;
// `;

// /* ================= COMPONENT ================= */

// const DEFAULT_COMPONENTS = ["Assignment", "Project", "Exam", "Test", "Mid-Sem"];

// const TeacherGrades = () => {
//   const { user } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [grades, setGrades] = useState([]);

//   const [classId, setClassId] = useState("");
//   const [subjectId, setSubjectId] = useState("");

//   const [gradeItem, setGradeItem] = useState({
//     name: "",
//     max_points: 100,
//     component_id: null
//   });

//   const [newComponentName, setNewComponentName] = useState("");
//   const [newComponentWeight, setNewComponentWeight] = useState("");

//   /* ================= FETCH CLASSES & SUBJECTS ================= */
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await api.get("/api/grades/teacher/assignments");
//         setClasses(res.data.classes);
//         setSubjects(res.data.subjects);
//       } catch (err) {
//         console.error("Error fetching classes/subjects", err);
//         alert("Failed to load classes and subjects.");
//       }
//     };
//     fetchData();
//   }, []);

//   /* ================= FETCH COMPONENTS ================= */
//   useEffect(() => {
//     const fetchComponents = async () => {
//       if (!subjectId) {
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//         return;
//       }
//       try {
//         const { data } = await api.get(`/api/grade-components/${subjectId}`);
//         setComponents(data);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       } catch (err) {
//         console.error("Error fetching grade components", err);
//         setComponents([]);
//         setGradeItem(prev => ({ ...prev, component_id: null }));
//       }
//     };
//     fetchComponents();
//   }, [subjectId]);

//   /* ================= FETCH GRADES ================= */
//   const fetchGrades = async () => {
//     if (!classId || !subjectId) return;
//     try {
//       const { data } = await api.get(`/api/grades/teacher/${classId}/${subjectId}`);
//       setGrades(data);
//     } catch (err) {
//       console.error("Error fetching grades", err);
//       setGrades([]);
//     }
//   };

//   useEffect(() => {
//     fetchGrades();
//   }, [classId, subjectId]);

//   /* ================= CREATE NEW GRADE COMPONENT ================= */
//   const createComponent = async () => {
//     if (!newComponentName || !newComponentWeight || !subjectId) {
//       alert("Select a component and enter a weight");
//       return;
//     }
//     try {
//       await api.post("/api/grade-components", {
//         name: newComponentName,
//         weight: Number(newComponentWeight),
//         subject_id: subjectId
//       });

//       alert(`Component '${newComponentName}' created!`);
//       setNewComponentName("");
//       setNewComponentWeight("");

//       // Refresh components
//       const { data } = await api.get(`/api/grade-components/${subjectId}`);
//       setComponents(data);
//     } catch (err) {
//       console.error("Error creating component", err);
//       alert(err.response?.data?.message || "Failed to create component");
//     }
//   };

//   /* ================= CREATE GRADE ITEM ================= */
//   const createGradeItem = async () => {
//     if (!gradeItem.name || !gradeItem.component_id) {
//       alert("Please enter grade name and select a component");
//       return;
//     }
//     try {
//       await api.post("/api/grades/items", {
//         name: gradeItem.name,
//         max_points: gradeItem.max_points,
//         component_id: gradeItem.component_id,
//         class_id: classId,
//         subject_id: subjectId
//       });
//       alert("Grade item created successfully!");
//       setGradeItem({ name: "", max_points: 100, component_id: null });
//       fetchGrades();
//     } catch (err) {
//       console.error("Error creating grade item", err);
//       alert(err.response?.data?.message || "Failed to create grade item");
//     }
//   };

//   /* ================= SAVE GRADE ================= */
//   const saveGrade = async (student_id, grade_item_id, score) => {
//     if (score === "") return;
//     try {
//       await api.post("/api/grades/grade", { student_id, grade_item_id, score });
//     } catch (err) {
//       console.error("Error saving grade", err);
//       alert("Failed to save grade");
//     }
//   };

//   return (
//     <Page>
//       <Title>Welcome, {user.first_name}</Title>

//       {/* ================= FILTER ================= */}
//       <Card>
//         <Row>
//           <Select value={classId} onChange={e => setClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </Select>

//           <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </Select>
//         </Row>
//       </Card>

//       {/* ================= CREATE COMPONENT ================= */}
//       {classId && subjectId && (
//         <Card>
//           <Title>Create Grade Component</Title>
//           <Row>
//             <Select value={newComponentName} onChange={e => setNewComponentName(e.target.value)}>
//               <option value="">Select Component Type</option>
//               {DEFAULT_COMPONENTS.map(c => (
//                 <option key={c} value={c}>{c}</option>
//               ))}
//             </Select>

//             <Input
//               type="number"
//               placeholder="Weight (%)"
//               value={newComponentWeight}
//               onChange={e => setNewComponentWeight(e.target.value)}
//             />

//             <Button onClick={createComponent} disabled={!newComponentName || !newComponentWeight}>
//               Create Component
//             </Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= CREATE GRADE ITEM ================= */}
//       {classId && subjectId && components.length > 0 && (
//         <Card>
//           <Title>Create Grade Item</Title>
//           <Row>
//             <Input
//               placeholder="Grade Item Name"
//               value={gradeItem.name}
//               onChange={e => setGradeItem({ ...gradeItem, name: e.target.value })}
//             />

//             <Select
//               value={gradeItem.component_id || ""}
//               onChange={e => setGradeItem({ ...gradeItem, component_id: e.target.value || null })}
//             >
//               <option value="">Select Component</option>
//               {components.map(c => (
//                 <option key={c.id} value={c.id}>{c.name} ({c.weight}%)</option>
//               ))}
//             </Select>

//             <Input
//               type="number"
//               placeholder="Max Points"
//               value={gradeItem.max_points}
//               onChange={e => setGradeItem({ ...gradeItem, max_points: Number(e.target.value) })}
//             />

//             <Button
//               onClick={createGradeItem}
//               disabled={!gradeItem.name || !gradeItem.component_id}
//             >
//               Create
//             </Button>
//           </Row>
//         </Card>
//       )}

//       {/* ================= GRADES TABLE ================= */}
//       {grades.length > 0 && (
//         <Card>
//           <Title>Student Grades</Title>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Student</Th>
//                 <Th>Grade Item</Th>
//                 <Th>Score</Th>
//                 <Th>Max</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {grades.map(g => (
//                 <tr key={`${g.student_id}-${g.grade_item_id}`}>
//                   <Td>{g.first_name} {g.last_name}</Td>
//                   <Td>{g.grade_item}</Td>
//                   <Td>
//                     <ScoreInput
//                       type="number"
//                       defaultValue={g.score ?? ""}
//                       onBlur={e => saveGrade(g.student_id, g.grade_item_id, e.target.value)}
//                     />
//                   </Td>
//                   <Td>{g.max_points}</Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card>
//       )}
//     </Page>
//   );
// };

// export default TeacherGrades;






// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { FaTrash, FaPlus, FaSave, FaFileExport } from 'react-icons/fa';

// // Mock initial data with multiple grade components
// const initialData = {
//   classes: [
//     {
//       id: 1,
//       subject: 'Mathematics',
//       className: '10A',
//       students: [
//         {
//           id: 1,
//           name: 'Alice Johnson',
//           midterm: 85,
//           project: 90,
//           classwork: 88,
//           homework: 95,
//           finalExam: 82,
//         },
//         {
//           id: 2,
//           name: 'Bob Smith',
//           midterm: 78,
//           project: 85,
//           classwork: 92,
//           homework: 80,
//           finalExam: 89,
//         },
//         {
//           id: 3,
//           name: 'Charlie Brown',
//           midterm: 70,
//           project: 75,
//           classwork: 80,
//           homework: 85,
//           finalExam: 72,
//         },
//       ],
//     },
//     {
//       id: 2,
//       subject: 'Science',
//       className: '10B',
//       students: [
//         {
//           id: 1,
//           name: 'David Wilson',
//           midterm: 92,
//           project: 88,
//           classwork: 90,
//           homework: 85,
//           finalExam: 94,
//         },
//         {
//           id: 2,
//           name: 'Eva Davis',
//           midterm: 88,
//           project: 95,
//           classwork: 85,
//           homework: 90,
//           finalExam: 91,
//         },
//       ],
//     },
//   ],
// };

// // Weight configuration (customize as needed)
// const weights = {
//   midterm: 0.20,
//   project: 0.25,
//   classwork: 0.15,
//   homework: 0.15,
//   finalExam: 0.25,
// };

// // Calculate final percentage
// const calculateFinalGrade = (student) => {
//   return (
//     student.midterm * weights.midterm +
//     student.project * weights.project +
//     student.classwork * weights.classwork +
//     student.homework * weights.homework +
//     student.finalExam * weights.finalExam
//   ).toFixed(1);
// };

// // Traditional letter grade
// const getLetterGrade = (percentage) => {
//   const p = parseFloat(percentage);
//   if (p >= 90) return 'A';
//   if (p >= 80) return 'B';
//   if (p >= 70) return 'C';
//   if (p >= 60) return 'D';
//   return 'F';
// };

// const App = () => {
//   const [data, setData] = useState(initialData);
//   const [selectedClassId, setSelectedClassId] = useState(initialData.classes[0]?.id || 1);
//   const [newStudent, setNewStudent] = useState({
//     name: '',
//     midterm: '',
//     project: '',
//     classwork: '',
//     homework: '',
//     finalExam: '',
//   });

//   // Load from localStorage
//   useEffect(() => {
//     const saved = localStorage.getItem('gradingData');
//     if (saved) {
//       setData(JSON.parse(saved));
//     }
//   }, []);

//   // Save to localStorage
//   const saveData = () => {
//     localStorage.setItem('gradingData', JSON.stringify(data));
//     alert('Grades saved successfully!');
//   };

//   const currentClass = data.classes.find((c) => c.id === selectedClassId);

//   // Handle individual grade input change
//   const handleGradeChange = (studentId, field, value) => {
//     const numValue = value === '' ? '' : Math.max(0, Math.min(100, parseInt(value) || 0));

//     const updatedClasses = data.classes.map((cls) => {
//       if (cls.id === selectedClassId) {
//         const updatedStudents = cls.students.map((s) =>
//           s.id === studentId ? { ...s, [field]: numValue } : s
//         );
//         return { ...cls, students: updatedStudents };
//       }
//       return cls;
//     });
//     setData({ ...data, classes: updatedClasses });
//   };

//   // Add new student
//   const addStudent = () => {
//     if (!newStudent.name.trim()) {
//       alert('Please enter a student name.');
//       return;
//     }

//     const newId = (currentClass.students.length || 0) + 1;
//     const studentToAdd = {
//       id: newId,
//       name: newStudent.name.trim(),
//       midterm: parseInt(newStudent.midterm) || 0,
//       project: parseInt(newStudent.project) || 0,
//       classwork: parseInt(newStudent.classwork) || 0,
//       homework: parseInt(newStudent.homework) || 0,
//       finalExam: parseInt(newStudent.finalExam) || 0,
//     };

//     const updatedClasses = data.classes.map((cls) =>
//       cls.id === selectedClassId
//         ? { ...cls, students: [...cls.students, studentToAdd] }
//         : cls
//     );

//     setData({ ...data, classes: updatedClasses });
//     setNewStudent({ name: '', midterm: '', project: '', classwork: '', homework: '', finalExam: '' });
//   };

//   // Delete student
//   const deleteStudent = (studentId) => {
//     if (window.confirm('Delete this student?')) {
//       const updatedClasses = data.classes.map((cls) =>
//         cls.id === selectedClassId
//           ? { ...cls, students: cls.students.filter((s) => s.id !== studentId) }
//           : cls
//       );
//       setData({ ...data, classes: updatedClasses });
//     }
//   };

//   // Export current class to CSV
//   const exportToCSV = () => {
//     const headers = [
//       'Name',
//       'Midterm',
//       'Project',
//       'Classwork',
//       'Homework',
//       'Final Exam',
//       'Overall %',
//       'Letter Grade',
//     ];
//     const rows = currentClass.students.map((s) => [
//       s.name,
//       s.midterm,
//       s.project,
//       s.classwork,
//       s.homework,
//       s.finalExam,
//       calculateFinalGrade(s),
//       getLetterGrade(calculateFinalGrade(s)),
//     ]);

//     const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');

//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `${currentClass.subject}_${currentClass.className}_grades.csv`;
//     a.click();
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Teacher Grading Dashboard</h1>
//         <p>Multi-Component Grading System</p>
//       </Header>

//       <Content>
//         <SelectWrapper>
//           <label>Select Class:</label>
//           <select
//             value={selectedClassId}
//             onChange={(e) => setSelectedClassId(parseInt(e.target.value, 10))}
//           >
//             {data.classes.map((cls) => (
//               <option key={cls.id} value={cls.id}>
//                 {cls.subject} - {cls.className}
//               </option>
//             ))}
//           </select>
//         </SelectWrapper>

//         <SectionTitle>Add New Student</SectionTitle>
//         <AddStudentGrid>
//           <input
//             type="text"
//             placeholder="Student Name"
//             value={newStudent.name}
//             onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
//           />
//           <input
//             type="number"
//             placeholder="Midterm"
//             min="0"
//             max="100"
//             value={newStudent.midterm}
//             onChange={(e) => setNewStudent({ ...newStudent, midterm: e.target.value })}
//           />
//           <input
//             type="number"
//             placeholder="Project"
//             min="0"
//             max="100"
//             value={newStudent.project}
//             onChange={(e) => setNewStudent({ ...newStudent, project: e.target.value })}
//           />
//           <input
//             type="number"
//             placeholder="Classwork"
//             min="0"
//             max="100"
//             value={newStudent.classwork}
//             onChange={(e) => setNewStudent({ ...newStudent, classwork: e.target.value })}
//           />
//           <input
//             type="number"
//             placeholder="Homework"
//             min="0"
//             max="100"
//             value={newStudent.homework}
//             onChange={(e) => setNewStudent({ ...newStudent, homework: e.target.value })}
//           />
//           <input
//             type="number"
//             placeholder="Final Exam"
//             min="0"
//             max="100"
//             value={newStudent.finalExam}
//             onChange={(e) => setNewStudent({ ...newStudent, finalExam: e.target.value })}
//           />
//           <AddButton onClick={addStudent}>
//             <FaPlus /> Add
//           </AddButton>
//         </AddStudentGrid>

//         <SectionTitle>
//           {currentClass?.subject} - {currentClass?.className} Grades
//         </SectionTitle>

//         <TableWrapper>
//           <Table>
//             <thead>
//               <tr>
//                 <th rowSpan="2">Name</th>
//                 <th>Midterm<br />(20%)</th>
//                 <th>Project<br />(25%)</th>
//                 <th>Classwork<br />(15%)</th>
//                 <th>Homework<br />(15%)</th>
//                 <th>Final Exam<br />(25%)</th>
//                 <th>Overall %</th>
//                 <th>Letter</th>
//                 <th rowSpan="2">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentClass?.students.map((student) => {
//                 const finalPercent = calculateFinalGrade(student);
//                 return (
//                   <tr key={student.id}>
//                     <td><strong>{student.name}</strong></td>
//                     <td><GradeInput type="number" value={student.midterm} onChange={(e) => handleGradeChange(student.id, 'midterm', e.target.value)} /></td>
//                     <td><GradeInput type="number" value={student.project} onChange={(e) => handleGradeChange(student.id, 'project', e.target.value)} /></td>
//                     <td><GradeInput type="number" value={student.classwork} onChange={(e) => handleGradeChange(student.id, 'classwork', e.target.value)} /></td>
//                     <td><GradeInput type="number" value={student.homework} onChange={(e) => handleGradeChange(student.id, 'homework', e.target.value)} /></td>
//                     <td><GradeInput type="number" value={student.finalExam} onChange={(e) => handleGradeChange(student.id, 'finalExam', e.target.value)} /></td>
//                     <td><strong>{finalPercent}%</strong></td>
//                     <td><LetterBadge grade={getLetterGrade(finalPercent)}>{getLetterGrade(finalPercent)}</LetterBadge></td>
//                     <td><DeleteButton onClick={() => deleteStudent(student.id)}><FaTrash /></DeleteButton></td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </Table>
//         </TableWrapper>

//         <Actions>
//           <Button onClick={saveData}><FaSave /> Save All Changes</Button>
//           <Button onClick={exportToCSV}><FaFileExport /> Export CSV</Button>
//         </Actions>
//       </Content>
//     </Container>
//   );
// };

// // Styled Components (enhanced for better UX)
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
//   }
// `;

// const SectionTitle = styled.h2`
//   margin: 30px 0 15px;
//   font-size: 1.6rem;
//   border-bottom: 2px solid rgba(255,255,255,0.3);
//   padding-bottom: 8px;
// `;

// const AddStudentGrid = styled.div`
//   display: grid;
//   grid-template-columns: 2fr repeat(6, 1fr);
//   gap: 10px;
//   margin-bottom: 30px;
//   align-items: end;

//   @media (max-width: 900px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const AddButton = styled.button`
//   background: #28a745;
//   color: white;
//   border: none;
//   padding: 12px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: bold;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;

//   &:hover { background: #218838; }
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
//   width: 60px;
//   padding: 6px;
//   border: none;
//   border-radius: 6px;
//   text-align: center;
//   font-size: 1rem;
// `;

// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 6px 12px;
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
//   padding: 12px 20px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   gap: 8px;

//   &:hover { background: #0056b3; }
// `;

// const DeleteButton = styled.button`
//   background: #dc3545;
//   color: white;
//   border: none;
//   padding: 8px;
//   border-radius: 6px;
//   cursor: pointer;

//   &:hover { background: #c82333; }
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 15px;
//   justify-content: flex-end;
//   margin-top: 30px;

//   @media (max-width: 600px) {
//     flex-direction: column;
//   }
// `;

// export default App;



// import React, { useState, useEffect, useContext } from 'react';
// import styled from 'styled-components';
// import { FaFileExport } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// // Traditional letter grade calculation
// const getLetterGrade = (percentage) => {
//   if (!percentage || percentage === '—') return '—';
//   const p = parseFloat(percentage);
//   if (p >= 90) return 'A';
//   if (p >= 80) return 'B';
//   if (p >= 70) return 'C';
//   if (p >= 60) return 'D';
//   return 'F';
// };

// const TeacherGrading = () => {
//   const { user, isAuthenticated } = useContext(AuthContext);

//   const [classes, setClasses] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState('');
//   const [subjects, setSubjects] = useState([]);
//   const [selectedSubjectId, setSelectedSubjectId] = useState('');
//   const [components, setComponents] = useState([]);
//   const [gradeItems, setGradeItems] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [gradesMap, setGradesMap] = useState({});
//   const [loading, setLoading] = useState(false);

//   // Flexible role check (handles 'teacher', 'Teacher', 'TEACHER')
//   const userRoleLower = user?.role?.toLowerCase();
//   const isTeacher = isAuthenticated && userRoleLower === 'teacher';

//   // Access control with debug info
//   if (!isTeacher) {
//     return (
//       <Container>
//         <Header>
//           <h1>Access Denied</h1>
//           <p>Only teachers can access the grading dashboard.</p>
//           <DebugInfo>
//             <strong>Debug Info:</strong><br />
//             Authenticated: {isAuthenticated ? 'Yes' : 'No'}<br />
//             Role: <code>{user?.role || 'undefined'}</code><br />
//             User ID: {user?.id || 'none'}
//           </DebugInfo>
//         </Header>
//       </Container>
//     );
//   }

//   // Load teacher's classes
//   useEffect(() => {
//     api.get('/classes/teacher')
//       .then(res => {
//         setClasses(res.data);
//         if (res.data.length > 0) {
//           setSelectedClassId(res.data[0].id);
//         }
//       })
//       .catch(err => {
//         console.error('Failed to load classes:', err.response || err);
//         alert('Could not load your classes. Check console for details.');
//       });
//   }, []);

//   // Load subjects for selected class
//   useEffect(() => {
//     if (!selectedClassId) {
//       setSubjects([]);
//       setSelectedSubjectId('');
//       return;
//     }

//     api.get(`/classes/${selectedClassId}/subjects`)
//       .then(res => {
//         setSubjects(res.data);
//         if (res.data.length > 0) {
//           setSelectedSubjectId(res.data[0].id);
//         } else {
//           setSelectedSubjectId('');
//         }
//       })
//       .catch(err => {
//         console.error('Failed to load subjects:', err);
//       });
//   }, [selectedClassId]);

//   // Load grading data when class + subject selected
//   useEffect(() => {
//     if (!selectedClassId || !selectedSubjectId) {
//       setStudents([]);
//       setGradeItems([]);
//       setComponents([]);
//       setGradesMap({});
//       return;
//     }

//     const loadGradingData = async () => {
//       setLoading(true);
//       try {
//         const [studentsRes, itemsRes, compRes, gradesRes] = await Promise.all([
//           api.get(`/class-roster/${selectedClassId}`),
//           api.get(`/grade-items/class/${selectedClassId}/subject/${selectedSubjectId}`),
//           api.get(`/grade-components/${selectedSubjectId}`),
//           api.get(`/grades/teacher/${selectedClassId}/${selectedSubjectId}`),
//         ]);

//         setStudents(studentsRes.data);
//         setGradeItems(itemsRes.data);
//         setComponents(compRes.data);

//         // Build grades map: { studentId: { gradeItemId: score } }
//         const map = {};
//         gradesRes.data.forEach(g => {
//           if (!map[g.student_id]) map[g.student_id] = {};
//           map[g.student_id][g.grade_item_id] = g.score;
//         });
//         setGradesMap(map);
//       } catch (err) {
//         console.error('Error loading grading data:', err.response || err);
//         alert('Failed to load grades. Please try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadGradingData();
//   }, [selectedClassId, selectedSubjectId]);

//   // Save/update individual grade
//   const saveGrade = async (studentId, gradeItemId, score) => {
//     try {
//       await api.post('/grades/grade', {
//         student_id: studentId,
//         grade_item_id: gradeItemId,
//         score: score ? parseFloat(score) : null,
//       });

//       // Optimistic update
//       setGradesMap(prev => ({
//         ...prev,
//         [studentId]: {
//           ...prev[studentId],
//           [gradeItemId]: score ? parseFloat(score) : null,
//         },
//       }));
//     } catch (err) {
//       alert('Failed to save grade. Please try again.');
//       console.error('Save grade error:', err.response || err);
//     }
//   };

//   // Calculate weighted overall percentage
//   const calculateOverall = (studentId) => {
//     const studentGrades = gradesMap[studentId] || {};
//     let totalWeighted = 0;
//     let totalWeight = 0;

//     gradeItems.forEach(item => {
//       const comp = components.find(c => c.id === item.component_id);
//       if (!comp?.weight) return;

//       const score = studentGrades[item.id];
//       if (score !== undefined && score !== null && item.max_points > 0) {
//         const percent = (score / item.max_points) * 100;
//         totalWeighted += percent * comp.weight;
//         totalWeight += comp.weight;
//       }
//     });

//     return totalWeight > 0 ? (totalWeighted / totalWeight).toFixed(1) : '—';
//   };

//   // Export to CSV
//   const exportCSV = () => {
//     const classInfo = classes.find(c => c.id === selectedClassId);
//     const subjectInfo = subjects.find(s => s.id === selectedSubjectId);

//     const className = classInfo?.name || 'Class';
//     const subjectName = subjectInfo?.name || 'Subject';

//     const headers = [
//       'Student Name',
//       ...gradeItems.map(i => `${i.name} (${i.max_points}pts)`),
//       'Overall %',
//       'Letter Grade'
//     ];

//     const rows = students.map(s => {
//       const row = [`${s.first_name} ${s.last_name}`];
//       gradeItems.forEach(item => {
//         row.push(gradesMap[s.id]?.[item.id] ?? '');
//       });
//       const overall = calculateOverall(s.id);
//       row.push(overall, getLetterGrade(overall));
//       return row;
//     });

//     const csvContent = [headers, ...rows].map(r => r.join(',')).join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `${className}_${subjectName}_Grades_${new Date().toISOString().slice(0,10)}.csv`;
//     link.click();
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Teacher Grading Dashboard</h1>
//         <p>Welcome back, {user?.first_name} {user?.last_name}</p>
//       </Header>

//       <Content>
//         {/* Class Selector */}
//         <SelectWrapper>
//           <label>Class:</label>
//           <select value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)}>
//             <option value="">Select a class</option>
//             {classes.map(cls => (
//               <option key={cls.id} value={cls.id}>
//                 {cls.name} ({cls.class_code})
//               </option>
//             ))}
//           </select>
//         </SelectWrapper>

//         {/* Subject Selector */}
//         {selectedClassId && (
//           <SelectWrapper>
//             <label>Subject:</label>
//             <select value={selectedSubjectId} onChange={e => setSelectedSubjectId(e.target.value)}>
//               <option value="">Select a subject</option>
//               {subjects.map(sub => (
//                 <option key={sub.id} value={sub.id}>{sub.name}</option>
//               ))}
//             </select>
//           </SelectWrapper>
//         )}

//         {/* Loading State */}
//         {loading && <Message>Loading grades...</Message>}

//         {/* Main Grading Table */}
//         {!loading && selectedSubjectId && students.length > 0 && (
//           <>
//             <TableWrapper>
//               <Table>
//                 <thead>
//                   <tr>
//                     <th>Student</th>
//                     {gradeItems.map(item => (
//                       <th key={item.id}>
//                         {item.name}
//                         <br />
//                         <small>({item.max_points} pts)</small>
//                       </th>
//                     ))}
//                     <th>Overall %</th>
//                     <th>Letter</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {students.map(student => {
//                     const overall = calculateOverall(student.id);
//                     return (
//                       <tr key={student.id}>
//                         <td><strong>{student.first_name} {student.last_name}</strong></td>
//                         {gradeItems.map(item => (
//                           <td key={item.id}>
//                             <GradeInput
//                               type="number"
//                               min="0"
//                               max={item.max_points}
//                               step="0.01"
//                               value={gradesMap[student.id]?.[item.id] ?? ''}
//                               onChange={e => saveGrade(student.id, item.id, e.target.value)}
//                               placeholder="—"
//                             />
//                           </td>
//                         ))}
//                         <td><strong>{overall}%</strong></td>
//                         <td>
//                           <LetterBadge grade={getLetterGrade(overall)}>
//                             {getLetterGrade(overall)}
//                           </LetterBadge>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </Table>
//             </TableWrapper>

//             <Actions>
//               <Button onClick={exportCSV}>
//                 <FaFileExport /> Export to CSV
//               </Button>
//             </Actions>
//           </>
//         )}

//         {/* Empty States */}
//         {!loading && selectedSubjectId && students.length === 0 && (
//           <Message>No students enrolled in this class.</Message>
//         )}

//         {!loading && selectedClassId && subjects.length === 0 && (
//           <Message>No subjects assigned to this class.</Message>
//         )}

//         {!loading && selectedClassId && !selectedSubjectId && subjects.length > 0 && (
//           <Message>Please select a subject to view grades.</Message>
//         )}
//       </Content>
//     </Container>
//   );
// };

// // ========================= Styled Components =========================
// const Container = styled.div`
//   min-height: 100vh;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//   color: white;
//   padding: 20px;
//   font-family: 'Segoe UI', sans-serif;
// `;

// const Header = styled.header`
//   text-align: center;
//   margin-bottom: 40px;
//   h1 { font-size: 2.8rem; margin: 0; }
//   p { font-size: 1.3rem; opacity: 0.9; margin: 10px 0 0; }
// `;

// const Content = styled.div`
//   max-width: 1400px;
//   margin: 0 auto;
//   background: rgba(255, 255, 255, 0.12);
//   border-radius: 20px;
//   padding: 40px;
//   backdrop-filter: blur(12px);
//   box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
// `;

// const SelectWrapper = styled.div`
//   margin-bottom: 25px;
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   font-size: 1.2rem;

//   select {
//     padding: 14px 18px;
//     border-radius: 12px;
//     border: none;
//     background: white;
//     color: #333;
//     font-size: 1.1rem;
//     min-width: 350px;
//   }
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
//   border-radius: 16px;
//   background: rgba(255,255,255,0.08);
//   margin: 40px 0;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: separate;
//   border-spacing: 0 12px;

//   th {
//     background: rgba(0,0,0,0.4);
//     padding: 18px 14px;
//     text-align: center;
//     font-size: 1rem;
//   }

//   td {
//     background: rgba(255,255,255,0.1);
//     padding: 16px 12px;
//     text-align: center;
//   }

//   tr:hover td {
//     background: rgba(255,255,255,0.2);
//   }
// `;

// const GradeInput = styled.input`
//   width: 90px;
//   padding: 12px;
//   border: none;
//   border-radius: 10px;
//   text-align: center;
//   font-size: 1.1rem;
//   background: rgba(255,255,255,0.95);
//   color: #333;

//   &:focus {
//     outline: 3px solid #4caf50;
//     background: white;
//   }
// `;

// const LetterBadge = styled.span`
//   padding: 12px 24px;
//   border-radius: 50px;
//   font-weight: bold;
//   font-size: 1.2rem;
//   background: ${({ grade }) =>
//     grade === 'A' ? '#28a745' :
//     grade === 'B' ? '#007bff' :
//     grade === 'C' ? '#ffc107' :
//     grade === 'D' ? '#fd7e14' :
//     grade === '—' ? '#6c757d' : '#dc3545'};
// `;

// const Button = styled.button`
//   background: #28a745;
//   color: white;
//   border: none;
//   padding: 16px 32px;
//   border-radius: 12px;
//   cursor: pointer;
//   font-size: 1.2rem;
//   font-weight: bold;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   transition: 0.3s;

//   &:hover { background: #218838; }
// `;

// const Actions = styled.div`
//   display: flex;
//   justify-content: flex-end;
//   margin-top: 30px;
// `;

// const Message = styled.p`
//   text-align: center;
//   font-size: 1.4rem;
//   opacity: 0.9;
//   margin: 80px 0;
// `;

// const DebugInfo = styled.div`
//   margin-top: 30px;
//   padding: 20px;
//   background: rgba(0,0,0,0.3);
//   border-radius: 12px;
//   font-size: 1rem;
//   line-height: 1.6;
// `;

// export default TeacherGrading;


// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import { FaFileExport } from "react-icons/fa";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// /* ===================== UTILITIES ===================== */

// // Letter grade logic
// const getLetterGrade = (percentage) => {
//   if (percentage === "—" || percentage === null) return "—";
//   const p = Number(percentage);
//   if (p >= 90) return "A";
//   if (p >= 80) return "B";
//   if (p >= 70) return "C";
//   if (p >= 60) return "D";
//   return "F";
// };

// /* ===================== COMPONENT ===================== */

// const TeacherGrading = () => {
//   const { user } = useContext(AuthContext);

//   /* ===== AUTH (FIXED) ===== */
//   const role = user?.role?.toLowerCase();
//   const isTeacher = Boolean(user?.id) && role === "teacher";

//   if (!isTeacher) {
//     return (
//       <Container>
//         <Header>
//           <h1>Access Denied</h1>
//           <p>Only teachers can access this dashboard.</p>
//           <DebugInfo>
//             <strong>Debug:</strong><br />
//             User Loaded: {user ? "Yes" : "No"}<br />
//             Role: {user?.role || "—"}<br />
//             ID: {user?.id || "—"}
//           </DebugInfo>
//         </Header>
//       </Container>
//     );
//   }

//   /* ===== STATE ===== */
//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [gradeItems, setGradeItems] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [gradesMap, setGradesMap] = useState({});

//   const [selectedClassId, setSelectedClassId] = useState("");
//   const [selectedSubjectId, setSelectedSubjectId] = useState("");
//   const [loading, setLoading] = useState(false);

//   /* ===================== LOAD CLASSES ===================== */
//   useEffect(() => {
//     api.get("/api/classes/teacher")
//       .then(res => setClasses(res.data))
//       .catch(err => console.error("Classes error:", err));
//   }, []);

//   /* ===================== LOAD SUBJECTS (CLASS-BOUND) ===================== */
//   useEffect(() => {
//     if (!selectedClassId) {
//       setSubjects([]);
//       setSelectedSubjectId("");
//       return;
//     }

//     api.get(`/api/classes/${selectedClassId}/subjects`)
//       .then(res => setSubjects(res.data))
//       .catch(err => console.error("Subjects error:", err));
//   }, [selectedClassId]);

//   /* ===================== LOAD GRADING DATA ===================== */
//   useEffect(() => {
//     if (!selectedClassId || !selectedSubjectId) {
//       setStudents([]);
//       setGradeItems([]);
//       setComponents([]);
//       setGradesMap({});
//       return;
//     }

//     setLoading(true);

//     Promise.all([
//       api.get(`/api/class-roster/${selectedClassId}`),
//       api.get(`/api/grade-items/class/${selectedClassId}/subject/${selectedSubjectId}`),
//       api.get(`/api/grade-components/${selectedSubjectId}`),
//       api.get(`/api/grades/teacher/${selectedClassId}/${selectedSubjectId}`)
//     ])
//       .then(([studentsRes, itemsRes, compsRes, gradesRes]) => {
//         setStudents(studentsRes.data);
//         setGradeItems(itemsRes.data);
//         setComponents(compsRes.data);

//         const map = {};
//         gradesRes.data.forEach(g => {
//           if (!map[g.student_id]) map[g.student_id] = {};
//           map[g.student_id][g.grade_item_id] = g.score;
//         });
//         setGradesMap(map);
//       })
//       .catch(err => console.error("Grading load error:", err))
//       .finally(() => setLoading(false));
//   }, [selectedClassId, selectedSubjectId]);

//   /* ===================== SAVE GRADE ===================== */
//   const saveGrade = async (studentId, itemId, value) => {
//     try {
//       await api.post("/api/grades/grade", {
//         student_id: studentId,
//         grade_item_id: itemId,
//         score: value === "" ? null : Number(value)
//       });

//       setGradesMap(prev => ({
//         ...prev,
//         [studentId]: {
//           ...prev[studentId],
//           [itemId]: value === "" ? null : Number(value)
//         }
//       }));
//     } catch (err) {
//       alert("Failed to save grade");
//     }
//   };

//   /* ===================== OVERALL SCORE ===================== */
//   const calculateOverall = (studentId) => {
//     let total = 0;
//     let weightSum = 0;

//     gradeItems.forEach(item => {
//       const comp = components.find(c => c.id === item.component_id);
//       const score = gradesMap[studentId]?.[item.id];

//       if (!comp || score === null || score === undefined) return;

//       const percent = (score / item.max_points) * 100;
//       total += percent * comp.weight;
//       weightSum += comp.weight;
//     });

//     return weightSum > 0 ? (total / weightSum).toFixed(1) : "—";
//   };

//   /* ===================== EXPORT ===================== */
//   const exportCSV = () => {
//     const headers = [
//       "Student",
//       ...gradeItems.map(i => `${i.name} (${i.max_points})`),
//       "Overall %",
//       "Grade"
//     ];

//     const rows = students.map(s => {
//       const overall = calculateOverall(s.id);
//       return [
//         `${s.first_name} ${s.last_name}`,
//         ...gradeItems.map(i => gradesMap[s.id]?.[i.id] ?? ""),
//         overall,
//         getLetterGrade(overall)
//       ];
//     });

//     const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv" });
//     const link = document.createElement("a");
//     link.href = URL.createObjectURL(blob);
//     link.download = "grades.csv";
//     link.click();
//   };

//   /* ===================== UI ===================== */
//   return (
//     <Container>
//       <Header>
//         <h1>Teacher Grading Dashboard</h1>
//         <p>{user.first_name} {user.last_name}</p>
//       </Header>

//       <Content>
//         <SelectRow>
//           <select value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)}>
//             <option value="">Select Class</option>
//             {classes.map(c => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </select>

//           <select
//             value={selectedSubjectId}
//             disabled={!selectedClassId}
//             onChange={e => setSelectedSubjectId(e.target.value)}
//           >
//             <option value="">Select Subject</option>
//             {subjects.map(s => (
//               <option key={s.id} value={s.id}>{s.name}</option>
//             ))}
//           </select>
//         </SelectRow>

//         {loading && <Message>Loading…</Message>}

//         {!loading && students.length > 0 && (
//           <>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>Student</th>
//                   {gradeItems.map(i => (
//                     <th key={i.id}>{i.name}</th>
//                   ))}
//                   <th>Overall</th>
//                   <th>Grade</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {students.map(s => {
//                   const overall = calculateOverall(s.id);
//                   return (
//                     <tr key={s.id}>
//                       <td>{s.first_name} {s.last_name}</td>
//                       {gradeItems.map(i => (
//                         <td key={i.id}>
//                           <input
//                             type="number"
//                             value={gradesMap[s.id]?.[i.id] ?? ""}
//                             onChange={e => saveGrade(s.id, i.id, e.target.value)}
//                           />
//                         </td>
//                       ))}
//                       <td>{overall}%</td>
//                       <td>
//                         <Badge grade={getLetterGrade(overall)}>
//                           {getLetterGrade(overall)}
//                         </Badge>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </Table>

//             <Actions>
//               <button onClick={exportCSV}>
//                 <FaFileExport /> Export CSV
//               </button>
//             </Actions>
//           </>
//         )}

//         {!loading && selectedSubjectId && students.length === 0 && (
//           <Message>No students enrolled.</Message>
//         )}
//       </Content>
//     </Container>
//   );
// };

// /* ===================== STYLES ===================== */

// const Container = styled.div`
//   min-height: 100vh;
//   background: linear-gradient(135deg, #667eea, #764ba2);
//   color: white;
//   padding: 30px;
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 30px;
// `;

// const Content = styled.div`
//   background: rgba(255,255,255,0.15);
//   padding: 30px;
//   border-radius: 20px;
// `;

// const SelectRow = styled.div`
//   display: flex;
//   gap: 20px;
//   margin-bottom: 30px;

//   select {
//     padding: 14px;
//     font-size: 1rem;
//     border-radius: 10px;
//     border: none;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;

//   th, td {
//     padding: 14px;
//     text-align: center;
//   }

//   input {
//     width: 80px;
//     padding: 8px;
//   }
// `;

// const Badge = styled.span`
//   padding: 8px 18px;
//   border-radius: 20px;
//   background: ${({ grade }) =>
//     grade === "A" ? "#28a745" :
//     grade === "B" ? "#007bff" :
//     grade === "C" ? "#ffc107" :
//     grade === "D" ? "#fd7e14" :
//     "#dc3545"};
// `;

// const Actions = styled.div`
//   display: flex;
//   justify-content: flex-end;
//   margin-top: 20px;

//   button {
//     padding: 14px 24px;
//     border-radius: 12px;
//     border: none;
//     cursor: pointer;
//     font-weight: bold;
//   }
// `;

// const Message = styled.p`
//   text-align: center;
//   margin-top: 50px;
// `;

// const DebugInfo = styled.div`
//   margin-top: 20px;
//   background: rgba(0,0,0,0.3);
//   padding: 15px;
//   border-radius: 10px;
// `;

// export default TeacherGrading;




// import React, { useState, useEffect, useContext } from 'react';
// import styled from 'styled-components';
// import { FaTrash, FaPlus, FaSave, FaFileExport } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// const getLetterGrade = (percentage) => {
//   if (!percentage || percentage === '—') return '—';
//   const p = parseFloat(percentage);
//   if (p >= 90) return 'A';
//   if (p >= 80) return 'B';
//   if (p >= 70) return 'C';
//   if (p >= 60) return 'D';
//   return 'F';
// };

// const TeacherGrading = () => {
//   const { user } = useContext(AuthContext);

//   const role = user?.role?.toLowerCase();
//   const isTeacher = Boolean(user?.id) && role === 'teacher';

//   const [classes, setClasses] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState('');
//   const [subjects, setSubjects] = useState([]);
//   const [selectedSubjectId, setSelectedSubjectId] = useState('');
//   const [students, setStudents] = useState([]);
//   const [gradeItems, setGradeItems] = useState([]);
//   const [components, setComponents] = useState([]);
//   const [gradesMap, setGradesMap] = useState({});
//   const [loading, setLoading] = useState(false);

//   const [newStudentName, setNewStudentName] = useState('');

//   // Access control
//   if (!isTeacher) {
//     return (
//       <Container>
//         <Header>
//           <h1>Access Denied</h1>
//           <p>Only teachers can access this dashboard.</p>
//         </Header>
//       </Container>
//     );
//   }

//   // Load teacher's classes
//   useEffect(() => {
//     api.get('/api/classes/teacher')
//       .then(res => {
//         setClasses(res.data);
//         if (res.data.length > 0) setSelectedClassId(res.data[0].id);
//       })
//       .catch(err => console.error(err));
//   }, []);

//   // Load subjects
//   useEffect(() => {
//     if (!selectedClassId) {
//       setSubjects([]);
//       setSelectedSubjectId('');
//       return;
//     }
//     api.get(`/api/classes/${selectedClassId}/subjects`)
//       .then(res => {
//         setSubjects(res.data);
//         if (res.data.length > 0) setSelectedSubjectId(res.data[0].id);
//       });
//   }, [selectedClassId]);

//   // Load full grading data
//   useEffect(() => {
//     if (!selectedClassId || !selectedSubjectId) {
//       setStudents([]);
//       setGradeItems([]);
//       setComponents([]);
//       setGradesMap({});
//       return;
//     }

//     setLoading(true);
//     Promise.all([
//       api.get(`/api/class-roster/${selectedClassId}`),
//       api.get(`/api/grade-items/class/${selectedClassId}/subject/${selectedSubjectId}`),
//       api.get(`/api/grade-components/${selectedSubjectId}`),
//       api.get(`/api/grades/teacher/${selectedClassId}/${selectedSubjectId}`)
//     ])
//       .then(([stuRes, itemsRes, compRes, gradesRes]) => {
//         setStudents(stuRes.data);
//         setGradeItems(itemsRes.data);
//         setComponents(compRes.data);

//         const map = {};
//         gradesRes.data.forEach(g => {
//           if (!map[g.student_id]) map[g.student_id] = {};
//           map[g.student_id][g.grade_item_id] = g.score;
//         });
//         setGradesMap(map);
//       })
//       .finally(() => setLoading(false));
//   }, [selectedClassId, selectedSubjectId]);

//   // Save grade
//   const saveGrade = async (studentId, itemId, score) => {
//     try {
//       await api.post('/api/grades/grade', {
//         student_id: studentId,
//         grade_item_id: itemId,
//         score: score ? parseFloat(score) : null,
//       });

//       setGradesMap(prev => ({
//         ...prev,
//         [studentId]: { ...prev[studentId], [itemId]: score ? parseFloat(score) : null }
//       }));
//     } catch (err) {
//       alert('Failed to save grade');
//     }
//   };

//   // Add student (simple name only — others default to 0)
//   const addStudent = async () => {
//     if (!newStudentName.trim()) {
//       alert('Please enter a student name');
//       return;
//     }

//     // You'd need a backend endpoint to create student + enroll
//     // For now, just alert (you can implement later)
//     alert('Add student feature requires backend support. Contact admin.');
//     setNewStudentName('');
//   };

//   // Calculate weighted overall
//   const calculateOverall = (studentId) => {
//     let total = 0;
//     let totalWeight = 0;

//     gradeItems.forEach(item => {
//       const comp = components.find(c => c.id === item.component_id);
//       if (!comp?.weight) return;

//       const score = gradesMap[studentId]?.[item.id];
//       if (score !== undefined && score !== null && item.max_points > 0) {
//         const percent = (score / item.max_points) * 100;
//         total += percent * comp.weight;
//         totalWeight += comp.weight;
//       }
//     });

//     return totalWeight > 0 ? (total / totalWeight).toFixed(1) : '—';
//   };

//   // Export CSV
//   const exportToCSV = () => {
//     const className = classes.find(c => c.id === selectedClassId)?.name || 'Class';
//     const subjectName = subjects.find(s => s.id === selectedSubjectId)?.name || 'Subject';

//     const headers = ['Name', ...gradeItems.map(i => i.name), 'Overall %', 'Letter Grade'];
//     const rows = students.map(s => {
//       const overall = calculateOverall(s.id);
//       return [
//         `${s.first_name} ${s.last_name}`,
//         ...gradeItems.map(i => gradesMap[s.id]?.[i.id] ?? ''),
//         overall,
//         getLetterGrade(overall)
//       ];
//     });

//     const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
//     const blob = new Blob([csv], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `${className}_${subjectName}_grades.csv`;
//     a.click();
//   };

//   const currentClass = classes.find(c => c.id === selectedClassId);
//   const currentSubject = subjects.find(s => s.id === selectedSubjectId);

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
//             <option value="">Choose a class</option>
//             {classes.map(cls => (
//               <option key={cls.id} value={cls.id}>
//                 {cls.name} - {cls.class_code}
//               </option>
//             ))}
//           </select>
//         </SelectWrapper>

//         {selectedClassId && (
//           <SelectWrapper>
//             <label>Select Subject:</label>
//             <select value={selectedSubjectId} onChange={e => setSelectedSubjectId(e.target.value)}>
//               <option value="">Choose a subject</option>
//               {subjects.map(sub => (
//                 <option key={sub.id} value={sub.id}>{sub.name}</option>
//               ))}
//             </select>
//           </SelectWrapper>
//         )}

//         {loading && <Message>Loading grades...</Message>}

//         {selectedSubjectId && students.length > 0 && (
//           <>
//             <SectionTitle>
//               {currentSubject?.name} Grades - {currentClass?.name}
//             </SectionTitle>

//             <TableWrapper>
//               <Table>
//                 <thead>
//                   <tr>
//                     <th rowSpan="2">Name</th>
//                     {gradeItems.map(item => {
//                       const comp = components.find(c => c.id === item.component_id);
//                       return (
//                         <th key={item.id}>
//                           {item.name}
//                           <br />
//                           <small>({comp?.weight ? (comp.weight * 100).toFixed(0) : '?'}% • {item.max_points} pts)</small>
//                         </th>
//                       );
//                     })}
//                     <th rowSpan="2">Overall %</th>
//                     <th rowSpan="2">Letter</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {students.map(student => {
//                     const overall = calculateOverall(student.id);
//                     return (
//                       <tr key={student.id}>
//                         <td><strong>{student.first_name} {student.last_name}</strong></td>
//                         {gradeItems.map(item => (
//                           <td key={item.id}>
//                             <GradeInput
//                               type="number"
//                               min="0"
//                               max={item.max_points}
//                               value={gradesMap[student.id]?.[item.id] ?? ''}
//                               onChange={e => saveGrade(student.id, item.id, e.target.value)}
//                               placeholder="—"
//                             />
//                           </td>
//                         ))}
//                         <td><strong>{overall}%</strong></td>
//                         <td>
//                           <LetterBadge grade={getLetterGrade(overall)}>
//                             {getLetterGrade(overall)}
//                           </LetterBadge>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </Table>
//             </TableWrapper>

//             <Actions>
//               <Button onClick={exportToCSV}>
//                 <FaFileExport /> Export CSV
//               </Button>
//             </Actions>
//           </>
//         )}

//         {selectedSubjectId && students.length === 0 && (
//           <Message>No students enrolled in this class.</Message>
//         )}
//       </Content>
//     </Container>
//   );
// };

// // ======================= STYLING (Exact Match to Original) =======================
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

//   @media (max-width: 768px) { padding: 15px; }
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
//     min-width: 250px;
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
//   width: 60px;
//   padding: 6px;
//   border: none;
//   border-radius: 6px;
//   text-align: center;
//   font-size: 1rem;
//   background: rgba(255,255,255,0.9);
//   color: #333;
// `;

// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 6px 12px;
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
//   padding: 12px 20px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   gap: 8px;

//   &:hover { background: #0056b3; }
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 15px;
//   justify-content: flex-end;
//   margin-top: 30px;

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

// export default TeacherGrading;





// import React, { useState, useEffect, useContext } from 'react';
// import styled from 'styled-components';
// import { FaTrash, FaPlus, FaSave, FaFileExport } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";

// const weights = {
//   midterm: 0.20,
//   project: 0.25,
//   classwork: 0.15,
//   homework: 0.15,
//   finalExam: 0.25,
// };

// const calculateFinalGrade = (student) => {
//   const total = 
//     (student.midterm || 0) * weights.midterm +
//     (student.project || 0) * weights.project +
//     (student.classwork || 0) * weights.classwork +
//     (student.homework || 0) * weights.homework +
//     (student.finalExam || 0) * weights.finalExam;
//   return total.toFixed(1);
// };

// const getLetterGrade = (percentage) => {
//   const p = parseFloat(percentage);
//   if (p >= 90) return 'A';
//   if (p >= 80) return 'B';
//   if (p >= 70) return 'C';
//   if (p >= 60) return 'D';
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
//     api.get('/grade-page/teacher-classes')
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
//     api.get(`/grade-page/class/${selectedClassId}/students`)
//       .then(res => setStudents(res.data.students || []))
//       .finally(() => setLoading(false));
//   }, [selectedClassId]);

//   const handleGradeChange = (studentId, field, value) => {
//     const num = value === '' ? 0 : Math.max(0, Math.min(100, parseFloat(value) || 0));
//     setStudents(prev => prev.map(s =>
//       s.id === studentId ? { ...s, [field]: num } : s
//     ));
//   };

//   // const saveAll = () => {
//   //   api.post('/grade-page/save-grades', {
//   //     classId: selectedClassId,
//   //     students
//   //   }).then(() => alert('Grades saved!'))
//   //     .catch(() => alert('Save failed'));
//   // };


// const saveAll = () => {
//   if (!selectedClassId) {
//     alert('Please select a class first');
//     return;
//   }

//   const payload = {
//     classId: selectedClassId,
//     students: students.map(s => ({
//       id: s.id,
//       midterm: s.midterm || 0,
//       project: s.project || 0,
//       classwork: s.classwork || 0,
//       homework: s.homework || 0,
//       finalExam: s.finalExam || 0,
//     }))
//   };

//   api.post('/grade-page/save-grades', payload)
//     .then(() => {
//       alert('All grades saved successfully!');
//     })
//     .catch(err => {
//       console.error('Save error details:', err.response?.data || err);
//       alert('Failed to save grades. Check console for details.');
//     });
// };


//   const exportCSV = () => {
//     const current = classes.find(c => c.id === selectedClassId);
//     const headers = ['Name','Midterm','Project','Classwork','Homework','Final Exam','Overall %','Letter Grade'];
//     const rows = students.map(s => [
//       s.name,
//       s.midterm,
//       s.project,
//       s.classwork,
//       s.homework,
//       s.finalExam,
//       calculateFinalGrade(s),
//       getLetterGrade(calculateFinalGrade(s))
//     ]);
//     const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
//     const blob = new Blob([csv], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `${current?.subject}_${current?.className}_grades.csv`;
//     a.click();
//   };

//   const currentClass = classes.find(c => c.id === selectedClassId);

//   if (!isTeacher) return <Container><Header><h1>Access Denied</h1></Header></Container>;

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
//             <option value="">Choose class</option>
//             {classes.map(cls => (
//               <option key={cls.id} value={cls.id}>
//                 {cls.subject} - {cls.className}
//               </option>
//             ))}
//           </select>
//         </SelectWrapper>

//         {loading && <p>Loading...</p>}

//         {selectedClassId && students.length > 0 && (
//           <>
//             <SectionTitle>
//               {currentClass?.subject} - {currentClass?.className} Grades
//             </SectionTitle>

//             <TableWrapper>
//               <Table>
//                 <thead>
//                   <tr>
//                     <th rowSpan="2">Name</th>
//                     <th>Midterm<br />(20%)</th>
//                     <th>Project<br />(25%)</th>
//                     <th>Classwork<br />(15%)</th>
//                     <th>Homework<br />(15%)</th>
//                     <th>Final Exam<br />(25%)</th>
//                     <th>Overall %</th>
//                     <th>Letter</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {students.map(student => {
//                     const overall = calculateFinalGrade(student);
//                     return (
//                       <tr key={student.id}>
//                         <td><strong>{student.name}</strong></td>
//                         <td><GradeInput type="number" value={student.midterm} onChange={e => handleGradeChange(student.id, 'midterm', e.target.value)} /></td>
//                         <td><GradeInput type="number" value={student.project} onChange={e => handleGradeChange(student.id, 'project', e.target.value)} /></td>
//                         <td><GradeInput type="number" value={student.classwork} onChange={e => handleGradeChange(student.id, 'classwork', e.target.value)} /></td>
//                         <td><GradeInput type="number" value={student.homework} onChange={e => handleGradeChange(student.id, 'homework', e.target.value)} /></td>
//                         <td><GradeInput type="number" value={student.finalExam} onChange={e => handleGradeChange(student.id, 'finalExam', e.target.value)} /></td>
//                         <td><strong>{overall}%</strong></td>
//                         <td><LetterBadge grade={getLetterGrade(overall)}>{getLetterGrade(overall)}</LetterBadge></td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </Table>
//             </TableWrapper>

//             <Actions>
//               <Button onClick={saveAll}><FaSave /> Save All Changes</Button>
//               <Button onClick={exportCSV}><FaFileExport /> Export CSV</Button>
//             </Actions>
//           </>
//         )}
//       </Content>
//     </Container>
//   );
// };

// // === STYLES (exact same as your favorite mock) ===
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
//   th { background: rgba(0,0,0,0.3); padding: 12px 8px; text-align: center; font-size: 0.9rem; }
//   td { padding: 10px 8px; text-align: center; }
//   tr:nth-child(even) { background: rgba(255,255,255,0.05); }
// `;
// const GradeInput = styled.input`
//   width: 60px;
//   padding: 6px;
//   border: none;
//   border-radius: 6px;
//   text-align: center;
//   font-size: 1rem;
// `;
// const LetterBadge = styled.span`
//   display: inline-block;
//   padding: 6px 12px;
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
//   padding: 12px 20px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   &:hover { background: #0056b3; }
// `;
// const Actions = styled.div`
//   display: flex;
//   gap: 15px;
//   justify-content: flex-end;
//   margin-top: 30px;
// `;

// export default TeacherGrading;



import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { FaSave, FaFileExport } from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";

const WEIGHTS = { midterm: 0.20, project: 0.25, classwork: 0.15, homework: 0.15, finalExam: 0.25 };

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

  useEffect(() => {
    api.get('/grade-page/classes')
      .then(res => {
        setClasses(res.data);
        if (res.data.length > 0) setSelectedClassId(res.data[0].id);
      });
  }, []);

  useEffect(() => {
    if (!selectedClassId) {
      setStudents([]);
      return;
    }
    setLoading(true);
    api.get(`/grade-page/class/${selectedClassId}`)
      .then(res => setStudents(res.data.students || []))
      .finally(() => setLoading(false));
  }, [selectedClassId]);

  const handleChange = (id, field, val) => {
    const num = val === '' ? 0 : Math.max(0, Math.min(100, parseFloat(val) || 0));
    setStudents(prev => prev.map(s => s.id === id ? { ...s, [field]: num } : s));
  };

  const saveAll = () => {
    api.post('/grade-page/save', { classId: selectedClassId, students })
      .then(() => alert('Grades saved successfully!'))
      .catch(() => alert('Save failed'));
  };

  const current = classes.find(c => c.id === selectedClassId);

  if (!isTeacher) return <div>Access Denied</div>;

  return (
    <Container>
      <Header>
        <h1>Teacher Grading Dashboard</h1>
        <p>Multi-Component Grading System</p>
      </Header>
      <Content>
        <SelectWrapper>
          <label>Select Class:</label>
          <select value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)}>
            <option value="">Choose...</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.subject} - {c.className}
              </option>
            ))}
          </select>
        </SelectWrapper>

        {loading && <p>Loading...</p>}

        {selectedClassId && students.length > 0 && (
          <>
            <SectionTitle>{current.subject} - {current.className} Grades</SectionTitle>
            <TableWrapper>
              <Table>
                <thead>
                  <tr>
                    <th rowSpan="2">Name</th>
                    <th>Midterm<br/>(20%)</th>
                    <th>Project<br/>(25%)</th>
                    <th>Classwork<br/>(15%)</th>
                    <th>Homework<br/>(15%)</th>
                    <th>Final Exam<br/>(25%)</th>
                    <th rowSpan="2">Overall %</th>
                    <th rowSpan="2">Letter</th>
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
                              onChange={e => handleChange(s.id, comp, e.target.value)}
                            />
                          </td>
                        ))}
                        <td><strong>{overall}%</strong></td>
                        <td><LetterBadge grade={getLetterGrade(overall)}>{getLetterGrade(overall)}</LetterBadge></td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </TableWrapper>
            <Actions>
              <Button onClick={saveAll}><FaSave /> Save All</Button>
              <Button onClick={() => {/* CSV export */}}><FaFileExport /> Export CSV</Button>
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

// Keep your beautiful styles exactly as before...

export default TeacherGrading;