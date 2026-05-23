
// // // import React, { useEffect, useState, useContext } from 'react';
// // // import styled from 'styled-components';
// // // import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight,FaCalendarAlt,FaClock} from 'react-icons/fa';
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import api from "../../api/api";
// // // import StatCard from '../../components/Dashboard/StatCard';
// // // import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // // // --- Styled Components ---
// // // const DashboardContainer = styled.div`
// // //   padding: 20px;
// // //   max-width: 1300px;
// // //   margin: 0 auto;
// // // `;

// // // const HeaderSection = styled.div`
// // //   margin-bottom: 30px;
// // //   h1 { font-size: 2.2rem; display: flex; align-items: center; gap: 12px; }
// // //   h2 { color: #555; margin-top: 8px; }
// // // `;

// // // const MainGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: 1fr 340px;
// // //   gap: 30px;
// // //   @media (max-width: 992px) {
// // //     grid-template-columns: 1fr;
// // //   }
// // // `;

// // // const LeftColumn = styled.div``;

// // // const CalendarCard = styled.div`
// // //   background: linear-gradient(135deg, #ffffff, #f8f9fa);
// // //   padding: 25px;
// // //   border-radius: 20px;
// // //   box-shadow: 0 8px 32px rgba(0,0,0,0.1);
// // //   height: fit-content;
// // //   position: sticky;
// // //   top: 20px;
// // //   overflow: hidden;
// // // `;

// // // const CalendarHeader = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: space-between;
// // //   margin-bottom: 20px;
// // //   h3 {
// // //     font-size: 1.4rem;
// // //     color: #333;
// // //     margin: 0;
// // //   }
// // //   button {
// // //     background: none;
// // //     border: none;
// // //     cursor: pointer;
// // //     font-size: 1.2rem;
// // //     color: #007BFF;
// // //     transition: color 0.2s;
// // //     &:hover { color: #0056b3; }
// // //   }
// // // `;

// // // const CalendarGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(7, 1fr);
// // //   gap: 10px;
// // //   text-align: center;
// // // `;

// // // const WeekDay = styled.div`
// // //   font-weight: 600;
// // //   color: #555;
// // //   padding: 10px 0;
// // //   font-size: 0.95rem;
// // // `;

