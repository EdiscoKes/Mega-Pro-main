// import React from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaUsers, FaChartLine } from 'react-icons/fa';
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---

// const DashboardContainer = styled.div`
//   /* Standard padding and layout container */
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 {
//     display: flex;
//     align-items: center;
//     gap: 10px;
//   }
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const ChartSection = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 20px;
//   margin-bottom: 30px;
  
//   @media (max-width: 992px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const QuickActionCard = styled.div`
//   background: ${({ theme }) => theme.cardBackground};
//   padding: 20px;
//   border-radius: 8px;
//   box-shadow: ${({ theme }) => theme.boxShadow};
  
//   h3 {
//     color: ${({ theme }) => theme.primary};
//   }
  
//   ul {
//     list-style: none;
//     padding: 0;
//     li {
//       margin-bottom: 10px;
//       display: flex;
//       justify-content: space-between;
//       align-items: center;
      
//       button {
//         padding: 5px 10px;
//         font-size: 0.9em;
//       }
//     }
//   }
// `;

// // --- Component ---

// const TeacherDashboard = () => {
//   // Mock Teacher Data - Assume the teacher is managing 8th Grade Math and Science
//   const teacherName = "Ms. Eleanor Vance";
  
//   const stats = [
//     { title: 'Classes Assigned', value: '4', icon: FaGraduationCap, color: '#007BFF' },
//     { title: 'Total Students', value: '120', icon: FaUsers, color: '#28A745' },
//     { title: 'Pending Grading Tasks', value: '15', icon: FaClipboardList, color: '#DC3545' },
//     { title: 'Avg. Class Attendance', value: '94.1%', icon: FaChartLine, color: '#FFC107' },
//   ];
  
//   const pendingTasks = [
//     { name: 'Grade 8 Math Quiz 3', link: '/teacher/grades' },
//     { name: 'Grade 8 Science Project Review', link: '/teacher/grades' },
//     { name: 'Mark Attendance for Today', link: '/teacher/attendance' },
//   ];
  
//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome, {teacherName}! 🍎</h1>
//         <h2>Your Academic Overview</h2>
//       </HeaderSection>
      
//       {/* 1. Key Statistics Cards */}
//       <DashboardGrid>
//         {stats.map((stat, index) => (
//           <StatCard 
//             key={index}
//             title={stat.title}
//             value={stat.value}
//             icon={stat.icon}
//             iconColor={stat.color}
//           />
//         ))}
//       </DashboardGrid>
      
//       <hr />

//       {/* 2. Quick Actions / Pending Tasks */}
//       <DashboardGrid>
//         <QuickActionCard>
//           <h3>⏰ Pending Tasks</h3>
//           <ul>
//             {pendingTasks.map((task, index) => (
//               <li key={index}>
//                 <span>{task.name}</span>
//                 <button onClick={() => alert(`Navigating to ${task.name}`)}>
//                   Go
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </QuickActionCard>
        
//         <QuickActionCard>
//           <h3>📢 Official School Notices</h3>
//           <p style={{ color: '#007BFF' }}>**New Timetable:** Staff meeting scheduled for Tuesday, 10 AM. Check "Notifications".</p>
//           <p style={{ marginTop: '10px' }}>*Deadline Alert:* Submit semester reports by November 15th.</p>
//         </QuickActionCard>
//       </DashboardGrid>
      
//       <hr />

//       {/* 3. Performance and Trend Charts */}
//       <h2>Class Performance Insights</h2>
//       <ChartSection>
//         <ChartsPlaceholder title="Student Performance Distribution (Grade 8 Math)" />
//         <ChartsPlaceholder title="Class Attendance Rate vs. School Average" />
//       </ChartSection>
      
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;






// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---
// const DashboardContainer = styled.div`
//   padding: 20px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 {
//     font-size: 2.2rem;
//     display: flex;
//     align-items: center;
//     gap: 12px;
//   }
//   h2 {
//     color: #555;
//     margin-top: 8px;
//   }
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const Section = styled.div`
//   background: ${({ theme }) => theme.cardBackground || '#fff'};
//   padding: 20px;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//   margin-bottom: 20px;
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 10px 0 0;
  
//   li {
//     padding: 10px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child {
//       border-bottom: none;
//     }
//   }
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 15px;
//   h4 {
//     margin: 0 0 8px 0;
//     color: ${({ theme }) => theme.primary || '#007BFF'};
//   }
//   ul {
//     margin: 0;
//     padding-left: 20px;
//     li {
//       font-size: 0.95rem;
//       color: #444;
//     }
//   }
// `;

// // --- Component ---
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext); // assuming you have user info here
//   const [teacherData, setTeacherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeacherData = async () => {
//       try {
//         const response = await api.get("/api/teachers/me");
//         setTeacherData(response.data);
//       } catch (err) {
//         console.error("Failed to load teacher data:", err);
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTeacherData();
//   }, []);

//   if (loading) return <p>Loading your dashboard...</p>;
//   if (error) return <p>{error}</p>;
//   if (!teacherData) return <p>No data available.</p>;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(
//     teacherData.subjects_taught?.map(s => s.subject_name)
//   )]?.length || 0;

//   // Group subjects with classes for neat display
//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) {
//       acc[item.subject_name] = [];
//     }
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! </h1>
//         <h2>Your Teaching Overview</h2>
//       </HeaderSection>

//       {/* Key Statistics */}
//       <DashboardGrid>
//         <StatCard
//           title="Homeroom Classes"
//           value={homeroomCount}
//           icon={FaGraduationCap}
//           iconColor="#007BFF"
//         />
//         <StatCard
//           title="Subjects Taught"
//           value={uniqueSubjects}
//           icon={FaChalkboardTeacher}
//           iconColor="#28A745"
//         />
//         <StatCard
//           title="Pending Grading Tasks"
//           value="15" // TODO: make this real later
//           icon={FaClipboardList}
//           iconColor="#DC3545"
//         />
//       </DashboardGrid>

//       <hr />

