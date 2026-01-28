







// // src/pages/students/StudentDetails.jsx
// import React, { useContext, useEffect, useState } from "react";
// import styled, { ThemeProvider } from "styled-components";
// import api from "../../api/api";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";
// import {
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

// export default function StudentDetails() {
//   const { user, loading, themeName } = useContext(AuthContext); // Use global theme
//   const navigate = useNavigate();

//   const id = window.location.pathname.split("/").pop();

//   const [student, setStudent] = useState(null);
//   const [attendanceStats, setAttendanceStats] = useState([]);
//   const [feeSummary, setFeeSummary] = useState(null);
//   const [recentGrades, setRecentGrades] = useState([]);
//   const [showAssignClass, setShowAssignClass] = useState(false);
//   const [showLinkParent, setShowLinkParent] = useState(false);
//   const [classId, setClassId] = useState("");
//   const [parentId, setParentId] = useState("");
  

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const studentRes = await api.get(`/api/students/${id}`);
//         setStudent(studentRes.data);

//         let attendanceRes = { data: { attendance: [] } };
//         try {
//           attendanceRes = await api.get(`/api/attendance/student/${id}/history`);
//         } catch (err) {
//           if (err.response && err.response.status === 404) console.warn("No attendance found");
//           else console.error(err);
//         }
//         processAttendanceData(attendanceRes.data.attendance || []);

//         const feeRes = await api.get(`/api/fees/student/${id}`);
//         setFeeSummary(feeRes.data.fees?.[0] || null);

//         const gradesRes = await api.get(`/api/grades/report/student/${id}`);
//         setRecentGrades(gradesRes.data.reports?.[0]?.report_json?.grades || []);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     if (id) fetchData();
//   }, [id]);

//   const processAttendanceData = (records) => {
//     const monthly = records.reduce((acc, rec) => {
//       const month = new Date(rec.date).toLocaleString("default", { month: "short" });
//       acc[month] = acc[month] || { Present: 0, Late: 0, Absent: 0 };
//       acc[month][rec.status] = (acc[month][rec.status] || 0) + 1;
//       return acc;
//     }, {});
//     const chartData = Object.keys(monthly).map((month) => ({
//       month,
//       ...monthly[month],
//     }));
//     setAttendanceStats(chartData.slice(-6));
//   };

//   const handleAssignClass = async () => {
//     if (!classId) return alert("Please enter class ID");
//     try {
//       await api.post("/api/attendance/class/add-student", { classId, studentId: id });
//       alert("Student assigned to class!");
//       setShowAssignClass(false);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to assign class");
//     }
//   };

//   const handleLinkParent = async () => {
//     if (!parentId) return alert("Please enter parent ID");
//     try {
//       await api.patch(`/api/students/${id}/link-parent`, { parent_id: parentId });
//       alert("Parent linked successfully!");
//       setShowLinkParent(false);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to link parent");
//     }
//   };

//   if (loading) return <Center>Verifying session...</Center>;
//   if (!user || !["admin", "teacher"].includes(user.role))
//     return <Center>Unauthorized Access</Center>;
//   if (!student) return <Center>Loading student details...</Center>;

//   const pieData = feeSummary
//     ? [
//         { name: "Paid", value: parseFloat(feeSummary.amount_paid || 0) },
//         { name: "Due", value: parseFloat(feeSummary.outstanding_balance || 0) },
//         { name: "Credit", value: parseFloat(feeSummary.credit || 0) },
//       ].filter((d) => d.value > 0)
//     : [];

//   return (
//     <Page>
//       <Container>
        // {/* Header */}
        // <Header>
        //   <ProfileInfo>
        //     <Avatar>
        //       {student.first_name[0]}
        //       {student.last_name[0]}
        //     </Avatar>
        //     <div>
        //       <Name>{student.first_name} {student.last_name}</Name>
        //       <Admission>#{student.admission_no}</Admission>
        //     </div>
        //   </ProfileInfo>
        //   <Actions>
        //     <Button onClick={() => navigate(`/admin/students/edit/${id}`)}>Edit Profile</Button>
        //   </Actions>
        // </Header>

        // {/* Info Grid */}
        // <Grid>
        //   <InfoCard>
        //     <Label>Gender</Label>
        //     <Value>{student.gender}</Value>
        //   </InfoCard>
        //   <InfoCard>
        //     <Label>Date of Birth</Label>
        //     <Value>{new Date(student.dob).toLocaleDateString()}</Value>
        //   </InfoCard>
        //   <InfoCard>
        //     <Label>Status</Label>
        //     <StatusBadge status={student.active ? "active" : "inactive"}>
        //       {student.active ? "Active" : "Inactive"}
        //     </StatusBadge>
        //   </InfoCard>
        // </Grid>

        // {/* Charts */}
        // <SectionTitle>Student Performance Overview</SectionTitle>
        // <ChartsGrid>
        //   <ChartCard>
        //     <ChartTitle>Attendance (Last 6 Months)</ChartTitle>
        //     {attendanceStats.length ? (
        //       <ResponsiveContainer width="100%" height={250}>
        //         <BarChart data={attendanceStats}>
        //           <XAxis dataKey="month" />
        //           <YAxis />
        //           <Tooltip />
        //           <Legend />
        //           <Bar dataKey="Present" fill="#10b981" />
        //           <Bar dataKey="Late" fill="#f59e0b" />
        //           <Bar dataKey="Absent" fill="#ef4444" />
        //         </BarChart>
        //       </ResponsiveContainer>
        //     ) : <Empty>No attendance data</Empty>}
        //   </ChartCard>

        //   <ChartCard>
        //     <ChartTitle>Fee Payment Status</ChartTitle>
        //     {pieData.length ? (
        //       <ResponsiveContainer width="100%" height={250}>
        //         <PieChart>
        //           <Pie
        //             data={pieData}
        //             cx="50%"
        //             cy="50%"
        //             innerRadius={60}
        //             outerRadius={90}
        //             paddingAngle={5}
        //             dataKey="value"
        //           >
        //             {pieData.map((entry, i) => (
        //               <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
        //             ))}
        //           </Pie>
        //           <Tooltip />
        //           <Legend />
        //         </PieChart>
        //       </ResponsiveContainer>
        //     ) : <Empty>No fee records</Empty>}
        //   </ChartCard>
        // </ChartsGrid>

        // {/* Recent Grades */}
        // {recentGrades.length > 0 && (
        //   <>
        //     <SectionTitle>Recent Grades</SectionTitle>
        //     <GradesList>
        //       {recentGrades.slice(0, 5).map((g, i) => (
        //         <GradeItem key={i}>
        //           <div>{g.title}</div>
        //           <GradeBadge grade={g.letter_grade}>{g.letter_grade}</GradeBadge>
        //           <div>{g.percentage.toFixed(1)}%</div>
        //         </GradeItem>
        //       ))}
        //     </GradesList>
        //   </>
        // )}

        // {/* Action Buttons */}
        // <ActionsRow>
        //   <Button primary onClick={() => setShowAssignClass(true)}>Assign to Class</Button>
        //   <Button onClick={() => setShowLinkParent(true)}>Link Parent</Button>
        //   <Button onClick={() => navigate(`/reports/student/${id}`)}>View Full Report</Button>
        // </ActionsRow>