// // // const Day = styled.div`
// // //   position: relative;
// // //   padding: 12px;
// // //   border-radius: 50%;
// // //   transition: all 0.3s ease;
// // //   cursor: pointer;
// // //   font-size: 1rem;
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   &:hover {
// // //     background: #e9ecef;
// // //     transform: translateY(-2px);
// // //     box-shadow: 0 4px 12px rgba(0,123,255,0.15);
// // //   }
// // //   ${({ isToday }) => isToday && `
// // //     background: #007BFF !important;
// // //     color: white !important;
// // //     font-weight: bold;
// // //     box-shadow: 0 4px 12px rgba(0,123,255,0.3);
// // //   `}
// // //   ${({ isHoliday }) => isHoliday && `
// // //     background: linear-gradient(135deg, #ff6b6b, #feca57) !important;
// // //     color: white !important;
// // //     font-weight: bold;
// // //     box-shadow: 0 4px 12px rgba(255,107,107,0.3);
// // //   `}
// // //   ${({ isOtherMonth }) => isOtherMonth && `
// // //     color: #adb5bd;
// // //   `}
// // // `;

// // // const Tooltip = styled.span`
// // //   position: absolute;
// // //   bottom: 120%;
// // //   left: 50%;
// // //   transform: translateX(-50%);
// // //   background: rgba(0,0,0,0.85);
// // //   color: white;
// // //   padding: 8px 12px;
// // //   border-radius: 8px;
// // //   font-size: 0.85rem;
// // //   white-space: nowrap;
// // //   opacity: 0;
// // //   visibility: hidden;
// // //   transition: opacity 0.3s, visibility 0.3s;
// // //   z-index: 10;
// // //   pointer-events: none;
// // //   ${Day}:hover & {
// // //     opacity: 1;
// // //     visibility: visible;
// // //   }
// // // `;

// // // const DashboardGrid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
// // //   gap: 20px;
// // //   margin-bottom: 30px;
// // // `;

// // // const Section = styled.div`
// // //   background: #fff;
// // //   padding: 20px;
// // //   border-radius: 12px;
// // //   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// // // `;

// // // const NoticeCard = styled(Section)`
// // //   background: linear-gradient(135deg, #fff8e1, #fff3e0);
// // //   border-left: 5px solid #ffc107;
// // //   h3 { display: flex; align-items: center; gap: 10px; color: #d97706; margin-top: 0; }
// // //   ul { margin: 15px 0 0; padding-left: 20px; }
// // //   li { margin-bottom: 8px; }
// // //   strong { color: #b45309; }
// // // `;

// // // const List = styled.ul`
// // //   list-style: none; padding: 0; margin: 10px 0 0;
// // //   li { padding: 10px 0; border-bottom: 1px solid #eee; &:last-child { border-bottom: none; }}
// // // `;

// // // const SubjectGroup = styled.div`
// // //   margin-bottom: 15px;
// // //   h4 { margin: 0 0 8px 0; color: #007BFF; }
// // //   ul { margin: 0; padding-left: 20px; }
// // //   li { font-size: 0.95rem; color: #444; }
// // // `;

// // // const TodoCard = styled(Section)`
// // //   h3 { margin-top: 0; color: #007BFF; display: flex; align-items: center; gap: 8px; }

// // //   form {
// // //     margin: 15px 0;
// // //     display: flex;
// // //     gap: 10px;
// // //   }

// // //   input[type="text"] {
// // //     flex: 1;
// // //     padding: 10px 12px;
// // //     border: 1px solid #ddd;
// // //     border-radius: 8px;
// // //     font-size: 1rem;
// // //   }

// // //   button[type="submit"] {
// // //     padding: 10px 16px;
// // //     background: #28A745;
// // //     color: white;
// // //     border: none;
// // //     border-radius: 8px;
// // //     cursor: pointer;
// // //     font-weight: bold;
// // //     &:hover { background: #218838; }
// // //   }

// // //   ul {
// // //     list-style: none;
// // //     padding: 0;
// // //     margin: 0;
// // //   }

// // //   li {
// // //     display: flex;
// // //     align-items: center;
// // //     justify-content: space-between;
// // //     padding: 12px 0;
// // //     border-bottom: 1px solid #eee;
// // //     &:last-child { border-bottom: none; }
// // //   }

// // //   .task-content {
// // //     display: flex;
// // //     align-items: center;
// // //     flex: 1;
// // //     gap: 10px;
// // //   }

// // //   .task-text {
// // //     text-decoration: ${({ completed }) => completed ? 'line-through' : 'none'};
// // //     color: ${({ completed }) => completed ? '#888' : '#333'};
// // //   }

// // //   .delete-btn {
// // //     background: #DC3545;
// // //     color: white;
// // //     border: none;
// // //     padding: 6px 10px;
// // //     border-radius: 6px;
// // //     cursor: pointer;
// // //     font-size: 0.85rem;
// // //     &:hover { background: #c82333; }
// // //   }
// // // `;

// // // // --- Enhanced Calendar Component ---
// // // const SchoolCalendar = () => {
// // //   const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
// // //   const today = new Date(2026, 0, 3);

// // //   const holidays = [
// // //     { date: new Date(2026, 0, 1), name: "New Year's Day" },
// // //     { date: new Date(2026, 0, 7), name: "Constitution Day" },
// // //     { date: new Date(2026, 2, 6), name: "Independence Day" },
// // //     { date: new Date(2026, 3, 3), name: "Good Friday" },
// // //     { date: new Date(2026, 3, 6), name: "Easter Monday" },
// // //     { date: new Date(2026, 4, 1), name: "May Day" },
// // //     { date: new Date(2026, 11, 25), name: "Christmas Day" },
// // //     { date: new Date(2026, 11, 26), name: "Boxing Day" },
// // //   ];

// // //   const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// // //   const getDaysArray = () => {
// // //     const year = currentDate.getFullYear();
// // //     const month = currentDate.getMonth();
// // //     const firstDayOfMonth = new Date(year, month, 1).getDay();
// // //     const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
// // //     const lastDateOfPrevMonth = new Date(year, month, 0).getDate();

// // //     let days = [];

// // //     for (let i = firstDayOfMonth - 1; i >= 0; i--) {
// // //       days.push({ day: lastDateOfPrevMonth - i, isOtherMonth: true });
// // //     }

// // //     for (let i = 1; i <= lastDateOfMonth; i++) {
// // //       days.push({ day: i, isOtherMonth: false });
// // //     }

// // //     const remaining = 42 - days.length;
// // //     for (let i = 1; i <= remaining; i++) {
// // //       days.push({ day: i, isOtherMonth: true });
// // //     }

// // //     return days;
// // //   };

// // //   const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
// // //   const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

// // //   const isHoliday = (day, isOtherMonth) => {
// // //     if (isOtherMonth) return null;
// // //     const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
// // //     return holidays.find(h => h.date.getTime() === checkDate.getTime())?.name || null;
// // //   };

// // //   const isTodayCheck = (day, isOtherMonth) => {
// // //     if (isOtherMonth) return false;
// // //     return today.getDate() === day && today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
// // //   };

// // //   const days = getDaysArray();

// // //   return (
// // //     <CalendarCard>
// // //       <CalendarHeader>
// // //         <button onClick={handlePrevMonth}><FaChevronLeft /></button>
// // //         <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
// // //         <button onClick={handleNextMonth}><FaChevronRight /></button>
// // //       </CalendarHeader>
// // //       <CalendarGrid>
// // //         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
// // //           <WeekDay key={day}>{day}</WeekDay>
// // //         ))}
// // //         {days.map((d, index) => {
// // //           const holidayName = isHoliday(d.day, d.isOtherMonth);
// // //           const isTodayDay = isTodayCheck(d.day, d.isOtherMonth);
// // //           return (
// // //             <Day key={index} isToday={isTodayDay} isHoliday={!!holidayName} isOtherMonth={d.isOtherMonth}>
// // //               {d.day}
// // //               {holidayName && <Tooltip>{holidayName}</Tooltip>}
// // //             </Day>
// // //           );
// // //         })}
// // //       </CalendarGrid>
// // //     </CalendarCard>
// // //   );
// // // };

// // // // --- Main Component ---
// // // const TeacherDashboard = () => {
// // //   const { user } = useContext(AuthContext);
// // //   const [teacherData, setTeacherData] = useState(null);
// // //   const [todos, setTodos] = useState([]);
// // //   const [newTodoTitle, setNewTodoTitle] = useState("");
// // //   const [loading, setLoading] = useState(true);
// // //   const [loadingTodos, setLoadingTodos] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [events, setEvents] = useState([]);
// // //   // Fetch teacher data
// // //   useEffect(() => {
// // //     const fetchTeacherData = async () => {
// // //       try {
// // //         const response = await api.get("/api/teachers/me");
// // //         setTeacherData(response.data);
// // //       } catch (err) {
// // //         setError("Failed to load dashboard data");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchTeacherData();
// // //   }, []);

// // //   // Fetch todos
// // //   useEffect(() => {
// // //     const fetchTodos = async () => {
// // //       try {
// // //         const response = await api.get("/api/todos");
// // //         setTodos(response.data);
// // //       } catch (err) {
// // //         console.error("Failed to load todos");
// // //       } finally {
// // //         setLoadingTodos(false);
// // //       }
// // //     };
// // //     fetchTodos();
// // //   }, []);

// // //   // Add new todo
// // //   const addTodo = async (e) => {
// // //     e.preventDefault();
// // //     if (!newTodoTitle.trim()) return;

// // //     try {
// // //       const response = await api.post("/api/todos", { title: newTodoTitle.trim() });
// // //       setTodos([response.data, ...todos]);
// // //       setNewTodoTitle("");
// // //     } catch (err) {
// // //       alert("Failed to add task. Please try again.");
// // //     }
// // //   };

// // //   // Toggle complete
// // //   const toggleComplete = async (id) => {
// // //     try {
// // //       const response = await api.patch(`/api/todos/${id}`);
// // //       setTodos(todos.map(todo => todo.id === id ? response.data : todo));
// // //     } catch (err) {
// // //       alert("Failed to update task.");
// // //     }
// // //   };


// // //   // Fetch upcoming events
// // // useEffect(() => {
// // //   const fetchUpcomingEvents = async () => {
// // //     try {
// // //       const res = await api.get("/api/upcomingEvents");
// // //       setEvents(res.data);
// // //     } catch (err) {
// // //       console.error("Failed to fetch events", err);
// // //     }
// // //   };

// // //   fetchUpcomingEvents();
// // // }, []);




// // //   // Delete todo
// // //   const deleteTodo = async (id) => {
// // //     if (!window.confirm("Delete this task?")) return;
// // //     try {
// // //       await api.delete(`/api/todos/${id}`);
// // //       setTodos(todos.filter(todo => todo.id !== id));
// // //     } catch (err) {
// // //       alert("Failed to delete task.");
// // //     }
// // //   };

// // //   if (loading) return <p>Loading your dashboard...</p>;
// // //   if (error) return <p>{error}</p>;
// // //   if (!teacherData) return <p>No data available.</p>;

// // //   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
// // //   const homeroomCount = teacherData.homeroom_classes?.length || 0;
// // //   const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))]?.length || 0;

// // //   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
// // //     if (!acc[item.subject_name]) acc[item.subject_name] = [];
// // //     acc[item.subject_name].push(item.class_name);
// // //     return acc;
// // //   }, {}) || {};

// // //   return (
// // //     <DashboardContainer>
// // //       <HeaderSection>
// // //         <h1>Welcome back, {fullName}! 🧑‍🏫 </h1>
// // //         <h2>Your Teaching Overview – January 03, 2026</h2>
// // //       </HeaderSection>

// // //       <MainGrid>
// // //         <LeftColumn>
// // //           {/* Key Statistics */}
// // //           <DashboardGrid>
// // //             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
// // //             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
// // //             <StatCard title="To-Do Tasks" value={todos.length} icon={FaClipboardList} iconColor="#FFC107" />
// // //           </DashboardGrid>

// // //           {/* Official Notices */}
// // //           {/* <NoticeCard>
// // //             <h3><FaBullhorn /> upcoming Events</h3>
// // //             <ul>
// // //               <li><strong>Classes Resume:</strong> Most schools in Ghana return from Christmas break in early January 2026.</li>
// // //               <li><strong>Public Holidays:</strong> Jan 1 (New Year's Day), Jan 7 (Constitution Day).</li>
// // //               <li><strong>Upcoming:</strong> Independence Day – March 6, 2026.</li>
// // //             </ul>
// // //           </NoticeCard> */}

// // //           {/* Upcoming Events */}
// // // <UpcomingEventsCard>
// // //   <SectionHeader>
// // //     <FaBullhorn />
// // //     Upcoming Events
// // //   </SectionHeader>

// // //   {events.length === 0 ? (
// // //     <EmptyState>
// // //       <FaBullhorn
// // //         size={30}
// // //         style={{ opacity: 0.2, marginBottom: "10px" }}
// // //       />
// // //       <p>No upcoming events available.</p>
// // //     </EmptyState>
// // //   ) : (
// // //     events.map((event) => {
// // //       const startDate = event?.event_date
// // //         ? new Date(event.event_date)
// // //         : null;

// // //       const endDate = event?.end_date
// // //         ? new Date(event.end_date)
// // //         : null;

// // //       const formattedStart =
// // //         startDate && !isNaN(startDate.getTime())
// // //           ? startDate.toLocaleDateString("en-US", {
// // //               weekday: "short",
// // //               month: "short",
// // //               day: "numeric",
// // //             })
// // //           : "No start date";

// // //       const formattedEnd =
// // //         endDate && !isNaN(endDate.getTime())
// // //           ? endDate.toLocaleDateString("en-US", {
// // //               month: "short",
// // //               day: "numeric",
// // //             })
// // //           : null;

// // //       return (
// // //         <UpcomingEventItem key={event.id}>
// // //           <EventLeft>
// // //             <EventTitle>{event.title}</EventTitle>

// // //             {event.description && (
// // //               <EventDescription>
// // //                 {event.description}
// // //               </EventDescription>
// // //             )}
// // //           </EventLeft>

// // //           <EventRight>
// // //             <DateBadge>
// // //               <FaCalendarAlt />

// // //               <div>
// // //                 <div>{formattedStart}</div>

// // //                 {formattedEnd && (
// // //                   <small>→ {formattedEnd}</small>
// // //                 )}
// // //               </div>
// // //             </DateBadge>

// // //             {event.is_all_day ? (
// // //               <AllDayTag>All Day</AllDayTag>
// // //             ) : event.start_time ? (
// // //               <TimeBadge>
// // //                 <FaClock />
// // //                 {event.start_time}
// // //               </TimeBadge>
// // //             ) : null}
// // //           </EventRight>
// // //         </UpcomingEventItem>
// // //       );
// // //     })
// // //   )}
// // // </UpcomingEventsCard>

// // //           <hr />

// // //           {/* Classes & Subjects */}
// // //           <DashboardGrid>
// // //             <Section>
// // //               <h3>Homeroom Classes ({homeroomCount})</h3>
// // //               {homeroomCount === 0 ? <p>No homeroom classes assigned.</p> : (
// // //                 <List>
// // //                   {teacherData.homeroom_classes.map(cls => (
// // //                     <li key={cls.id}>
// // //                       <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
// // //                     </li>
// // //                   ))}
// // //                 </List>
// // //               )}
// // //             </Section>

// // //             <Section>
// // //               <h3>Subjects You Teach ({uniqueSubjects})</h3>
// // //               {uniqueSubjects === 0 ? <p>No subjects assigned yet.</p> : (
// // //                 <div>
// // //                   {Object.entries(subjectsByName).map(([subjectName, classes]) => (
// // //                     <SubjectGroup key={subjectName}>
// // //                       <h4>{subjectName}</h4>
// // //                       <ul>
// // //                         {classes.map((className, i) => (
// // //                           <li key={i}>→ {className}</li>
// // //                         ))}
// // //                       </ul>
// // //                     </SubjectGroup>
// // //                   ))}
// // //                 </div>
// // //               )}
// // //             </Section>
// // //           </DashboardGrid>

// // //           <hr />

// // //           {/* To-Do Tasks */}
// // //           <DashboardGrid>
// // //             <TodoCard>
// // //               <h3>✨ My To-Do Tasks</h3>

// // //               <form onSubmit={addTodo}>
// // //                 <input
// // //                   type="text"
// // //                   value={newTodoTitle}
// // //                   onChange={(e) => setNewTodoTitle(e.target.value)}
// // //                   placeholder="Add a new task..."
// // //                   required
// // //                 />
// // //                 <button type="submit">Add Task</button>
// // //               </form>

// // //               {loadingTodos ? (
// // //                 <p>Loading tasks...</p>
// // //               ) : todos.length === 0 ? (
// // //                 <p style={{ color: '#888', fontStyle: 'italic', textAlign: 'center' }}>
// // //                   No tasks yet. Add one above to get started!
// // //                 </p>
// // //               ) : (
// // //                 <ul>
// // //                   {todos.map(todo => (
// // //                     <li key={todo.id}>
// // //                       <div className="task-content">
// // //                         <input
// // //                           type="checkbox"
// // //                           checked={todo.completed}
// // //                           onChange={() => toggleComplete(todo.id)}
// // //                         />
// // //                         <span className="task-text" completed={todo.completed}>
// // //                           {todo.title}
// // //                         </span>
// // //                       </div>
// // //                       <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
// // //                         Delete
// // //                       </button>
// // //                     </li>
// // //                   ))}
// // //                 </ul>
// // //               )}
// // //             </TodoCard>
// // //           </DashboardGrid>

// // //           <hr />

// // //           {/* Charts */}
// // //           {/* <h2>Class Performance Insights</h2>
// // //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
// // //             <ChartsPlaceholder title="Student Performance Trends" />
// // //             <ChartsPlaceholder title="Attendance Overview" />
// // //           </div> */}
// // //         </LeftColumn>

// // //         {/* Beautiful Calendar */}
// // //         <SchoolCalendar />
// // //       </MainGrid>
// // //     </DashboardContainer>
// // //   );
// // // };



// // // const UpcomingEventsCard = styled(Section)`
// // //   background: linear-gradient(135deg, #ffffff, #f8fafc);
// // //   border-left: 5px solid #3b82f6;
// // // `;

// // // const SectionHeader = styled.h3`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 10px;
// // //   color: #1e40af;
// // //   margin-top: 0;
// // //   margin-bottom: 20px;
// // // `;

// // // const UpcomingEventItem = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   gap: 18px;
// // //   padding: 16px 0;
// // //   border-bottom: 1px solid #e5e7eb;

// // //   &:last-child {
// // //     border-bottom: none;
// // //     padding-bottom: 0;
// // //   }

// // //   @media (max-width: 768px) {
// // //     flex-direction: column;
// // //   }
// // // `;

// // // const EventLeft = styled.div`
// // //   flex: 1;
// // // `;

// // // const EventTitle = styled.h4`
// // //   margin: 0 0 6px 0;
// // //   color: #111827;
// // //   font-size: 1rem;
// // // `;

// // // const EventDescription = styled.p`
// // //   margin: 0;
// // //   color: #6b7280;
// // //   font-size: 0.9rem;
// // //   line-height: 1.5;
// // // `;

// // // const EventRight = styled.div`
// // //   display: flex;
// // //   flex-direction: column;
// // //   align-items: flex-end;
// // //   gap: 10px;

// // //   @media (max-width: 768px) {
// // //     align-items: flex-start;
// // //   }
// // // `;

// // // const DateBadge = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 10px;
// // //   background: #eff6ff;
// // //   color: #1d4ed8;
// // //   padding: 10px 14px;
// // //   border-radius: 12px;
// // //   font-size: 0.88rem;
// // //   font-weight: 600;

// // //   small {
// // //     display: block;
// // //     color: #64748b;
// // //     margin-top: 2px;
// // //     font-size: 0.75rem;
// // //   }
// // // `;

// // // const TimeBadge = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 6px;
// // //   background: #f8fafc;
// // //   color: #334155;
// // //   padding: 7px 12px;
// // //   border-radius: 999px;
// // //   font-size: 0.8rem;
// // //   font-weight: 500;
// // // `;

// // // const AllDayTag = styled.div`
// // //   background: linear-gradient(135deg, #10b981, #059669);
// // //   color: white;
// // //   padding: 7px 12px;
// // //   border-radius: 999px;
// // //   font-size: 0.78rem;
// // //   font-weight: 600;
// // // `;

// // // const EmptyState = styled.div`
// // //   text-align: center;
// // //   padding: 30px 20px;
// // //   color: #64748b;

// // //   p {
// // //     margin: 0;
// // //   }
// // // `;

// // // export default TeacherDashboard;
















// // import React, { useEffect, useState, useContext } from 'react';
// // import styled, {keyframes} from 'styled-components';
// // import { FaGraduationCap, FaClipboardList, FaChalkboardTeacher, FaBullhorn, FaChevronLeft, FaChevronRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";
// // import StatCard from '../../components/Dashboard/StatCard';
// // import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// // // --- Styled Components ---
// // const DashboardContainer = styled.div`
// //   padding: 20px;
// //   max-width: 1300px;
// //   margin: 0 auto;
// // `;

// // const HeaderSection = styled.div`
// //   margin-bottom: 30px;
// //   h1 { font-size: 2.2rem; display: flex; align-items: center; gap: 12px; }
// //   h2 { color: #555; margin-top: 8px; }
// // `;

// // const MainGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 1fr 340px;
// //   gap: 30px;
// //   @media (max-width: 992px) {
// //     grid-template-columns: 1fr;
// //   }
// // `;

// // const LeftColumn = styled.div``;

// // const CalendarCard = styled.div`
// //   background: linear-gradient(135deg, #ffffff, #f8f9fa);
// //   padding: 25px;
// //   border-radius: 20px;
// //   box-shadow: 0 8px 32px rgba(0,0,0,0.1);
// //   height: fit-content;
// //   position: sticky;
// //   top: 20px;
// //   overflow: hidden;
// // `;

// // const CalendarHeader = styled.div`
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   margin-bottom: 20px;
// //   h3 {
// //     font-size: 1.4rem;
// //     color: #333;
// //     margin: 0;
// //   }
// //   button {
// //     background: none;
// //     border: none;
// //     cursor: pointer;
// //     font-size: 1.2rem;
// //     color: #007BFF;
// //     transition: color 0.2s;
// //     &:hover { color: #0056b3; }
// //   }
// // `;

// // const CalendarGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(7, 1fr);
// //   gap: 10px;
// //   text-align: center;
// // `;

// // const WeekDay = styled.div`
// //   font-weight: 600;
// //   color: #555;
// //   padding: 10px 0;
// //   font-size: 0.95rem;
// // `;

// // const Day = styled.div`
// //   position: relative;
// //   padding: 12px;
// //   border-radius: 50%;
// //   transition: all 0.3s ease;
// //   cursor: pointer;
// //   font-size: 1rem;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   &:hover {
// //     background: #e9ecef;
// //     transform: translateY(-2px);
// //     box-shadow: 0 4px 12px rgba(0,123,255,0.15);
// //   }
// //   ${({ isToday }) => isToday && `
// //     background: #007BFF !important;
// //     color: white !important;
// //     font-weight: bold;
// //     box-shadow: 0 4px 12px rgba(0,123,255,0.3);
// //   `}
// //   ${({ isHoliday }) => isHoliday && `
// //     background: linear-gradient(135deg, #ff6b6b, #feca57) !important;
// //     color: white !important;
// //     font-weight: bold;
// //     box-shadow: 0 4px 12px rgba(255,107,107,0.3);
// //   `}
// //   ${({ isOtherMonth }) => isOtherMonth && `
// //     color: #adb5bd;
// //   `}
// // `;

// // const Tooltip = styled.span`
// //   position: absolute;
// //   bottom: 120%;
// //   left: 50%;
// //   transform: translateX(-50%);
// //   background: rgba(0,0,0,0.85);
// //   color: white;
// //   padding: 8px 12px;
// //   border-radius: 8px;
// //   font-size: 0.85rem;
// //   white-space: nowrap;
// //   opacity: 0;
// //   visibility: hidden;
// //   transition: opacity 0.3s, visibility 0.3s;
// //   z-index: 10;
// //   pointer-events: none;
// //   ${Day}:hover & {
// //     opacity: 1;
// //     visibility: visible;
// //   }
// // `;

// // const DashboardGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
// //   gap: 20px;
// //   margin-bottom: 30px;
// // `;

// // const Section = styled.div`
// //   background: #fff;
// //   padding: 20px;
// //   border-radius: 12px;
// //   box-shadow: 0 4px 12px rgba(0,0,0,0.05);
// // `;

// // const NoticeCard = styled(Section)`
// //   background: linear-gradient(135deg, #fff8e1, #fff3e0);
// //   border-left: 5px solid #ffc107;
// //   h3 { display: flex; align-items: center; gap: 10px; color: #d97706; margin-top: 0; }
// //   ul { margin: 15px 0 0; padding-left: 20px; }
// //   li { margin-bottom: 8px; }
// //   strong { color: #b45309; }
// // `;

// // const List = styled.ul`
// //   list-style: none; padding: 0; margin: 10px 0 0;
// //   li { padding: 10px 0; border-bottom: 1px solid #eee; &:last-child { border-bottom: none; }}
// // `;

// // const SubjectGroup = styled.div`
// //   margin-bottom: 15px;
// //   h4 { margin: 0 0 8px 0; color: #007BFF; }
// //   ul { margin: 0; padding-left: 20px; }
// //   li { font-size: 0.95rem; color: #444; }
// // `;

// // const TodoCard = styled(Section)`
// //   h3 { margin-top: 0; color: #007BFF; display: flex; align-items: center; gap: 8px; }
// //   form {
// //     margin: 15px 0;
// //     display: flex;
// //     gap: 10px;
// //   }
// //   input[type="text"] {
// //     flex: 1;
// //     padding: 10px 12px;
// //     border: 1px solid #ddd;
// //     border-radius: 8px;
// //     font-size: 1rem;
// //   }
// //   button[type="submit"] {
// //     padding: 10px 16px;
// //     background: #28A745;
// //     color: white;
// //     border: none;
// //     border-radius: 8px;
// //     cursor: pointer;
// //     font-weight: bold;
// //     &:hover { background: #218838; }
// //   }
// //   ul {
// //     list-style: none;
// //     padding: 0;
// //     margin: 0;
// //   }
// //   li {
// //     display: flex;
// //     align-items: center;
// //     justify-content: space-between;
// //     padding: 12px 0;
// //     border-bottom: 1px solid #eee;
// //     &:last-child { border-bottom: none; }
// //   }
// //   .task-content {
// //     display: flex;
// //     align-items: center;
// //     flex: 1;
// //     gap: 10px;
// //   }
// //   .task-text {
// //     text-decoration: ${({ completed }) => completed ? 'line-through' : 'none'};
// //     color: ${({ completed }) => completed ? '#888' : '#333'};
// //   }
// //   .delete-btn {
// //     background: #DC3545;
// //     color: white;
// //     border: none;
// //     padding: 6px 10px;
// //     border-radius: 6px;
// //     cursor: pointer;
// //     font-size: 0.85rem;
// //     &:hover { background: #c82333; }
// //   }
// // `;

// // //////////////////////////////////////////////////////////////////////////////////////////////////////////


// // // ─── Compact Events Section ──────────────────────────────────
// // const fadeUp = keyframes`
// //   from { opacity: 0; transform: translateY(6px); }
// //   to   { opacity: 1; transform: translateY(0); }
// // `;

// // const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// // const EventsWrapper = styled.div`
// //   background: #ffffff;
// //   border: 1px solid #e8edf5;
// //   border-radius: 16px;
// //   padding: 16px 18px;
// //   box-shadow: 0 2px 14px rgba(15, 30, 80, 0.06);
// //   margin-bottom: 30px;
// // `;

// // const EventsHeader = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 7px;
// //   font-size: 0.92rem;
// //   font-weight: 700;
// //   color: #0f172a;
// //   letter-spacing: -0.01em;
// //   margin-bottom: 12px;
// //   padding-bottom: 11px;
// //   border-bottom: 1px solid #f1f5f9;

// //   svg {
// //     color: #3b82f6;
// //     font-size: 0.82rem;
// //     flex-shrink: 0;
// //   }
// // `;

// // const EventList = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 7px;
// //   max-height: 280px;
// //   overflow-y: auto;
// //   padding-right: 2px;

// //   scrollbar-width: thin;
// //   scrollbar-color: #e2e8f0 transparent;

// //   &::-webkit-scrollbar {
// //     width: 3px;
// //   }

// //   &::-webkit-scrollbar-track {
// //     background: transparent;
// //   }

// //   &::-webkit-scrollbar-thumb {
// //     background: #e2e8f0;
// //     border-radius: 4px;
// //   }
// // `;

// // const EventCard = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   padding: 10px 12px;
// //   background: #f8fafc;
// //   border: 1px solid #eef2f8;
// //   border-radius: 11px;
// //   animation: ${fadeUp} 0.28s ease both;
// //   animation-delay: ${({ $i }) => $i * 0.055}s;
// //   transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;

// //   &:hover {
// //     background: #eff6ff;
// //     border-color: #bfdbfe;
// //     box-shadow: 0 4px 12px rgba(59, 130, 246, 0.09);
// //   }
// // `;

// // const EventAccent = styled.div`
// //   width: 3px;
// //   min-height: 34px;
// //   align-self: stretch;
// //   border-radius: 3px;
// //   background: ${({ $c }) => $c};
// //   flex-shrink: 0;
// // `;

// // const EventBody = styled.div`
// //   flex: 1;
// //   min-width: 0;
// // `;

// // const EventTitle = styled.p`
// //   font-size: 0.85rem;
// //   font-weight: 700;
// //   color: #1e293b;
// //   margin: 0 0 2px;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// // `;

// // const EventDesc = styled.p`
// //   font-size: 0.76rem;
// //   color: #64748b;
// //   margin: 0;
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// // `;

// // const EventMeta = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: flex-end;
// //   gap: 3px;
// //   flex-shrink: 0;
// // `;

// // const EventDateText = styled.span`
// //   font-size: 0.73rem;
// //   font-weight: 700;
// //   color: #1d4ed8;
// //   white-space: nowrap;
// // `;

// // const EventTimeText = styled.span`
// //   display: flex;
// //   align-items: center;
// //   gap: 3px;
// //   font-size: 0.7rem;
// //   color: #64748b;

// //   svg {
// //     font-size: 0.6rem;
// //   }
// // `;

// // const AllDayBadge = styled.span`
// //   font-size: 0.65rem;
// //   font-weight: 700;
// //   color: #059669;
// //   background: #d1fae5;
// //   padding: 2px 7px;
// //   border-radius: 20px;
// //   text-transform: uppercase;
// //   letter-spacing: 0.03em;
// // `;

// // // --- Enhanced Calendar Component ---
// // const SchoolCalendar = () => {
// //   const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
// //   const today = new Date(2026, 0, 3);
// //   const holidays = [
// //     { date: new Date(2026, 0, 1), name: "New Year's Day" },
// //     { date: new Date(2026, 0, 7), name: "Constitution Day" },
// //     { date: new Date(2026, 2, 6), name: "Independence Day" },
// //     { date: new Date(2026, 3, 3), name: "Good Friday" },
// //     { date: new Date(2026, 3, 6), name: "Easter Monday" },
// //     { date: new Date(2026, 4, 1), name: "May Day" },
// //     { date: new Date(2026, 11, 25), name: "Christmas Day" },
// //     { date: new Date(2026, 11, 26), name: "Boxing Day" },
// //   ];
// //   const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// //   const getDaysArray = () => {
// //     const year = currentDate.getFullYear();
// //     const month = currentDate.getMonth();
// //     const firstDayOfMonth = new Date(year, month, 1).getDay();
// //     const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
// //     const lastDateOfPrevMonth = new Date(year, month, 0).getDate();
// //     let days = [];
// //     for (let i = firstDayOfMonth - 1; i >= 0; i--) {
// //       days.push({ day: lastDateOfPrevMonth - i, isOtherMonth: true });
// //     }
// //     for (let i = 1; i <= lastDateOfMonth; i++) {
// //       days.push({ day: i, isOtherMonth: false });
// //     }
// //     const remaining = 42 - days.length;
// //     for (let i = 1; i <= remaining; i++) {
// //       days.push({ day: i, isOtherMonth: true });
// //     }
// //     return days;
// //   };

// //   const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
// //   const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

// //   const isHoliday = (day, isOtherMonth) => {
// //     if (isOtherMonth) return null;
// //     const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
// //     return holidays.find(h => h.date.getTime() === checkDate.getTime())?.name || null;
// //   };

// //   const isTodayCheck = (day, isOtherMonth) => {
// //     if (isOtherMonth) return false;
// //     return today.getDate() === day && today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
// //   };

// //   const days = getDaysArray();

// //   return (
// //     <CalendarCard>
// //       <CalendarHeader>
// //         <button onClick={handlePrevMonth}><FaChevronLeft /></button>
// //         <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
// //         <button onClick={handleNextMonth}><FaChevronRight /></button>
// //       </CalendarHeader>
// //       <CalendarGrid>
// //         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
// //           <WeekDay key={day}>{day}</WeekDay>
// //         ))}
// //         {days.map((d, index) => {
// //           const holidayName = isHoliday(d.day, d.isOtherMonth);
// //           const isTodayDay = isTodayCheck(d.day, d.isOtherMonth);
// //           return (
// //             <Day key={index} isToday={isTodayDay} isHoliday={!!holidayName} isOtherMonth={d.isOtherMonth}>
// //               {d.day}
// //               {holidayName && <Tooltip>{holidayName}</Tooltip>}
// //             </Day>
// //           );
// //         })}
// //       </CalendarGrid>
// //     </CalendarCard>
// //   );
// // };


// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 25px 20px;
// //   color: #64748b;
// //   p {
// //     margin: 0;
// //   }
// // `;

// // // --- Main Component ---

// // const fmtDate = (str) => {
// //   const d = new Date(str);

// //   if (!str || isNaN(d)) return null;

// //   return d.toLocaleDateString('en-US', {
// //     month: 'short',
// //     day: 'numeric',
// //     year: 'numeric',
// //   });
// // };


// // const TeacherDashboard = () => {
// //   const { user } = useContext(AuthContext);
// //   const [teacherData, setTeacherData] = useState(null);
// //   const [todos, setTodos] = useState([]);
// //   const [newTodoTitle, setNewTodoTitle] = useState("");
// //   const [loading, setLoading] = useState(true);
// //   const [loadingTodos, setLoadingTodos] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [events, setEvents] = useState([]);

// //   // Fetch teacher data
// //   useEffect(() => {
// //     const fetchTeacherData = async () => {
// //       try {
// //         const response = await api.get("/api/teachers/me");
// //         setTeacherData(response.data);
// //       } catch (err) {
// //         setError("Failed to load dashboard data");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchTeacherData();
// //   }, []);

// //   // Fetch todos
// //   useEffect(() => {
// //     const fetchTodos = async () => {
// //       try {
// //         const response = await api.get("/api/todos");
// //         setTodos(response.data);
// //       } catch (err) {
// //         console.error("Failed to load todos");
// //       } finally {
// //         setLoadingTodos(false);
// //       }
// //     };
// //     fetchTodos();
// //   }, []);

// //   // Add new todo
// //   const addTodo = async (e) => {
// //     e.preventDefault();
// //     if (!newTodoTitle.trim()) return;
// //     try {
// //       const response = await api.post("/api/todos", { title: newTodoTitle.trim() });
// //       setTodos([response.data, ...todos]);
// //       setNewTodoTitle("");
// //     } catch (err) {
// //       alert("Failed to add task. Please try again.");
// //     }
// //   };

// //   // Toggle complete
// //   const toggleComplete = async (id) => {
// //     try {
// //       const response = await api.patch(`/api/todos/${id}`);
// //       setTodos(todos.map(todo => todo.id === id ? response.data : todo));
// //     } catch (err) {
// //       alert("Failed to update task.");
// //     }
// //   };




// // useEffect(() => {
// //   const fetchUpcomingEvents = async () => {
// //     try {
// //       const res = await api.get("/api/upcomingEvents");

// //       const filtered = res.data.filter(event => {
// //         return !event.role || event.role === "all" || event.role === "teacher"
// //       });

// //       setEvents(filtered);
// //     } catch (err) {
// //       console.error("Failed to fetch events", err);
// //     }
// //   };

// //   fetchUpcomingEvents();
// // }, []);




// //   // Delete todo
// //   const deleteTodo = async (id) => {
// //     if (!window.confirm("Delete this task?")) return;
// //     try {
// //       await api.delete(`/api/todos/${id}`);
// //       setTodos(todos.filter(todo => todo.id !== id));
// //     } catch (err) {
// //       alert("Failed to delete task.");
// //     }
// //   };

// //   if (loading) return <p>Loading your dashboard...</p>;
// //   if (error) return <p>{error}</p>;
// //   if (!teacherData) return <p>No data available.</p>;

// //   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
// //   const homeroomCount = teacherData.homeroom_classes?.length || 0;
// //   const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))]?.length || 0;
// //   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
// //     if (!acc[item.subject_name]) acc[item.subject_name] = [];
// //     acc[item.subject_name].push(item.class_name);
// //     return acc;
// //   }, {}) || {};

// //   return (
// //     <DashboardContainer>
// //       <HeaderSection>
// //         <h1>Welcome back, {fullName}! 🧑‍🏫 </h1>
// //         <h2>Your Teaching Overview – January 03, 2026</h2>
// //       </HeaderSection>

// //       <MainGrid>
// //         <LeftColumn>
// //           {/* Key Statistics */}
// //           <DashboardGrid>
// //             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor="#007BFF" />
// //             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#28A745" />
// //             <StatCard title="To-Do Tasks" value={todos.length} icon={FaClipboardList} iconColor="#FFC107" />
// //           </DashboardGrid>





// //           {/* Classes & Subjects */}
// //           <DashboardGrid>
// //             <Section>
// //               <h3>Homeroom Classes ({homeroomCount})</h3>
// //               {homeroomCount === 0 ? <p>No homeroom classes assigned.</p> : (
// //                 <List>
// //                   {teacherData.homeroom_classes.map(cls => (
// //                     <li key={cls.id}>
// //                       <strong>{cls.name}</strong> ({cls.class_code}) - Grade {cls.grade_level}
// //                     </li>
// //                   ))}
// //                 </List>
// //               )}
// //             </Section>
// //             <Section>
// //               <h3>Subjects You Teach ({uniqueSubjects})</h3>
// //               {uniqueSubjects === 0 ? <p>No subjects assigned yet.</p> : (
// //                 <div>
// //                   {Object.entries(subjectsByName).map(([subjectName, classes]) => (
// //                     <SubjectGroup key={subjectName}>
// //                       <h4>{subjectName}</h4>
// //                       <ul>
// //                         {classes.map((className, i) => (
// //                           <li key={i}>→ {className}</li>
// //                         ))}
// //                       </ul>
// //                     </SubjectGroup>
// //                   ))}
// //                 </div>
// //               )}
// //             </Section>
// //           </DashboardGrid>



// //           {/* ── Compact Events Section ── */}
// // <EventsWrapper>
// //   <EventsHeader>
// //     <FaCalendarAlt />
// //     Upcoming Events
// //   </EventsHeader>

// //   {events.length === 0 ? (
// //     <EmptyState>
// //       <FaCalendarAlt size={28} />
// //       <p>No upcoming events scheduled.</p>
// //       <small>You'll be notified when new events are added.</small>
// //     </EmptyState>
// //   ) : (
// //     <EventList>
// //       {events.map((event, i) => {
// //         const start = fmtDate(event?.event_date);
// //         const end = fmtDate(event?.end_date);

// //         const accent = ACCENTS[i % ACCENTS.length];

// //         const dateLabel = start
// //           ? (end && end !== start ? `${start} → ${end}` : start)
// //           : null;

// //         return (
// //           <EventCard key={event.id} $i={i}>
// //             <EventAccent $c={accent} />

// //             <EventBody>
// //               <EventTitle>{event.title}</EventTitle>

// //               {event.description && (
// //                 <EventDesc>{event.description}</EventDesc>
// //               )}
// //             </EventBody>

// //             <EventMeta>
// //               {dateLabel && (
// //                 <EventDateText>{dateLabel}</EventDateText>
// //               )}

// //               {event.is_all_day ? (
// //                 <AllDayBadge>All Day</AllDayBadge>
// //               ) : event.start_time ? (
// //                 <EventTimeText>
// //                   <FaClock />
// //                   {event.start_time}
// //                   {event.end_time ? ` – ${event.end_time}` : ''}
// //                 </EventTimeText>
// //               ) : null}
// //             </EventMeta>
// //           </EventCard>
// //         );
// //       })}
// //     </EventList>
// //   )}
// // </EventsWrapper>


// //           <hr />

// //           {/* To-Do Tasks */}
// //           <DashboardGrid>
// //             <TodoCard>
// //               <h3>✨ My To-Do Tasks</h3>
// //               <form onSubmit={addTodo}>
// //                 <input
// //                   type="text"
// //                   value={newTodoTitle}
// //                   onChange={(e) => setNewTodoTitle(e.target.value)}
// //                   placeholder="Add a new task..."
// //                   required
// //                 />
// //                 <button type="submit">Add Task</button>
// //               </form>
// //               {loadingTodos ? (
// //                 <p>Loading tasks...</p>
// //               ) : todos.length === 0 ? (
// //                 <p style={{ color: '#888', fontStyle: 'italic', textAlign: 'center' }}>
// //                   No tasks yet. Add one above to get started!
// //                 </p>
// //               ) : (
// //                 <ul>
// //                   {todos.map(todo => (
// //                     <li key={todo.id}>
// //                       <div className="task-content">
// //                         <input
// //                           type="checkbox"
// //                           checked={todo.completed}
// //                           onChange={() => toggleComplete(todo.id)}
// //                         />
// //                         <span className="task-text" completed={todo.completed}>
// //                           {todo.title}
// //                         </span>
// //                       </div>
// //                       <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
// //                         Delete
// //                       </button>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </TodoCard>
// //           </DashboardGrid>

// //           <hr />


// //         </LeftColumn>

// //         {/* Beautiful Calendar */}
// //         <SchoolCalendar />
// //       </MainGrid>
// //     </DashboardContainer>
// //   );
// // };

// // export default TeacherDashboard;




// import React, { useEffect, useState, useContext } from 'react';
// import styled, { keyframes, useTheme } from 'styled-components';
// import {
//   FaGraduationCap, FaClipboardList, FaChalkboardTeacher,
//   FaChevronLeft, FaChevronRight, FaCalendarAlt, FaClock,
//   FaPlus, FaTrash, FaCheck,
// } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import { useToast } from '../../components/Global/Toast';

// /* ─── Animations ─────────────────────────────────── */
// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(8px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// /* ─── Layout ──────────────────────────────────────── */
// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   max-width: 1300px;
//   margin: 0 auto;

//   @media (max-width: 768px) { padding: 16px; }
// `;

// const PageHeader = styled.div`
//   margin-bottom: 28px;

//   h1 {
//     margin: 0 0 6px;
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
//     font-size: 0.88rem;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 320px;
//   gap: 24px;

//   @media (max-width: 992px) { grid-template-columns: 1fr; }
// `;

// const LeftCol = styled.div``;

// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//   gap: 16px;
//   margin-bottom: 24px;
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;

//   @media (max-width: 480px) { padding: 14px; border-radius: 12px; }
// `;

// const CardTitle = styled.h3`
//   margin: 0 0 16px;
//   font-size: 1rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: color 0.35s;
// `;

// const TwoColGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//   gap: 16px;
//   margin-bottom: 24px;
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0;

//   li {
//     padding: 10px 0;
//     border-bottom: 1px solid ${({ theme }) => theme.border};
//     font-size: 13.5px;
//     color: ${({ theme }) => theme.text};
//     font-family: 'Sora', sans-serif;
//     transition: color 0.35s, border-color 0.35s;

//     &:last-child { border-bottom: none; }
//   }
// `;

// const SubjectGroup = styled.div`
//   margin-bottom: 14px;

//   h4 {
//     margin: 0 0 6px;
//     color: ${({ theme }) => theme.primary};
//     font-size: 13.5px;
//     font-family: 'Sora', sans-serif;
//     font-weight: 700;
//     transition: color 0.35s;
//   }

//   ul {
//     margin: 0;
//     padding-left: 16px;
//     list-style: none;
//   }

//   li {
//     font-size: 13px;
//     color: ${({ theme }) => theme.muted};
//     padding: 3px 0;
//     font-family: 'Sora', sans-serif;
//     transition: color 0.35s;

//     &::before { content: '→ '; color: ${({ theme }) => theme.primary}; }
//   }
// `;

// const Divider = styled.hr`
//   border: none;
//   border-top: 1px solid ${({ theme }) => theme.border};
//   margin: 20px 0;
//   transition: border-color 0.35s;
// `;

// /* ─── Todo ────────────────────────────────────────── */
// const TodoForm = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 16px;

//   @media (max-width: 480px) { flex-direction: column; }
// `;

// const TodoInput = styled.input`
//   flex: 1;
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const TodoAddBtn = styled.button`
//   padding: 11px 16px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff;
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   white-space: nowrap;
//   transition: opacity 0.2s;

//   &:hover { opacity: 0.88; }
// `;

// const TodoList = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0;
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// `;

// const TodoItem = styled.li`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: background 0.2s, border-color 0.35s;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const TodoCheck = styled.button`
//   width: 22px;
//   height: 22px;
//   border-radius: 6px;
//   border: 2px solid ${({ $done, theme }) => $done ? theme.primary : theme.border};
//   background: ${({ $done, theme }) => $done ? theme.primary : 'transparent'};
//   color: #fff;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
//   transition: all 0.2s;
// `;

// const TodoText = styled.span`
//   flex: 1;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ $done, theme }) => $done ? theme.muted : theme.text};
//   text-decoration: ${({ $done }) => $done ? 'line-through' : 'none'};
//   transition: color 0.35s;
// `;

// const TodoDeleteBtn = styled.button`
//   width: 30px;
//   height: 30px;
//   border-radius: 8px;
//   border: none;
//   background: rgba(239,68,68,0.1);
//   color: #ef4444;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: background 0.2s;

//   &:hover { background: rgba(239,68,68,0.2); }
// `;

// /* ─── Events ──────────────────────────────────────── */
// const EventsWrapper = styled(Card)`
//   margin-bottom: 24px;
// `;

// const EventsHead = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 7px;
//   font-size: 0.88rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 12px;
//   padding-bottom: 12px;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: color 0.35s, border-color 0.35s;

//   svg { color: #3b82f6; flex-shrink: 0; }
// `;

// const EventList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 7px;
//   max-height: 280px;
//   overflow-y: auto;
//   scrollbar-width: thin;
//   scrollbar-color: ${({ theme }) => theme.border} transparent;

//   &::-webkit-scrollbar { width: 3px; }
//   &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
// `;

// const EventCard = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 10px 12px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 11px;
//   animation: ${fadeUp} 0.28s ease both;
//   animation-delay: ${({ $i }) => $i * 0.05}s;
//   transition: background 0.18s, border-color 0.18s;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     border-color: ${({ theme }) => theme.primary};
//   }
// `;

// const EventAccent = styled.div`
//   width: 3px;
//   min-height: 34px;
//   align-self: stretch;
//   border-radius: 3px;
//   background: ${({ $c }) => $c};
//   flex-shrink: 0;
// `;

// const EventBody = styled.div`
//   flex: 1;
//   min-width: 0;
// `;

// const EventTitle = styled.p`
//   font-size: 0.84rem;
//   font-weight: 700;
//   color: ${({ theme }) => theme.text};
//   margin: 0 0 2px;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;
// `;

// const EventDesc = styled.p`
//   font-size: 0.75rem;
//   color: ${({ theme }) => theme.muted};
//   margin: 0;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;
// `;

// const EventMeta = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: flex-end;
//   gap: 3px;
//   flex-shrink: 0;
// `;

// const EventDate = styled.span`
//   font-size: 0.72rem;
//   font-weight: 700;
//   color: ${({ theme }) => theme.primary};
//   white-space: nowrap;
//   font-family: 'JetBrains Mono', monospace;
//   transition: color 0.35s;
// `;

// const EventTime = styled.span`
//   display: flex;
//   align-items: center;
//   gap: 3px;
//   font-size: 0.7rem;
//   color: ${({ theme }) => theme.muted};
//   transition: color 0.35s;
// `;

// const AllDayBadge = styled.span`
//   font-size: 0.62rem;
//   font-weight: 700;
//   color: #059669;
//   background: #d1fae5;
//   padding: 2px 7px;
//   border-radius: 20px;
//   text-transform: uppercase;
//   letter-spacing: 0.04em;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 32px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 13px;
//   transition: color 0.35s;

//   p { margin: 8px 0 4px; font-weight: 600; }
//   small { font-size: 11.5px; }
// `;

// /* ─── Calendar ────────────────────────────────────── */
// const CalendarCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   height: fit-content;
//   position: sticky;
//   top: 20px;
//   transition: background 0.35s, border-color 0.35s;

//   @media (max-width: 992px) { position: static; }
// `;

// const CalendarHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 16px;

//   h3 {
//     font-size: 1rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     margin: 0;
//     transition: color 0.35s;
//   }

//   button {
//     width: 32px;
//     height: 32px;
//     border-radius: 8px;
//     border: 1px solid ${({ theme }) => theme.border};
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.primary};
//     cursor: pointer;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     transition: background 0.2s;

