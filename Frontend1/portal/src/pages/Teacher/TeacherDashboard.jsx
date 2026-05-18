
// import React, { useEffect, useState, useContext } from 'react';
// import styled from 'styled-components';
// import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight,FaCalendarAlt,FaClock} from 'react-icons/fa';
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

// const TodoCard = styled(Section)`
//   h3 { margin-top: 0; color: #007BFF; display: flex; align-items: center; gap: 8px; }

//   form {
//     margin: 15px 0;
//     display: flex;
//     gap: 10px;
//   }

//   input[type="text"] {
//     flex: 1;
//     padding: 10px 12px;
//     border: 1px solid #ddd;
//     border-radius: 8px;
//     font-size: 1rem;
//   }

//   button[type="submit"] {
//     padding: 10px 16px;
//     background: #28A745;
//     color: white;
//     border: none;
//     border-radius: 8px;
//     cursor: pointer;
//     font-weight: bold;
//     &:hover { background: #218838; }
//   }

//   ul {
//     list-style: none;
//     padding: 0;
//     margin: 0;
//   }

//   li {
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     padding: 12px 0;
//     border-bottom: 1px solid #eee;
//     &:last-child { border-bottom: none; }
//   }

//   .task-content {
//     display: flex;
//     align-items: center;
//     flex: 1;
//     gap: 10px;
//   }

//   .task-text {
//     text-decoration: ${({ completed }) => completed ? 'line-through' : 'none'};
//     color: ${({ completed }) => completed ? '#888' : '#333'};
//   }

//   .delete-btn {
//     background: #DC3545;
//     color: white;
//     border: none;
//     padding: 6px 10px;
//     border-radius: 6px;
//     cursor: pointer;
//     font-size: 0.85rem;
//     &:hover { background: #c82333; }
//   }
// `;

// // --- Enhanced Calendar Component ---
// const SchoolCalendar = () => {
//   const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
//   const today = new Date(2026, 0, 3);

//   const holidays = [
//     { date: new Date(2026, 0, 1), name: "New Year's Day" },
//     { date: new Date(2026, 0, 7), name: "Constitution Day" },
//     { date: new Date(2026, 2, 6), name: "Independence Day" },
//     { date: new Date(2026, 3, 3), name: "Good Friday" },
//     { date: new Date(2026, 3, 6), name: "Easter Monday" },
//     { date: new Date(2026, 4, 1), name: "May Day" },
//     { date: new Date(2026, 11, 25), name: "Christmas Day" },
//     { date: new Date(2026, 11, 26), name: "Boxing Day" },
//   ];

//   const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

//   const getDaysArray = () => {
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const firstDayOfMonth = new Date(year, month, 1).getDay();
//     const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
//     const lastDateOfPrevMonth = new Date(year, month, 0).getDate();

//     let days = [];

//     for (let i = firstDayOfMonth - 1; i >= 0; i--) {
//       days.push({ day: lastDateOfPrevMonth - i, isOtherMonth: true });
//     }

//     for (let i = 1; i <= lastDateOfMonth; i++) {
//       days.push({ day: i, isOtherMonth: false });
//     }

//     const remaining = 42 - days.length;
//     for (let i = 1; i <= remaining; i++) {
//       days.push({ day: i, isOtherMonth: true });
//     }

//     return days;
//   };

//   const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
//   const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

//   const isHoliday = (day, isOtherMonth) => {
//     if (isOtherMonth) return null;
//     const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
//     return holidays.find(h => h.date.getTime() === checkDate.getTime())?.name || null;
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
//             <Day key={index} isToday={isTodayDay} isHoliday={!!holidayName} isOtherMonth={d.isOtherMonth}>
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
//   const [todos, setTodos] = useState([]);
//   const [newTodoTitle, setNewTodoTitle] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [loadingTodos, setLoadingTodos] = useState(true);
//   const [error, setError] = useState(null);
//   const [events, setEvents] = useState([]);
//   // Fetch teacher data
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