//       </Container>

//       {/* Modals */}
//       {showAssignClass && (
//         <ModalBackdrop onClick={() => setShowAssignClass(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Assign Student to Class</h3>
//             <Input type="text" placeholder="Class ID" value={classId} onChange={(e) => setClassId(e.target.value)} />
//             <ButtonRow>
//               <Button onClick={handleAssignClass}>Assign</Button>
//               <Button onClick={() => setShowAssignClass(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {showLinkParent && (
//         <ModalBackdrop onClick={() => setShowLinkParent(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Link Parent Account</h3>
//             <Input type="text" placeholder="Parent User ID" value={parentId} onChange={(e) => setParentId(e.target.value)} />
//             <ButtonRow>
//               <Button onClick={handleLinkParent}>Link Parent</Button>
//               <Button onClick={() => setShowLinkParent(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }

// /* ================= STYLES ================= */
// const Page = styled.div`min-height: 100vh; padding: 2rem 1rem;`;
// const Container = styled.div`max-width: 1200px; margin: 0 auto;`;
// const Header = styled.div`display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;`;
// const ProfileInfo = styled.div`display: flex; align-items: center; gap: 1rem;`;
// const Avatar = styled.div`width: 70px; height: 70px; border-radius: 50%; background: ${({ theme }) => theme.accent}; color: white; font-size: 1.8rem; font-weight: bold; display: grid; place-items: center;`;
// const Name = styled.h1`margin: 0; font-size: 1.8rem;`;
// const Admission = styled.div`color: ${({ theme }) => theme.muted}; font-size: 1rem;`;
// const Actions = styled.div`display: flex; gap: 1rem; flex-wrap: wrap;`;
// const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;`;
// const InfoCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 12px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
// const Label = styled.div`font-size: 0.9rem; color: ${({ theme }) => theme.muted}; margin-bottom: 0.5rem;`;
// const Value = styled.div`font-size: 1.2rem; font-weight: 600;`;
// const StatusBadge = styled.span`padding: 0.4rem 0.8rem; border-radius: 50px; font-size: 0.85rem; background: ${(props) => (props.status === "active" ? "#dcfce7" : "#fee2e2")}; color: ${(props) => (props.status === "active" ? "#166534" : "#991b1b")};`;
// const SectionTitle = styled.h2`margin: 2rem 0 1rem; font-size: 1.5rem; color: ${({ theme }) => theme.text};`;
// const ChartsGrid = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; @media(max-width:768px){grid-template-columns:1fr;}`;
// const ChartCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 16px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
// const ChartTitle = styled.h3`margin:0 0 1rem; font-size:1.2rem; text-align:center;`;
// const Empty = styled.div`height:250px; display:grid; place-items:center; color:${({theme})=>theme.muted}; font-style:italic;`;
// const GradesList = styled.div`display:flex; flex-direction:column; gap:1rem;`;
// const GradeItem = styled.div`display:flex; justify-content:space-between; align-items:center; background:${({theme})=>theme.card}; padding:1rem; border-radius:10px; border:1px solid ${({theme})=>theme.border};`;
// const GradeBadge = styled.span`padding:0.4rem 0.8rem; border-radius:8px; font-weight:bold; background:${props => props.grade==="A"? "#10b981": props.grade==="B"? "#3b82f6": props.grade==="C"? "#f59e0b":"#ef4444"}; color:white;`;
// const ActionsRow = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin-top:2rem;`;
// const Button = styled.button`padding:0.8rem 1.5rem; border:none; border-radius:10px; cursor:pointer; font-weight:600; background:${props=>props.primary? props.theme.accent:props.theme.card}; color:${props=>props.primary?"white":props.theme.text}; border:1px solid ${props=>props.primary?"transparent":props.theme.border}; transition:all 0.2s; &:hover{opacity:0.9; transform:translateY(-2px);}`;
// const ModalBackdrop = styled.div`position:fixed; top:0; left:0; width:100vw; height:100vh; background: rgba(0,0,0,0.6); display:grid; place-items:center; z-index:1000;`;
// const Modal = styled.div`background:${({theme})=>theme.card}; padding:2rem; border-radius:16px; width:90%; max-width:400px; box-shadow:0 20px 40px rgba(0,0,0,0.3);`;
// const Input = styled.input`width:100%; padding:0.8rem; margin:1rem 0; border-radius:8px; border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bg}; color:${({theme})=>theme.text};`;
// const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:1rem;`;
// const Center = styled.div`min-height:70vh; display:grid; place-items:center; font-size:1.2rem; color:${({theme})=>theme.muted};`;



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



// // src/pages/students/StudentDetails.jsx
// import React, { useContext, useEffect, useState } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";
// import {
//   BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
// } from "recharts";
// import Combobox from "react-combobox"; // You'll need to install: npm install react-combobox

// const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

// export default function StudentDetails() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const id = window.location.pathname.split("/").pop();

//   const [student, setStudent] = useState(null);
//   const [attendanceStats, setAttendanceStats] = useState([]);
//   const [feeSummary, setFeeSummary] = useState(null);
//   const [recentGrades, setRecentGrades] = useState([]);

//   // Modal states
//   const [showAssignClass, setShowAssignClass] = useState(false);
//   const [showLinkParent, setShowLinkParent] = useState(false);

//   // Data for dropdowns
//   const [classes, setClasses] = useState([]);
//   const [parents, setParents] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedParent, setSelectedParent] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const studentRes = await api.get(`/api/students/${id}`);
//         setStudent(studentRes.data);

//         // Fetch attendance, fees, grades (unchanged)
//         let attendanceRes = { data: { attendance: [] } };
//         try {
//           attendanceRes = await api.get(`/api/attendance/student/${id}/history`);
//         } catch (err) {
//           if (err.response?.status !== 404) console.error(err);
//         }
//         processAttendanceData(attendanceRes.data.attendance || []);