//     &:hover { background: ${({ theme }) => theme.hoverBg}; }
//   }
// `;

// const CalGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(7, 1fr);
//   gap: 4px;
//   text-align: center;
// `;

// const WeekDay = styled.div`
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
//   padding: 8px 0;
//   text-transform: uppercase;
//   letter-spacing: 0.04em;
//   transition: color 0.35s;
// `;

// const Day = styled.div`
//   position: relative;
//   aspect-ratio: 1;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 12px;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;
//   color: ${({ theme }) => theme.text};

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }

//   ${({ isToday }) => isToday && `
//     background: #3b82f6 !important;
//     color: white !important;
//     font-weight: 800;
//     box-shadow: 0 4px 12px rgba(59,130,246,0.35);
//   `}

//   ${({ isHoliday }) => isHoliday && `
//     background: linear-gradient(135deg, #ff6b6b, #feca57) !important;
//     color: white !important;
//     font-weight: 800;
//   `}

//   ${({ isOtherMonth }) => isOtherMonth && `
//     opacity: 0.3;
//   `}
// `;

// const Tooltip = styled.span`
//   position: absolute;
//   bottom: 120%;
//   left: 50%;
//   transform: translateX(-50%);
//   background: rgba(0,0,0,0.88);
//   color: white;
//   padding: 5px 10px;
//   border-radius: 6px;
//   font-size: 11px;
//   white-space: nowrap;
//   opacity: 0;
//   visibility: hidden;
//   pointer-events: none;
//   z-index: 10;
//   transition: opacity 0.2s, visibility 0.2s;