//   // Fetch todos
//   useEffect(() => {
//     const fetchTodos = async () => {
//       try {
//         const response = await api.get("/api/todos");
//         setTodos(response.data);
//       } catch (err) {
//         console.error("Failed to load todos");
//       } finally {
//         setLoadingTodos(false);
//       }
//     };
//     fetchTodos();
//   }, []);

//   // Add new todo
//   const addTodo = async (e) => {
//     e.preventDefault();
//     if (!newTodoTitle.trim()) return;

//     try {
//       const response = await api.post("/api/todos", { title: newTodoTitle.trim() });
//       setTodos([response.data, ...todos]);
//       setNewTodoTitle("");
//     } catch (err) {
//       alert("Failed to add task. Please try again.");
//     }
//   };

//   // Toggle complete
//   const toggleComplete = async (id) => {
//     try {
//       const response = await api.patch(`/api/todos/${id}`);
//       setTodos(todos.map(todo => todo.id === id ? response.data : todo));
//     } catch (err) {
//       alert("Failed to update task.");
//     }
//   };


//   // Fetch upcoming events
// useEffect(() => {
//   const fetchUpcomingEvents = async () => {
//     try {
//       const res = await api.get("/api/upcomingEvents");
//       setEvents(res.data);
//     } catch (err) {
//       console.error("Failed to fetch events", err);
//     }
//   };

//   fetchUpcomingEvents();
// }, []);




//   // Delete todo
//   const deleteTodo = async (id) => {
//     if (!window.confirm("Delete this task?")) return;
//     try {
//       await api.delete(`/api/todos/${id}`);
//       setTodos(todos.filter(todo => todo.id !== id));
//     } catch (err) {
//       alert("Failed to delete task.");
//     }
//   };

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

//   return (
//     <DashboardContainer>
//       <HeaderSection>
//         <h1>Welcome back, {fullName}! 🧑‍🏫 </h1>
//         <h2>Your Teaching Overview – January 03, 2026</h2>
//       </HeaderSection>

//       <MainGrid>
//         <LeftColumn>
//           {/* Key Statistics */}
//           <DashboardGrid>
//             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
//             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
//             <StatCard title="To-Do Tasks" value={todos.length} icon={FaClipboardList} iconColor="#FFC107" />
//           </DashboardGrid>

//           {/* Official Notices */}
//           {/* <NoticeCard>
//             <h3><FaBullhorn /> upcoming Events</h3>
//             <ul>
//               <li><strong>Classes Resume:</strong> Most schools in Ghana return from Christmas break in early January 2026.</li>
//               <li><strong>Public Holidays:</strong> Jan 1 (New Year's Day), Jan 7 (Constitution Day).</li>
//               <li><strong>Upcoming:</strong> Independence Day – March 6, 2026.</li>
//             </ul>
//           </NoticeCard> */}

//           {/* Upcoming Events */}
// <UpcomingEventsCard>
//   <SectionHeader>
//     <FaBullhorn />
//     Upcoming Events
//   </SectionHeader>

//   {events.length === 0 ? (
//     <EmptyState>
//       <FaBullhorn
//         size={30}
//         style={{ opacity: 0.2, marginBottom: "10px" }}
//       />
//       <p>No upcoming events available.</p>
//     </EmptyState>
//   ) : (
//     events.map((event) => {
//       const startDate = event?.event_date
//         ? new Date(event.event_date)
//         : null;

//       const endDate = event?.end_date
//         ? new Date(event.end_date)
//         : null;

//       const formattedStart =
//         startDate && !isNaN(startDate.getTime())
//           ? startDate.toLocaleDateString("en-US", {
//               weekday: "short",
//               month: "short",
//               day: "numeric",
//             })
//           : "No start date";

//       const formattedEnd =
//         endDate && !isNaN(endDate.getTime())
//           ? endDate.toLocaleDateString("en-US", {
//               month: "short",
//               day: "numeric",
//             })
//           : null;