//         const feeRes = await api.get(`/api/fees/student/${id}`);
//         setFeeSummary(feeRes.data.fees?.[0] || null);

//         const gradesRes = await api.get(`/api/grades/report/student/${id}`);
//         setRecentGrades(gradesRes.data.reports?.[0]?.report_json?.grades || []);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     if (id) fetchData();
//   }, [id]);

//   // Fetch classes and parents when modals open
//   useEffect(() => {
//     if (showAssignClass && classes.length === 0) {
//       api.get("/api/classes").then(res => setClasses(res.data)).catch(console.error);
//     }
//     if (showLinkParent && parents.length === 0) {
//       api.get("/api/parents").then(res => setParents(res.data)).catch(console.error);
//     }
//   }, [showAssignClass, showLinkParent]);

//   const processAttendanceData = (records) => {
//     const monthly = records.reduce((acc, rec) => {
//       const month = new Date(rec.date).toLocaleString("default", { month: "short" });
//       acc[month] = acc[month] || { Present: 0, Late: 0, Absent: 0 };
//       acc[month][rec.status] = (acc[month][rec.status] || 0) + 1;
//       return acc;
//     }, {});
//     const chartData = Object.keys(monthly).map(month => ({ month, ...monthly[month] }));
//     setAttendanceStats(chartData.slice(-6));
//   };

//   const handleAssignClass = async () => {
//     if (!selectedClass) return alert("Please select a class");
//     try {
//       await api.patch(`/api/students/${id}/assign-class`, { class_id: selectedClass.id });
//       setStudent(prev => ({ ...prev, class_id: selectedClass.id }));
//       alert("Class assigned successfully!");
//       setShowAssignClass(false);
//       setSelectedClass(null);
//     } catch (err) {
//       alert("Failed to assign class");
//     }
//   };

//   const handleLinkParent = async () => {
//     if (!selectedParent) return alert("Please select a parent");
//     try {
//       await api.patch(`/api/students/${id}/link-parent`, { parent_id: selectedParent.id });
//       setStudent(prev => ({ ...prev, parent_id: selectedParent.id }));
//       alert("Parent linked successfully!");
//       setShowLinkParent(false);
//       setSelectedParent(null);
//     } catch (err) {
//       alert("Failed to link parent");
//     }
//   };

//   if (loading) return <Center>Verifying session...</Center>;
//   if (!user || !["admin", "teacher"].includes(user.role)) return <Center>Unauthorized Access</Center>;
//   if (!student) return <Center>Loading student details...</Center>;

//   const pieData = feeSummary
//     ? [
//         { name: "Paid", value: parseFloat(feeSummary.amount_paid || 0) },
//         { name: "Due", value: parseFloat(feeSummary.outstanding_balance || 0) },
//         { name: "Credit", value: parseFloat(feeSummary.credit || 0) },
//       ].filter(d => d.value > 0)
//     : [];

//   const classDisplay = (cls) => `${cls.grade} ${cls.section ? cls.section : ''} ${cls.class_name ? `- ${cls.class_name}` : ''}`.trim();
//   const parentDisplay = (p) => `${p.first_name} ${p.last_name} (${p.email})`;

//   return (
//     <Page>
//       <Container>
//         {/* ... [All your existing JSX for header, info, charts, grades remains unchanged] ... */}

//         {/* Action Buttons */}
//         <ActionsRow>
//           <Button primary onClick={() => setShowAssignClass(true)}>Assign to Class</Button>
//           <Button onClick={() => setShowLinkParent(true)}>Link Parent</Button>
//           <Button onClick={() => navigate(`/reports/student/${id}`)}>View Full Report</Button>
//         </ActionsRow>
//       </Container>

//       {/* Assign Class Modal */}
//       {showAssignClass && (
//         <ModalBackdrop onClick={() => setShowAssignClass(false)}>
//           <Modal onClick={e => e.stopPropagation()}>
//             <h3>Assign Student to Class</h3>
//             <Combobox
//               value={selectedClass}
//               onChange={setSelectedClass}
//               options={classes}
//               optionLabel={classDisplay}
//               placeholder="Search and select a class..."
//               noOptionsMessage={() => "No classes found"}
//               autoFocus
//             />
//             <ButtonRow>
//               <Button onClick={handleAssignClass} disabled={!selectedClass}>Assign</Button>
//               <Button onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Link Parent Modal */}
//       {showLinkParent && (
//         <ModalBackdrop onClick={() => setShowLinkParent(false)}>
//           <Modal onClick={e => e.stopPropagation()}>
//             <h3>Link Parent Account</h3>
//             <Combobox
//               value={selectedParent}
//               onChange={setSelectedParent}
//               options={parents}
//               optionLabel={parentDisplay}
//               placeholder="Search parents by name or email..."
//               noOptionsMessage={() => "No parents found"}
//               autoFocus
//             />
//             <ButtonRow>
//               <Button onClick={handleLinkParent} disabled={!selectedParent}>Link Parent</Button>
//               <Button onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }


// const Page = styled.div`min-height: 100vh; padding: 2rem 1rem;`;
// const Container = styled.div`max-width: 1200px; margin: 0 auto;`;
// const Header = styled.div`display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;`;
// const ProfileInfo = styled.div`display: flex; align-items: center; gap: 1rem;`;
// const Avatar = styled.div`width: 70px; height: 70px; border-radius: 50%; background: ${({ theme }) => theme.accent}; color: white; font-size: 1.8rem; font-weight: bold; display: grid; place-items: center;`;
// const Name = styled.h1`margin: 0; font-size: 1.8rem;`;
// const Admission = styled.div`color: ${({ theme }) => theme.muted}; font-size: 1rem;`;
// const Actions = styled.div`display: flex; gap: 1rem; flex-wrap: wrap;`;
// const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;`;
// const InfoCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 12px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
// const Label = styled.div`font-size: 0.9rem; color: ${({ theme }) => theme.muted}; margin-bottom: 0.5rem;`;
// const Value = styled.div`font-size: 1.2rem; font-weight: 600;`;
// const StatusBadge = styled.span`padding: 0.4rem 0.8rem; border-radius: 50px; font-size: 0.85rem; background: ${(props) => (props.status === "active" ? "#dcfce7" : "#fee2e2")}; color: ${(props) => (props.status === "active" ? "#166534" : "#991b1b")};`;
// const SectionTitle = styled.h2`margin: 2rem 0 1rem; font-size: 1.5rem; color: ${({ theme }) => theme.text};`;
// const ChartsGrid = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; @media(max-width:768px){grid-template-columns:1fr;}`;
// const ChartCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 16px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
// const ChartTitle = styled.h3`margin:0 0 1rem; font-size:1.2rem; text-align:center;`;
// const Empty = styled.div`height:250px; display:grid; place-items:center; color:${({theme})=>theme.muted}; font-style:italic;`;
// const GradesList = styled.div`display:flex; flex-direction:column; gap:1rem;`;
// const GradeItem = styled.div`display:flex; justify-content:space-between; align-items:center; background:${({theme})=>theme.card}; padding:1rem; border-radius:10px; border:1px solid ${({theme})=>theme.border};`;
// const GradeBadge = styled.span`padding:0.4rem 0.8rem; border-radius:8px; font-weight:bold; background:${props => props.grade==="A"? "#10b981": props.grade==="B"? "#3b82f6": props.grade==="C"? "#f59e0b":"#ef4444"}; color:white;`;
// const ActionsRow = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin-top:2rem;`;
// const Button = styled.button`padding:0.8rem 1.5rem; border:none; border-radius:10px; cursor:pointer; font-weight:600; background:${props=>props.primary? props.theme.accent:props.theme.card}; color:${props=>props.primary?"white":props.theme.text}; border:1px solid ${props=>props.primary?"transparent":props.theme.border}; transition:all 0.2s; &:hover{opacity:0.9; transform:translateY(-2px);}`;
// const ModalBackdrop = styled.div`position:fixed; top:0; left:0; width:100vw; height:100vh; background: rgba(0,0,0,0.6); display:grid; place-items:center; z-index:1000;`;
// const Modal = styled.div`background:${({theme})=>theme.card}; padding:2rem; border-radius:16px; width:90%; max-width:400px; box-shadow:0 20px 40px rgba(0,0,0,0.3);`;
// const Input = styled.input`width:100%; padding:0.8rem; margin:1rem 0; border-radius:8px; border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bg}; color:${({theme})=>theme.text};`;
// const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:1rem;`;
// const Center = styled.div`min-height:70vh; display:grid; place-items:center; font-size:1.2rem; color:${({theme})=>theme.muted};`;






/////////////////////////////////////////////////////////////////////////////////////////


// src/pages/students/StudentDetails.jsx
import React, { useContext, useEffect, useState, useRef } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Auth/AuthContext";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

// Custom Searchable Dropdown Component
const SearchableSelect = ({ options, value, onChange, placeholder, displayFn }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  const filtered = options.filter(opt =>
    displayFn(opt).toLowerCase().includes(query.toLowerCase())
  );

  const selectedDisplay = value ? displayFn(value) : "";

  return (
    <DropdownWrapper>
      <DropdownInput
        ref={inputRef}
        type="text"
        value={open ? query : selectedDisplay}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        placeholder={value ? "" : placeholder}
        readOnly={!!value && !open} // Prevent keyboard on mobile when selected
      />
      {open && (
        <DropdownList>
          {filtered.length === 0 ? (
            <DropdownItem disabled>No options found</DropdownItem>
          ) : (
            filtered.map((opt) => (
              <DropdownItem
                key={opt.id}
                onClick={() => {
                  onChange(opt);
                  setQuery("");
                  setOpen(false);
                  inputRef.current?.blur();
                }}
              >
                {displayFn(opt)}
              </DropdownItem>
            ))
          )}
        </DropdownList>
      )}
      {open && <Overlay onClick={() => setOpen(false)} />}
    </DropdownWrapper>
  );
};

export default function StudentDetails() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const id = window.location.pathname.split("/").pop();

  const [student, setStudent] = useState(null);
  const [attendanceStats, setAttendanceStats] = useState([]);
  const [feeSummary, setFeeSummary] = useState(null);
  const [recentGrades, setRecentGrades] = useState([]);

  const [showAssignClass, setShowAssignClass] = useState(false);
  const [showLinkParent, setShowLinkParent] = useState(false);

  const [classes, setClasses] = useState([]);
  const [parents, setParents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedParent, setSelectedParent] = useState(null);

  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingParents, setLoadingParents] = useState(false);

  useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const studentRes = await api.get(`/api/students/${id}`);
//         setStudent(studentRes.data);

//         let attendanceRes = { data: { attendance: [] } };
//         try {
//           attendanceRes = await api.get(`/api/attendance/student/${id}/history`);
//         } catch (err) {
//           if (err.response?.status !== 404) console.error(err);
//         }
//         processAttendanceData(attendanceRes.data.attendance || []);

//         // const feeRes = await api.get(`/api/fees/student/${id}`);
//         // setFeeSummary(feeRes.data.fees?.[0] || null);
//         const feeRes = await api.get(`/api/fees/student/${id}`);
// const feeData = feeRes.data.fees?.[0] || feeRes.data || {}; // Handle wrapped or direct
// setFeeSummary(feeData);

//         const gradesRes = await api.get(`/api/grades/report/student/${id}`);
//         setRecentGrades(gradesRes.data.reports?.[0]?.report_json?.grades || []);
//       } catch (err) {
//         console.error(err);
//       }
//     };

const fetchData = async () => {
  try {
    const studentRes = await api.get(`/api/students/${id}`);
    setStudent(studentRes.data);

    // Attendance
    let attendanceRes = { data: { attendance: [] } };
    try {
      attendanceRes = await api.get(`/api/attendance/student/${id}/history`);
    } catch (err) {
      if (err.response?.status !== 404) console.error(err);
    }
    processAttendanceData(attendanceRes.data.attendance || []);

    // Fees
    // const feeRes = await api.get(`/api/fees/student/${id}`);
    // const feeData = feeRes.data.fees?.[0] || feeRes.data || {};
    // setFeeSummary(feeData);
    // console.log("Student Fee Summary:", feeData); // Debug
    // Fees fetch
const feeRes = await api.get(`/api/fees/student/${id}`);
const fees = feeRes.data.fees || []; // Safe array
setFeeSummary(fees.length > 0 ? fees[0] : null); // Use first fee or null
console.log("Student Fees:", fees); // Debug

    // Grades
    const gradesRes = await api.get(`/api/grades/report/student/${id}`);
    setRecentGrades(gradesRes.data.reports?.[0]?.report_json?.grades || []);
  } catch (err) {
    console.error("Fetch error:", err);
  }
};
    if (id) fetchData();
  }, [id]);

 