//   ${Day}:hover & { opacity: 1; visibility: visible; }
// `;

// /* ─── Helper ──────────────────────────────────────── */
// const fmtDate = (str) => {
//   const d = new Date(str);
//   if (!str || isNaN(d)) return null;
//   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// };

// /* ─── Calendar Sub-component ─────────────────────── */
// const SchoolCalendar = () => {
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const today = new Date();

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

//   const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

//   const getDaysArray = () => {
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const firstDay = new Date(year, month, 1).getDay();
//     const lastDate = new Date(year, month + 1, 0).getDate();
//     const prevLast = new Date(year, month, 0).getDate();
//     const days = [];
//     for (let i = firstDay - 1; i >= 0; i--) days.push({ day: prevLast - i, isOtherMonth: true });
//     for (let i = 1; i <= lastDate; i++) days.push({ day: i, isOtherMonth: false });
//     const rem = 42 - days.length;
//     for (let i = 1; i <= rem; i++) days.push({ day: i, isOtherMonth: true });
//     return days;
//   };

//   const isHoliday = (day, isOtherMonth) => {
//     if (isOtherMonth) return null;
//     const check = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
//     return holidays.find(h => h.date.getTime() === check.getTime())?.name || null;
//   };

//   const isToday = (day, isOtherMonth) => {
//     if (isOtherMonth) return false;
//     return today.getDate() === day && today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
//   };

//   return (
//     <CalendarCard>
//       <CalendarHeader>
//         <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
//           <FaChevronLeft size={11} />
//         </button>
//         <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
//         <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
//           <FaChevronRight size={11} />
//         </button>
//       </CalendarHeader>
//       <CalGrid>
//         {['S','M','T','W','T','F','S'].map((d, i) => <WeekDay key={i}>{d}</WeekDay>)}
//         {getDaysArray().map((d, i) => {
//           const holidayName = isHoliday(d.day, d.isOtherMonth);
//           const todayDay = isToday(d.day, d.isOtherMonth);
//           return (
//             <Day key={i} isToday={todayDay} isHoliday={!!holidayName} isOtherMonth={d.isOtherMonth}>
//               {d.day}
//               {holidayName && <Tooltip>{holidayName}</Tooltip>}
//             </Day>
//           );
//         })}
//       </CalGrid>
//     </CalendarCard>
//   );
// };