//       {/* Classes & Subjects Details */}
//       <DashboardGrid>
//         <Section>
//           <h3>Homeroom Classes ({homeroomCount})</h3>
//           {homeroomCount === 0 ? (
//             <p>No homeroom classes assigned.</p>
//           ) : (
//             <List>
//               {teacherData.homeroom_classes.map(cls => (
//                 <li key={cls.id}>
//                   <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
//                 </li>
//               ))}
//             </List>
//           )}
//         </Section>

//         <Section>
//           <h3>Subjects You Teach ({uniqueSubjects})</h3>
//           {uniqueSubjects === 0 ? (
//             <p>No subjects assigned yet.</p>
//           ) : (
//             <div>
//               {Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                 <SubjectGroup key={subjectName}>
//                   <h4>{subjectName}</h4>
//                   <ul>
//                     {classes.map((className, i) => (
//                       <li key={i}>→ {className}</li>
//                     ))}
//                   </ul>
//                 </SubjectGroup>
//               ))}
//             </div>
//           )}
//         </Section>
//       </DashboardGrid>

//       <hr />

//       {/* Keep existing sections */}
//       <h2>Class Performance Insights</h2>
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
//         <ChartsPlaceholder title="Student Performance Trends" />
//         <ChartsPlaceholder title="Attendance Overview" />
//       </div>
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;





// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---
// const DashboardContainer = styled.div`
//   padding: 20px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 {
//     font-size: 2.2rem;
//     display: flex;
//     align-items: center;
//     gap: 12px;
//   }
//   h2 {
//     color: #555;
//     margin-top: 8px;
//   }
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const Section = styled.div`
//   background: ${({ theme }) => theme.cardBackground || '#fff'};
//   padding: 20px;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 10px 0 0;
  
//   li {
//     padding: 10px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child {
//       border-bottom: none;
//     }
//   }
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 15px;
//   h4 {
//     margin: 0 0 8px 0;
//     color: ${({ theme }) => theme.primary || '#007BFF'};
//   }
//   ul {
//     margin: 0;
//     padding-left: 20px;
//     li {
//       font-size: 0.95rem;
//       color: #444;
//     }
//   }
// `;

// const QuickActionCard = styled(Section)`
//   h3 {
//     margin-top: 0;
//     color: ${({ theme }) => theme.primary || '#007BFF'};
//   }
//   ul {
//     list-style: none;
//     padding: 0;
//     margin: 15px 0 0;
//   }
//   li {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     padding: 12px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child {
//       border-bottom: none;
//     }
//   }
//   button {
//     background: ${({ theme }) => theme.primary || '#007BFF'};
//     color: white;
//     border: none;
//     padding: 6px 12px;
//     border-radius: 6px;
//     cursor: pointer;
//     font-size: 0.9rem;
//     &:hover {
//       opacity: 0.9;
//     }
//   }
//   p {
//     margin: 10px 0;
//     line-height: 1.5;
//   }
// `;