const fetchClasses = async () => {
  if (classes.length > 0) return;
  setLoadingClasses(true);
  try {
    const res = await api.get("/api/classes");
    console.log("Classes API response:", res.data);

    let classList = [];
    if (Array.isArray(res.data)) {
      classList = res.data;
    } else if (res.data?.classes) {
      classList = res.data.classes;
    } else if (res.data?.data) {
      classList = res.data.data;
    }

    // Final safety check
    if (!Array.isArray(classList)) {
      console.error("Expected array but got:", classList);
      classList = [];
    }

    setClasses(classList);
  } catch (err) {
    console.error("Failed to fetch classes:", err);
    alert("Could not load classes. Check network/console.");
  } finally {
    setLoadingClasses(false);
  }
};








  const fetchParents = async () => {
    if (parents.length > 0) return;
    setLoadingParents(true);
    try {
      const res = await api.get("/api/parents"); // your endpoint
      setParents(res.data);
    } catch (err) {
      alert("Failed to load parents");
    } finally {
      setLoadingParents(false);
    }
  };

  const processAttendanceData = (records) => {
    const monthly = records.reduce((acc, rec) => {
      const month = new Date(rec.date).toLocaleString("default", { month: "short" });
      acc[month] = acc[month] || { Present: 0, Late: 0, Absent: 0 };
      acc[month][rec.status] = (acc[month][rec.status] || 0) + 1;
      return acc;
    }, {});
    const chartData = Object.keys(monthly).map(month => ({ month, ...monthly[month] }));
    setAttendanceStats(chartData.slice(-6));
  };




const handleAssignClass = async () => {
  if (!selectedClass) {
    alert("Please select a class");
    return;
  }

  console.log("Sending class_id:", selectedClass.id); // ← ADD THIS LOG

  try {
    await api.patch(`/api/students/${id}/assign-class`, {
      class_id: selectedClass.id, // Must be the UUID string
    });

    // Update local student state to reflect change
    setStudent(prev => ({
      ...prev,
      class_id: selectedClass.id,
      // optionally add class name if you want to display it
    }));

    alert("Class assigned successfully!");
    setShowAssignClass(false);
    setSelectedClass(null);
  } catch (err) {
    console.error("Assign class error:", err.response || err);
    alert("Failed to assign class – check console");
  }
};







  const handleLinkParent = async () => {
    if (!selectedParent) return;
    try {
      await api.patch(`/api/students/${id}/link-parent`, { parent_id: selectedParent.id });
      setStudent(prev => ({ ...prev, parent_id: selectedParent.id }));
      alert("Parent linked successfully!");
      setShowLinkParent(false);
      setSelectedParent(null);
    } catch (err) {
      alert("Failed to link parent");
    }
  };

  if (loading) return <Center>Verifying session...</Center>;
  if (!user || !["admin", "teacher"].includes(user.role)) return <Center>Unauthorized Access</Center>;
  if (!student) return <Center>Loading student details...</Center>;

  // const pieData = feeSummary
  //   ? [
  //       { name: "Paid", value: parseFloat(feeSummary.amount_paid || 0) },
  //       { name: "Due", value: parseFloat(feeSummary.outstanding_balance || 0) },
  //       { name: "Credit", value: parseFloat(feeSummary.credit || 0) },
  //     ].filter(d => d.value > 0)
  //   : [];

  const pieData = feeSummary && (feeSummary.total_due > 0 || feeSummary.amount_paid > 0)
  ? [
      { name: "Paid", value: parseFloat(feeSummary.amount_paid || 0) },
      { name: "Due", value: parseFloat(feeSummary.outstanding_balance || 0) },
      { name: "Credit", value: parseFloat(feeSummary.credit || 0) },
    ].filter(d => d.value > 0)
  : [];

  // const classDisplay = (cls) => `${cls.grade || ''} ${cls.section || ''} ${cls.class_name ? `- ${cls.class_name}` : ''}`.trim();
  const classDisplay = (cls) => {
  if (!cls?.name) return "Unnamed Class";
  return cls.name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};
  const parentDisplay = (p) => `${p.first_name} ${p.last_name} (${p.email})`;

  return (
    <Page>
      <Container>
        {/* Your existing header, charts, grades JSX here (unchanged) */}

         {/* Header */}
        <Header>
          <ProfileInfo>
            <Avatar>
              {student.first_name[0]}
              {student.last_name[0]}
            </Avatar>
            <div>
              <Name>{student.first_name} {student.last_name}</Name>
              <Admission>#{student.admission_no}</Admission>
            </div>
          </ProfileInfo>
          <Actions>
            <Button onClick={() => navigate(`/admin/students/edit/${id}`)}>Edit Profile</Button>
          </Actions>
        </Header>

        {/* Info Grid */}
        <Grid>
          <InfoCard>
            <Label>Gender</Label>
            <Value>{student.gender}</Value>
          </InfoCard>
          <InfoCard>
            <Label>Date of Birth</Label>
            <Value>{new Date(student.dob).toLocaleDateString()}</Value>
          </InfoCard>
          <InfoCard>
            <Label>Status</Label>
            <StatusBadge status={student.active ? "active" : "inactive"}>
              {student.active ? "Active" : "Inactive"}
            </StatusBadge>
          </InfoCard>


          {/* NEW: Assigned Class */}
  <InfoCard>
    <Label>Assigned Class</Label>
    <Value>
      {student.class_name ? (
        <strong>{student.class_name}</strong>
      ) : (
        <span style={{ color: "#9ca3af" }}>Not assigned</span>
      )}
    </Value>
  </InfoCard>

  {/* NEW: Linked Parent */}
  <InfoCard>
    <Label>Linked Parent</Label>
    <Value>
      {student.parent_name ? (
        <div>
          <strong>{student.parent_name}</strong>
          <br />
          <small style={{ color: "#6b7280" }}>{student.parent_email}</small>
        </div>
      ) : (
        <span style={{ color: "#9ca3af" }}>Not linked</span>
      )}
    </Value>
  </InfoCard>
  
        </Grid>

        {/* Charts */}
        <SectionTitle>Student Performance Overview</SectionTitle>
        <ChartsGrid>
          <ChartCard>
            <ChartTitle>Attendance (Last 6 Months)</ChartTitle>
            {attendanceStats.length ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={attendanceStats}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Present" fill="#10b981" />
                  <Bar dataKey="Late" fill="#f59e0b" />
                  <Bar dataKey="Absent" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            ) : <Empty>No attendance data</Empty>}
          </ChartCard>

          {/* <ChartCard>
            <ChartTitle>Fee Payment Status</ChartTitle>
            {pieData.length ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : <Empty>No fee records</Empty>}
          </ChartCard> */}
          {/* <ChartCard>
  <ChartTitle>Fee Payment Status</ChartTitle>
  {feeSummary ? (
    pieData.length > 0 ? (
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
          >
            {pieData.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₵${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    ) : (
      <Empty>No fees recorded yet</Empty>
    )
  ) : (
    <Empty>No fee data available</Empty>
  )}
</ChartCard> */}