// /* ─── Main Component ─────────────────────────────── */
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [teacherData, setTeacherData] = useState(null);
//   const [todos, setTodos] = useState([]);
//   const [newTodoTitle, setNewTodoTitle] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [loadingTodos, setLoadingTodos] = useState(true);
//   const [error, setError] = useState(null);
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     api.get("/api/teachers/me")
//       .then(res => setTeacherData(res.data))
//       .catch(() => setError("Failed to load dashboard data"))
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => {
//     api.get("/api/todos")
//       .then(res => setTodos(res.data))
//       .catch(() => console.error("Failed to load todos"))
//       .finally(() => setLoadingTodos(false));
//   }, []);

//   useEffect(() => {
//     api.get("/api/upcomingEvents")
//       .then(res => {
//         setEvents(res.data.filter(e => !e.role || e.role === "all" || e.role === "teacher"));
//       })
//       .catch(() => console.error("Failed to fetch events"));
//   }, []);

//   const addTodo = async (e) => {
//     e.preventDefault();
//     if (!newTodoTitle.trim()) return;
//     try {
//       const res = await api.post("/api/todos", { title: newTodoTitle.trim() });
//       setTodos([res.data, ...todos]);
//       setNewTodoTitle("");
//       addToast("Task added!", "success");
//     } catch (err) {
//       addToast("Failed to add task", "error");
//     }
//   };

//   const toggleComplete = async (id) => {
//     try {
//       const res = await api.patch(`/api/todos/${id}`);
//       setTodos(todos.map(t => t.id === id ? res.data : t));
//     } catch (err) {
//       addToast("Failed to update task", "error");
//     }
//   };

//   const deleteTodo = async (id) => {
//     try {
//       await api.delete(`/api/todos/${id}`);
//       setTodos(todos.filter(t => t.id !== id));
//       addToast("Task deleted", "success");
//     } catch (err) {
//       addToast("Failed to delete task", "error");
//     }
//   };

//   if (loading) return (
//     <Page>
//       <EmptyState><p>Loading dashboard…</p></EmptyState>
//     </Page>
//   );

//   if (error) return (
//     <Page>
//       <EmptyState><p style={{ color: '#ef4444' }}>{error}</p></EmptyState>
//     </Page>
//   );

//   if (!teacherData) return null;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomCount = teacherData.homeroom_classes?.length || 0;
//   const uniqueSubjects = [...new Set(teacherData.subjects_taught?.map(s => s.subject_name))].length || 0;
//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};

//   const today = new Date();
//   const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//   return (
//     <Page>
//       <PageHeader>
//         <h1>Welcome back, {fullName}! 🧑‍🏫</h1>
//         <p>{dateStr}</p>
//       </PageHeader>

//       <MainGrid>
//         <LeftCol>
//           {/* Stats */}
//           <StatsGrid>
//             <StatCard title="Homeroom Classes" value={homeroomCount} icon={FaGraduationCap} iconColor={theme.primary} />
//             <StatCard title="Subjects Taught" value={uniqueSubjects} icon={FaChalkboardTeacher} iconColor="#10b981" />
//             <StatCard title="To-Do Tasks" value={todos.length} icon={FaClipboardList} iconColor="#f59e0b" />
//           </StatsGrid>

//           {/* Classes & Subjects */}
//           <TwoColGrid>
//             <Card>
//               <CardTitle>
//                 <FaGraduationCap size={14} color={theme.primary} />
//                 Homeroom Classes ({homeroomCount})
//               </CardTitle>
//               {homeroomCount === 0 ? (
//                 <EmptyState><p>No homeroom classes assigned.</p></EmptyState>
//               ) : (
//                 <List>
//                   {teacherData.homeroom_classes.map(cls => (
//                     <li key={cls.id}>
//                       <strong>{cls.name}</strong> ({cls.class_code}) — Grade {cls.grade_level}
//                     </li>
//                   ))}
//                 </List>
//               )}
//             </Card>

//             <Card>
//               <CardTitle>
//                 <FaChalkboardTeacher size={14} color="#10b981" />
//                 Subjects You Teach ({uniqueSubjects})
//               </CardTitle>
//               {uniqueSubjects === 0 ? (
//                 <EmptyState><p>No subjects assigned yet.</p></EmptyState>
//               ) : (
//                 Object.entries(subjectsByName).map(([subjectName, classes]) => (
//                   <SubjectGroup key={subjectName}>
//                     <h4>{subjectName}</h4>
//                     <ul>
//                       {classes.map((cn, i) => <li key={i}>{cn}</li>)}
//                     </ul>
//                   </SubjectGroup>
//                 ))
//               )}
//             </Card>
//           </TwoColGrid>

//           {/* Events */}
//           <EventsWrapper>
//             <EventsHead>
//               <FaCalendarAlt size={13} />
//               Upcoming Events
//             </EventsHead>
//             {events.length === 0 ? (
//               <EmptyState>
//                 <FaCalendarAlt size={28} />
//                 <p>No upcoming events scheduled.</p>
//                 <small>You'll be notified when new events are added.</small>
//               </EmptyState>
//             ) : (
//               <EventList>
//                 {events.map((event, i) => {
//                   const start = fmtDate(event?.event_date);
//                   const end = fmtDate(event?.end_date);
//                   const accent = ACCENTS[i % ACCENTS.length];
//                   const dateLabel = start ? (end && end !== start ? `${start} → ${end}` : start) : null;
//                   return (
//                     <EventCard key={event.id} $i={i}>
//                       <EventAccent $c={accent} />
//                       <EventBody>
//                         <EventTitle>{event.title}</EventTitle>
//                         {event.description && <EventDesc>{event.description}</EventDesc>}
//                       </EventBody>
//                       <EventMeta>
//                         {dateLabel && <EventDate>{dateLabel}</EventDate>}
//                         {event.is_all_day ? (
//                           <AllDayBadge>All Day</AllDayBadge>
//                         ) : event.start_time ? (
//                           <EventTime>
//                             <FaClock size={9} />
//                             {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
//                           </EventTime>
//                         ) : null}
//                       </EventMeta>
//                     </EventCard>
//                   );
//                 })}
//               </EventList>
//             )}
//           </EventsWrapper>

//           <Divider />

//           {/* Todo */}
//           <Card>
//             <CardTitle>
//               <FaClipboardList size={14} color="#f59e0b" />
//               My To-Do Tasks
//             </CardTitle>
//             <TodoForm>
//               <TodoInput
//                 value={newTodoTitle}
//                 onChange={(e) => setNewTodoTitle(e.target.value)}
//                 onKeyPress={(e) => e.key === 'Enter' && addTodo(e)}
//                 placeholder="Add a new task…"
//               />
//               <TodoAddBtn onClick={addTodo}>
//                 <FaPlus size={11} /> Add
//               </TodoAddBtn>
//             </TodoForm>

//             {loadingTodos ? (
//               <EmptyState><p>Loading tasks…</p></EmptyState>
//             ) : todos.length === 0 ? (
//               <EmptyState><p>No tasks yet. Add one above!</p></EmptyState>
//             ) : (
//               <TodoList>
//                 {todos.map(todo => (
//                   <TodoItem key={todo.id}>
//                     <TodoCheck $done={todo.completed} onClick={() => toggleComplete(todo.id)}>
//                       {todo.completed && <FaCheck size={10} />}
//                     </TodoCheck>
//                     <TodoText $done={todo.completed}>{todo.title}</TodoText>
//                     <TodoDeleteBtn onClick={() => deleteTodo(todo.id)}>
//                       <FaTrash size={11} />
//                     </TodoDeleteBtn>
//                   </TodoItem>
//                 ))}
//               </TodoList>
//             )}
//           </Card>
//         </LeftCol>

//         {/* Calendar */}
//         <SchoolCalendar />
//       </MainGrid>
//     </Page>
//   );
// };

// export default TeacherDashboard;
































// import React, { useEffect, useState, useContext } from 'react';
// import styled, { keyframes, useTheme } from 'styled-components';
// import {
//   FaGraduationCap, FaClipboardList, FaChalkboardTeacher,
//   FaChevronLeft, FaChevronRight, FaCalendarAlt, FaClock,
//   FaPlus, FaTrash, FaCheck, FaBook, FaUsers, FaArrowRight,
//   FaStar, FaBullseye,
// } from 'react-icons/fa';
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import StatCard from '../../components/Dashboard/StatCard';
// import { useToast } from '../../components/Global/Toast';

// /* ─── Animations ─────────────────────────────────── */
// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(12px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const slideIn = keyframes`
//   from { opacity: 0; transform: translateX(-8px); }
//   to   { opacity: 1; transform: translateX(0); }
// `;

// const pulse = keyframes`
//   0%, 100% { transform: scale(1); }
//   50% { transform: scale(1.04); }
// `;

// const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

// /* ─── Page Layout ─────────────────────────────────── */
// const Page = styled.div`
//   padding: 24px 28px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 16px 14px; }
//   @media (max-width: 480px) { padding: 12px 10px; }
// `;

// const WelcomeBanner = styled.div`
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   border-radius: 22px;
//   padding: 24px 28px;
//   margin-bottom: 24px;
//   color: #fff;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 16px;
//   position: relative;
//   overflow: hidden;
//   animation: ${fadeUp} 0.45s ease both;

//   &::before {
//     content: '🧑‍🏫';
//     position: absolute;
//     right: 24px;
//     top: 50%;
//     transform: translateY(-50%);
//     font-size: 4.5rem;
//     opacity: 0.15;
//     line-height: 1;
//     pointer-events: none;
//   }

//   @media (max-width: 480px) {
//     padding: 18px 20px;
//     border-radius: 16px;
//     &::before { font-size: 3rem; right: 14px; }
//   }
// `;

// const WelcomeLeft = styled.div`
//   h1 {
//     margin: 0 0 6px;
//     font-size: clamp(1.1rem, 3.5vw, 1.6rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     line-height: 1.25;
//   }
//   p {
//     margin: 0;
//     font-size: 0.82rem;
//     opacity: 0.85;
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.03em;
//   }
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 300px;
//   gap: 20px;
//   align-items: start;

//   @media (max-width: 1024px) { grid-template-columns: 1fr; }
// `;

// const LeftCol = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
// `;

// /* ─── Stats ───────────────────────────────────────── */
// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 14px;

//   @media (max-width: 600px) { grid-template-columns: repeat(3, 1fr); gap: 10px; }
//   @media (max-width: 380px) { grid-template-columns: 1fr 1fr; gap: 10px; }
// `;

// const StatBox = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
//   padding: 16px 14px;
//   text-align: center;
//   border-top: 3px solid ${({ $color }) => $color || '#6366f1'};
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, transform 0.2s;
//   animation: ${fadeUp} 0.4s ease both;
//   animation-delay: ${({ $delay }) => $delay || 0}s;

//   &:hover { transform: translateY(-3px); }

//   .num {
//     font-size: clamp(1.5rem, 4vw, 2rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ $color }) => $color || '#6366f1'};
//     line-height: 1;
//     margin-bottom: 4px;
//   }

//   .lbl {
//     font-size: 10.5px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     text-transform: uppercase;
//     letter-spacing: 0.05em;
//     transition: color 0.35s;
//   }

//   .icon {
//     margin-bottom: 8px;
//     display: flex;
//     justify-content: center;
//     opacity: 0.7;
//   }
// `;

// /* ─── Cards ───────────────────────────────────────── */
// const SectionCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
//   animation: ${fadeUp} 0.45s ease both;
//   animation-delay: ${({ $delay }) => $delay || 0}s;
// `;

// const SectionHead = styled.div`
//   padding: 18px 20px 14px;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   transition: border-color 0.35s;

//   h3 {
//     margin: 0;
//     font-size: 0.95rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 8px;
//     transition: color 0.35s;
//   }
// `;

// const CountBadge = styled.span`
//   padding: 3px 10px;
//   border-radius: 20px;
//   background: ${({ $color }) => $color || '#6366f1'}18;
//   color: ${({ $color }) => $color || '#6366f1'};
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   border: 1px solid ${({ $color }) => $color || '#6366f1'}30;
// `;

// const SectionBody = styled.div`
//   padding: 16px 20px;

//   @media (max-width: 480px) { padding: 14px 14px; }
// `;

// /* ─── Homeroom Classes ───────────────────────────── */
// const ClassList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `;

// const ClassItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   padding: 14px 16px;
//   border-radius: 14px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: all 0.2s;
//   animation: ${slideIn} 0.3s ease both;
//   animation-delay: ${({ $i }) => $i * 0.06}s;

//   &:hover {
//     transform: translateX(4px);
//     border-color: ${({ theme }) => theme.primary}44;
//     background: ${({ theme }) => theme.hoverBg};
//   }
// `;

// const ClassIcon = styled.div`
//   width: 44px;
//   height: 44px;
//   border-radius: 12px;
//   background: linear-gradient(135deg, ${({ $c }) => $c || '#3b82f6'}, ${({ $c }) => $c || '#3b82f6'}aa);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   font-size: 1.1rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   flex-shrink: 0;
//   box-shadow: 0 4px 12px ${({ $c }) => $c || '#3b82f6'}33;
// `;

// const ClassInfo = styled.div`
//   flex: 1;
//   min-width: 0;

//   .name {
//     font-weight: 700;
//     font-size: 14px;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     white-space: nowrap;
//     overflow: hidden;
//     text-overflow: ellipsis;
//     transition: color 0.35s;
//   }

//   .meta {
//     font-size: 11.5px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     margin-top: 2px;
//     transition: color 0.35s;
//   }
// `;

// const ClassArrow = styled.div`
//   color: ${({ theme }) => theme.muted};
//   flex-shrink: 0;
//   transition: color 0.2s, transform 0.2s;

//   ${ClassItem}:hover & {
//     color: ${({ theme }) => theme.primary};
//     transform: translateX(3px);
//   }
// `;

// /* ─── Subjects ────────────────────────────────────── */
// const SubjectGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//   gap: 10px;

//   @media (max-width: 480px) { grid-template-columns: 1fr 1fr; gap: 8px; }
// `;

// const SubjectChip = styled.div`
//   border-radius: 14px;
//   padding: 14px;
//   border: 1px solid ${({ $c }) => $c}33;
//   background: ${({ $c }) => $c}0d;
//   animation: ${fadeUp} 0.35s ease both;
//   animation-delay: ${({ $i }) => $i * 0.07}s;
//   transition: all 0.2s;

//   &:hover {
//     transform: translateY(-2px);
//     border-color: ${({ $c }) => $c}55;
//     background: ${({ $c }) => $c}18;
//   }

//   .subject-name {
//     font-size: 13px;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ $c }) => $c};
//     margin-bottom: 8px;
//     display: flex;
//     align-items: center;
//     gap: 6px;
//   }

//   .class-tags {
//     display: flex;
//     flex-wrap: wrap;
//     gap: 4px;
//   }
// `;

// const ClassTag = styled.span`
//   font-size: 10.5px;
//   padding: 3px 8px;
//   border-radius: 20px;
//   background: ${({ $c }) => $c}22;
//   color: ${({ $c }) => $c};
//   font-family: 'JetBrains Mono', monospace;
//   font-weight: 600;
//   border: 1px solid ${({ $c }) => $c}33;
// `;

// /* ─── To-Do ───────────────────────────────────────── */
// const TodoForm = styled.form`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 14px;

//   @media (max-width: 480px) { flex-direction: column; gap: 8px; }
// `;

// const TodoInput = styled.input`
//   flex: 1;
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const TodoAddBtn = styled.button`
//   padding: 11px 18px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff;
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 7px;
//   white-space: nowrap;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 4px 14px rgba(0,0,0,0.15);

//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
// `;

// const TodoList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
//   max-height: 320px;
//   overflow-y: auto;
//   scrollbar-width: thin;
//   scrollbar-color: ${({ theme }) => theme.border} transparent;

//   &::-webkit-scrollbar { width: 3px; }
//   &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
// `;

// const TodoItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: background 0.2s, border-color 0.35s, transform 0.15s;
//   animation: ${slideIn} 0.3s ease both;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     transform: translateX(3px);
//   }
// `;

// const TodoCheck = styled.button`
//   width: 22px;
//   height: 22px;
//   border-radius: 6px;
//   border: 2px solid ${({ $done, theme }) => $done ? theme.primary : theme.border};
//   background: ${({ $done, theme }) => $done ? theme.primary : 'transparent'};
//   color: #fff;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
//   transition: all 0.2s;

//   &:hover { border-color: ${({ theme }) => theme.primary}; }
// `;

// const TodoText = styled.span`
//   flex: 1;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ $done, theme }) => $done ? theme.muted : theme.text};
//   text-decoration: ${({ $done }) => $done ? 'line-through' : 'none'};
//   transition: color 0.35s;
//   word-break: break-word;
// `;

// const TodoDeleteBtn = styled.button`
//   width: 30px;
//   height: 30px;
//   border-radius: 8px;
//   border: none;
//   background: rgba(239,68,68,0.1);
//   color: #ef4444;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
//   transition: background 0.2s, transform 0.15s;

//   &:hover { background: rgba(239,68,68,0.2); transform: scale(1.1); }
// `;

// const ProgressRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 10px 0;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   margin-bottom: 14px;

//   .label {
//     font-size: 11.5px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     white-space: nowrap;
//   }

//   .bar-wrap {
//     flex: 1;
//     height: 6px;
//     border-radius: 3px;
//     background: ${({ theme }) => theme.border};
//     overflow: hidden;
//   }

//   .bar-fill {
//     height: 100%;
//     border-radius: 3px;
//     background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//     transition: width 0.5s ease;
//   }

//   .pct {
//     font-size: 11.5px;
//     font-weight: 700;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.primary};
//     white-space: nowrap;
//   }
// `;

// /* ─── Events ──────────────────────────────────────── */
// const EventList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
//   max-height: 260px;
//   overflow-y: auto;
//   scrollbar-width: thin;
//   scrollbar-color: ${({ theme }) => theme.border} transparent;

//   &::-webkit-scrollbar { width: 3px; }
//   &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
// `;

// const EventCard = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 11px 14px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 13px;
//   animation: ${fadeUp} 0.3s ease both;
//   animation-delay: ${({ $i }) => $i * 0.05}s;
//   transition: background 0.18s, border-color 0.18s, transform 0.18s;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     border-color: ${({ theme }) => theme.primary}44;
//     transform: translateX(3px);
//   }
// `;

// const EventAccent = styled.div`
//   width: 3.5px;
//   min-height: 36px;
//   align-self: stretch;
//   border-radius: 3px;
//   background: ${({ $c }) => $c};
//   flex-shrink: 0;
// `;

// const EventBody = styled.div`
//   flex: 1;
//   min-width: 0;
// `;

// const EventTitle = styled.p`
//   font-size: 13px;
//   font-weight: 700;
//   color: ${({ theme }) => theme.text};
//   margin: 0 0 2px;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;
// `;

// const EventDesc = styled.p`
//   font-size: 11.5px;
//   color: ${({ theme }) => theme.muted};
//   margin: 0;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;
// `;

// const EventMeta = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: flex-end;
//   gap: 3px;
//   flex-shrink: 0;
// `;

// const EventDate = styled.span`
//   font-size: 11px;
//   font-weight: 700;
//   color: ${({ theme }) => theme.primary};
//   white-space: nowrap;
//   font-family: 'JetBrains Mono', monospace;
//   transition: color 0.35s;
// `;

// const EventTime = styled.span`
//   display: flex;
//   align-items: center;
//   gap: 3px;
//   font-size: 10.5px;
//   color: ${({ theme }) => theme.muted};
//   transition: color 0.35s;
// `;

// const AllDayBadge = styled.span`
//   font-size: 10px;
//   font-weight: 700;
//   color: #059669;
//   background: #d1fae5;
//   padding: 2px 7px;
//   border-radius: 20px;
//   text-transform: uppercase;
//   letter-spacing: 0.04em;
// `;

// /* ─── Calendar ────────────────────────────────────── */
// const RightCol = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;

//   @media (max-width: 1024px) { display: none; }
// `;

// const CalendarCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
//   position: sticky;
//   top: 20px;
// `;

// const CalendarHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 14px;

//   h3 {
//     font-size: 0.92rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     margin: 0;
//     transition: color 0.35s;
//   }

//   button {
//     width: 30px;
//     height: 30px;
//     border-radius: 8px;
//     border: 1px solid ${({ theme }) => theme.border};
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.primary};
//     cursor: pointer;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     transition: background 0.2s, transform 0.15s;