//       return (
//         <UpcomingEventItem key={event.id}>
//           <EventLeft>
//             <EventTitle>{event.title}</EventTitle>

//             {event.description && (
//               <EventDescription>
//                 {event.description}
//               </EventDescription>
//             )}
//           </EventLeft>

//           <EventRight>
//             <DateBadge>
//               <FaCalendarAlt />

//               <div>
//                 <div>{formattedStart}</div>

//                 {formattedEnd && (
//                   <small>→ {formattedEnd}</small>
//                 )}
//               </div>
//             </DateBadge>

//             {event.is_all_day ? (
//               <AllDayTag>All Day</AllDayTag>
//             ) : event.start_time ? (
//               <TimeBadge>
//                 <FaClock />
//                 {event.start_time}
//               </TimeBadge>
//             ) : null}
//           </EventRight>
//         </UpcomingEventItem>
//       );
//     })
//   )}
// </UpcomingEventsCard>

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

//           {/* To-Do Tasks */}
//           <DashboardGrid>
//             <TodoCard>
//               <h3>✨ My To-Do Tasks</h3>

//               <form onSubmit={addTodo}>
//                 <input
//                   type="text"
//                   value={newTodoTitle}
//                   onChange={(e) => setNewTodoTitle(e.target.value)}
//                   placeholder="Add a new task..."
//                   required
//                 />
//                 <button type="submit">Add Task</button>
//               </form>

//               {loadingTodos ? (
//                 <p>Loading tasks...</p>
//               ) : todos.length === 0 ? (
//                 <p style={{ color: '#888', fontStyle: 'italic', textAlign: 'center' }}>
//                   No tasks yet. Add one above to get started!
//                 </p>
//               ) : (
//                 <ul>
//                   {todos.map(todo => (
//                     <li key={todo.id}>
//                       <div className="task-content">
//                         <input
//                           type="checkbox"
//                           checked={todo.completed}
//                           onChange={() => toggleComplete(todo.id)}
//                         />
//                         <span className="task-text" completed={todo.completed}>
//                           {todo.title}
//                         </span>
//                       </div>
//                       <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
//                         Delete
//                       </button>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </TodoCard>
//           </DashboardGrid>

//           <hr />

//           {/* Charts */}
//           {/* <h2>Class Performance Insights</h2>
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
//             <ChartsPlaceholder title="Student Performance Trends" />
//             <ChartsPlaceholder title="Attendance Overview" />
//           </div> */}
//         </LeftColumn>

//         {/* Beautiful Calendar */}
//         <SchoolCalendar />
//       </MainGrid>
//     </DashboardContainer>
//   );
// };



// const UpcomingEventsCard = styled(Section)`
//   background: linear-gradient(135deg, #ffffff, #f8fafc);
//   border-left: 5px solid #3b82f6;
// `;

// const SectionHeader = styled.h3`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   color: #1e40af;
//   margin-top: 0;
//   margin-bottom: 20px;
// `;

// const UpcomingEventItem = styled.div`
//   display: flex;
//   justify-content: space-between;
//   gap: 18px;
//   padding: 16px 0;
//   border-bottom: 1px solid #e5e7eb;

//   &:last-child {
//     border-bottom: none;
//     padding-bottom: 0;
//   }

//   @media (max-width: 768px) {
//     flex-direction: column;
//   }
// `;

// const EventLeft = styled.div`
//   flex: 1;
// `;

// const EventTitle = styled.h4`
//   margin: 0 0 6px 0;
//   color: #111827;
//   font-size: 1rem;
// `;

// const EventDescription = styled.p`
//   margin: 0;
//   color: #6b7280;
//   font-size: 0.9rem;
//   line-height: 1.5;
// `;

// const EventRight = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: flex-end;
//   gap: 10px;

//   @media (max-width: 768px) {
//     align-items: flex-start;
//   }
// `;