<ChartCard>
  <ChartTitle>Fee Payment Status</ChartTitle>
  {feeSummary ? (
    pieData.length > 0 ? (
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
          >
            {pieData.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₵${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    ) : (
      <Empty>No fees recorded yet</Empty>
    )
  ) : (
    <Empty>No fee data available</Empty>
  )}
</ChartCard>
        </ChartsGrid>

        {/* Recent Grades */}
        {recentGrades.length > 0 && (
          <>
            <SectionTitle>Recent Grades</SectionTitle>
            <GradesList>
              {recentGrades.slice(0, 5).map((g, i) => (
                <GradeItem key={i}>
                  <div>{g.title}</div>
                  <GradeBadge grade={g.letter_grade}>{g.letter_grade}</GradeBadge>
                  <div>{g.percentage.toFixed(1)}%</div>
                </GradeItem>
              ))}
            </GradesList>
          </>
        )}

        {/* Action Buttons
        <ActionsRow>
          <Button primary onClick={() => setShowAssignClass(true)}>Assign to Class</Button>
          <Button onClick={() => setShowLinkParent(true)}>Link Parent</Button>
          <Button onClick={() => navigate(`/reports/student/${id}`)}>View Full Report</Button>
        </ActionsRow> */}

        <ActionsRow>
          <Button primary onClick={() => { setShowAssignClass(true); fetchClasses(); }}>
            Assign to Class
          </Button>
          <Button onClick={() => { setShowLinkParent(true); fetchParents(); }}>
            Link Parent
          </Button>
          <Button onClick={() => navigate(`/reports/student/${id}`)}>View Full Report</Button>
        </ActionsRow>
      </Container>

      {/* Assign Class Modal */}
      {showAssignClass && (
        <ModalBackdrop onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}>
          <Modal onClick={e => e.stopPropagation()}>
            <h3>Assign Student to Class</h3>
            {loadingClasses ? (
              <Center>Loading classes...</Center>
            ) : (
              <SearchableSelect
                options={classes}
                value={selectedClass}
                onChange={setSelectedClass}
                placeholder="Type to search classes..."
                displayFn={classDisplay}
              />
            )}
            <ButtonRow>
              <Button onClick={handleAssignClass} disabled={!selectedClass || loadingClasses}>
                Assign
              </Button>
              <Button onClick={() => { setShowAssignClass(false); setSelectedClass(null); }}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Link Parent Modal */}
      {showLinkParent && (
        <ModalBackdrop onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}>
          <Modal onClick={e => e.stopPropagation()}>
            <h3>Link Parent Account</h3>
            {loadingParents ? (
              <Center>Loading parents...</Center>
            ) : (
              <SearchableSelect
                options={parents}
                value={selectedParent}
                onChange={setSelectedParent}
                placeholder="Type to search parents by name or email..."
                displayFn={parentDisplay}
              />
            )}
            <ButtonRow>
              <Button onClick={handleLinkParent} disabled={!selectedParent || loadingParents}>
                Link Parent
              </Button>
              <Button onClick={() => { setShowLinkParent(false); setSelectedParent(null); }}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}
    </Page>
  );
}

/* ================= ADDITIONAL STYLES FOR DROPDOWN ================= */
const DropdownWrapper = styled.div`position: relative; margin: 1rem 0;`;
const DropdownInput = styled.input`
  width: 100%;
  padding: 0.8rem;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
`;
const DropdownList = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  margin-top: 4px;
  z-index: 10;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
`;
const DropdownItem = styled.div`
  padding: 0.8rem;
  cursor: pointer;
  &:hover { background: ${({ theme }) => theme.accent}20; }
  &[disabled] { color: ${({ theme }) => theme.muted}; cursor: not-allowed; }
`;
const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: 5;
`;