//     &:hover { background: ${({ theme }) => theme.hoverBg}; transform: scale(1.08); }
//   }
// `;

// const CalGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(7, 1fr);
//   gap: 3px;
//   text-align: center;
// `;

// const WeekDay = styled.div`
//   font-size: 10px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
//   padding: 6px 0;
//   text-transform: uppercase;
//   letter-spacing: 0.04em;
//   transition: color 0.35s;
// `;

// const Day = styled.div`
//   position: relative;
//   aspect-ratio: 1;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 11.5px;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;
//   color: ${({ theme }) => theme.text};

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }

//   ${({ $isToday }) => $isToday && `
//     background: #3b82f6 !important;
//     color: white !important;
//     font-weight: 800;
//     box-shadow: 0 4px 12px rgba(59,130,246,0.4);
//   `}

//   ${({ $isHoliday }) => $isHoliday && `
//     background: linear-gradient(135deg, #f59e0b, #ef4444) !important;
//     color: white !important;
//     font-weight: 800;
//   `}

//   ${({ $isOtherMonth }) => $isOtherMonth && `opacity: 0.28;`}
// `;

// const Tooltip = styled.span`
//   position: absolute;
//   bottom: 120%;
//   left: 50%;
//   transform: translateX(-50%);
//   background: rgba(0,0,0,0.88);
//   color: white;
//   padding: 5px 10px;
//   border-radius: 8px;
//   font-size: 10.5px;
//   white-space: nowrap;
//   opacity: 0;
//   visibility: hidden;
//   pointer-events: none;
//   z-index: 10;
//   transition: opacity 0.2s, visibility 0.2s;
//   font-family: 'Sora', sans-serif;

//   ${Day}:hover & { opacity: 1; visibility: visible; }
// `;

// /* ─── Empty / Loading ─────────────────────────────── */
// const EmptyState = styled.div`
//   text-align: center;
//   padding: 32px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 13px;
//   transition: color 0.35s;

//   svg { opacity: 0.2; margin-bottom: 10px; }
//   p { margin: 6px 0 4px; font-weight: 600; font-size: 14px; }
//   small { font-size: 12px; }
// `;

// const LoadingState = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 60vh;
//   gap: 14px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
// `;

// const Spinner = styled.div`
//   width: 38px;
//   height: 38px;
//   border-radius: 50%;
//   border: 3px solid ${({ theme }) => theme.border};
//   border-top-color: ${({ theme }) => theme.primary};
//   animation: spin 0.8s linear infinite;
//   @keyframes spin { to { transform: rotate(360deg); } }
// `;

// /* ─── Helper ──────────────────────────────────────── */
// const fmtDate = (str) => {
//   const d = new Date(str);
//   if (!str || isNaN(d)) return null;
//   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// };

// /* ─── Calendar Sub-component ─────────────────────── */
// const SchoolCalendar = () => {
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const today = new Date();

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
//     const firstDay = new Date(year, month, 1).getDay();
//     const lastDate = new Date(year, month + 1, 0).getDate();
//     const prevLast = new Date(year, month, 0).getDate();
//     const days = [];
//     for (let i = firstDay - 1; i >= 0; i--) days.push({ day: prevLast - i, isOtherMonth: true });
//     for (let i = 1; i <= lastDate; i++) days.push({ day: i, isOtherMonth: false });
//     const rem = 42 - days.length;
//     for (let i = 1; i <= rem; i++) days.push({ day: i, isOtherMonth: true });
//     return days;
//   };

//   const getHoliday = (day, isOtherMonth) => {
//     if (isOtherMonth) return null;
//     const check = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
//     return holidays.find(h => h.date.getTime() === check.getTime())?.name || null;
//   };

//   const checkToday = (day, isOtherMonth) => {
//     if (isOtherMonth) return false;
//     return today.getDate() === day &&
//       today.getMonth() === currentDate.getMonth() &&
//       today.getFullYear() === currentDate.getFullYear();
//   };

//   return (
//     <CalendarCard>
//       <CalendarHeader>
//         <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
//           <FaChevronLeft size={10} />
//         </button>
//         <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
//         <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
//           <FaChevronRight size={10} />
//         </button>
//       </CalendarHeader>

//       <CalGrid>
//         {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <WeekDay key={i}>{d}</WeekDay>)}
//         {getDaysArray().map((d, i) => {
//           const holidayName = getHoliday(d.day, d.isOtherMonth);
//           const todayBool = checkToday(d.day, d.isOtherMonth);
//           return (
//             <Day key={i} $isToday={todayBool} $isHoliday={!!holidayName} $isOtherMonth={d.isOtherMonth}>
//               {d.day}
//               {holidayName && <Tooltip>{holidayName}</Tooltip>}
//             </Day>
//           );
//         })}
//       </CalGrid>

//       {/* Holiday Legend */}
//       <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
//         <LegendItem $c="#3b82f6">Today</LegendItem>
//         <LegendItem $c="#f59e0b">Public Holiday</LegendItem>
//       </div>
//     </CalendarCard>
//   );
// };

// const LegendItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   font-size: 11.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.muted};
//   transition: color 0.35s;

//   &::before {
//     content: '';
//     width: 10px;
//     height: 10px;
//     border-radius: 50%;
//     background: ${({ $c }) => $c};
//     flex-shrink: 0;
//   }
// `;