// const DateBadge = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: #eff6ff;
//   color: #1d4ed8;
//   padding: 10px 14px;
//   border-radius: 12px;
//   font-size: 0.88rem;
//   font-weight: 600;

//   small {
//     display: block;
//     color: #64748b;
//     margin-top: 2px;
//     font-size: 0.75rem;
//   }
// `;

// const TimeBadge = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   background: #f8fafc;
//   color: #334155;
//   padding: 7px 12px;
//   border-radius: 999px;
//   font-size: 0.8rem;
//   font-weight: 500;
// `;

// const AllDayTag = styled.div`
//   background: linear-gradient(135deg, #10b981, #059669);
//   color: white;
//   padding: 7px 12px;
//   border-radius: 999px;
//   font-size: 0.78rem;
//   font-weight: 600;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 30px 20px;
//   color: #64748b;

//   p {
//     margin: 0;
//   }
// `;

// export default TeacherDashboard;
















import React, { useEffect, useState, useContext } from 'react';
import styled, {keyframes} from 'styled-components';
import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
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

//////////////////////////////////////////////////////////////////////////////////////////////////////////


// ─── Compact Events Section ──────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

const EventsWrapper = styled.div`
  background: #ffffff;
  border: 1px solid #e8edf5;
  border-radius: 16px;
  padding: 16px 18px;
  box-shadow: 0 2px 14px rgba(15, 30, 80, 0.06);
  margin-bottom: 30px;
`;

const EventsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.01em;
  margin-bottom: 12px;
  padding-bottom: 11px;
  border-bottom: 1px solid #f1f5f9;

  svg {
    color: #3b82f6;
    font-size: 0.82rem;
    flex-shrink: 0;
  }
`;

const EventList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 2px;

  scrollbar-width: thin;
  scrollbar-color: #e2e8f0 transparent;

  &::-webkit-scrollbar {
    width: 3px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #e2e8f0;
    border-radius: 4px;
  }
`;

const EventCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #f8fafc;
  border: 1px solid #eef2f8;
  border-radius: 11px;
  animation: ${fadeUp} 0.28s ease both;
  animation-delay: ${({ $i }) => $i * 0.055}s;
  transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;

  &:hover {
    background: #eff6ff;
    border-color: #bfdbfe;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.09);
  }
`;

const EventAccent = styled.div`
  width: 3px;
  min-height: 34px;
  align-self: stretch;
  border-radius: 3px;
  background: ${({ $c }) => $c};
  flex-shrink: 0;
`;

const EventBody = styled.div`
  flex: 1;
  min-width: 0;
`;

const EventTitle = styled.p`
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const EventDesc = styled.p`
  font-size: 0.76rem;
  color: #64748b;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const EventMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
`;

const EventDateText = styled.span`
  font-size: 0.73rem;
  font-weight: 700;
  color: #1d4ed8;
  white-space: nowrap;
`;

const EventTimeText = styled.span`
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 0.7rem;
  color: #64748b;

  svg {
    font-size: 0.6rem;
  }
`;

const AllDayBadge = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  color: #059669;
  background: #d1fae5;
  padding: 2px 7px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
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


const EmptyState = styled.div`
  text-align: center;
  padding: 25px 20px;
  color: #64748b;
  p {
    margin: 0;
  }
`;

// --- Main Component ---

const fmtDate = (str) => {
  const d = new Date(str);

  if (!str || isNaN(d)) return null;

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};


const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);
  const [teacherData, setTeacherData] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [error, setError] = useState(null);
  const [events, setEvents] = useState([]);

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

  // Fetch upcoming events
//   useEffect(() => {
//     const fetchUpcomingEvents = async () => {
//       try {
//         const res = await api.get("/api/upcomingEvents");

// const filtered = res.data.filter(event =>
//   event.role === "all" || event.role === "teacher"
// );

// setEvents(filtered);
//       } catch (err) {
//         console.error("Failed to fetch events", err);
//       }
//     };
//     fetchUpcomingEvents();
//   }, []);