const Page = styled.div`min-height: 100vh; padding: 2rem 1rem;`;
const Container = styled.div`max-width: 1200px; margin: 0 auto;`;
const Header = styled.div`display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;`;
const ProfileInfo = styled.div`display: flex; align-items: center; gap: 1rem;`;
const Avatar = styled.div`width: 70px; height: 70px; border-radius: 50%; background: ${({ theme }) => theme.accent}; color: white; font-size: 1.8rem; font-weight: bold; display: grid; place-items: center;`;
const Name = styled.h1`margin: 0; font-size: 1.8rem;`;
const Admission = styled.div`color: ${({ theme }) => theme.muted}; font-size: 1rem;`;
const Actions = styled.div`display: flex; gap: 1rem; flex-wrap: wrap;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;`;
const InfoCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 12px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
const Label = styled.div`font-size: 0.9rem; color: ${({ theme }) => theme.muted}; margin-bottom: 0.5rem;`;
const Value = styled.div`font-size: 1.2rem; font-weight: 600;`;
const StatusBadge = styled.span`padding: 0.4rem 0.8rem; border-radius: 50px; font-size: 0.85rem; background: ${(props) => (props.status === "active" ? "#dcfce7" : "#fee2e2")}; color: ${(props) => (props.status === "active" ? "#166534" : "#991b1b")};`;
const SectionTitle = styled.h2`margin: 2rem 0 1rem; font-size: 1.5rem; color: ${({ theme }) => theme.text};`;
const ChartsGrid = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; @media(max-width:768px){grid-template-columns:1fr;}`;
const ChartCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 16px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
const ChartTitle = styled.h3`margin:0 0 1rem; font-size:1.2rem; text-align:center;`;
const Empty = styled.div`height:250px; display:grid; place-items:center; color:${({theme})=>theme.muted}; font-style:italic;`;
const GradesList = styled.div`display:flex; flex-direction:column; gap:1rem;`;
const GradeItem = styled.div`display:flex; justify-content:space-between; align-items:center; background:${({theme})=>theme.card}; padding:1rem; border-radius:10px; border:1px solid ${({theme})=>theme.border};`;
const GradeBadge = styled.span`padding:0.4rem 0.8rem; border-radius:8px; font-weight:bold; background:${props => props.grade==="A"? "#10b981": props.grade==="B"? "#3b82f6": props.grade==="C"? "#f59e0b":"#ef4444"}; color:white;`;
const ActionsRow = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin-top:2rem;`;
const Button = styled.button`padding:0.8rem 1.5rem; border:none; border-radius:10px; cursor:pointer; font-weight:600; background:${props=>props.primary? props.theme.accent:props.theme.card}; color:${props=>props.primary?"white":props.theme.text}; border:1px solid ${props=>props.primary?"transparent":props.theme.border}; transition:all 0.2s; &:hover{opacity:0.9; transform:translateY(-2px);}`;
const ModalBackdrop = styled.div`position:fixed; top:0; left:0; width:100vw; height:100vh; background: rgba(0,0,0,0.6); display:grid; place-items:center; z-index:1000;`;
const Modal = styled.div`background:${({theme})=>theme.card}; padding:2rem; border-radius:16px; width:90%; max-width:400px; box-shadow:0 20px 40px rgba(0,0,0,0.3);`;
const Input = styled.input`width:100%; padding:0.8rem; margin:1rem 0; border-radius:8px; border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bg}; color:${({theme})=>theme.text};`;
const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:1rem;`;
const Center = styled.div`min-height:70vh; display:grid; place-items:center; font-size:1.2rem; color:${({theme})=>theme.muted};`;




/* Keep all your existing styled components (Page, Container, Button, Modal, etc.) */























// // src/pages/students/StudentDetails.jsx
// import React, { useContext, useEffect, useState } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";
// import {
//   FaArrowLeft,
//   FaUsers,
//   FaUserTie,
//   FaSearch,
//   FaTimes,
// } from "react-icons/fa";

// export default function StudentDetails() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const id = window.location.pathname.split("/").pop();

//   const [student, setStudent] = useState(null);
//   const [classes, setClasses] = useState([]);
//   const [parents, setParents] = useState([]);
//   const [showAssignClass, setShowAssignClass] = useState(false);
//   const [showLinkParent, setShowLinkParent] = useState(false);
//   const [classSearch, setClassSearch] = useState("");
//   const [parentSearch, setParentSearch] = useState("");
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedParent, setSelectedParent] = useState(null);
//   const [msg, setMsg] = useState({ text: "", success: false });
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     if (id) {
//       fetchStudent();
//       fetchClasses();
//       fetchParents();
//     }
//   }, [id]);

//   const fetchStudent = async () => {
//     try {
//       const res = await api.get(`/api/students/${id}`);
//       setStudent(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchClasses = async () => {
//     try {
//       const res = await api.get("/api/classes");
//       setClasses(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchParents = async () => {
//     try {
//       const res = await api.get("/api/parents"); // assuming you have this endpoint
//       setParents(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleAssignClass = async () => {
//     if (!selectedClass) return;
//     setBusy(true);
//     try {
//       await api.post(`/api/students/${id}/assign-class`, { class_id: selectedClass.id });
//       setMsg({ text: "Class assigned successfully!", success: true });
//       fetchStudent();
//       setTimeout(() => {
//         setShowAssignClass(false);
//         setMsg({ text: "", success: false });
//         setSelectedClass(null);
//         setClassSearch("");
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to assign class", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleLinkParent = async () => {
//     if (!selectedParent) return;
//     setBusy(true);
//     try {
//       await api.post(`/api/students/${id}/link-parent`, { parent_id: selectedParent.id });
//       setMsg({ text: "Parent linked successfully!", success: true });
//       fetchStudent();
//       setTimeout(() => {
//         setShowLinkParent(false);
//         setMsg({ text: "", success: false });
//         setSelectedParent(null);
//         setParentSearch("");
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to link parent", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const filteredClasses = classes.filter(c =>
//     c.name.toLowerCase().includes(classSearch.toLowerCase()) ||
//     c.class_code.toLowerCase().includes(classSearch.toLowerCase())
//   );

//   const filteredParents = parents.filter(p =>
//     `${p.first_name} ${p.last_name}`.toLowerCase().includes(parentSearch.toLowerCase()) ||
//     p.email.toLowerCase().includes(parentSearch.toLowerCase())
//   );

//   if (loading || !student) return <Center>Loading...</Center>;
//   if (!user || !["admin", "teacher"].includes(user.role)) return <Center>Unauthorized</Center>;

//   return (
//     <Page>
//       <Container>
//         {/* Student Header */}
//         <Header>
//           <ProfileInfo>
//             <Avatar>
//               {student.first_name[0]}{student.last_name[0]}
//             </Avatar>
//             <div>
//               <Name>{student.first_name} {student.last_name}</Name>
//               <Admission>#{student.admission_no}</Admission>
//             </div>
//           </ProfileInfo>
//         </Header>

//         {/* Info */}
//         <Grid>
//           <InfoCard>
//             <Label>Gender</Label>
//             <Value>{student.gender || "—"}</Value>
//           </InfoCard>
//           <InfoCard>
//             <Label>Date of Birth</Label>
//             <Value>{student.dob ? new Date(student.dob).toLocaleDateString() : "—"}</Value>
//           </InfoCard>
//         </Grid>

//         {/* Action Buttons */}
//         <ActionsRow>
//           {user.role === "admin" && (
//             <>
//               <Button primary onClick={() => setShowAssignClass(true)}>
//                 Assign to Class
//               </Button>
//               <Button primary onClick={() => setShowLinkParent(true)}>
//                 Link Parent
//               </Button>
//             </>
//           )}
//         </ActionsRow>

//         {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//       </Container>

//       {/* Assign Class Modal */}
//       {showAssignClass && (
//         <ModalBackdrop onClick={() => !busy && setShowAssignClass(false)}>
//           <Modal onClick={e => e.stopPropagation()}>
//             <CloseBtn onClick={() => !busy && setShowAssignClass(false)}>
//               <FaTimes />
//             </CloseBtn>
//             <h3>Assign Class</h3>
//             <SearchWrapper>
//               <FaSearch />
//               <SearchInput
//                 type="text"
//                 placeholder="Search class name or code..."
//                 value={classSearch}
//                 onChange={e => setClassSearch(e.target.value)}
//               />
//             </SearchWrapper>
//             <DropdownList>
//               {filteredClasses.length === 0 ? (
//                 <EmptyItem>No classes found</EmptyItem>
//               ) : (
//                 filteredClasses.map(cls => (
//                   <DropdownItem
//                     key={cls.id}
//                     selected={selectedClass?.id === cls.id}
//                     onClick={() => setSelectedClass(cls)}
//                   >
//                     <strong>{cls.name}</strong> ({cls.class_code})
//                     <small>{cls.grade_level}</small>
//                   </DropdownItem>
//                 ))
//               )}
//             </DropdownList>
//             <ButtonRow>
//               <SubmitBtn onClick={handleAssignClass} disabled={busy || !selectedClass}>
//                 {busy ? "Assigning..." : "Assign Class"}
//               </SubmitBtn>
//               <Button onClick={() => setShowAssignClass(false)} disabled={busy}>
//                 Cancel
//               </Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Link Parent Modal */}
//       {showLinkParent && (
//         <ModalBackdrop onClick={() => !busy && setShowLinkParent(false)}>
//           <Modal onClick={e => e.stopPropagation()}>
//             <CloseBtn onClick={() => !busy && setShowLinkParent(false)}>
//               <FaTimes />
//             </CloseBtn>
//             <h3>Link Parent</h3>
//             <SearchWrapper>
//               <FaSearch />
//               <SearchInput
//                 type="text"
//                 placeholder="Search parent by name or email..."
//                 value={parentSearch}
//                 onChange={e => setParentSearch(e.target.value)}
//               />
//             </SearchWrapper>
//             <DropdownList>
//               {filteredParents.length === 0 ? (
//                 <EmptyItem>No parents found</EmptyItem>
//               ) : (
//                 filteredParents.map(parent => (
//                   <DropdownItem
//                     key={parent.id}
//                     selected={selectedParent?.id === parent.id}
//                     onClick={() => setSelectedParent(parent)}
//                   >
//                     <strong>{parent.first_name} {parent.last_name}</strong>
//                     <small>{parent.email}</small>
//                     {parent.phone && <small> • {parent.phone}</small>}
//                   </DropdownItem>
//                 ))
//               )}
//             </DropdownList>
//             <ButtonRow>
//               <SubmitBtn onClick={handleLinkParent} disabled={busy || !selectedParent}>
//                 {busy ? "Linking..." : "Link Parent"}
//               </SubmitBtn>
//               <Button onClick={() => setShowLinkParent(false)} disabled={busy}>
//                 Cancel
//               </Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }

// /* ================= STYLES ================= */
// const Page = styled.div`min-height: 100vh; padding: 2rem 1rem;`;
// const Container = styled.div`max-width: 1000px; margin: 0 auto;`;
// const Header = styled.div`display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;`;
// const ProfileInfo = styled.div`display: flex; align-items: center; gap: 1.5rem;`;
// const Avatar = styled.div`width: 80px; height: 80px; border-radius: 50%; background: ${({ theme }) => theme.accent}; color: white; font-size: 2rem; font-weight: bold; display: grid; place-items: center;`;
// const Name = styled.h1`margin: 0; font-size: 2rem;`;
// const Admission = styled.div`color: ${({ theme }) => theme.muted}; font-size: 1.1rem;`;
// const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;`;
// const InfoCard = styled.div`background: ${({ theme }) => theme.card}; padding: 1.5rem; border-radius: 12px; box-shadow: ${({ theme }) => theme.shadow}; border: 1px solid ${({ theme }) => theme.border};`;
// const Label = styled.div`font-size: 0.9rem; color: ${({ theme }) => theme.muted}; margin-bottom: 0.5rem;`;
// const Value = styled.div`font-size: 1.3rem; font-weight: 600;`;
// const ActionsRow = styled.div`display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2rem;`;
// const Button = styled.button`padding: 0.9rem 1.6rem; border: none; border-radius: 12px; cursor: pointer; font-weight: 600; background: ${props => props.primary ? props.theme.accent : "#f3f4f6"}; color: ${props => props.primary ? "white" : props.theme.text}; transition: all 0.2s; &:hover { opacity: 0.9; transform: translateY(-2px); }`;
// const Alert = styled.div`padding: 1rem; border-radius: 12px; margin: 1rem 0; text-align: center; background: ${props => props.success ? "#dcfce7" : "#fee2e2"}; color: ${props => props.success ? "#166534" : "#b91c1c"}; border: 1px solid ${props => props.success ? "#86efac" : "#fca5a5"};`;
// const Center = styled.div`min-height: 70vh; display: grid; place-items: center; font-size: 1.2rem; color: ${({ theme }) => theme.muted};`;