// /* ─── Main Component ─────────────────────────────── */
// const TeacherDashboard = () => {
//   const { user } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [teacherData, setTeacherData] = useState(null);
//   const [todos, setTodos] = useState([]);
//   const [newTodoTitle, setNewTodoTitle] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [loadingTodos, setLoadingTodos] = useState(true);
//   const [error, setError] = useState(null);
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     api.get("/api/teachers/me")
//       .then(res => setTeacherData(res.data))
//       .catch(() => {
//         setError("Failed to load dashboard data");
//         addToast("Failed to load dashboard data", "error");
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => {
//     api.get("/api/todos")
//       .then(res => setTodos(res.data))
//       .catch(() => addToast("Failed to load tasks", "error"))
//       .finally(() => setLoadingTodos(false));
//   }, []);

//   useEffect(() => {
//     api.get("/api/upcomingEvents")
//       .then(res => {
//         setEvents(res.data.filter(e => !e.role || e.role === "all" || e.role === "teacher"));
//       })
//       .catch(() => addToast("Failed to fetch events", "error"));
//   }, []);

//   const addTodo = async (e) => {
//     e.preventDefault();
//     if (!newTodoTitle.trim()) {
//       addToast("Please enter a task name", "warning");
//       return;
//     }
//     try {
//       const res = await api.post("/api/todos", { title: newTodoTitle.trim() });
//       setTodos([res.data, ...todos]);
//       setNewTodoTitle("");
//       addToast("Task added!", "success");
//     } catch {
//       addToast("Failed to add task", "error");
//     }
//   };

//   const toggleComplete = async (id) => {
//     try {
//       const res = await api.patch(`/api/todos/${id}`);
//       setTodos(todos.map(t => t.id === id ? res.data : t));
//       addToast(res.data.completed ? "Task completed! 🎉" : "Task reopened", "success");
//     } catch {
//       addToast("Failed to update task", "error");
//     }
//   };

//   const deleteTodo = async (id) => {
//     try {
//       await api.delete(`/api/todos/${id}`);
//       setTodos(todos.filter(t => t.id !== id));
//       addToast("Task removed", "success");
//     } catch {
//       addToast("Failed to delete task", "error");
//     }
//   };

//   if (loading) return (
//     <Page>
//       <LoadingState>
//         <Spinner />
//         Loading your dashboard…
//       </LoadingState>
//     </Page>
//   );

//   if (error) return (
//     <Page>
//       <EmptyState>
//         <p style={{ color: '#ef4444' }}>{error}</p>
//       </EmptyState>
//     </Page>
//   );

//   if (!teacherData) return null;

//   const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
//   const homeroomClasses = teacherData.homeroom_classes || [];
//   const homeroomCount = homeroomClasses.length;
//   const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
//     if (!acc[item.subject_name]) acc[item.subject_name] = [];
//     acc[item.subject_name].push(item.class_name);
//     return acc;
//   }, {}) || {};
//   const uniqueSubjects = Object.keys(subjectsByName).length;

//   const completedTodos = todos.filter(t => t.completed).length;
//   const todoProgress = todos.length > 0 ? Math.round((completedTodos / todos.length) * 100) : 0;

//   const today = new Date();
//   const dateStr = today.toLocaleDateString('en-US', {
//     weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
//   });

//   return (
//     <Page>
//       {/* Welcome Banner */}
//       <WelcomeBanner>
//         <WelcomeLeft>
//           <h1>Welcome back, {teacherData.first_name}! 👋</h1>
//           <p>{dateStr}</p>
//         </WelcomeLeft>
//       </WelcomeBanner>

//       {/* Stats */}
//       <StatsGrid style={{ marginBottom: 20 }}>
//         <StatBox $color={theme.primary} $delay={0.05}>
//           <div className="icon"><FaGraduationCap size={18} color={theme.primary} /></div>
//           <div className="num">{homeroomCount}</div>
//           <div className="lbl">Homeroom</div>
//         </StatBox>
//         <StatBox $color="#10b981" $delay={0.1}>
//           <div className="icon"><FaChalkboardTeacher size={18} color="#10b981" /></div>
//           <div className="num">{uniqueSubjects}</div>
//           <div className="lbl">Subjects</div>
//         </StatBox>
//         <StatBox $color="#f59e0b" $delay={0.15}>
//           <div className="icon"><FaClipboardList size={18} color="#f59e0b" /></div>
//           <div className="num">{todos.length}</div>
//           <div className="lbl">Tasks</div>
//         </StatBox>
//       </StatsGrid>

//       <MainGrid>
//         <LeftCol>

//           {/* Homeroom Classes */}
//           <SectionCard $delay={0.1}>
//             <SectionHead>
//               <h3>
//                 <FaGraduationCap size={15} color={theme.primary} />
//                 Homeroom Classes
//               </h3>
//               <CountBadge $color={theme.primary}>{homeroomCount}</CountBadge>
//             </SectionHead>
//             <SectionBody>
//               {homeroomCount === 0 ? (
//                 <EmptyState>
//                   <FaGraduationCap size={32} />
//                   <p>No homeroom classes</p>
//                   <small>Classes will appear here when assigned</small>
//                 </EmptyState>
//               ) : (
//                 <ClassList>
//                   {homeroomClasses.map((cls, i) => (
//                     <ClassItem key={cls.id} $i={i}>
//                       <ClassIcon $c={ACCENTS[i % ACCENTS.length]}>
//                         {cls.name?.charAt(0) || 'C'}
//                       </ClassIcon>
//                       <ClassInfo>
//                         <div className="name">{cls.name}</div>
//                         <div className="meta">{cls.class_code} · Grade {cls.grade_level}</div>
//                       </ClassInfo>
//                       <ClassArrow><FaArrowRight size={12} /></ClassArrow>
//                     </ClassItem>
//                   ))}
//                 </ClassList>
//               )}
//             </SectionBody>
//           </SectionCard>

//           {/* Subjects Taught */}
//           <SectionCard $delay={0.15}>
//             <SectionHead>
//               <h3>
//                 <FaBook size={14} color="#10b981" />
//                 Subjects Taught
//               </h3>
//               <CountBadge $color="#10b981">{uniqueSubjects}</CountBadge>
//             </SectionHead>
//             <SectionBody>
//               {uniqueSubjects === 0 ? (
//                 <EmptyState>
//                   <FaBook size={32} />
//                   <p>No subjects assigned</p>
//                   <small>Subjects will appear here when assigned</small>
//                 </EmptyState>
//               ) : (
//                 <SubjectGrid>
//                   {Object.entries(subjectsByName).map(([subjectName, classes], i) => (
//                     <SubjectChip key={subjectName} $c={ACCENTS[i % ACCENTS.length]} $i={i}>
//                       <div className="subject-name">
//                         <FaStar size={11} />
//                         {subjectName}
//                       </div>
//                       <div className="class-tags">
//                         {classes.map((cn, j) => (
//                           <ClassTag key={j} $c={ACCENTS[i % ACCENTS.length]}>{cn}</ClassTag>
//                         ))}
//                       </div>
//                     </SubjectChip>
//                   ))}
//                 </SubjectGrid>
//               )}
//             </SectionBody>
//           </SectionCard>

//           {/* Upcoming Events */}
//           <SectionCard $delay={0.2}>
//             <SectionHead>
//               <h3>
//                 <FaCalendarAlt size={14} color="#3b82f6" />
//                 Upcoming Events
//               </h3>
//               <CountBadge $color="#3b82f6">{events.length}</CountBadge>
//             </SectionHead>
//             <SectionBody>
//               {events.length === 0 ? (
//                 <EmptyState>
//                   <FaCalendarAlt size={32} />
//                   <p>No upcoming events</p>
//                   <small>You'll be notified when new events are added</small>
//                 </EmptyState>
//               ) : (
//                 <EventList>
//                   {events.map((event, i) => {
//                     const start = fmtDate(event?.event_date);
//                     const end = fmtDate(event?.end_date);
//                     const accent = ACCENTS[i % ACCENTS.length];
//                     const dateLabel = start ? (end && end !== start ? `${start} → ${end}` : start) : null;
//                     return (
//                       <EventCard key={event.id} $i={i}>
//                         <EventAccent $c={accent} />
//                         <EventBody>
//                           <EventTitle>{event.title}</EventTitle>
//                           {event.description && <EventDesc>{event.description}</EventDesc>}
//                         </EventBody>
//                         <EventMeta>
//                           {dateLabel && <EventDate>{dateLabel}</EventDate>}
//                           {event.is_all_day ? (
//                             <AllDayBadge>All Day</AllDayBadge>
//                           ) : event.start_time ? (
//                             <EventTime>
//                               <FaClock size={9} />
//                               {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
//                             </EventTime>
//                           ) : null}
//                         </EventMeta>
//                       </EventCard>
//                     );
//                   })}
//                 </EventList>
//               )}
//             </SectionBody>
//           </SectionCard>

//           {/* To-Do Tasks */}
//           <SectionCard $delay={0.25}>
//             <SectionHead>
//               <h3>
//                 <FaClipboardList size={14} color="#f59e0b" />
//                 My Tasks
//               </h3>
//               <CountBadge $color="#f59e0b">{todos.length}</CountBadge>
//             </SectionHead>
//             <SectionBody>
//               <TodoForm onSubmit={addTodo}>
//                 <TodoInput
//                   value={newTodoTitle}
//                   onChange={(e) => setNewTodoTitle(e.target.value)}
//                   placeholder="Add a new task…"
//                 />
//                 <TodoAddBtn type="submit">
//                   <FaPlus size={11} /> Add
//                 </TodoAddBtn>
//               </TodoForm>

//               {todos.length > 0 && (
//                 <ProgressRow>
//                   <span className="label"><FaBullseye size={10} style={{ marginRight: 4 }} />{completedTodos}/{todos.length}</span>
//                   <div className="bar-wrap">
//                     <div className="bar-fill" style={{ width: `${todoProgress}%` }} />
//                   </div>
//                   <span className="pct">{todoProgress}%</span>
//                 </ProgressRow>
//               )}

//               {loadingTodos ? (
//                 <EmptyState><p>Loading tasks…</p></EmptyState>
//               ) : todos.length === 0 ? (
//                 <EmptyState>
//                   <FaClipboardList size={32} />
//                   <p>No tasks yet</p>
//                   <small>Add your first task above</small>
//                 </EmptyState>
//               ) : (
//                 <TodoList>
//                   {todos.map(todo => (
//                     <TodoItem key={todo.id}>
//                       <TodoCheck $done={todo.completed} onClick={() => toggleComplete(todo.id)}>
//                         {todo.completed && <FaCheck size={10} />}
//                       </TodoCheck>
//                       <TodoText $done={todo.completed}>{todo.title}</TodoText>
//                       <TodoDeleteBtn onClick={() => deleteTodo(todo.id)}>
//                         <FaTrash size={11} />
//                       </TodoDeleteBtn>
//                     </TodoItem>
//                   ))}
//                 </TodoList>
//               )}
//             </SectionBody>
//           </SectionCard>

//         </LeftCol>

//         {/* Right Column — Calendar (desktop only) */}
//         <RightCol>
//           <SchoolCalendar />
//         </RightCol>
//       </MainGrid>
//     </Page>
//   );
// };

// export default TeacherDashboard;



import React, { useEffect, useState, useContext } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import {
  FaGraduationCap, FaClipboardList, FaChalkboardTeacher,
  FaChevronLeft, FaChevronRight, FaCalendarAlt, FaClock,
  FaPlus, FaTrash, FaCheck, FaBook, FaUsers, FaArrowRight,
  FaStar, FaBullseye,
} from 'react-icons/fa';
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import StatCard from '../../components/Dashboard/StatCard';
import { useToast } from '../../components/Global/Toast';

/* ─── Animations ─────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
`;

const ACCENTS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

/* ─── Page Layout ─────────────────────────────────── */
const Page = styled.div`
  padding: 24px 28px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  box-sizing: border-box;
  width: 100%;
  overflow-x: hidden;

  *, *::before, *::after { box-sizing: border-box; }

  @media (max-width: 768px) { padding: 14px 12px; }
  @media (max-width: 480px) { padding: 10px 8px; }
`;

const WelcomeBanner = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 22px;
  padding: 24px 28px;
  margin-bottom: 24px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  position: relative;
  overflow: hidden;
  animation: ${fadeUp} 0.45s ease both;
  width: 100%;

  &::before {
    content: '🧑‍🏫';
    position: absolute;
    right: 24px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 4.5rem;
    opacity: 0.15;
    line-height: 1;
    pointer-events: none;
  }

  @media (max-width: 480px) {
    padding: 16px 18px;
    border-radius: 14px;
    &::before { font-size: 2.5rem; right: 12px; }
  }
`;

const WelcomeLeft = styled.div`
  h1 {
    margin: 0 0 6px;
    font-size: clamp(1.1rem, 3.5vw, 1.6rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    line-height: 1.25;
  }
  p {
    margin: 0;
    font-size: 0.82rem;
    opacity: 0.85;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.03em;
  }
`;

/* ─── Main grid: sidebar on right at ≥1024px, stacked below on mobile ── */
const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  align-items: start;
  width: 100%;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const LeftCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  width: 100%;

  @media (max-width: 1024px) { gap: 16px; }
`;

/* ─── Stats ───────────────────────────────────────── */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  width: 100%;

  @media (max-width: 600px) { gap: 8px; }
  @media (max-width: 380px) { grid-template-columns: 1fr 1fr; gap: 8px; }
`;

const StatBox = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 16px 14px;
  text-align: center;
  border-top: 3px solid ${({ $color }) => $color || '#6366f1'};
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
  animation: ${fadeUp} 0.4s ease both;
  animation-delay: ${({ $delay }) => $delay || 0}s;

  &:hover { transform: translateY(-3px); }

  .num {
    font-size: clamp(1.5rem, 4vw, 2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ $color }) => $color || '#6366f1'};
    line-height: 1;
    margin-bottom: 4px;
  }

  .lbl {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    transition: color 0.35s;
  }

  .icon {
    margin-bottom: 8px;
    display: flex;
    justify-content: center;
    opacity: 0.7;
  }
`;

/* ─── Cards ───────────────────────────────────────── */
const SectionCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  animation: ${fadeUp} 0.45s ease both;
  animation-delay: ${({ $delay }) => $delay || 0}s;
  width: 100%;
  min-width: 0;
`;

const SectionHead = styled.div`
  padding: 18px 20px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: border-color 0.35s;

  h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.35s;
  }

  @media (max-width: 480px) {
    padding: 14px 14px 12px;
    h3 { font-size: 0.88rem; }
  }
`;

const CountBadge = styled.span`
  padding: 3px 10px;
  border-radius: 20px;
  background: ${({ $color }) => $color || '#6366f1'}18;
  color: ${({ $color }) => $color || '#6366f1'};
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  border: 1px solid ${({ $color }) => $color || '#6366f1'}30;
`;

const SectionBody = styled.div`
  padding: 16px 20px;

  @media (max-width: 480px) { padding: 12px 12px; }
`;

/* ─── Homeroom Classes ───────────────────────────── */
const ClassList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ClassItem = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: all 0.2s;
  animation: ${slideIn} 0.3s ease both;
  animation-delay: ${({ $i }) => $i * 0.06}s;

  &:hover {
    transform: translateX(4px);
    border-color: ${({ theme }) => theme.primary}44;
    background: ${({ theme }) => theme.hoverBg};
  }

  @media (max-width: 480px) {
    padding: 12px 12px;
    gap: 10px;
  }
`;

const ClassIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ $c }) => $c || '#3b82f6'}, ${({ $c }) => $c || '#3b82f6'}aa);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  flex-shrink: 0;
  box-shadow: 0 4px 12px ${({ $c }) => $c || '#3b82f6'}33;

  @media (max-width: 480px) {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    font-size: 1rem;
  }
`;

const ClassInfo = styled.div`
  flex: 1;
  min-width: 0;

  .name {
    font-weight: 700;
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.35s;
  }

  .meta {
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    margin-top: 2px;
    transition: color 0.35s;
  }

  @media (max-width: 480px) {
    .name { font-size: 13px; }
    .meta { font-size: 11px; }
  }
`;

const ClassArrow = styled.div`
  color: ${({ theme }) => theme.muted};
  flex-shrink: 0;
  transition: color 0.2s, transform 0.2s;

  ${ClassItem}:hover & {
    color: ${({ theme }) => theme.primary};
    transform: translateX(3px);
  }
`;

/* ─── Subjects ────────────────────────────────────── */
const SubjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;

  @media (max-width: 600px) { grid-template-columns: 1fr 1fr; gap: 8px; }
  @media (max-width: 360px) { grid-template-columns: 1fr; }
`;

const SubjectChip = styled.div`
  border-radius: 14px;
  padding: 14px;
  border: 1px solid ${({ $c }) => $c}33;
  background: ${({ $c }) => $c}0d;
  animation: ${fadeUp} 0.35s ease both;
  animation-delay: ${({ $i }) => $i * 0.07}s;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ $c }) => $c}55;
    background: ${({ $c }) => $c}18;
  }

  .subject-name {
    font-size: 13px;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ $c }) => $c};
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .class-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  @media (max-width: 480px) {
    padding: 12px;
    .subject-name { font-size: 12px; }
  }
`;

const ClassTag = styled.span`
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 20px;
  background: ${({ $c }) => $c}22;
  color: ${({ $c }) => $c};
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  border: 1px solid ${({ $c }) => $c}33;
`;

/* ─── To-Do ───────────────────────────────────────── */
const TodoForm = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 14px;

  @media (max-width: 480px) { flex-direction: column; gap: 8px; }
`;

const TodoInput = styled.input`
  flex: 1;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }

  @media (max-width: 480px) { font-size: 13px; padding: 10px 12px; }
`;

const TodoAddBtn = styled.button`
  padding: 11px 18px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: 480px) {
    justify-content: center;
    padding: 11px 14px;
  }
`;

const TodoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 320px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.border} transparent;

  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
`;

const TodoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.2s, border-color 0.35s, transform 0.15s;
  animation: ${slideIn} 0.3s ease both;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateX(3px);
  }

  @media (max-width: 480px) {
    padding: 10px 12px;
    gap: 8px;
  }
`;

const TodoCheck = styled.button`
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 2px solid ${({ $done, theme }) => $done ? theme.primary : theme.border};
  background: ${({ $done, theme }) => $done ? theme.primary : 'transparent'};
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;

  &:hover { border-color: ${({ theme }) => theme.primary}; }
`;

const TodoText = styled.span`
  flex: 1;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ $done, theme }) => $done ? theme.muted : theme.text};
  text-decoration: ${({ $done }) => $done ? 'line-through' : 'none'};
  transition: color 0.35s;
  word-break: break-word;

  @media (max-width: 480px) { font-size: 13px; }
`;

const TodoDeleteBtn = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: none;
  background: rgba(239,68,68,0.1);
  color: #ef4444;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s, transform 0.15s;

  &:hover { background: rgba(239,68,68,0.2); transform: scale(1.1); }
`;

const ProgressRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  margin-bottom: 14px;

  .label {
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    white-space: nowrap;
  }

  .bar-wrap {
    flex: 1;
    height: 6px;
    border-radius: 3px;
    background: ${({ theme }) => theme.border};
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
    transition: width 0.5s ease;
  }

  .pct {
    font-size: 11.5px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.primary};
    white-space: nowrap;
  }
`;

/* ─── Events ──────────────────────────────────────── */
const EventList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.border} transparent;

  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
`;

const EventCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 13px;
  animation: ${fadeUp} 0.3s ease both;
  animation-delay: ${({ $i }) => $i * 0.05}s;
  transition: background 0.18s, border-color 0.18s, transform 0.18s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    border-color: ${({ theme }) => theme.primary}44;
    transform: translateX(3px);
  }

  @media (max-width: 480px) {
    padding: 10px 10px;
    gap: 8px;
  }
`;

const EventAccent = styled.div`
  width: 3.5px;
  min-height: 36px;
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
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  @media (max-width: 480px) { font-size: 12px; }
`;

const EventDesc = styled.p`
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted};
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  @media (max-width: 480px) { font-size: 11px; }
`;

const EventMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
`;

const EventDate = styled.span`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  white-space: nowrap;
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;

  @media (max-width: 480px) { font-size: 10px; }
`;

const EventTime = styled.span`
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 10.5px;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;
`;