useEffect(() => {
  const fetchUpcomingEvents = async () => {
    try {
      const res = await api.get("/api/upcomingEvents");

      const filtered = res.data.filter(event => {
        return !event.role || event.role === "all" || event.role === "teacher"
      });

      setEvents(filtered);
    } catch (err) {
      console.error("Failed to fetch events", err);
    }
  };

  fetchUpcomingEvents();
}, []);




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
        <h1>Welcome back, {fullName}! 🧑‍🏫 </h1>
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

          {/* Upcoming Events - Compact Version */}
          {/* <UpcomingEventsCard>
            <SectionHeader>
              <FaBullhorn />
              Upcoming Events
            </SectionHeader>
            {events.length === 0 ? (
              <EmptyState>
                <FaBullhorn size={28} style={{ opacity: 0.25, marginBottom: "8px" }} />
                <p>No upcoming events available.</p>
              </EmptyState>
            ) : (
              events.slice(0, 4).map((event) => {  // Limit to 4 events for compactness
                const startDate = event?.event_date ? new Date(event.event_date) : null;
                const endDate = event?.end_date ? new Date(event.end_date) : null;
                
                const formattedStart = startDate && !isNaN(startDate.getTime())
                  ? startDate.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "No start date";

                const formattedEnd = endDate && !isNaN(endDate.getTime())
                  ? endDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })
                  : null;

                return (
                  <UpcomingEventItem key={event.id}>
                    <EventLeft>
                      <EventTitle>{event.title}</EventTitle>
                      {event.description && (
                        <EventDescription>
                          {event.description}
                        </EventDescription>
                      )}
                    </EventLeft>
                    <EventRight>
                      <DateBadge>
                        <FaCalendarAlt />
                        <div>
                          <div>{formattedStart}</div>
                          {formattedEnd && <small> → {formattedEnd}</small>}
                        </div>
                      </DateBadge>
                      {event.is_all_day ? (
                        <AllDayTag>All Day</AllDayTag>
                      ) : event.start_time ? (
                        <TimeBadge>
                          <FaClock />
                          {event.start_time}
                        </TimeBadge>
                      ) : null}
                    </EventRight>
                  </UpcomingEventItem>
                );
              })
            )}
          </UpcomingEventsCard> */}

          {/* ── Compact Events Section ── */}
<EventsWrapper>
  <EventsHeader>
    <FaCalendarAlt />
    Upcoming Events
  </EventsHeader>

  {events.length === 0 ? (
    <EmptyState>
      <FaCalendarAlt size={28} />
      <p>No upcoming events scheduled.</p>
      <small>You'll be notified when new events are added.</small>
    </EmptyState>
  ) : (
    <EventList>
      {events.map((event, i) => {
        const start = fmtDate(event?.event_date);
        const end = fmtDate(event?.end_date);

        const accent = ACCENTS[i % ACCENTS.length];

        const dateLabel = start
          ? (end && end !== start ? `${start} → ${end}` : start)
          : null;

        return (
          <EventCard key={event.id} $i={i}>
            <EventAccent $c={accent} />

            <EventBody>
              <EventTitle>{event.title}</EventTitle>

              {event.description && (
                <EventDesc>{event.description}</EventDesc>
              )}
            </EventBody>

            <EventMeta>
              {dateLabel && (
                <EventDateText>{dateLabel}</EventDateText>
              )}

              {event.is_all_day ? (
                <AllDayBadge>All Day</AllDayBadge>
              ) : event.start_time ? (
                <EventTimeText>
                  <FaClock />
                  {event.start_time}
                  {event.end_time ? ` – ${event.end_time}` : ''}
                </EventTimeText>
              ) : null}
            </EventMeta>
          </EventCard>
        );
      })}
    </EventList>
  )}
</EventsWrapper>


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

          {/* Charts (Commented as in original) */}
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