// // --- Component ---
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [teacherData, setTeacherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeacherData = async () => {
//       try {
//         const response = await api.get("/api/teachers/me");
//         setTeacherData(response.data);
//       } catch (err) {
//         console.error("Failed to load teacher data:", err);
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTeacherData();
//   }, []);

//   if (loading) return <p>Loading your dashboard...</p>;
//   if (error) return <p>{error}</p>;
//   if (!teacherData) return <p>No data available.</p>;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(
//     teacherData.subjects_taught?.map(s => s.subject_name)
//   )]?.length || 0;

//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   const pendingTasks = [
//     { name: 'Grade 8 Math Quiz 3', link: '/teacher/grades' },
//     { name: 'Grade 8 Science Project Review', link: '/teacher/grades' },
//     { name: 'Mark Attendance for Today', link: '/teacher/attendance' },
//   ];

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! 🍎</h1>
//         <h2>Your Teaching Overview</h2>
//       </HeaderSection>

//       {/* Key Statistics */}
//       <DashboardGrid>
//         <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
//         <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
//         <StatCard title="Pending Grading Tasks" value="15" icon={FaClipboardList} iconColor="#DC3545" /> {/* TODO: make real */}
//       </DashboardGrid>

//       <hr />

//       {/* Classes & Subjects Details */}
//       <DashboardGrid>
//         <Section>
//           <h3>Homeroom Classes ({homeroomCount})</h3>
//           {homeroomCount === 0 ? (
//             <p>No homeroom classes assigned.</p>
//           ) : (
//             <List>
//               {teacherData.homeroom_classes.map(cls => (
//                 <li key={cls.id}>
//                   <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
//                 </li>
//               ))}
//             </List>
//           )}
//         </Section>

//         <Section>
//           <h3>Subjects You Teach ({uniqueSubjects})</h3>
//           {uniqueSubjects === 0 ? (
//             <p>No subjects assigned yet.</p>
//           ) : (
//             <div>
//               {Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                 <SubjectGroup key={subjectName}>
//                   <h4>{subjectName}</h4>
//                   <ul>
//                     {classes.map((className, i) => (
//                       <li key={i}>→ {className}</li>
//                     ))}
//                   </ul>
//                 </SubjectGroup>
//               ))}
//             </div>
//           )}
//         </Section>
//       </DashboardGrid>

//       <hr />

//       {/* Pending Tasks & Notices */}
//       <DashboardGrid>
//         <QuickActionCard>
//           <h3>⏰ Pending Tasks</h3>
//           <ul>
//             {pendingTasks.map((task, index) => (
//               <li key={index}>
//                 <span>{task.name}</span>
//                 <button onClick={() => window.location.href = task.link}>
//                   Go
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </QuickActionCard>

//         <QuickActionCard>
//           <h3>📢 Official School Notices</h3>
//           <p><strong>New Timetable:</strong> Staff meeting scheduled for Tuesday, 10 AM. Check "Notifications".</p>
//           <p style={{ marginTop: '10px', color: '#888' }}>
//             <em>*Note: The previous semester report deadline (November 15th) has passed.</em>
//           </p>
//         </QuickActionCard>
//       </DashboardGrid>

//       <hr />

//       {/* Charts */}
//       <h2>Class Performance Insights</h2>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
//         <ChartsPlaceholder title="Student Performance Trends" />
//         <ChartsPlaceholder title="Attendance Overview" />
//       </div>
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;



// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---
// const DashboardContainer = styled.div`
//   padding: 20px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 {
//     font-size: 2.2rem;
//     display: flex;
//     align-items: center;
//     gap: 12px;
//   }
//   h2 {
//     color: #555;
//     margin-top: 8px;
//   }
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const Section = styled.div`
//   background: ${({ theme }) => theme.cardBackground || '#fff'};
//   padding: 20px;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// `;

// const NoticeCard = styled(Section)`
//   background: linear-gradient(135deg, #fff8e1, #fff3e0);
//   border-left: 5px solid #ffc107;
//   h3 {
//     display: flex;
//     align-items: center;
//     gap: 10px;
//     color: #d97706;
//     margin-top: 0;
//   }
//   ul {
//     margin: 15px 0 0;
//     padding-left: 20px;
//   }
//   li {
//     margin-bottom: 8px;
//   }
//   strong {
//     color: #b45309;
//   }
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 10px 0 0;
  
//   li {
//     padding: 10px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child {
//       border-bottom: none;
//     }
//   }
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 15px;
//   h4 {
//     margin: 0 0 8px 0;
//     color: ${({ theme }) => theme.primary || '#007BFF'};
//   }
//   ul {
//     margin: 0;
//     padding-left: 20px;
//     li {
//       font-size: 0.95rem;
//       color: #444;
//     }
//   }
// `;

// const QuickActionCard = styled(Section)`
//   h3 {
//     margin-top: 0;
//     color: ${({ theme }) => theme.primary || '#007BFF'};
//   }
//   ul {
//     list-style: none;
//     padding: 0;
//     margin: 15px 0 0;
//   }
//   li {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     padding: 12px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child {
//       border-bottom: none;
//     }
//   }
//   button {
//     background: ${({ theme }) => theme.primary || '#007BFF'};
//     color: white;
//     border: none;
//     padding: 6px 12px;
//     border-radius: 6px;
//     cursor: pointer;
//     font-size: 0.9rem;
//     &:hover {
//       opacity: 0.9;
//     }
//   }
// `;

// // --- Component ---
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [teacherData, setTeacherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeacherData = async () => {
//       try {
//         const response = await api.get("/teachers/me");
//         setTeacherData(response.data);
//       } catch (err) {
//         console.error("Failed to load teacher data:", err);
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTeacherData();
//   }, []);

//   if (loading) return <p>Loading your dashboard...</p>;
//   if (error) return <p>{error}</p>;
//   if (!teacherData) return <p>No data available.</p>;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(
//     teacherData.subjects_taught?.map(s => s.subject_name)
//   )]?.length || 0;

//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   const pendingTasks = [
//     { name: 'Grade 8 Math Quiz 3', link: '/teacher/grades' },
//     { name: 'Grade 8 Science Project Review', link: '/teacher/grades' },
//     { name: 'Mark Attendance for Today', link: '/teacher/attendance' },
//   ];

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! 🍎</h1>
//         <h2>Your Teaching Overview – January 03, 2026</h2>
//       </HeaderSection>

//       {/* Key Statistics */}
//       <DashboardGrid>
//         <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
//         <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
//         <StatCard title="Pending Grading Tasks" value="15" icon={FaClipboardList} iconColor="#DC3545" /> {/* TODO: make real */}
//       </DashboardGrid>

//       {/* Prominent Official School Notices */}
//       <NoticeCard>
//         <h3><FaBullhorn /> Official School Notices</h3>
//         <ul>
//           <li><strong>Classes Resume:</strong> Most districts return from winter break on <strong>Monday, January 5, 2026</strong>. Prepare your lesson plans!</li>
//           <li><strong>Staff Professional Development:</strong> Check your district calendar – many have PD days January 2–5.</li>
//           <li><strong>Upcoming Holiday:</strong> No school on <strong>Monday, January 19, 2026</strong> (Martin Luther King Jr. Day).</li>
//           <li><strong>New Timetable Update:</strong> Staff meeting scheduled – check "Notifications" for your school's exact date and time.</li>
//         </ul>
//       </NoticeCard>

//       <hr />

//       {/* Classes & Subjects Details */}
//       <DashboardGrid>
//         <Section>
//           <h3>Homeroom Classes ({homeroomCount})</h3>
//           {homeroomCount === 0 ? (
//             <p>No homeroom classes assigned.</p>
//           ) : (
//             <List>
//               {teacherData.homeroom_classes.map(cls => (
//                 <li key={cls.id}>
//                   <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
//                 </li>
//               ))}
//             </List>
//           )}
//         </Section>

//         <Section>
//           <h3>Subjects You Teach ({uniqueSubjects})</h3>
//           {uniqueSubjects === 0 ? (
//             <p>No subjects assigned yet.</p>
//           ) : (
//             <div>
//               {Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                 <SubjectGroup key={subjectName}>
//                   <h4>{subjectName}</h4>
//                   <ul>
//                     {classes.map((className, i) => (
//                       <li key={i}>→ {className}</li>
//                     ))}
//                   </ul>
//                 </SubjectGroup>
//               ))}
//             </div>
//           )}
//         </Section>
//       </DashboardGrid>

//       <hr />

//       {/* Pending Tasks */}
//       <DashboardGrid>
//         <QuickActionCard>
//           <h3>⏰ Pending Tasks</h3>
//           <ul>
//             {pendingTasks.map((task, index) => (
//               <li key={index}>
//                 <span>{task.name}</span>
//                 <button onClick={() => window.location.href = task.link}>
//                   Go
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </QuickActionCard>
//       </DashboardGrid>

//       <hr />

//       {/* Charts */}
//       <h2>Class Performance Insights</h2>
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
//         <ChartsPlaceholder title="Student Performance Trends" />
//         <ChartsPlaceholder title="Attendance Overview" />
//       </div>
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---
// const DashboardContainer = styled.div`
//   padding: 20px;
//   max-width: 1300px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 { font-size: 2.2rem; display: flex; align-items: center; gap: 12px; }
//   h2 { color: #555; margin-top: 8px; }
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 340px;
//   gap: 30px;
//   @media (max-width: 992px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const LeftColumn = styled.div``;

// const CalendarCard = styled.div`
//   background: #fff;
//   padding: 20px;
//   border-radius: 16px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
//   height: fit-content;
//   position: sticky;
//   top: 20px;
//   h3 {
//     text-align: center;
//     margin: 0 0 15px;
//     color: #333;
//     font-size: 1.3rem;
//   }
// `;

// const CalendarGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(7, 1fr);
//   gap: 8px;
//   text-align: center;
//   font-size: 0.95rem;
// `;

// const WeekDay = styled.div`
//   font-weight: bold;
//   color: #666;
//   padding: 8px 0;
// `;

// const Day = styled.div`
//   padding: 10px;
//   border-radius: 12px;
//   transition: all 0.2s;
//   cursor: default;
//   ${({ isToday }) => isToday && `
//     background: #007BFF !important;
//     color: white;
//     font-weight: bold;
//   `}
//   ${({ isHoliday }) => isHoliday && `
//     background: #f8d7da;
//     color: #721c24;
//     font-weight: bold;
//   `}
//   ${({ isOtherMonth }) => isOtherMonth && `
//     color: #ccc;
//   `}
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const Section = styled.div`
//   background: #fff;
//   padding: 20px;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// `;

// const NoticeCard = styled(Section)`
//   background: linear-gradient(135deg, #fff8e1, #fff3e0);
//   border-left: 5px solid #ffc107;
//   h3 { display: flex; align-items: center; gap: 10px; color: #d97706; margin-top: 0; }
//   ul { margin: 15px 0 0; padding-left: 20px; }
//   li { margin-bottom: 8px; }
//   strong { color: #b45309; }
// `;

// const List = styled.ul`
//   list-style: none; padding: 0; margin: 10px 0 0;
//   li { padding: 10px 0; border-bottom: 1px solid #eee; &:last-child { border-bottom: none; }}
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 15px;
//   h4 { margin: 0 0 8px 0; color: #007BFF; }
//   ul { margin: 0; padding-left: 20px; }
//   li { font-size: 0.95rem; color: #444; }
// `;

// const QuickActionCard = styled(Section)`
//   h3 { margin-top: 0; color: #007BFF; }
//   ul { list-style: none; padding: 0; margin: 15px 0 0; }
//   li {
//     display: flex; justify-content: space-between; align-items: center;
//     padding: 12px 0; border-bottom: 1px solid #eee;
//     &:last-child { border-bottom: none; }
//   }
//   button {
//     background: #007BFF; color: white; border: none; padding: 6px 12px;
//     border-radius: 6px; cursor: pointer; font-size: 0.9rem;
//     &:hover { opacity: 0.9; }
//   }
// `;

// // --- Calendar Component ---
// const JanuaryCalendar = () => {
//   const today = 3;
//   const holidays = [19]; // Jan 19: MLK Day

//   const days = [
//     // Previous month (Dec 2025)
//     28,29,30,31,
//     // January 2026
//     1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,
//     // Next month (Feb 2026)
//     1,2,3,4,5,6,7
//   ];

//   return (
//     <CalendarCard>
//       <h3>January 2026</h3>
//       <CalendarGrid>
//         {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day => (
//           <WeekDay key={day}>{day}</WeekDay>
//         ))}
//         {days.map((day, index) => {
//           const isDec = index < 4;
//           const isFeb = index >= 35;
//           const isHoliday = !isDec && !isFeb && holidays.includes(day);
//           const isToday = !isDec && !isFeb && day === today;

//           return (
//             <Day
//               key={index}
//               isToday={isToday}
//               isHoliday={isHoliday}
//               isOtherMonth={isDec || isFeb}
//             >
//               {day}
//             </Day>
//           );
//         })}
//       </CalendarGrid>
//     </CalendarCard>
//   );
// };

// // --- Main Component ---
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [teacherData, setTeacherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeacherData = async () => {
//       try {
//         const response = await api.get("/api/teachers/me");
//         setTeacherData(response.data);
//       } catch (err) {
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTeacherData();
//   }, []);

//   if (loading) return <p>Loading your dashboard...</p>;
//   if (error) return <p>{error}</p>;
//   if (!teacherData) return <p>No data available.</p>;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))]?.length || 0;

//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   const pendingTasks = [
//     { name: 'Grade 8 Math Quiz 3', link: '/teacher/grades' },
//     { name: 'Grade 8 Science Project Review', link: '/teacher/grades' },
//     { name: 'Mark Attendance for Today', link: '/teacher/attendance' },
//   ];

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! 🍎</h1>
//         <h2>Your Teaching Overview – January 03, 2026</h2>
//       </HeaderSection>

//       <MainGrid>
//         <LeftColumn>
//           {/* Key Statistics */}
//           <DashboardGrid>
//             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
//             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
//             <StatCard title="Pending Grading Tasks" value="15" icon={FaClipboardList} iconColor="#DC3545" />
//           </DashboardGrid>

//           {/* Important Notices */}
//           <NoticeCard>
//             <h3><FaBullhorn /> Official School Notices</h3>
//             <ul>
//               <li><strong>Classes Resume:</strong> Most districts return from winter break on <strong>Monday, January 5, 2026</strong>. Prepare your lesson plans!</li>
//               <li><strong>Staff Professional Development:</strong> Check your district calendar – many have PD days January 2–5.</li>
//               <li><strong>Upcoming Holiday:</strong> No school on <strong>Monday, January 19, 2026</strong> (Martin Luther King Jr. Day).</li>
//               <li><strong>New Timetable Update:</strong> Staff meeting scheduled – check "Notifications" for details.</li>
//             </ul>
//           </NoticeCard>

//           <hr />

//           {/* Classes & Subjects */}
//           <DashboardGrid>
//             <Section>
//               <h3>Homeroom Classes ({homeroomCount})</h3>
//               {homeroomCount === 0 ? <p>No homeroom classes assigned.</p> : (
//                 <List>
//                   {teacherData.homeroom_classes.map(cls => (
//                     <li key={cls.id}>
//                       <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
//                     </li>
//                   ))}
//                 </List>
//               )}
//             </Section>

//             <Section>
//               <h3>Subjects You Teach ({uniqueSubjects})</h3>
//               {uniqueSubjects === 0 ? <p>No subjects assigned yet.</p> : (
//                 <div>
//                   {Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                     <SubjectGroup key={subjectName}>
//                       <h4>{subjectName}</h4>
//                       <ul>
//                         {classes.map((className, i) => (
//                           <li key={i}>→ {className}</li>
//                         ))}
//                       </ul>
//                     </SubjectGroup>
//                   ))}
//                 </div>
//               )}
//             </Section>
//           </DashboardGrid>

//           <hr />

//           {/* Pending Tasks */}
//           <DashboardGrid>
//             <QuickActionCard>
//               <h3>⏰ Pending Tasks</h3>
//               <ul>
//                 {pendingTasks.map((task, index) => (
//                   <li key={index}>
//                     <span>{task.name}</span>
//                     <button onClick={() => window.location.href = task.link}>Go</button>
//                   </li>
//                 ))}
//               </ul>
//             </QuickActionCard>
//           </DashboardGrid>

//           <hr />

//           {/* Charts */}
//           <h2>Class Performance Insights</h2>
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
//             <ChartsPlaceholder title="Student Performance Trends" />
//             <ChartsPlaceholder title="Attendance Overview" />
//           </div>
//         </LeftColumn>

//         {/* Beautiful Calendar on the right */}
//         <JanuaryCalendar />
//       </MainGrid>
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;




// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // --- Styled Components ---
// const DashboardContainer = styled.div`
//   padding: 20px;
//   max-width: 1300px;
//   margin: 0 auto;
// `;

// const HeaderSection = styled.div`
//   margin-bottom: 30px;
//   h1 { font-size: 2.2rem; display: flex; align-items: center; gap: 12px; }
//   h2 { color: #555; margin-top: 8px; }
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 340px;
//   gap: 30px;
//   @media (max-width: 992px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const LeftColumn = styled.div``;

// const CalendarCard = styled.div`
//   background: linear-gradient(135deg, #ffffff, #f8f9fa);
//   padding: 25px;
//   border-radius: 20px;
//   box-shadow: 0 8px 32px rgba(0,0,0,0.1);
//   height: fit-content;
//   position: sticky;
//   top: 20px;
//   overflow: hidden;
// `;

// const CalendarHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 20px;
//   h3 {
//     font-size: 1.4rem;
//     color: #333;
//     margin: 0;
//   }
//   button {
//     background: none;
//     border: none;
//     cursor: pointer;
//     font-size: 1.2rem;
//     color: #007BFF;
//     transition: color 0.2s;
//     &:hover { color: #0056b3; }
//   }
// `;

// const CalendarGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(7, 1fr);
//   gap: 10px;
//   text-align: center;
// `;

// const WeekDay = styled.div`
//   font-weight: 600;
//   color: #555;
//   padding: 10px 0;
//   font-size: 0.95rem;
// `;

// const Day = styled.div`
//   position: relative;
//   padding: 12px;
//   border-radius: 50%;
//   transition: all 0.3s ease;
//   cursor: pointer;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   &:hover {
//     background: #e9ecef;
//     transform: translateY(-2px);
//     box-shadow: 0 4px 12px rgba(0,123,255,0.15);
//   }
//   ${({ isToday }) => isToday && `
//     background: #007BFF !important;
//     color: white !important;
//     font-weight: bold;
//     box-shadow: 0 4px 12px rgba(0,123,255,0.3);
//   `}
//   ${({ isHoliday }) => isHoliday && `
//     background: linear-gradient(135deg, #ff6b6b, #feca57) !important;
//     color: white !important;
//     font-weight: bold;
//     box-shadow: 0 4px 12px rgba(255,107,107,0.3);
//   `}
//   ${({ isOtherMonth }) => isOtherMonth && `
//     color: #adb5bd;
//   `}
// `;

// const Tooltip = styled.span`
//   position: absolute;
//   bottom: 120%;
//   left: 50%;
//   transform: translateX(-50%);
//   background: rgba(0,0,0,0.85);
//   color: white;
//   padding: 8px 12px;
//   border-radius: 8px;
//   font-size: 0.85rem;
//   white-space: nowrap;
//   opacity: 0;
//   visibility: hidden;
//   transition: opacity 0.3s, visibility 0.3s;
//   z-index: 10;
//   pointer-events: none;
//   ${Day}:hover & {
//     opacity: 1;
//     visibility: visible;
//   }
// `;

// const DashboardGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   gap: 20px;
//   margin-bottom: 30px;
// `;

// const Section = styled.div`
//   background: #fff;
//   padding: 20px;
//   border-radius: 12px;
//   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// `;

// const NoticeCard = styled(Section)`
//   background: linear-gradient(135deg, #fff8e1, #fff3e0);
//   border-left: 5px solid #ffc107;
//   h3 { display: flex; align-items: center; gap: 10px; color: #d97706; margin-top: 0; }
//   ul { margin: 15px 0 0; padding-left: 20px; }
//   li { margin-bottom: 8px; }
//   strong { color: #b45309; }
// `;

// const List = styled.ul`
//   list-style: none; padding: 0; margin: 10px 0 0;
//   li { padding: 10px 0; border-bottom: 1px solid #eee; &:last-child { border-bottom: none; }}
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 15px;
//   h4 { margin: 0 0 8px 0; color: #007BFF; }
//   ul { margin: 0; padding-left: 20px; }
//   li { font-size: 0.95rem; color: #444; }
// `;

// const QuickActionCard = styled(Section)`
//   h3 { margin-top: 0; color: #007BFF; }
//   ul { list-style: none; padding: 0; margin: 15px 0 0; }
//   li {
//     display: flex; justify-content: space-between; align-items: center;
//     padding: 12px 0; border-bottom: 1px solid #eee;
//     &:last-child { border-bottom: none; }
//   }
//   button {
//     background: #007BFF; color: white; border: none; padding: 6px 12px;
//     border-radius: 6px; cursor: pointer; font-size: 0.9rem;
//     &:hover { opacity: 0.9; }
//   }
// `;

// // --- Enhanced Calendar Component ---
// const SchoolCalendar = () => {
//   const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
//   const today = new Date(2026, 0, 3); // Fixed as January 3, 2026

//   // Ghanaian Public Holidays for 2026
//   const holidays = [
//     { date: new Date(2026, 0, 1), name: "New Year's Day" },
//     { date: new Date(2026, 0, 7), name: "Constitution Day" },
//     { date: new Date(2026, 2, 6), name: "Independence Day" },
//     { date: new Date(2026, 2, 20), name: "Eid ul-Fitr (Tentative)" },
//     { date: new Date(2026, 2, 21), name: "Eid ul-Fitr Holiday (Tentative)" },
//     { date: new Date(2026, 3, 3), name: "Good Friday" },
//     { date: new Date(2026, 3, 6), name: "Easter Monday" },
//     { date: new Date(2026, 4, 1), name: "May Day" },
//     { date: new Date(2026, 4, 27), name: "Eid al-Adha (Tentative)" },
//     { date: new Date(2026, 6, 1), name: "Day of Prayer and Thanksgiving" },
//     { date: new Date(2026, 8, 21), name: "Founders' Day / Kwame Nkrumah Memorial Day" },
//     { date: new Date(2026, 11, 4), name: "Farmer's Day" },
//     { date: new Date(2026, 11, 25), name: "Christmas Day" },
//     { date: new Date(2026, 11, 26), name: "Boxing Day" },
//     { date: new Date(2026, 11, 28), name: "Day off for Boxing Day" },
//   ];

//   const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

//   const getDaysArray = () => {
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0: Sun, 6: Sat
//     const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
//     const lastDateOfPrevMonth = new Date(year, month, 0).getDate();

//     let days = [];

//     // Previous month days
//     for (let i = firstDayOfMonth - 1; i >= 0; i--) {
//       days.push({ day: lastDateOfPrevMonth - i, isOtherMonth: true });
//     }

//     // Current month days
//     for (let i = 1; i <= lastDateOfMonth; i++) {
//       days.push({ day: i, isOtherMonth: false });
//     }

//     // Next month days to fill up to 42 cells (6 rows)
//     const remaining = 42 - days.length;
//     for (let i = 1; i <= remaining; i++) {
//       days.push({ day: i, isOtherMonth: true });
//     }

//     return days;
//   };

//   const handlePrevMonth = () => {
//     const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
//     setCurrentDate(newDate);
//   };

//   const handleNextMonth = () => {
//     const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
//     setCurrentDate(newDate);
//   };

//   const isHoliday = (day, isOtherMonth) => {
//     if (isOtherMonth) return null;
//     const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
//     const holiday = holidays.find(h => h.date.getTime() === checkDate.getTime());
//     return holiday ? holiday.name : null;
//   };

//   const isTodayCheck = (day, isOtherMonth) => {
//     if (isOtherMonth) return false;
//     return today.getDate() === day && today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
//   };

//   const days = getDaysArray();

//   return (
//     <CalendarCard>
//       <CalendarHeader>
//         <button onClick={handlePrevMonth}><FaChevronLeft /></button>
//         <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
//         <button onClick={handleNextMonth}><FaChevronRight /></button>
//       </CalendarHeader>
//       <CalendarGrid>
//         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
//           <WeekDay key={day}>{day}</WeekDay>
//         ))}
//         {days.map((d, index) => {
//           const holidayName = isHoliday(d.day, d.isOtherMonth);
//           const isTodayDay = isTodayCheck(d.day, d.isOtherMonth);
//           return (
//             <Day
//               key={index}
//               isToday={isTodayDay}
//               isHoliday={!!holidayName}
//               isOtherMonth={d.isOtherMonth}
//             >
//               {d.day}
//               {holidayName && <Tooltip>{holidayName}</Tooltip>}
//             </Day>
//           );
//         })}
//       </CalendarGrid>
//     </CalendarCard>
//   );
// };

// // --- Main Component ---
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const [teacherData, setTeacherData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeacherData = async () => {
//       try {
//         const response = await api.get("/api/teachers/me");
//         setTeacherData(response.data);
//       } catch (err) {
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTeacherData();
//   }, []);

//   if (loading) return <p>Loading your dashboard...</p>;
//   if (error) return <p>{error}</p>;
//   if (!teacherData) return <p>No data available.</p>;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))]?.length || 0;

//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   const pendingTasks = [
//     { name: 'Grade 8 Math Quiz 3', link: '/teacher/grades' },
//     { name: 'Grade 8 Science Project Review', link: '/teacher/grades' },
//     { name: 'Mark Attendance for Today', link: '/teacher/attendance' },
//   ];

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! 🍎</h1>
//         <h2>Your Teaching Overview – January 03, 2026</h2>
//       </HeaderSection>

//       <MainGrid>
//         <LeftColumn>
//           {/* Key Statistics */}
//           <DashboardGrid>
//             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
//             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
//             <StatCard title="Pending Grading Tasks" value="15" icon={FaClipboardList} iconColor="#DC3545" />
//           </DashboardGrid>

//           {/* Important Notices - Ghanaian Context */}
//           <NoticeCard>
//             <h3><FaBullhorn /> Official School Notices</h3>
//             <ul>
//               <li><strong>Classes Resume:</strong> Most schools in Ghana return from Christmas break in early January 2026. Prepare your lesson plans!</li>
//               <li><strong>Public Holidays This Month:</strong> January 1 (New Year's Day), January 7 (Constitution Day). No school on these days.</li>
//               <li><strong>Staff Meetings:</strong> Check your school notifications for any professional development sessions.</li>
//               <li><strong>Upcoming:</strong> Independence Day on March 6, 2026.</li>
//             </ul>
//           </NoticeCard>

//           <hr />

//           {/* Classes & Subjects */}
//           <DashboardGrid>
//             <Section>
//               <h3>Homeroom Classes ({homeroomCount})</h3>
//               {homeroomCount === 0 ? <p>No homeroom classes assigned.</p> : (
//                 <List>
//                   {teacherData.homeroom_classes.map(cls => (
//                     <li key={cls.id}>
//                       <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
//                     </li>
//                   ))}
//                 </List>
//               )}
//             </Section>

//             <Section>
//               <h3>Subjects You Teach ({uniqueSubjects})</h3>
//               {uniqueSubjects === 0 ? <p>No subjects assigned yet.</p> : (
//                 <div>
//                   {Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                     <SubjectGroup key={subjectName}>
//                       <h4>{subjectName}</h4>
//                       <ul>
//                         {classes.map((className, i) => (
//                           <li key={i}>→ {className}</li>
//                         ))}
//                       </ul>
//                     </SubjectGroup>
//                   ))}
//                 </div>
//               )}
//             </Section>
//           </DashboardGrid>

//           <hr />

//           {/* Pending Tasks */}
//           <DashboardGrid>
//             <QuickActionCard>
//               <h3>⏰ Pending Tasks</h3>
//               <ul>
//                 {pendingTasks.map((task, index) => (
//                   <li key={index}>
//                     <span>{task.name}</span>
//                     <button onClick={() => window.location.href = task.link}>Go</button>
//                   </li>
//                 ))}
//               </ul>
//             </QuickActionCard>
//           </DashboardGrid>

//           <hr />

//           {/* Charts */}
//           <h2>Class Performance Insights</h2>
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
//             <ChartsPlaceholder title="Student Performance Trends" />
//             <ChartsPlaceholder title="Attendance Overview" />
//           </div>
//         </LeftColumn>

//         {/* Enhanced Beautiful Calendar */}
//         <SchoolCalendar />
//       </MainGrid>
//     </DashboardContainer>
//   );
// };

// export default TeacherDashboard;





import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import StatCard from '../../components/Dashboard/StatCard';
import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// --- Styled Components ---
const DashboardContainer = styled.div`
  padding: 20px;
  max-width: 1300px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  margin-bottom: 30px;
  h1 { font-size: 2.2rem; display: flex; align-items: center; gap: 12px; }
  h2 { color: #555; margin-top: 8px; }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 30px;
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const LeftColumn = styled.div``;

const CalendarCard = styled.div`
  background: linear-gradient(135deg, #ffffff, #f8f9fa);
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 20px;
  overflow: hidden;
`;

const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  h3 {
    font-size: 1.4rem;
    color: #333;
    margin: 0;
  }
  button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    color: #007BFF;
    transition: color 0.2s;
    &:hover { color: #0056b3; }
  }
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  text-align: center;
`;

const WeekDay = styled.div`
  font-weight: 600;
  color: #555;
  padding: 10px 0;
  font-size: 0.95rem;
`;

const Day = styled.div`
  position: relative;
  padding: 12px;
  border-radius: 50%;
  transition: all 0.3s ease;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: #e9ecef;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,123,255,0.15);
  }
  ${({ isToday }) => isToday && `
    background: #007BFF !important;
    color: white !important;
    font-weight: bold;
    box-shadow: 0 4px 12px rgba(0,123,255,0.3);
  `}
  ${({ isHoliday }) => isHoliday && `
    background: linear-gradient(135deg, #ff6b6b, #feca57) !important;
    color: white !important;
    font-weight: bold;
    box-shadow: 0 4px 12px rgba(255,107,107,0.3);
  `}
  ${({ isOtherMonth }) => isOtherMonth && `
    color: #adb5bd;
  `}
`;

const Tooltip = styled.span`
  position: absolute;
  bottom: 120%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0,0,0,0.85);
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s, visibility 0.3s;
  z-index: 10;
  pointer-events: none;
  ${Day}:hover & {
    opacity: 1;
    visibility: visible;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const Section = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
`;

const NoticeCard = styled(Section)`
  background: linear-gradient(135deg, #fff8e1, #fff3e0);
  border-left: 5px solid #ffc107;
  h3 { display: flex; align-items: center; gap: 10px; color: #d97706; margin-top: 0; }
  ul { margin: 15px 0 0; padding-left: 20px; }
  li { margin-bottom: 8px; }
  strong { color: #b45309; }
`;

const List = styled.ul`
  list-style: none; padding: 0; margin: 10px 0 0;
  li { padding: 10px 0; border-bottom: 1px solid #eee; &:last-child { border-bottom: none; }}
`;

const SubjectGroup = styled.div`
  margin-bottom: 15px;
  h4 { margin: 0 0 8px 0; color: #007BFF; }
  ul { margin: 0; padding-left: 20px; }
  li { font-size: 0.95rem; color: #444; }
`;

const TodoCard = styled(Section)`
  h3 { margin-top: 0; color: #007BFF; display: flex; align-items: center; gap: 8px; }

  form {
    margin: 15px 0;
    display: flex;
    gap: 10px;
  }

  input[type="text"] {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
  }

  button[type="submit"] {
    padding: 10px 16px;
    background: #28A745;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    &:hover { background: #218838; }
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
    &:last-child { border-bottom: none; }
  }

  .task-content {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 10px;
  }

  .task-text {
    text-decoration: ${({ completed }) => completed ? 'line-through' : 'none'};
    color: ${({ completed }) => completed ? '#888' : '#333'};
  }

  .delete-btn {
    background: #DC3545;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.85rem;
    &:hover { background: #c82333; }
  }
`;

// --- Enhanced Calendar Component ---
const SchoolCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
  const today = new Date(2026, 0, 3);

  const holidays = [
    { date: new Date(2026, 0, 1), name: "New Year's Day" },
    { date: new Date(2026, 0, 7), name: "Constitution Day" },
    { date: new Date(2026, 2, 6), name: "Independence Day" },
    { date: new Date(2026, 3, 3), name: "Good Friday" },
    { date: new Date(2026, 3, 6), name: "Easter Monday" },
    { date: new Date(2026, 4, 1), name: "May Day" },
    { date: new Date(2026, 11, 25), name: "Christmas Day" },
    { date: new Date(2026, 11, 26), name: "Boxing Day" },
  ];

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const getDaysArray = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
    const lastDateOfPrevMonth = new Date(year, month, 0).getDate();

    let days = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      days.push({ day: lastDateOfPrevMonth - i, isOtherMonth: true });
    }

    for (let i = 1; i <= lastDateOfMonth; i++) {
      days.push({ day: i, isOtherMonth: false });
    }

    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, isOtherMonth: true });
    }

    return days;
  };

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const isHoliday = (day, isOtherMonth) => {
    if (isOtherMonth) return null;
    const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return holidays.find(h => h.date.getTime() === checkDate.getTime())?.name || null;
  };

  const isTodayCheck = (day, isOtherMonth) => {
    if (isOtherMonth) return false;
    return today.getDate() === day && today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
  };

  const days = getDaysArray();

  return (
    <CalendarCard>
      <CalendarHeader>
        <button onClick={handlePrevMonth}><FaChevronLeft /></button>
        <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
        <button onClick={handleNextMonth}><FaChevronRight /></button>
      </CalendarHeader>
      <CalendarGrid>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <WeekDay key={day}>{day}</WeekDay>
        ))}
        {days.map((d, index) => {
          const holidayName = isHoliday(d.day, d.isOtherMonth);
          const isTodayDay = isTodayCheck(d.day, d.isOtherMonth);
          return (
            <Day key={index} isToday={isTodayDay} isHoliday={!!holidayName} isOtherMonth={d.isOtherMonth}>
              {d.day}
              {holidayName && <Tooltip>{holidayName}</Tooltip>}
            </Day>
          );
        })}
      </CalendarGrid>
    </CalendarCard>
  );
};

// --- Main Component ---
const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);
  const [teacherData, setTeacherData] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [error, setError] = useState(null);

  // Fetch teacher data
  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const response = await api.get("/api/teachers/me");
        setTeacherData(response.data);
      } catch (err) {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchTeacherData();
  }, []);

  // Fetch todos
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await api.get("/api/todos");
        setTodos(response.data);
      } catch (err) {
        console.error("Failed to load todos");
      } finally {
        setLoadingTodos(false);
      }
    };
    fetchTodos();
  }, []);

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;

    try {
      const response = await api.post("/api/todos", { title: newTodoTitle.trim() });
      setTodos([response.data, ...todos]);
      setNewTodoTitle("");
    } catch (err) {
      alert("Failed to add task. Please try again.");
    }
  };

  // Toggle complete
  const toggleComplete = async (id) => {
    try {
      const response = await api.patch(`/api/todos/${id}`);
      setTodos(todos.map(todo => todo.id === id ? response.data : todo));
    } catch (err) {
      alert("Failed to update task.");
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/api/todos/${id}`);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      alert("Failed to delete task.");
    }
  };

  if (loading) return <p>Loading your dashboard...</p>;
  if (error) return <p>{error}</p>;
  if (!teacherData) return <p>No data available.</p>;

  const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
  const homeroomCount = teacherData.homeroom_classes?.length || 0;
  const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))]?.length || 0;

  const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
    if (!acc[item.subject_name]) acc[item.subject_name] = [];
    acc[item.subject_name].push(item.class_name);
    return acc;
  }, {}) || {};

  return (
    <DashboardContainer>
      <HeaderSection>
        <h1>Welcome back, {fullName}! 🍎</h1>
        <h2>Your Teaching Overview – January 03, 2026</h2>
      </HeaderSection>

      <MainGrid>
        <LeftColumn>
          {/* Key Statistics */}
          <DashboardGrid>
            <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
            <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
            <StatCard title="To-Do Tasks" value={todos.length} icon={FaClipboardList} iconColor="#FFC107" />
          </DashboardGrid>

          {/* Official Notices */}
          <NoticeCard>
            <h3><FaBullhorn /> Official School Notices</h3>
            <ul>
              <li><strong>Classes Resume:</strong> Most schools in Ghana return from Christmas break in early January 2026.</li>
              <li><strong>Public Holidays:</strong> Jan 1 (New Year's Day), Jan 7 (Constitution Day).</li>
              <li><strong>Upcoming:</strong> Independence Day – March 6, 2026.</li>
            </ul>
          </NoticeCard>

          <hr />

          {/* Classes & Subjects */}
          <DashboardGrid>
            <Section>
              <h3>Homeroom Classes ({homeroomCount})</h3>
              {homeroomCount === 0 ? <p>No homeroom classes assigned.</p> : (
                <List>
                  {teacherData.homeroom_classes.map(cls => (
                    <li key={cls.id}>
                      <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
                    </li>
                  ))}
                </List>
              )}
            </Section>

            <Section>
              <h3>Subjects You Teach ({uniqueSubjects})</h3>
              {uniqueSubjects === 0 ? <p>No subjects assigned yet.</p> : (
                <div>
                  {Object.entries(subjectsByName).map(([subjectName, classes]) => (
                    <SubjectGroup key={subjectName}>
                      <h4>{subjectName}</h4>
                      <ul>
                        {classes.map((className, i) => (
                          <li key={i}>→ {className}</li>
                        ))}
                      </ul>
                    </SubjectGroup>
                  ))}
                </div>
              )}
            </Section>
          </DashboardGrid>

          <hr />

          {/* To-Do Tasks */}
          <DashboardGrid>
            <TodoCard>
              <h3>✨ My To-Do Tasks</h3>

              <form onSubmit={addTodo}>
                <input
                  type="text"
                  value={newTodoTitle}
                  onChange={(e) => setNewTodoTitle(e.target.value)}
                  placeholder="Add a new task..."
                  required
                />
                <button type="submit">Add Task</button>
              </form>

              {loadingTodos ? (
                <p>Loading tasks...</p>
              ) : todos.length === 0 ? (
                <p style={{ color: '#888', fontStyle: 'italic', textAlign: 'center' }}>
                  No tasks yet. Add one above to get started!
                </p>
              ) : (
                <ul>
                  {todos.map(todo => (
                    <li key={todo.id}>
                      <div className="task-content">
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleComplete(todo.id)}
                        />
                        <span className="task-text" completed={todo.completed}>
                          {todo.title}
                        </span>
                      </div>
                      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </TodoCard>
          </DashboardGrid>

          <hr />

          {/* Charts */}
          {/* <h2>Class Performance Insights</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
            <ChartsPlaceholder title="Student Performance Trends" />
            <ChartsPlaceholder title="Attendance Overview" />
          </div> */}
        </LeftColumn>

        {/* Beautiful Calendar */}
        <SchoolCalendar />
      </MainGrid>
    </DashboardContainer>
  );
};

export default TeacherDashboard;