const AllDayBadge = styled.span`
  font-size: 10px;
  font-weight: 700;
  color: #059669;
  background: #d1fae5;
  padding: 2px 7px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

/* ─── Calendar ────────────────────────────────────── */

/* RightCol is now always visible — no display:none at any breakpoint */
const RightCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  width: 100%;
`;

const CalendarCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
  width: 100%;

  /* Sticky only on desktop where there's a side column */
  @media (min-width: 1025px) {
    position: sticky;
    top: 20px;
  }

  @media (max-width: 480px) {
    padding: 14px 12px;
    border-radius: 14px;
  }
`;

const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  h3 {
    font-size: 0.92rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    margin: 0;
    transition: color 0.35s;
  }

  button {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    border: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.primary};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s, transform 0.15s;

    &:hover { background: ${({ theme }) => theme.hoverBg}; transform: scale(1.08); }
  }
`;

const CalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  text-align: center;
`;

const WeekDay = styled.div`
  font-size: 10px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  padding: 6px 0;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  transition: color 0.35s;
`;

const Day = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11.5px;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  color: ${({ theme }) => theme.text};

  &:hover { background: ${({ theme }) => theme.hoverBg}; }

  ${({ $isToday }) => $isToday && `
    background: #3b82f6 !important;
    color: white !important;
    font-weight: 800;
    box-shadow: 0 4px 12px rgba(59,130,246,0.4);
  `}

  ${({ $isHoliday }) => $isHoliday && `
    background: linear-gradient(135deg, #f59e0b, #ef4444) !important;
    color: white !important;
    font-weight: 800;
  `}

  ${({ $isOtherMonth }) => $isOtherMonth && `opacity: 0.28;`}
`;

const Tooltip = styled.span`
  position: absolute;
  bottom: 120%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0,0,0,0.88);
  color: white;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 10.5px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 10;
  transition: opacity 0.2s, visibility 0.2s;
  font-family: 'Sora', sans-serif;

  ${Day}:hover & { opacity: 1; visibility: visible; }
`;

/* ─── Empty / Loading ─────────────────────────────── */
const EmptyState = styled.div`
  text-align: center;
  padding: 32px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  transition: color 0.35s;

  svg { opacity: 0.2; margin-bottom: 10px; }
  p { margin: 6px 0 4px; font-weight: 600; font-size: 14px; }
  small { font-size: 12px; }
`;

const LoadingState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 14px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
`;

const Spinner = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ─── Helper ──────────────────────────────────────── */
const fmtDate = (str) => {
  const d = new Date(str);
  if (!str || isNaN(d)) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

/* ─── Calendar Sub-component ─────────────────────── */
const SchoolCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();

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

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  const getDaysArray = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLast = new Date(year, month, 0).getDate();
    const days = [];
    for (let i = firstDay - 1; i >= 0; i--) days.push({ day: prevLast - i, isOtherMonth: true });
    for (let i = 1; i <= lastDate; i++) days.push({ day: i, isOtherMonth: false });
    const rem = 42 - days.length;
    for (let i = 1; i <= rem; i++) days.push({ day: i, isOtherMonth: true });
    return days;
  };

  const getHoliday = (day, isOtherMonth) => {
    if (isOtherMonth) return null;
    const check = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return holidays.find(h => h.date.getTime() === check.getTime())?.name || null;
  };

  const checkToday = (day, isOtherMonth) => {
    if (isOtherMonth) return false;
    return today.getDate() === day &&
      today.getMonth() === currentDate.getMonth() &&
      today.getFullYear() === currentDate.getFullYear();
  };

  return (
    <CalendarCard>
      <CalendarHeader>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
          <FaChevronLeft size={10} />
        </button>
        <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
        <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
          <FaChevronRight size={10} />
        </button>
      </CalendarHeader>

      <CalGrid>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <WeekDay key={i}>{d}</WeekDay>)}
        {getDaysArray().map((d, i) => {
          const holidayName = getHoliday(d.day, d.isOtherMonth);
          const todayBool = checkToday(d.day, d.isOtherMonth);
          return (
            <Day key={i} $isToday={todayBool} $isHoliday={!!holidayName} $isOtherMonth={d.isOtherMonth}>
              {d.day}
              {holidayName && <Tooltip>{holidayName}</Tooltip>}
            </Day>
          );
        })}
      </CalGrid>

      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <LegendItem $c="#3b82f6">Today</LegendItem>
        <LegendItem $c="#f59e0b">Public Holiday</LegendItem>
      </div>
    </CalendarCard>
  );
};

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ $c }) => $c};
    flex-shrink: 0;
  }
`;

/* ─── Main Component ─────────────────────────────── */
const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();

  const [teacherData, setTeacherData] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [error, setError] = useState(null);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/api/teachers/me")
      .then(res => setTeacherData(res.data))
      .catch(() => {
        setError("Failed to load dashboard data");
        addToast("Failed to load dashboard data", "error");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    api.get("/api/todos")
      .then(res => setTodos(res.data))
      .catch(() => addToast("Failed to load tasks", "error"))
      .finally(() => setLoadingTodos(false));
  }, []);

  useEffect(() => {
    api.get("/api/upcomingEvents")
      .then(res => {
        setEvents(res.data.filter(e => !e.role || e.role === "all" || e.role === "teacher"));
      })
      .catch(() => addToast("Failed to fetch events", "error"));
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) {
      addToast("Please enter a task name", "warning");
      return;
    }
    try {
      const res = await api.post("/api/todos", { title: newTodoTitle.trim() });
      setTodos([res.data, ...todos]);
      setNewTodoTitle("");
      addToast("Task added!", "success");
    } catch {
      addToast("Failed to add task", "error");
    }
  };

  const toggleComplete = async (id) => {
    try {
      const res = await api.patch(`/api/todos/${id}`);
      setTodos(todos.map(t => t.id === id ? res.data : t));
      addToast(res.data.completed ? "Task completed! 🎉" : "Task reopened", "success");
    } catch {
      addToast("Failed to update task", "error");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/api/todos/${id}`);
      setTodos(todos.filter(t => t.id !== id));
      addToast("Task removed", "success");
    } catch {
      addToast("Failed to delete task", "error");
    }
  };

  if (loading) return (
    <Page>
      <LoadingState>
        <Spinner />
        Loading your dashboard…
      </LoadingState>
    </Page>
  );

  if (error) return (
    <Page>
      <EmptyState>
        <p style={{ color: '#ef4444' }}>{error}</p>
      </EmptyState>
    </Page>
  );

  if (!teacherData) return null;

  const fullName = `${teacherData.first_name} ${teacherData.last_name}`;
  const homeroomClasses = teacherData.homeroom_classes || [];
  const homeroomCount = homeroomClasses.length;
  const subjectsByName = teacherData.subjects_taught?.reduce((acc, item) => {
    if (!acc[item.subject_name]) acc[item.subject_name] = [];
    acc[item.subject_name].push(item.class_name);
    return acc;
  }, {}) || {};
  const uniqueSubjects = Object.keys(subjectsByName).length;

  const completedTodos = todos.filter(t => t.completed).length;
  const todoProgress = todos.length > 0 ? Math.round((completedTodos / todos.length) * 100) : 0;

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <Page>
      {/* Welcome Banner */}
      <WelcomeBanner>
        <WelcomeLeft>
          <h1>Welcome back, {teacherData.first_name}! 👋</h1>
          <p>{dateStr}</p>
        </WelcomeLeft>
      </WelcomeBanner>

      {/* Stats */}
      <StatsGrid style={{ marginBottom: 20 }}>
        <StatBox $color={theme.primary} $delay={0.05}>
          <div className="icon"><FaGraduationCap size={18} color={theme.primary} /></div>
          <div className="num">{homeroomCount}</div>
          <div className="lbl">Homeroom</div>
        </StatBox>
        <StatBox $color="#10b981" $delay={0.1}>
          <div className="icon"><FaChalkboardTeacher size={18} color="#10b981" /></div>
          <div className="num">{uniqueSubjects}</div>
          <div className="lbl">Subjects</div>
        </StatBox>
        <StatBox $color="#f59e0b" $delay={0.15}>
          <div className="icon"><FaClipboardList size={18} color="#f59e0b" /></div>
          <div className="num">{todos.length}</div>
          <div className="lbl">Tasks</div>
        </StatBox>
      </StatsGrid>

      <MainGrid>
        <LeftCol>

          {/* Homeroom Classes */}
          <SectionCard $delay={0.1}>
            <SectionHead>
              <h3>
                <FaGraduationCap size={15} color={theme.primary} />
                Homeroom Classes
              </h3>
              <CountBadge $color={theme.primary}>{homeroomCount}</CountBadge>
            </SectionHead>
            <SectionBody>
              {homeroomCount === 0 ? (
                <EmptyState>
                  <FaGraduationCap size={32} />
                  <p>No homeroom classes</p>
                  <small>Classes will appear here when assigned</small>
                </EmptyState>
              ) : (
                <ClassList>
                  {homeroomClasses.map((cls, i) => (
                    <ClassItem key={cls.id} $i={i}>
                      <ClassIcon $c={ACCENTS[i % ACCENTS.length]}>
                        {cls.name?.charAt(0) || 'C'}
                      </ClassIcon>
                      <ClassInfo>
                        <div className="name">{cls.name}</div>
                        <div className="meta">{cls.class_code} · Grade {cls.grade_level}</div>
                      </ClassInfo>
                      <ClassArrow><FaArrowRight size={12} /></ClassArrow>
                    </ClassItem>
                  ))}
                </ClassList>
              )}
            </SectionBody>
          </SectionCard>

          {/* Subjects Taught */}
          <SectionCard $delay={0.15}>
            <SectionHead>
              <h3>
                <FaBook size={14} color="#10b981" />
                Subjects Taught
              </h3>
              <CountBadge $color="#10b981">{uniqueSubjects}</CountBadge>
            </SectionHead>
            <SectionBody>
              {uniqueSubjects === 0 ? (
                <EmptyState>
                  <FaBook size={32} />
                  <p>No subjects assigned</p>
                  <small>Subjects will appear here when assigned</small>
                </EmptyState>
              ) : (
                <SubjectGrid>
                  {Object.entries(subjectsByName).map(([subjectName, classes], i) => (
                    <SubjectChip key={subjectName} $c={ACCENTS[i % ACCENTS.length]} $i={i}>
                      <div className="subject-name">
                        <FaStar size={11} />
                        {subjectName}
                      </div>
                      <div className="class-tags">
                        {classes.map((cn, j) => (
                          <ClassTag key={j} $c={ACCENTS[i % ACCENTS.length]}>{cn}</ClassTag>
                        ))}
                      </div>
                    </SubjectChip>
                  ))}
                </SubjectGrid>
              )}
            </SectionBody>
          </SectionCard>

          {/* Upcoming Events */}
          <SectionCard $delay={0.2}>
            <SectionHead>
              <h3>
                <FaCalendarAlt size={14} color="#3b82f6" />
                Upcoming Events
              </h3>
              <CountBadge $color="#3b82f6">{events.length}</CountBadge>
            </SectionHead>
            <SectionBody>
              {events.length === 0 ? (
                <EmptyState>
                  <FaCalendarAlt size={32} />
                  <p>No upcoming events</p>
                  <small>You'll be notified when new events are added</small>
                </EmptyState>
              ) : (
                <EventList>
                  {events.map((event, i) => {
                    const start = fmtDate(event?.event_date);
                    const end = fmtDate(event?.end_date);
                    const accent = ACCENTS[i % ACCENTS.length];
                    const dateLabel = start ? (end && end !== start ? `${start} → ${end}` : start) : null;
                    return (
                      <EventCard key={event.id} $i={i}>
                        <EventAccent $c={accent} />
                        <EventBody>
                          <EventTitle>{event.title}</EventTitle>
                          {event.description && <EventDesc>{event.description}</EventDesc>}
                        </EventBody>
                        <EventMeta>
                          {dateLabel && <EventDate>{dateLabel}</EventDate>}
                          {event.is_all_day ? (
                            <AllDayBadge>All Day</AllDayBadge>
                          ) : event.start_time ? (
                            <EventTime>
                              <FaClock size={9} />
                              {event.start_time}{event.end_time ? ` – ${event.end_time}` : ''}
                            </EventTime>
                          ) : null}
                        </EventMeta>
                      </EventCard>
                    );
                  })}
                </EventList>
              )}
            </SectionBody>
          </SectionCard>

          {/* To-Do Tasks */}
          <SectionCard $delay={0.25}>
            <SectionHead>
              <h3>
                <FaClipboardList size={14} color="#f59e0b" />
                My Tasks
              </h3>
              <CountBadge $color="#f59e0b">{todos.length}</CountBadge>
            </SectionHead>
            <SectionBody>
              <TodoForm onSubmit={addTodo}>
                <TodoInput
                  value={newTodoTitle}
                  onChange={(e) => setNewTodoTitle(e.target.value)}
                  placeholder="Add a new task…"
                />
                <TodoAddBtn type="submit">
                  <FaPlus size={11} /> Add
                </TodoAddBtn>
              </TodoForm>

              {todos.length > 0 && (
                <ProgressRow>
                  <span className="label"><FaBullseye size={10} style={{ marginRight: 4 }} />{completedTodos}/{todos.length}</span>
                  <div className="bar-wrap">
                    <div className="bar-fill" style={{ width: `${todoProgress}%` }} />
                  </div>
                  <span className="pct">{todoProgress}%</span>
                </ProgressRow>
              )}

              {loadingTodos ? (
                <EmptyState><p>Loading tasks…</p></EmptyState>
              ) : todos.length === 0 ? (
                <EmptyState>
                  <FaClipboardList size={32} />
                  <p>No tasks yet</p>
                  <small>Add your first task above</small>
                </EmptyState>
              ) : (
                <TodoList>
                  {todos.map(todo => (
                    <TodoItem key={todo.id}>
                      <TodoCheck $done={todo.completed} onClick={() => toggleComplete(todo.id)}>
                        {todo.completed && <FaCheck size={10} />}
                      </TodoCheck>
                      <TodoText $done={todo.completed}>{todo.title}</TodoText>
                      <TodoDeleteBtn onClick={() => deleteTodo(todo.id)}>
                        <FaTrash size={11} />
                      </TodoDeleteBtn>
                    </TodoItem>
                  ))}
                </TodoList>
              )}
            </SectionBody>
          </SectionCard>

        </LeftCol>

        {/* Right Column — Calendar (always visible, stacks below on mobile) */}
        <RightCol>
          <SchoolCalendar />
        </RightCol>
      </MainGrid>
    </Page>
  );
};

export default TeacherDashboard;