// // Modal Styles
// const ModalBackdrop = styled.div`position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); display: grid; place-items: center; z-index: 1000;`;
// const Modal = styled.div`background: ${({ theme }) => theme.card}; border-radius: 20px; padding: 2rem; width: 90%; max-width: 500px; max-height: 80vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3); position: relative;`;
// const CloseBtn = styled.button`position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; color: ${({ theme }) => theme.muted}; cursor: pointer;`;
// const SearchWrapper = styled.div`position: relative; margin: 1rem 0;`;
// const SearchInput = styled.input`width: 100%; padding: 1rem 1rem 1rem 2.5rem; border-radius: 12px; border: 1px solid ${({ theme }) => theme.border}; background: ${({ theme }) => theme.input || theme.bg}; color: ${({ theme }) => theme.text}; font-size: 1rem;`;
// const FaSearchStyled = styled(FaSearch)`position: absolute; left: 0.9rem; top: 50%; transform: translateY(-50%); color: ${({ theme }) => theme.muted};`;
// const DropdownList = styled.div`max-height: 300px; overflow-y: auto; border: 1px solid ${({ theme }) => theme.border}; border-radius: 12px; margin: 0.5rem 0;`;
// const DropdownItem = styled.div`padding: 1rem; cursor: pointer; background: ${props => props.selected ? props.theme.accent + "22" : "transparent"}; border-bottom: 1px solid ${({ theme }) => theme.border}33; &:last-child { border-bottom: none; } &:hover { background: ${({ theme }) => theme.accent}22; }`;
// const EmptyItem = styled.div`padding: 1.5rem; text-align: center; color: ${({ theme }) => theme.muted}; font-style: italic;`;
// const ButtonRow = styled.div`display: flex; gap: 1rem; margin-top: 1.5rem;`;
// const SubmitBtn = styled.button`flex: 1; padding: 1rem; background: ${({ theme }) => theme.accent}; color: white; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; &:disabled { opacity: 0.6; cursor: not-allowed; }`;