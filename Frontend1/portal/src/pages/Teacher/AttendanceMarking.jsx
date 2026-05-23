




// // import React, { useState, useEffect, useContext } from "react";
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";
// // import Flatpickr from "react-flatpickr";
// // import { useNavigate } from "react-router-dom";
// // import "flatpickr/dist/flatpickr.min.css";
// // import {
// //   Calendar,
// //   CheckCircle2,
// //   XCircle,
// //   Clock,
// //   UserCheck,
// //   Loader2,
// //   History,
// //   ChevronDown,
// //   Save,
// //   Search,
// //   Download,
// // } from "lucide-react";
// // import styled, { keyframes, css } from "styled-components";
// // import { color } from "framer-motion";

// // // Animations
// // const gradientAnimation = keyframes`
// //   0% { background-position: 0% 50%; }
// //   50% { background-position: 100% 50%; }
// //   100% { background-position: 0% 50%; }
// // `;

// // const fadeIn = keyframes`
// //   from { opacity: 0; transform: translateY(10px); }
// //   to { opacity: 1; transform: translateY(0); }
// // `;

// // // Styled Components (unchanged)
// // const AppContainer = styled.div`
// //   min-height: 100vh;
// //   background: linear-gradient(135deg, #667eea, #764ba2, #c84e92, #f06292);
// //   background-size: 400% 400%;
// //   animation: ${gradientAnimation} 20s ease infinite;
// //   padding: 2rem 1rem;
// //   color: white;
// // `;

// // const Header = styled.header`
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   max-width: 1400px;
// //   margin: 0 auto 2rem;
// // `;

// // const TitleContainer = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 1.5rem;
// // `;

// // const IconWrapper = styled.div`
// //   background: rgba(255, 255, 255, 0.2);
// //   backdrop-filter: blur(10px);
// //   padding: 1rem;
// //   border-radius: 1rem;
// //   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// // `;

// // const Title = styled.h1`
// //   font-size: 2.5rem;
// //   font-weight: bold;
// //   text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
// // `;

// // const ControlsCard = styled.div`
// //   background: rgba(255, 255, 255, 0.15);
// //   backdrop-filter: blur(15px);
// //   border: 1px solid rgba(255, 255, 255, 0.2);
// //   border-radius: 1.5rem;
// //   padding: 2rem;
// //   margin-bottom: 2rem;
// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// // `;

// // const FormGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 1fr;
// //   gap: 1.5rem;

// //   @media (min-width: 768px) {
// //     grid-template-columns: repeat(3, 1fr);
// //   }
// // `;

// // const Label = styled.label`
// //   display: block;
// //   font-size: 0.9rem;
// //   font-weight: 600;
// //   margin-bottom: 0.5rem;
// //   color: rgba(255, 255, 255, 0.9);
// // `;

// // const InputBase = css`
// //   width: 100%;
// //   padding: 1rem 1.25rem;
// //   background: rgba(255, 255, 255, 0.15);
// //   border: 1px solid rgba(255, 255, 255, 0.3);
// //   border-radius: 1rem;
// //   color: white;
// //   font-size: 1rem;
// //   outline: none;
// //   transition: all 0.3s ease;

// //   &:focus {
// //     border-color: white;
// //     box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
// //   }

// //   &::placeholder {
// //     color: rgba(255, 255, 255, 0.6);
// //   }
// // `;

// // const Select = styled.select`
// //   ${InputBase}
// //   appearance: none;
// //   cursor: pointer;
// //   color: white !important;
// //   option {
// //     background: #2d3748;
// //     color: white;
// //   }
// // `;

// // const DatePicker = styled(Flatpickr)`
// //   ${InputBase}
// //   color: white;
// // `;

// // const SearchWrapper = styled.div`
// //   position: relative;
// // `;

// // const SearchIcon = styled(Search)`
// //   position: absolute;
// //   left: 1rem;
// //   top: 50%;
// //   transform: translateY(-50%);
// //   color: rgba(255, 255, 255, 0.7);
// // `;

// // const SearchInput = styled.input`
// //   ${InputBase}
// //   padding-left: 3rem;
// // `;

// // const StatsContainer = styled.div`
// //   display: flex;
// //   flex-wrap: wrap;
// //   gap: 1rem;
// //   margin-bottom: 1.5rem;
// //   justify-content: center;
// // `;

// // const StatBox = styled.div`
// //   background: rgba(255, 255, 255, 0.2);
// //   backdrop-filter: blur(10px);
// //   padding: 1rem 1.5rem;
// //   border-radius: 1rem;
// //   text-align: center;
// //   min-width: 120px;
// //   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// // `;

// // const StatLabel = styled.div`
// //   font-size: 0.9rem;
// //   opacity: 0.9;
// // `;

// // const StatValue = styled.div`
// //   font-size: 1.8rem;
// //   font-weight: bold;
// // `;

// // const ExportButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.5rem;
// //   padding: 0.75rem 1.5rem;
// //   background: rgba(255, 255, 255, 0.25);
// //   color: white;
// //   border: 1px solid rgba(255, 255, 255, 0.4);
// //   border-radius: 1rem;
// //   cursor: pointer;
// //   transition: all 0.3s;
// //   margin-left: auto;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.4);
// //   }
// // `;

// // const TableCard = styled.div`
// //   background: rgba(255, 255, 255, 0.15);
// //   backdrop-filter: blur(15px);
// //   border: 1px solid rgba(255, 255, 255, 0.2);
// //   border-radius: 1.5rem;
// //   overflow: hidden;
// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// // `;

// // const Message = styled.div`
// //   padding: 1.25rem;
// //   border-radius: 1rem;
// //   margin-bottom: 1.5rem;
// //   text-align: center;
// //   font-weight: 600;
// //   animation: ${fadeIn} 0.5s ease-out;
// //   ${({ type }) =>
// //     type === "success"
// //       ? css`background: rgba(16, 185, 129, 0.8);`
// //       : css`background: rgba(239, 68, 68, 0.8);`}
// // `;

// // const Table = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// // `;

// // const Thead = styled.thead`
// //   background: rgba(255, 255, 255, 0.2);
// // `;

// // const Th = styled.th`
// //   padding: 1.25rem 1.5rem;
// //   text-align: left;
// //   color: white;
// //   font-weight: 600;
// // `;

// // const Tr = styled.tr`
// //   transition: background 0.3s ease;
// //   &:hover {
// //     background: rgba(255, 255, 255, 0.1);
// //   }
// // `;

// // const Td = styled.td`
// //   padding: 1.25rem 1.5rem;
// //   color: white;
// // `;

// // const StatusBadge = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.5rem;
// //   padding: 0.5rem 1rem;
// //   border-radius: 9999px;
// //   font-weight: 500;
// //   transition: all 0.3s ease;
// //   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
// //   ${({ status }) => {
// //     switch (status) {
// //       case "present":
// //         return css`background: linear-gradient(to right, #10b981, #059669);`;
// //       case "absent":
// //         return css`background: linear-gradient(to right, #ef4444, #dc2626);`;
// //       case "late":
// //         return css`background: linear-gradient(to right, #f59e0b, #d97706);`;
// //       case "excused":
// //         return css`background: linear-gradient(to right, #3b82f6, #2563eb);`;
// //       default:
// //         return css`background: #6b7280;`;
// //     }
// //   }}
// // `;

// // const StatusSelect = styled.select`
// //   background: transparent;
// //   border: none;
// //   color: inherit;
// //   font-weight: 500;
// //   cursor: pointer;
// //   outline: none;
// // `;

// // const NotesInput = styled.input`
// //   width: 100%;
// //   padding: 0.75rem 1rem;
// //   background: rgba(255, 255, 255, 0.15);
// //   border: 1px solid rgba(255, 255, 255, 0.3);
// //   border-radius: 0.75rem;
// //   color: white;
// //   outline: none;
// //   transition: all 0.3s ease;

// //   &:focus {
// //     border-color: white;
// //     box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
// //   }
// // `;

// // const SaveButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.75rem;
// //   padding: 1rem 2rem;
// //   background: linear-gradient(to right, #4f46e5, #7c3aed);
// //   color: white;
// //   border: none;
// //   border-radius: 1rem;
// //   font-weight: 600;
// //   cursor: pointer;
// //   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
// //   transition: all 0.3s ease;
// //   margin-left: auto;
// //   margin-top: 2rem;

// //   &:hover {
// //     transform: translateY(-2px);
// //     box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
// //   }

// //   &:disabled {
// //     opacity: 0.6;
// //     cursor: not-allowed;
// //     transform: none;
// //   }
// // `;

// // const HistoryModalOverlay = styled.div`
// //   position: fixed;
// //   inset: 0;
// //   background: rgba(0, 0, 0, 0.7);
// //   backdrop-filter: blur(5px);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 50;
// //   padding: 1rem;
// // `;

// // const HistoryModal = styled.div`
// //   background: white;
// //   border-radius: 1.5rem;
// //   width: 100%;
// //   max-width: 56rem;
// //   max-height: 90vh;
// //   overflow: hidden;
// //   animation: ${fadeIn} 0.3s ease-out;
// //   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
// // `;

// // const ModalHeader = styled.div`
// //   background: linear-gradient(to right, #4f46e5, #7c3aed);
// //   color: white;
// //   padding: 1.5rem 2rem;
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// // `;

// // const CloseButton = styled.button`
// //   background: none;
// //   border: none;
// //   color: white;
// //   font-size: 1.8rem;
// //   cursor: pointer;
// //   transition: color 0.2s;

// //   &:hover {
// //     color: #ddd;
// //   }
// // `;

// // const ModalTable = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// // `;

// // const ModalTh = styled.th`
// //   padding: 1rem;
// //   background: #f3f4f6;
// //   text-align: left;
// //   color: #1f2937;
// // `;

// // const ModalTd = styled.td`
// //   padding: 1rem;
// //   border-bottom: 1px solid #e5e7eb;
// //   color: #374151;
// // `;

// // const AttendanceMarking = () => {
// //   const { user } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const [classes, setClasses] = useState([]);
// //   const [selectedClassId, setSelectedClassId] = useState("");
// //   const [selectedDate, setSelectedDate] = useState(new Date());
// //   const [roster, setRoster] = useState([]);
// //   const [attendanceData, setAttendanceData] = useState({});
// //   const [filteredRoster, setFilteredRoster] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [submitting, setSubmitting] = useState(false);
// //   const [message, setMessage] = useState({ text: "", type: "success" });
// //   const [historyOpen, setHistoryOpen] = useState(false);
// //   const [historyLoading, setHistoryLoading] = useState(false);
// //   const [historyData, setHistoryData] = useState([]);
// //   const [selectedStudent, setSelectedStudent] = useState(null);
// //   const [searchQuery, setSearchQuery] = useState("");

// //   // Auto-set current date on mount
// //   useEffect(() => {
// //     setSelectedDate(new Date());
// //   }, []);

// //   // Fetch teacher classes
// //   useEffect(() => {
// //     if (user?.role === "teacher") {
// //       fetchTeacherClasses();
// //     }
// //   }, [user]);

// //   // Load roster and attendance when class or date changes
// //   useEffect(() => {
// //     if (selectedClassId && selectedDate) {
// //       loadRosterAndAttendance();
// //     }
// //   }, [selectedClassId, selectedDate]);

// //   // Client-side search filtering
// //   useEffect(() => {
// //     const query = searchQuery.toLowerCase().trim();
// //     setFilteredRoster(
// //       query
// //         ? roster.filter(
// //             (s) =>
// //               `${s.first_name} ${s.last_name}`.toLowerCase().includes(query)
// //           )
// //         : roster
// //     );
// //   }, [searchQuery, roster]);

// //   const fetchTeacherClasses = async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("/api/classes/teacher");
// //       setClasses(res.data);
// //       if (res.data.length > 0) {
// //         setSelectedClassId(res.data[0].id);
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setMessage({ text: "Failed to load classes", type: "error" });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const loadRosterAndAttendance = async () => {
// //     setLoading(true);
// //     try {
// //       const dateStr = selectedDate.toISOString().split("T")[0];
// //       const [rosterRes, attRes] = await Promise.all([
// //         api.get(`/api/class-roster/${selectedClassId}`),
// //         api.get(`/api/attendance/class/${selectedClassId}/attendance?date=${dateStr}`),
// //       ]);

// //       // === FIX: Deduplicate students by ID to prevent duplicate keys ===
// //       const uniqueStudentsMap = new Map();
// //       rosterRes.data.forEach((student) => {
// //         uniqueStudentsMap.set(student.id, student); // Last entry wins if duplicate
// //       });
// //       const students = Array.from(uniqueStudentsMap.values());

// //       setRoster(students);
// //       setFilteredRoster(students);

// //       // Initialize attendance data
// //       const initial = {};
// //       students.forEach((s) => {
// //         const existing = attRes.data.find((a) => a.student_id === s.id);
// //         initial[s.id] = {
// //           status: existing?.status?.toLowerCase() || "present",
// //           notes: existing?.notes || "",
// //         };
// //       });
// //       setAttendanceData(initial);
// //     } catch (err) {
// //       console.error(err);
// //       setMessage({ text: "Failed to load data", type: "error" });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleStatusChange = (studentId, status) => {
// //     setAttendanceData((prev) => ({
// //       ...prev,
// //       [studentId]: { ...prev[studentId], status },
// //     }));
// //   };

// //   const handleNotesChange = (studentId, notes) => {
// //     setAttendanceData((prev) => ({
// //       ...prev,
// //       [studentId]: { ...prev[studentId], notes },
// //     }));
// //   };

// //   const handleSubmit = async () => {
// //     setSubmitting(true);
// //     try {
// //       const dateStr = selectedDate.toISOString().split("T")[0];
// //       const records = roster.map((s) => ({
// //         studentId: s.id,
// //         status: attendanceData[s.id]?.status || "present",
// //         notes: attendanceData[s.id]?.notes || "",
// //       }));

// //       await api.post(`/api/attendance/class/${selectedClassId}/attendance`, {
// //         records,
// //         date: dateStr,
// //       });

// //       setMessage({ text: "Attendance saved successfully!", type: "success" });
// //     } catch (err) {
// //       console.error(err);
// //       setMessage({ text: "Failed to save attendance", type: "error" });
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const fetchAttendanceHistory = async (student) => {
// //     setSelectedStudent(student);
// //     setHistoryOpen(true);
// //     setHistoryLoading(true);
// //     try {
// //       const res = await api.get(`/api/attendance/student/${student.id}/history`);
// //       setHistoryData(res.data.attendance || []);
// //     } catch (err) {
// //       console.error(err);
// //       setHistoryData([]);
// //     } finally {
// //       setHistoryLoading(false);
// //     }
// //   };

// //   const getStatusIcon = (status) => {
// //     switch (status) {
// //       case "present":
// //         return <CheckCircle2 size={18} />;
// //       case "absent":
// //         return <XCircle size={18} />;
// //       case "late":
// //         return <Clock size={18} />;
// //       case "excused":
// //         return <UserCheck size={18} />;
// //       default:
// //         return null;
// //     }
// //   };

// //   // Calculate stats
// //   const getStats = () => {
// //     let present = 0,
// //       absent = 0,
// //       late = 0,
// //       excused = 0;

// //     Object.values(attendanceData).forEach((data) => {
// //       switch (data.status) {
// //         case "present":
// //           present++;
// //           break;
// //         case "absent":
// //           absent++;
// //           break;
// //         case "late":
// //           late++;
// //           break;
// //         case "excused":
// //           excused++;
// //           break;
// //         default:
// //           break;
// //       }
// //     });

// //     return { present, absent, late, excused, total: roster.length };
// //   };

// //   const stats = getStats();

// //   // Export to PDF (dynamic import for Vite compatibility)
// //   const exportToPDF = () => {
// //     if (!roster || roster.length === 0) {
// //       alert("No students to export.");
// //       return;
// //     }

// //     import("jspdf").then(({ jsPDF }) => {
// //       import("jspdf-autotable").then(({ default: autoTable }) => {
// //         const doc = new jsPDF("p", "mm", "a4");

// //         const className =
// //           classes.find((c) => c.id === selectedClassId)?.name || "Unknown Class";
// //         const dateStr = selectedDate.toLocaleDateString();

// //         doc.setFontSize(18);
// //         doc.text(`Attendance Report - ${className}`, 14, 20);
// //         doc.setFontSize(12);
// //         doc.text(`Date: ${dateStr}`, 14, 28);
// //         doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 36);

// //         doc.text(`Total Students: ${stats.total}`, 14, 44);
// //         doc.text(`Present: ${stats.present}`, 14, 50);
// //         doc.text(`Absent: ${stats.absent}`, 14, 56);
// //         doc.text(`Late: ${stats.late}`, 14, 62);
// //         doc.text(`Excused: ${stats.excused}`, 14, 68);

// //         const tableBody = roster.map((s, i) => {
// //           const data = attendanceData[s.id] || { status: "present", notes: "" };
// //           return [
// //             i + 1,
// //             `${s.first_name} ${s.last_name}`,
// //             data.status.charAt(0).toUpperCase() + data.status.slice(1),
// //             data.notes || "-",
// //           ];
// //         });

// //         autoTable(doc, {
// //           startY: 75,
// //           head: [["#", "Student Name", "Status", "Notes"]],
// //           body: tableBody,
// //           theme: "striped",
// //           headStyles: { fillColor: [79, 70, 229], textColor: 255 },
// //           alternateRowStyles: { fillColor: [240, 240, 240] },
// //           styles: { fontSize: 10, cellPadding: 4 },
// //           columnStyles: {
// //             0: { halign: "center", cellWidth: 10 },
// //             1: { cellWidth: 60 },
// //             2: { halign: "center", cellWidth: 30 },
// //             3: { cellWidth: 60 },
// //           },
// //           margin: { left: 14, right: 14 },
// //         });

// //         doc.save(`Attendance_${className.replace(/[^a-zA-Z0-9]/g, "_")}_${dateStr}.pdf`);
// //       });
// //     }).catch((err) => {
// //       console.error("PDF generation failed:", err);
// //       alert("Failed to generate PDF.");
// //     });
// //   };

// //   if (user?.role !== "teacher") {
// //     return (
// //       <AppContainer>
// //         <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
// //           <h2 style={{ fontSize: "2.5rem", color: "white" }}>Access Denied</h2>
// //           <p style={{ color: "rgba(255,255,255,0.8)", marginTop: "1rem" }}>
// //             Only teachers can access this page.
// //           </p>
// //         </div>
// //       </AppContainer>
// //     );
// //   }

// //   return (
// //     <AppContainer>
// //       <Header>
// //         <TitleContainer>
// //           <IconWrapper>
// //             <Calendar size={32} color="white" />
// //           </IconWrapper>
// //           <Title>Mark Attendance</Title>
// //         </TitleContainer>
// //       </Header>

// //       <ControlsCard>
// //         <FormGrid>
// //           <div>
// //             <Label>Select Class</Label>
// //             <div style={{ position: "relative" }}>
// //               <Select
// //                 value={selectedClassId}
// //                 onChange={(e) => setSelectedClassId(e.target.value)}
// //               >
// //                 <option value="">Select Class</option>
// //                 {classes.map((c) => (
// //                   <option key={c.id} value={c.id}>
// //                     {c.name}
// //                   </option>
// //                 ))}
// //               </Select>
// //               <ChevronDown
// //                 style={{
// //                   position: "absolute",
// //                   right: "1rem",
// //                   top: "50%",
// //                   transform: "translateY(-50%)",
// //                   pointerEvents: "none",
// //                   color: "white",
// //                 }}
// //                 size={20}
// //               />
// //             </div>
// //           </div>

// //           <div>
// //             <Label>Date</Label>
// //             <DatePicker
// //               value={selectedDate}
// //               onChange={([d]) => setSelectedDate(d || new Date())}
// //               options={{
// //                 dateFormat: "Y-m-d",
// //                 defaultDate: new Date(),
// //                 maxDate: "today",
// //               }}
// //               placeholder="Select date (YYYY-MM-DD)"
// //             />
// //           </div>

// //           <div>
// //             <Label>Search Student</Label>
// //             <SearchWrapper>
// //               <SearchInput
// //                 type="text"
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //                 placeholder="Name..."
// //               />
// //               <SearchIcon size={18} />
// //             </SearchWrapper>
// //           </div>
// //         </FormGrid>
// //       </ControlsCard>

// //       {message.text && (
// //         <Message type={message.type}>{message.text}</Message>
// //       )}

// //       {roster.length > 0 && (
// //         <StatsContainer>
// //           <StatBox>
// //             <StatLabel>Total</StatLabel>
// //             <StatValue>{stats.total}</StatValue>
// //           </StatBox>
// //           <StatBox>
// //             <StatLabel>Present</StatLabel>
// //             <StatValue>{stats.present}</StatValue>
// //           </StatBox>
// //           <StatBox>
// //             <StatLabel>Absent</StatLabel>
// //             <StatValue>{stats.absent}</StatValue>
// //           </StatBox>
// //           <StatBox>
// //             <StatLabel>Late</StatLabel>
// //             <StatValue>{stats.late}</StatValue>
// //           </StatBox>
// //         </StatsContainer>
// //       )}

// //       <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
// //         {roster.length > 0 && (
// //           <ExportButton onClick={exportToPDF}>
// //             <Download size={18} />
// //             Export PDF
// //           </ExportButton>
// //         )}
// //       </div>

// //       <TableCard>
// //         {loading ? (
// //           <div style={{ padding: "8rem 2rem", textAlign: "center" }}>
// //             <Loader2 className="animate-spin" size={48} color="white" />
// //             <p style={{ color: "white", marginTop: "1rem" }}>Loading students...</p>
// //           </div>
// //         ) : filteredRoster.length === 0 ? (
// //           <div style={{ padding: "8rem 2rem", textAlign: "center", color: "rgba(255,255,255,0.8)" }}>
// //             {searchQuery ? "No students found" : "Select a class to begin"}
// //           </div>
// //         ) : (
// //           <Table>
// //             <Thead>
// //               <tr>
// //                 <Th>Student</Th>
// //                 <Th style={{ textAlign: "center" }}>Status</Th>
// //                 <Th>Notes</Th>
// //                 <Th style={{ textAlign: "center" }}>History</Th>
// //               </tr>
// //             </Thead>
// //             <tbody>
// //               {filteredRoster.map((student) => {
// //                 const data = attendanceData[student.id] || { status: "present", notes: "" };
// //                 return (
// //                   <Tr key={student.id}>
// //                     <Td>
// //                       <div style={{ fontWeight: 600 }}>
// //                         {student.first_name} {student.last_name}
// //                       </div>
// //                     </Td>
// //                     <Td style={{ textAlign: "center" }}>
// //                       <StatusBadge status={data.status}>
// //                         {getStatusIcon(data.status)}
// //                         <StatusSelect
// //                           value={data.status}
// //                           onChange={(e) => handleStatusChange(student.id, e.target.value)}
// //                         >
// //                           <option value="present">Present</option>
// //                           <option value="absent">Absent</option>
// //                           <option value="late">Late</option>
// //                         </StatusSelect>
// //                       </StatusBadge>
// //                     </Td>
// //                     <Td>
// //                       <NotesInput
// //                         value={data.notes}
// //                         onChange={(e) => handleNotesChange(student.id, e.target.value)}
// //                         placeholder="Add notes..."
// //                       />
// //                     </Td>
// //                     <Td style={{ textAlign: "center" }}>
// //                       <button
// //                         style={{
// //                           background: "none",
// //                           border: "none",
// //                           color: "white",
// //                           cursor: "pointer",
// //                           display: "flex",
// //                           alignItems: "center",
// //                           gap: "0.5rem",
// //                           margin: "0 auto"
// //                         }}
                        
// //                          onClick={() => navigate(`/admin/attendance/history/${student.id}`)}
// //                       >
// //                         <History size={18} />
// //                         View
// //                       </button>
// //                     </Td>
// //                   </Tr>
// //                 );
// //               })}
// //             </tbody>
// //           </Table>
// //         )}
// //       </TableCard>

// //       <SaveButton
// //         onClick={handleSubmit}
// //         disabled={submitting || loading || !selectedClassId}
// //       >
// //         {submitting ? (
// //           <>
// //             <Loader2 className="animate-spin" size={20} />
// //             Saving...
// //           </>
// //         ) : (
// //           <>
// //             <Save size={20} />
// //             Save Attendance
// //           </>
// //         )}
// //       </SaveButton>

// //       {/* History Modal */}
// //       {historyOpen && (
// //         <HistoryModalOverlay onClick={() => setHistoryOpen(false)}>
// //           <HistoryModal onClick={(e) => e.stopPropagation()}>
// //             <ModalHeader>
// //               <h2 style={{ color: "white" }}>
// //                 Attendance History – {selectedStudent?.first_name}{" "}
// //                 {selectedStudent?.last_name}
// //               </h2>
// //               <CloseButton onClick={() => setHistoryOpen(false)}>×</CloseButton>
// //             </ModalHeader>

// //             <div style={{ padding: "1.5rem", maxHeight: "70vh", overflowY: "auto" }}>
// //               {historyLoading ? (
// //                 <div style={{ textAlign: "center", padding: "3rem 0" }}>
// //                   <Loader2 className="animate-spin" size={40} color="#4f46e5" />
// //                 </div>
// //               ) : historyData.length === 0 ? (
// //                 <p style={{ textAlign: "center", color: "#666", padding: "3rem 0" }}>
// //                   No records found
// //                 </p>
// //               ) : (
// //                 <ModalTable>
// //                   <thead>
// //                     <tr>
// //                       <ModalTh>Date</ModalTh>
// //                       <ModalTh>Status</ModalTh>
// //                       <ModalTh>Class</ModalTh>
// //                       <ModalTh>Notes</ModalTh>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {historyData.map((record, i) => (
// //                       <tr key={i}>
// //                         <ModalTd>{record.date}</ModalTd>
// //                         <ModalTd>
// //                           <span style={{ fontWeight: 500, textTransform: "capitalize" }}>
// //                             {record.status}
// //                           </span>
// //                         </ModalTd>
// //                         <ModalTd>{record.class_name}</ModalTd>
// //                         <ModalTd>{record.notes || "—"}</ModalTd>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </ModalTable>
// //               )}
// //             </div>
// //           </HistoryModal>
// //         </HistoryModalOverlay>
// //       )}
// //     </AppContainer>
// //   );
// // };

// // export default AttendanceMarking;








// // import React, { useState, useEffect, useContext } from "react";
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";
// // import Flatpickr from "react-flatpickr";
// // import { useNavigate } from "react-router-dom";
// // import "flatpickr/dist/flatpickr.min.css";

// // import {
// //   Calendar,
// //   CheckCircle2,
// //   XCircle,
// //   Clock,
// //   UserCheck,
// //   Loader2,
// //   History,
// //   ChevronDown,
// //   Save,
// //   Search,
// //   Download,
// // } from "lucide-react";

// // import styled, { keyframes, css } from "styled-components";

// // /* =========================================================
// //    ANIMATIONS
// // ========================================================= */

// // const gradientAnimation = keyframes`
// //   0% { background-position: 0% 50%; }
// //   50% { background-position: 100% 50%; }
// //   100% { background-position: 0% 50%; }
// // `;

// // const fadeIn = keyframes`
// //   from {
// //     opacity: 0;
// //     transform: translateY(10px);
// //   }

// //   to {
// //     opacity: 1;
// //     transform: translateY(0);
// //   }
// // `;

// // /* =========================================================
// //    STYLED COMPONENTS
// // ========================================================= */

// // const AppContainer = styled.div`
// //   min-height: 100vh;

// //   background: linear-gradient(
// //     135deg,
// //     #667eea,
// //     #764ba2,
// //     #c84e92,
// //     #f06292
// //   );

// //   background-size: 400% 400%;

// //   animation: ${gradientAnimation} 20s ease infinite;

// //   padding: 2rem 1rem;

// //   color: white;
// // `;

// // const Header = styled.header`
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;

// //   max-width: 1400px;

// //   margin: 0 auto 2rem;
// // `;

// // const TitleContainer = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 1.5rem;
// // `;

// // const IconWrapper = styled.div`
// //   background: rgba(255, 255, 255, 0.2);

// //   backdrop-filter: blur(10px);

// //   padding: 1rem;

// //   border-radius: 1rem;

// //   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// // `;

// // const Title = styled.h1`
// //   font-size: 2.5rem;
// //   font-weight: bold;

// //   text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
// // `;

// // const ControlsCard = styled.div`
// //   background: rgba(255, 255, 255, 0.15);

// //   backdrop-filter: blur(15px);

// //   border: 1px solid rgba(255, 255, 255, 0.2);

// //   border-radius: 1.5rem;

// //   padding: 2rem;

// //   margin-bottom: 2rem;

// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// // `;

// // const FormGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: 1fr;
// //   gap: 1.5rem;

// //   @media (min-width: 768px) {
// //     grid-template-columns: repeat(4, 1fr);
// //   }
// // `;

// // const Label = styled.label`
// //   display: block;

// //   font-size: 0.9rem;
// //   font-weight: 600;

// //   margin-bottom: 0.5rem;

// //   color: rgba(255, 255, 255, 0.9);
// // `;

// // const InputBase = css`
// //   width: 100%;

// //   padding: 1rem 1.25rem;

// //   background: rgba(255, 255, 255, 0.15);

// //   border: 1px solid rgba(255, 255, 255, 0.3);

// //   border-radius: 1rem;

// //   color: white;

// //   font-size: 1rem;

// //   outline: none;

// //   transition: all 0.3s ease;

// //   &:focus {
// //     border-color: white;

// //     box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
// //   }

// //   &::placeholder {
// //     color: rgba(255, 255, 255, 0.6);
// //   }
// // `;

// // const Select = styled.select`
// //   ${InputBase}

// //   appearance: none;

// //   cursor: pointer;

// //   color: white !important;

// //   option {
// //     background: #2d3748;
// //     color: white;
// //   }
// // `;

// // const DatePicker = styled(Flatpickr)`
// //   ${InputBase}
// // `;

// // const SearchWrapper = styled.div`
// //   position: relative;
// // `;

// // const SearchIcon = styled(Search)`
// //   position: absolute;

// //   left: 1rem;
// //   top: 50%;

// //   transform: translateY(-50%);

// //   color: rgba(255, 255, 255, 0.7);
// // `;

// // const SearchInput = styled.input`
// //   ${InputBase}
// //   padding-left: 3rem;
// // `;

// // const StatsContainer = styled.div`
// //   display: flex;
// //   flex-wrap: wrap;

// //   gap: 1rem;

// //   margin-bottom: 1.5rem;

// //   justify-content: center;
// // `;

// // const StatBox = styled.div`
// //   background: rgba(255, 255, 255, 0.2);

// //   backdrop-filter: blur(10px);

// //   padding: 1rem 1.5rem;

// //   border-radius: 1rem;

// //   text-align: center;

// //   min-width: 120px;

// //   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// // `;

// // const StatLabel = styled.div`
// //   font-size: 0.9rem;
// //   opacity: 0.9;
// // `;

// // const StatValue = styled.div`
// //   font-size: 1.8rem;
// //   font-weight: bold;
// // `;

// // const ExportButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.5rem;

// //   padding: 0.75rem 1.5rem;

// //   background: rgba(255, 255, 255, 0.25);

// //   color: white;

// //   border: 1px solid rgba(255, 255, 255, 0.4);

// //   border-radius: 1rem;

// //   cursor: pointer;

// //   transition: all 0.3s;

// //   margin-left: auto;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.4);
// //   }
// // `;

// // const TableCard = styled.div`
// //   background: rgba(255, 255, 255, 0.15);

// //   backdrop-filter: blur(15px);

// //   border: 1px solid rgba(255, 255, 255, 0.2);

// //   border-radius: 1.5rem;

// //   overflow: hidden;

// //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// // `;

// // const Table = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// // `;

// // const Thead = styled.thead`
// //   background: rgba(255, 255, 255, 0.2);
// // `;

// // const Th = styled.th`
// //   padding: 1.25rem 1.5rem;
// //   text-align: left;

// //   color: white;
// //   font-weight: 600;
// // `;

// // const Tr = styled.tr`
// //   transition: background 0.3s ease;

// //   &:hover {
// //     background: rgba(255, 255, 255, 0.1);
// //   }
// // `;

// // const Td = styled.td`
// //   padding: 1.25rem 1.5rem;
// //   color: white;
// // `;

// // const StatusBadge = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.5rem;

// //   padding: 0.5rem 1rem;

// //   border-radius: 9999px;

// //   font-weight: 500;

// //   ${({ status }) => {
// //     switch (status) {
// //       case "present":
// //         return css`
// //           background: linear-gradient(to right, #10b981, #059669);
// //         `;

// //       case "absent":
// //         return css`
// //           background: linear-gradient(to right, #ef4444, #dc2626);
// //         `;

// //       case "late":
// //         return css`
// //           background: linear-gradient(to right, #f59e0b, #d97706);
// //         `;

// //       default:
// //         return css`
// //           background: #6b7280;
// //         `;
// //     }
// //   }}
// // `;

// // const StatusSelect = styled.select`
// //   background: transparent;

// //   border: none;

// //   color: inherit;

// //   font-weight: 500;

// //   cursor: pointer;

// //   outline: none;
// // `;

// // const NotesInput = styled.input`
// //   width: 100%;

// //   padding: 0.75rem 1rem;

// //   background: rgba(255, 255, 255, 0.15);

// //   border: 1px solid rgba(255, 255, 255, 0.3);

// //   border-radius: 0.75rem;

// //   color: white;

// //   outline: none;
// // `;

// // const SaveButton = styled.button`
// //   display: flex;
// //   align-items: center;
// //   gap: 0.75rem;

// //   padding: 1rem 2rem;

// //   background: linear-gradient(to right, #4f46e5, #7c3aed);

// //   color: white;

// //   border: none;

// //   border-radius: 1rem;

// //   font-weight: 600;

// //   cursor: pointer;

// //   margin-left: auto;
// //   margin-top: 2rem;

// //   &:disabled {
// //     opacity: 0.6;
// //     cursor: not-allowed;
// //   }
// // `;

// // /* =========================================================
// //    COMPONENT
// // ========================================================= */

// // const AttendanceMarking = () => {

// //   const { user } = useContext(AuthContext);

// //   const navigate = useNavigate();

// //   const [classes, setClasses] = useState([]);

// //   const [semesters, setSemesters] = useState([]);

// //   const [selectedSemester, setSelectedSemester] = useState("");

// //   const [selectedClassId, setSelectedClassId] = useState("");

// //   const [selectedDate, setSelectedDate] = useState(new Date());

// //   const [roster, setRoster] = useState([]);

// //   const [attendanceData, setAttendanceData] = useState({});

// //   const [filteredRoster, setFilteredRoster] = useState([]);

// //   const [loading, setLoading] = useState(false);

// //   const [submitting, setSubmitting] = useState(false);

// //   const [searchQuery, setSearchQuery] = useState("");

// //   /* =========================================================
// //      LOAD CLASSES
// //   ========================================================= */

// //   useEffect(() => {

// //     if (user?.role === "teacher") {
// //       fetchTeacherClasses();
// //     }

// //   }, [user]);

// //   const fetchTeacherClasses = async () => {

// //     try {

// //       const res = await api.get(
// //         "/api/classes/teacher"
// //       );

// //       setClasses(res.data);

// //       if (res.data.length > 0) {
// //         setSelectedClassId(res.data[0].id);
// //       }

// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   /* =========================================================
// //      LOAD SEMESTERS
// //   ========================================================= */

// //   useEffect(() => {

// //     const fetchSemesters = async () => {

// //       try {

// //         const res = await api.get(
// //           "/grade-page/semesters"
// //         );

// //         setSemesters(res.data);

// //         if (res.data.length > 0) {
// //           setSelectedSemester(
// //             res.data[0].id
// //           );
// //         }

// //       } catch (err) {
// //         console.error(err);
// //       }
// //     };

// //     fetchSemesters();

// //   }, []);

// //   /* =========================================================
// //      LOAD ROSTER + ATTENDANCE
// //   ========================================================= */

// //   useEffect(() => {

// //     if (
// //       selectedClassId &&
// //       selectedSemester &&
// //       selectedDate
// //     ) {

// //       loadRosterAndAttendance();
// //     }

// //   }, [
// //     selectedClassId,
// //     selectedSemester,
// //     selectedDate
// //   ]);

// //   const loadRosterAndAttendance = async () => {

// //     setLoading(true);

// //     try {

// //       const dateStr =
// //         selectedDate.toISOString().split("T")[0];

// //       const [rosterRes, attRes] = await Promise.all([

// //         api.get(
// //           `/api/class-roster/${selectedClassId}`
// //         ),

// //         api.get(
// //           `/api/attendance/class/${selectedClassId}/attendance`,
// //           {
// //             params: {
// //               date: dateStr,
// //               semesterId: selectedSemester
// //             }
// //           }
// //         )
// //       ]);

// //       const students = rosterRes.data;

// //       setRoster(students);

// //       setFilteredRoster(students);

// //       const initial = {};

// //       students.forEach((student) => {

// //         const existing = attRes.data.find(
// //           (a) => a.student_id === student.id
// //         );

// //         initial[student.id] = {

// //           status:
// //             existing?.status?.toLowerCase()
// //             || "present",

// //           notes:
// //             existing?.notes || ""
// //         };
// //       });

// //       setAttendanceData(initial);

// //     } catch (err) {

// //       console.error(err);

// //     } finally {

// //       setLoading(false);
// //     }
// //   };

// //   /* =========================================================
// //      SEARCH
// //   ========================================================= */

// //   useEffect(() => {

// //     const query =
// //       searchQuery.toLowerCase();

// //     if (!query) {

// //       setFilteredRoster(roster);

// //       return;
// //     }

// //     setFilteredRoster(

// //       roster.filter((student) =>

// //         `${student.first_name}
// //          ${student.last_name}`

// //           .toLowerCase()

// //           .includes(query)
// //       )
// //     );

// //   }, [searchQuery, roster]);

// //   /* =========================================================
// //      HANDLE STATUS
// //   ========================================================= */

// //   const handleStatusChange = (
// //     studentId,
// //     status
// //   ) => {

// //     setAttendanceData((prev) => ({
// //       ...prev,

// //       [studentId]: {
// //         ...prev[studentId],
// //         status
// //       }
// //     }));
// //   };

// //   const handleNotesChange = (
// //     studentId,
// //     notes
// //   ) => {

// //     setAttendanceData((prev) => ({
// //       ...prev,

// //       [studentId]: {
// //         ...prev[studentId],
// //         notes
// //       }
// //     }));
// //   };

// //   /* =========================================================
// //      SAVE ATTENDANCE
// //   ========================================================= */

// //   const handleSubmit = async () => {

// //     setSubmitting(true);

// //     try {

// //       const dateStr =
// //         selectedDate.toISOString().split("T")[0];

// //       const records = roster.map((student) => ({

// //         studentId: student.id,

// //         status:
// //           attendanceData[student.id]?.status
// //           || "present",

// //         notes:
// //           attendanceData[student.id]?.notes
// //           || ""
// //       }));

// //       await api.post(

// //         `/api/attendance/class/${selectedClassId}/attendance`,

// //         {
// //           records,
// //           date: dateStr,
// //           semesterId: selectedSemester
// //         }
// //       );

// //       alert(
// //         "Attendance saved successfully"
// //       );

// //     } catch (err) {

// //       console.error(err);

// //       alert(
// //         "Failed to save attendance"
// //       );

// //     } finally {

// //       setSubmitting(false);
// //     }
// //   };

// //   /* =========================================================
// //      STATUS ICON
// //   ========================================================= */

// //   const getStatusIcon = (status) => {

// //     switch (status) {

// //       case "present":
// //         return <CheckCircle2 size={18} />;

// //       case "absent":
// //         return <XCircle size={18} />;

// //       case "late":
// //         return <Clock size={18} />;

// //       default:
// //         return <UserCheck size={18} />;
// //     }
// //   };

// //   /* =========================================================
// //      STATS
// //   ========================================================= */

// //   const stats = {

// //     total: roster.length,

// //     present: Object.values(attendanceData)
// //       .filter((x) => x.status === "present")
// //       .length,

// //     absent: Object.values(attendanceData)
// //       .filter((x) => x.status === "absent")
// //       .length,

// //     late: Object.values(attendanceData)
// //       .filter((x) => x.status === "late")
// //       .length,
// //   };

// //   /* =========================================================
// //      EXPORT PDF
// //   ========================================================= */

// //   const exportToPDF = () => {

// //     import("jspdf").then(({ jsPDF }) => {

// //       import("jspdf-autotable")
// //         .then(({ default: autoTable }) => {

// //           const doc = new jsPDF();

// //           const className =
// //             classes.find(
// //               (c) => c.id === selectedClassId
// //             )?.name || "Class";

// //           const semesterName =
// //             semesters.find(
// //               (s) => s.id === selectedSemester
// //             )?.name || "Semester";

// //           doc.text(
// //             `Attendance Report`,
// //             14,
// //             20
// //           );

// //           doc.text(
// //             `Class: ${className}`,
// //             14,
// //             30
// //           );

// //           doc.text(
// //             `Semester: ${semesterName}`,
// //             14,
// //             40
// //           );

// //           autoTable(doc, {

// //             startY: 50,

// //             head: [[
// //               "#",
// //               "Student",
// //               "Status",
// //               "Notes"
// //             ]],

// //             body: roster.map((student, i) => [

// //               i + 1,

// //               `${student.first_name}
// //                ${student.last_name}`,

// //               attendanceData[student.id]?.status,

// //               attendanceData[student.id]?.notes
// //             ])
// //           });

// //           doc.save(
// //             `${className}_${semesterName}.pdf`
// //           );
// //         });
// //     });
// //   };

// //   /* =========================================================
// //      RENDER
// //   ========================================================= */

// //   return (

// //     <AppContainer>

// //       <Header>

// //         <TitleContainer>

// //           <IconWrapper>
// //             <Calendar size={32} />
// //           </IconWrapper>

// //           <Title>
// //             Attendance Management
// //           </Title>

// //         </TitleContainer>

// //       </Header>

// //       <ControlsCard>

// //         <FormGrid>

// //           {/* CLASS */}

// //           <div>

// //             <Label>
// //               Select Class
// //             </Label>

// //             <div style={{ position: "relative" }}>

// //               <Select
// //                 value={selectedClassId}
// //                 onChange={(e) =>
// //                   setSelectedClassId(
// //                     e.target.value
// //                   )
// //                 }
// //               >

// //                 {classes.map((c) => (

// //                   <option
// //                     key={c.id}
// //                     value={c.id}
// //                   >
// //                     {c.name}
// //                   </option>

// //                 ))}

// //               </Select>

// //               <ChevronDown
// //                 size={18}
// //                 style={{
// //                   position: "absolute",
// //                   right: "1rem",
// //                   top: "50%",
// //                   transform: "translateY(-50%)"
// //                 }}
// //               />

// //             </div>

// //           </div>

// //           {/* SEMESTER */}

// //           <div>

// //             <Label>
// //               Semester
// //             </Label>

// //             <div style={{ position: "relative" }}>

// //               <Select
// //                 value={selectedSemester}
// //                 onChange={(e) =>
// //                   setSelectedSemester(
// //                     e.target.value
// //                   )
// //                 }
// //               >

// //                 {semesters.map((semester) => (

// //                   <option
// //                     key={semester.id}
// //                     value={semester.id}
// //                   >
// //                     {semester.name}
// //                   </option>

// //                 ))}

// //               </Select>

// //               <ChevronDown
// //                 size={18}
// //                 style={{
// //                   position: "absolute",
// //                   right: "1rem",
// //                   top: "50%",
// //                   transform: "translateY(-50%)"
// //                 }}
// //               />

// //             </div>

// //           </div>

// //           {/* DATE */}

// //           <div>

// //             <Label>
// //               Attendance Date
// //             </Label>

// //             <DatePicker
// //               value={selectedDate}

// //               onChange={(dates) =>
// //                 setSelectedDate(dates[0])
// //               }

// //               options={{
// //                 dateFormat: "Y-m-d"
// //               }}
// //             />

// //           </div>

// //           {/* SEARCH */}

// //           <div>

// //             <Label>
// //               Search Student
// //             </Label>

// //             <SearchWrapper>

// //               <SearchIcon size={18} />

// //               <SearchInput
// //                 placeholder="Search..."

// //                 value={searchQuery}

// //                 onChange={(e) =>
// //                   setSearchQuery(
// //                     e.target.value
// //                   )
// //                 }
// //               />

// //             </SearchWrapper>

// //           </div>

// //         </FormGrid>

// //       </ControlsCard>

// //       {/* STATS */}

// //       <StatsContainer>

// //         <StatBox>
// //           <StatLabel>Total</StatLabel>
// //           <StatValue>{stats.total}</StatValue>
// //         </StatBox>

// //         <StatBox>
// //           <StatLabel>Present</StatLabel>
// //           <StatValue>{stats.present}</StatValue>
// //         </StatBox>

// //         <StatBox>
// //           <StatLabel>Absent</StatLabel>
// //           <StatValue>{stats.absent}</StatValue>
// //         </StatBox>

// //         <StatBox>
// //           <StatLabel>Late</StatLabel>
// //           <StatValue>{stats.late}</StatValue>
// //         </StatBox>

// //       </StatsContainer>

// //       {/* EXPORT */}

// //       <div
// //         style={{
// //           display: "flex",
// //           justifyContent: "flex-end",
// //           marginBottom: "1rem"
// //         }}
// //       >

// //         <ExportButton
// //           onClick={exportToPDF}
// //         >
// //           <Download size={18} />
// //           Export PDF
// //         </ExportButton>

// //       </div>

// //       {/* TABLE */}

// //       <TableCard>

// //         {loading ? (

// //           <div
// //             style={{
// //               padding: "4rem",
// //               textAlign: "center"
// //             }}
// //           >

// //             <Loader2
// //               className="animate-spin"
// //               size={40}
// //             />

// //           </div>

// //         ) : (

// //           <Table>

// //             <Thead>

// //               <tr>

// //                 <Th>Student</Th>

// //                 <Th>Status</Th>

// //                 <Th>Notes</Th>

// //                 <Th>History</Th>

// //               </tr>

// //             </Thead>

// //             <tbody>

// //               {filteredRoster.map((student) => {

// //                 const data =
// //                   attendanceData[student.id];

// //                 return (

// //                   <Tr key={student.id}>

// //                     <Td>
// //                       {student.first_name}
// //                       {" "}
// //                       {student.last_name}
// //                     </Td>

// //                     <Td>

// //                       <StatusBadge
// //                         status={data?.status}
// //                       >

// //                         {getStatusIcon(
// //                           data?.status
// //                         )}

// //                         <StatusSelect

// //                           value={data?.status}

// //                           onChange={(e) =>
// //                             handleStatusChange(
// //                               student.id,
// //                               e.target.value
// //                             )
// //                           }
// //                         >

// //                           <option value="present">
// //                             Present
// //                           </option>

// //                           <option value="absent">
// //                             Absent
// //                           </option>

// //                           <option value="late">
// //                             Late
// //                           </option>

// //                         </StatusSelect>

// //                       </StatusBadge>

// //                     </Td>

// //                     <Td>

// //                       <NotesInput
// //                         value={data?.notes}

// //                         onChange={(e) =>
// //                           handleNotesChange(
// //                             student.id,
// //                             e.target.value
// //                           )
// //                         }

// //                         placeholder="Notes..."
// //                       />

// //                     </Td>

// //                     <Td>

// //                       <button
// //                         onClick={() =>
// //                           navigate(
// //                             `/admin/attendance/history/${student.id}`
// //                           )
// //                         }
// //                       >
// //                         <History size={18} />
// //                       </button>

// //                     </Td>

// //                   </Tr>
// //                 );
// //               })}

// //             </tbody>

// //           </Table>
// //         )}

// //       </TableCard>

// //       {/* SAVE */}

// //       <SaveButton
// //         onClick={handleSubmit}
// //         disabled={submitting}
// //       >

// //         {submitting ? (

// //           <>
// //             <Loader2 size={18} />
// //             Saving...
// //           </>

// //         ) : (

// //           <>
// //             <Save size={18} />
// //             Save Attendance
// //           </>
// //         )}

// //       </SaveButton>

// //     </AppContainer>
// //   );
// // };

// // export default AttendanceMarking;






// import React, {
//   useState,
//   useEffect,
//   useContext,
//   useMemo,
// } from "react";

// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import Flatpickr from "react-flatpickr";
// import { useNavigate } from "react-router-dom";

// import "flatpickr/dist/flatpickr.min.css";

// import {
//   Calendar,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   UserCheck,
//   Loader2,
//   History,
//   ChevronDown,
//   Save,
//   Search,
//   Download,
// } from "lucide-react";

// import styled, {
//   keyframes,
//   css,
// } from "styled-components";

// /* =========================================================
//    ANIMATIONS
// ========================================================= */

// const gradientAnimation = keyframes`
//   0% {
//     background-position: 0% 50%;
//   }

//   50% {
//     background-position: 100% 50%;
//   }

//   100% {
//     background-position: 0% 50%;
//   }
// `;

// const fadeIn = keyframes`
//   from {
//     opacity: 0;
//     transform: translateY(10px);
//   }

//   to {
//     opacity: 1;
//     transform: translateY(0);
//   }
// `;

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const AppContainer = styled.div`
//   min-height: 100vh;

//   background: linear-gradient(
//     135deg,
//     #667eea,
//     #764ba2,
//     #c84e92,
//     #f06292
//   );

//   background-size: 400% 400%;

//   animation: ${gradientAnimation} 20s ease infinite;

//   padding: 2rem 1rem;

//   color: white;
// `;

// const Wrapper = styled.div`
//   max-width: 1400px;
//   margin: auto;
// `;

// const Header = styled.header`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;

//   margin-bottom: 2rem;
// `;

// const TitleContainer = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 1.5rem;
// `;

// const IconWrapper = styled.div`
//   background: rgba(255, 255, 255, 0.2);

//   backdrop-filter: blur(10px);

//   padding: 1rem;

//   border-radius: 1rem;

//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// `;

// const Title = styled.h1`
//   font-size: 2.5rem;
//   font-weight: bold;

//   text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);

//   @media (max-width: 768px) {
//     font-size: 1.7rem;
//   }
// `;

// const ControlsCard = styled.div`
//   background: rgba(255, 255, 255, 0.15);

//   backdrop-filter: blur(15px);

//   border: 1px solid rgba(255, 255, 255, 0.2);

//   border-radius: 1.5rem;

//   padding: 2rem;

//   margin-bottom: 2rem;

//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

//   animation: ${fadeIn} 0.5s ease;
// `;

// const FormGrid = styled.div`
//   display: grid;
//   gap: 1.5rem;

//   grid-template-columns: repeat(
//     auto-fit,
//     minmax(220px, 1fr)
//   );
// `;

// const Label = styled.label`
//   display: block;

//   font-size: 0.9rem;
//   font-weight: 600;

//   margin-bottom: 0.5rem;

//   color: rgba(255, 255, 255, 0.9);
// `;

// const InputBase = css`
//   width: 100%;

//   padding: 1rem 1.25rem;

//   background: rgba(255, 255, 255, 0.15);

//   border: 1px solid rgba(255, 255, 255, 0.3);

//   border-radius: 1rem;

//   color: white;

//   font-size: 1rem;

//   outline: none;

//   transition: all 0.3s ease;

//   &:focus {
//     border-color: white;

//     box-shadow: 0 0 0 3px
//       rgba(255, 255, 255, 0.3);
//   }

//   &::placeholder {
//     color: rgba(255, 255, 255, 0.6);
//   }
// `;

// const Select = styled.select`
//   ${InputBase};

//   appearance: none;

//   cursor: pointer;

//   color: white !important;

//   option {
//     background: #1f2937;
//     color: white;
//   }
// `;

// const DatePicker = styled(Flatpickr)`
//   ${InputBase}
// `;

// const SearchWrapper = styled.div`
//   position: relative;
// `;

// const SearchIcon = styled(Search)`
//   position: absolute;

//   left: 1rem;
//   top: 50%;

//   transform: translateY(-50%);

//   color: rgba(255, 255, 255, 0.7);
// `;

// const SearchInput = styled.input`
//   ${InputBase};

//   padding-left: 3rem;
// `;

// const StatsContainer = styled.div`
//   display: flex;
//   flex-wrap: wrap;

//   gap: 1rem;

//   margin-bottom: 2rem;

//   justify-content: center;
// `;

// const StatBox = styled.div`
//   background: rgba(255, 255, 255, 0.2);

//   backdrop-filter: blur(10px);

//   padding: 1rem 1.5rem;

//   border-radius: 1rem;

//   text-align: center;

//   min-width: 120px;

//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
// `;

// const StatLabel = styled.div`
//   font-size: 0.9rem;
//   opacity: 0.9;
// `;

// const StatValue = styled.div`
//   font-size: 1.8rem;
//   font-weight: bold;
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;

//   padding: 0.75rem 1.5rem;

//   background: rgba(255, 255, 255, 0.25);

//   color: white;

//   border: 1px solid rgba(255, 255, 255, 0.4);

//   border-radius: 1rem;

//   cursor: pointer;

//   transition: all 0.3s;

//   &:hover {
//     background: rgba(255, 255, 255, 0.4);
//   }
// `;

// const TableCard = styled.div`
//   background: rgba(255, 255, 255, 0.15);

//   backdrop-filter: blur(15px);

//   border: 1px solid rgba(255, 255, 255, 0.2);

//   border-radius: 1.5rem;

//   overflow-x: auto;

//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;

//   min-width: 900px;
// `;

// const Thead = styled.thead`
//   background: rgba(255, 255, 255, 0.2);
// `;

// const Th = styled.th`
//   padding: 1.25rem 1.5rem;
//   text-align: left;

//   color: white;
//   font-weight: 600;
// `;

// const Tr = styled.tr`
//   transition: background 0.3s ease;

//   &:hover {
//     background: rgba(255, 255, 255, 0.1);
//   }
// `;

// const Td = styled.td`
//   padding: 1.25rem 1.5rem;
//   color: white;
// `;

// const StatusBadge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 0.5rem;

//   padding: 0.5rem 1rem;

//   border-radius: 9999px;

//   font-weight: 500;

//   ${({ status }) => {
//     switch (status) {
//       case "present":
//         return css`
//           background: linear-gradient(
//             to right,
//             #10b981,
//             #059669
//           );
//         `;

//       case "absent":
//         return css`
//           background: linear-gradient(
//             to right,
//             #ef4444,
//             #dc2626
//           );
//         `;

//       case "late":
//         return css`
//           background: linear-gradient(
//             to right,
//             #f59e0b,
//             #d97706
//           );
//         `;

//       default:
//         return css`
//           background: #6b7280;
//         `;
//     }
//   }}
// `;

// const StatusSelect = styled.select`
//   background: transparent;
//   border: none;

//   color: white;

//   font-weight: 500;

//   cursor: pointer;

//   outline: none;

//   option {
//     color: black;
//   }
// `;

// const NotesInput = styled.input`
//   width: 100%;

//   padding: 0.75rem 1rem;

//   background: rgba(255, 255, 255, 0.15);

//   border: 1px solid rgba(255, 255, 255, 0.3);

//   border-radius: 0.75rem;

//   color: white;

//   outline: none;

//   &::placeholder {
//     color: rgba(255, 255, 255, 0.6);
//   }
// `;

// const HistoryButton = styled.button`
//   background: rgba(255, 255, 255, 0.15);

//   border: none;

//   color: white;

//   padding: 0.7rem;

//   border-radius: 0.8rem;

//   cursor: pointer;

//   display: flex;
//   align-items: center;
//   justify-content: center;

//   transition: 0.3s;

//   &:hover {
//     background: rgba(255, 255, 255, 0.25);
//   }
// `;

// const SaveButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 0.75rem;

//   padding: 1rem 2rem;

//   background: linear-gradient(
//     to right,
//     #4f46e5,
//     #7c3aed
//   );

//   color: white;

//   border: none;

//   border-radius: 1rem;

//   font-weight: 600;

//   cursor: pointer;

//   margin-left: auto;
//   margin-top: 2rem;

//   transition: 0.3s;

//   &:hover {
//     transform: translateY(-2px);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

// const EmptyState = styled.div`
//   padding: 4rem;
//   text-align: center;

//   color: rgba(255, 255, 255, 0.8);
// `;

// /* =========================================================
//    COMPONENT
// ========================================================= */

// const AttendanceMarking = () => {
//   const { user } = useContext(AuthContext);

//   const navigate = useNavigate();

//   const [classes, setClasses] = useState([]);

//   const [semesters, setSemesters] =
//     useState([]);

//   const [selectedSemester, setSelectedSemester] =
//     useState("");

//   const [selectedClassId, setSelectedClassId] =
//     useState("");

//   const [selectedDate, setSelectedDate] =
//     useState(new Date());

//   const [roster, setRoster] = useState([]);

//   const [attendanceData, setAttendanceData] =
//     useState({});

//   const [loading, setLoading] =
//     useState(false);

//   const [submitting, setSubmitting] =
//     useState(false);

//   const [searchQuery, setSearchQuery] =
//     useState("");

//   /* =========================================================
//      LOAD CLASSES
//   ========================================================= */

//   useEffect(() => {
//     if (user?.role === "teacher") {
//       fetchTeacherClasses();
//     }
//   }, [user]);

//   const fetchTeacherClasses = async () => {
//     try {
//       const res = await api.get(
//         "/api/classes/teacher"
//       );

//       setClasses(res.data || []);

//       if (res.data?.length > 0) {
//         setSelectedClassId(res.data[0].id);
//       }
//     } catch (err) {
//       console.error(
//         "Error fetching classes:",
//         err
//       );
//     }
//   };

//   /* =========================================================
//      LOAD SEMESTERS
//   ========================================================= */

//   useEffect(() => {
//     fetchSemesters();
//   }, []);

//   const fetchSemesters = async () => {
//     try {
//       const res = await api.get(
//         "/grade-page/semesters"
//       );

//       setSemesters(res.data || []);

//       if (res.data?.length > 0) {
//         const activeSemester =
//           res.data.find(
//             (s) =>
//               s.is_active === true
//           );

//         setSelectedSemester(
//           activeSemester?.id ||
//             res.data[0].id
//         );
//       }
//     } catch (err) {
//       console.error(
//         "Error fetching semesters:",
//         err
//       );
//     }
//   };

//   /* =========================================================
//      LOAD ROSTER + ATTENDANCE
//   ========================================================= */

//   useEffect(() => {
//     if (
//       selectedClassId &&
//       selectedSemester &&
//       selectedDate
//     ) {
//       loadRosterAndAttendance();
//     }
//   }, [
//     selectedClassId,
//     selectedSemester,
//     selectedDate,
//   ]);

//   const loadRosterAndAttendance =
//     async () => {
//       setLoading(true);

//       try {
//         const dateStr =
//           selectedDate
//             .toISOString()
//             .split("T")[0];

//         const [rosterRes, attendanceRes] =
//           await Promise.all([
//             api.get(
//               `/api/class-roster/${selectedClassId}`
//             ),

//             api.get(
//               `/api/attendance/class/${selectedClassId}/attendance`,
//               {
//                 params: {
//                   date: dateStr,
//                   semesterId:
//                     selectedSemester,
//                 },
//               }
//             ),
//           ]);

//         const students =
//           rosterRes.data || [];

//         const attendance =
//           attendanceRes.data || [];

//         setRoster(students);

//         const formattedData = {};

//         students.forEach((student) => {
//           const existing =
//             attendance.find(
//               (a) =>
//                 a.student_id ===
//                 student.id
//             );

//           formattedData[student.id] = {
//             status:
//               existing?.status?.toLowerCase() ||
//               "present",

//             notes:
//               existing?.notes || "",
//           };
//         });

//         setAttendanceData(
//           formattedData
//         );
//       } catch (err) {
//         console.error(
//           "Error loading attendance:",
//           err
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//   /* =========================================================
//      FILTERED ROSTER
//   ========================================================= */

//   const filteredRoster = useMemo(() => {
//     if (!searchQuery) return roster;

//     return roster.filter((student) =>
//       `${student.first_name} ${student.last_name}`
//         .toLowerCase()
//         .includes(
//           searchQuery.toLowerCase()
//         )
//     );
//   }, [searchQuery, roster]);

//   /* =========================================================
//      STATUS HANDLERS
//   ========================================================= */

//   const handleStatusChange = (
//     studentId,
//     status
//   ) => {
//     setAttendanceData((prev) => ({
//       ...prev,

//       [studentId]: {
//         ...prev[studentId],
//         status,
//       },
//     }));
//   };

//   const handleNotesChange = (
//     studentId,
//     notes
//   ) => {
//     setAttendanceData((prev) => ({
//       ...prev,

//       [studentId]: {
//         ...prev[studentId],
//         notes,
//       },
//     }));
//   };

//   /* =========================================================
//      SAVE ATTENDANCE
//   ========================================================= */

//   const handleSubmit = async () => {
//     try {
//       setSubmitting(true);

//       const dateStr =
//         selectedDate
//           .toISOString()
//           .split("T")[0];

//       const records = roster.map(
//         (student) => ({
//           studentId: student.id,

//           status:
//             attendanceData[student.id]
//               ?.status ||
//             "present",

//           notes:
//             attendanceData[student.id]
//               ?.notes || "",
//         })
//       );

//       await api.post(
//         `/api/attendance/class/${selectedClassId}/attendance`,
//         {
//           records,
//           date: dateStr,
//           semesterId:
//             selectedSemester,
//         }
//       );

//       alert(
//         "Attendance saved successfully"
//       );

//       await loadRosterAndAttendance();
//     } catch (err) {
//       console.error(
//         "Error saving attendance:",
//         err
//       );

//       alert(
//         err?.response?.data?.message ||
//           "Failed to save attendance"
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   /* =========================================================
//      STATUS ICON
//   ========================================================= */

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "present":
//         return (
//           <CheckCircle2 size={18} />
//         );

//       case "absent":
//         return <XCircle size={18} />;

//       case "late":
//         return <Clock size={18} />;

//       default:
//         return (
//           <UserCheck size={18} />
//         );
//     }
//   };

//   /* =========================================================
//      SEMESTER BASED STATS
//   ========================================================= */

//   const stats = useMemo(() => {
//     const values =
//       Object.values(attendanceData);

//     return {
//       total: roster.length,

//       present: values.filter(
//         (x) =>
//           x.status === "present"
//       ).length,

//       absent: values.filter(
//         (x) =>
//           x.status === "absent"
//       ).length,

//       late: values.filter(
//         (x) => x.status === "late"
//       ).length,
//     };
//   }, [attendanceData, roster]);

//   /* =========================================================
//      EXPORT PDF
//   ========================================================= */

//   const exportToPDF = async () => {
//     try {
//       const { jsPDF } =
//         await import("jspdf");

//       const autoTable = (
//         await import("jspdf-autotable")
//       ).default;

//       const doc = new jsPDF();

//       const className =
//         classes.find(
//           (c) =>
//             c.id === selectedClassId
//         )?.name || "Class";

//       const semesterName =
//         semesters.find(
//           (s) =>
//             s.id === selectedSemester
//         )?.name || "Semester";

//       doc.text(
//         "Attendance Report",
//         14,
//         20
//       );

//       doc.text(
//         `Class: ${className}`,
//         14,
//         30
//       );

//       doc.text(
//         `Semester: ${semesterName}`,
//         14,
//         40
//       );

//       doc.text(
//         `Date: ${
//           selectedDate
//             .toISOString()
//             .split("T")[0]
//         }`,
//         14,
//         50
//       );

//       autoTable(doc, {
//         startY: 60,

//         head: [
//           [
//             "#",
//             "Student",
//             "Status",
//             "Notes",
//           ],
//         ],

//         body: roster.map(
//           (student, i) => [
//             i + 1,

//             `${student.first_name} ${student.last_name}`,

//             attendanceData[
//               student.id
//             ]?.status || "present",

//             attendanceData[
//               student.id
//             ]?.notes || "",
//           ]
//         ),
//       });

//       doc.save(
//         `${className}_${semesterName}.pdf`
//       );
//     } catch (err) {
//       console.error(
//         "PDF Export Error:",
//         err
//       );
//     }
//   };

//   /* =========================================================
//      RENDER
//   ========================================================= */

//   return (
//     <AppContainer>
//       <Wrapper>
//         <Header>
//           <TitleContainer>
//             <IconWrapper>
//               <Calendar size={32} />
//             </IconWrapper>

//             <Title>
//               Attendance Management
//             </Title>
//           </TitleContainer>
//         </Header>

//         {/* CONTROLS */}

//         <ControlsCard>
//           <FormGrid>
//             {/* CLASS */}

//             <div>
//               <Label>
//                 Select Class
//               </Label>

//               <div
//                 style={{
//                   position: "relative",
//                 }}
//               >
//                 <Select
//                   value={
//                     selectedClassId
//                   }
//                   onChange={(e) =>
//                     setSelectedClassId(
//                       e.target.value
//                     )
//                   }
//                 >
//                   {classes.map(
//                     (c) => (
//                       <option
//                         key={c.id}
//                         value={c.id}
//                       >
//                         {c.name}
//                       </option>
//                     )
//                   )}
//                 </Select>

//                 <ChevronDown
//                   size={18}
//                   style={{
//                     position:
//                       "absolute",

//                     right: "1rem",

//                     top: "50%",

//                     transform:
//                       "translateY(-50%)",
//                   }}
//                 />
//               </div>
//             </div>

//             {/* SEMESTER */}

//             <div>
//               <Label>
//                 Semester
//               </Label>

//               <div
//                 style={{
//                   position: "relative",
//                 }}
//               >
//                 <Select
//                   value={
//                     selectedSemester
//                   }
//                   onChange={(e) =>
//                     setSelectedSemester(
//                       e.target.value
//                     )
//                   }
//                 >
//                   {semesters.map(
//                     (semester) => (
//                       <option
//                         key={
//                           semester.id
//                         }
//                         value={
//                           semester.id
//                         }
//                       >
//                         {
//                           semester.name
//                         }
//                       </option>
//                     )
//                   )}
//                 </Select>

//                 <ChevronDown
//                   size={18}
//                   style={{
//                     position:
//                       "absolute",

//                     right: "1rem",

//                     top: "50%",

//                     transform:
//                       "translateY(-50%)",
//                   }}
//                 />
//               </div>
//             </div>

//             {/* DATE */}

//             <div>
//               <Label>
//                 Attendance Date
//               </Label>

//               <DatePicker
//                 value={selectedDate}
//                 onChange={(dates) =>
//                   setSelectedDate(
//                     dates[0]
//                   )
//                 }
//                 options={{
//                   dateFormat:
//                     "Y-m-d",
//                 }}
//               />
//             </div>

//             {/* SEARCH */}

//             <div>
//               <Label>
//                 Search Student
//               </Label>

//               <SearchWrapper>
//                 <SearchIcon
//                   size={18}
//                 />

//                 <SearchInput
//                   placeholder="Search student..."
//                   value={
//                     searchQuery
//                   }
//                   onChange={(e) =>
//                     setSearchQuery(
//                       e.target.value
//                     )
//                   }
//                 />
//               </SearchWrapper>
//             </div>
//           </FormGrid>
//         </ControlsCard>

//         {/* STATS */}

//         <StatsContainer>
//           <StatBox>
//             <StatLabel>
//               Total
//             </StatLabel>

//             <StatValue>
//               {stats.total}
//             </StatValue>
//           </StatBox>

//           <StatBox>
//             <StatLabel>
//               Present
//             </StatLabel>

//             <StatValue>
//               {stats.present}
//             </StatValue>
//           </StatBox>

//           <StatBox>
//             <StatLabel>
//               Absent
//             </StatLabel>

//             <StatValue>
//               {stats.absent}
//             </StatValue>
//           </StatBox>

//           <StatBox>
//             <StatLabel>
//               Late
//             </StatLabel>

//             <StatValue>
//               {stats.late}
//             </StatValue>
//           </StatBox>
//         </StatsContainer>

//         {/* EXPORT */}

//         <div
//           style={{
//             display: "flex",
//             justifyContent:
//               "flex-end",

//             marginBottom: "1rem",
//           }}
//         >
//           <ExportButton
//             onClick={
//               exportToPDF
//             }
//           >
//             <Download size={18} />
//             Export PDF
//           </ExportButton>
//         </div>

//         {/* TABLE */}

//         <TableCard>
//           {loading ? (
//             <EmptyState>
//               <Loader2
//                 size={40}
//                 className="animate-spin"
//               />
//             </EmptyState>
//           ) : filteredRoster.length ===
//             0 ? (
//             <EmptyState>
//               No students found
//             </EmptyState>
//           ) : (
//             <Table>
//               <Thead>
//                 <tr>
//                   <Th>
//                     Student
//                   </Th>

//                   <Th>
//                     Status
//                   </Th>

//                   <Th>
//                     Notes
//                   </Th>

//                   <Th>
//                     History
//                   </Th>
//                 </tr>
//               </Thead>

//               <tbody>
//                 {filteredRoster.map(
//                   (student) => {
//                     const data =
//                       attendanceData[
//                         student.id
//                       ];

//                     return (
//                       <Tr
//                         key={
//                           student.id
//                         }
//                       >
//                         <Td>
//                           {
//                             student.first_name
//                           }{" "}
//                           {
//                             student.last_name
//                           }
//                         </Td>

//                         <Td>
//                           <StatusBadge
//                             status={
//                               data?.status
//                             }
//                           >
//                             {getStatusIcon(
//                               data?.status
//                             )}

//                             <StatusSelect
//                               value={
//                                 data?.status
//                               }
//                               onChange={(
//                                 e
//                               ) =>
//                                 handleStatusChange(
//                                   student.id,
//                                   e
//                                     .target
//                                     .value
//                                 )
//                               }
//                             >
//                               <option value="present">
//                                 Present
//                               </option>

//                               <option value="absent">
//                                 Absent
//                               </option>

//                               <option value="late">
//                                 Late
//                               </option>
//                             </StatusSelect>
//                           </StatusBadge>
//                         </Td>

//                         <Td>
//                           <NotesInput
//                             value={
//                               data?.notes
//                             }
//                             onChange={(
//                               e
//                             ) =>
//                               handleNotesChange(
//                                 student.id,
//                                 e
//                                   .target
//                                   .value
//                               )
//                             }
//                             placeholder="Notes..."
//                           />
//                         </Td>

//                         <Td>
//                           <HistoryButton
//                             onClick={() =>
//                               navigate(
//                                 `/admin/attendance/history/${student.id}?semesterId=${selectedSemester}`
//                               )
//                             }
//                           >
//                             <History
//                               size={18}
//                             />
//                           </HistoryButton>
//                         </Td>
//                       </Tr>
//                     );
//                   }
//                 )}
//               </tbody>
//             </Table>
//           )}
//         </TableCard>

//         {/* SAVE */}

//         <SaveButton
//           onClick={
//             handleSubmit
//           }
//           disabled={
//             submitting ||
//             !selectedSemester
//           }
//         >
//           {submitting ? (
//             <>
//               <Loader2 size={18} />
//               Saving...
//             </>
//           ) : (
//             <>
//               <Save size={18} />
//               Save Attendance
//             </>
//           )}
//         </SaveButton>
//       </Wrapper>
//     </AppContainer>
//   );
// };

// export default AttendanceMarking;



import React, {
  useState,
  useEffect,
  useContext,
  useMemo,
} from "react";
 
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import Flatpickr from "react-flatpickr";
import { useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";
import { useToast } from "../../components/Global/Toast";
 
import "flatpickr/dist/flatpickr.min.css";
 
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  Loader2,
  History,
  ChevronDown,
  Save,
  Search,
  Download,
  ClipboardList,
} from "lucide-react";
 
import styled, { keyframes, css } from "styled-components";
 
/* =========================================================
   ANIMATIONS
========================================================= */
 
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;
 
const spin = keyframes`
  to { transform: rotate(360deg); }
`;
 
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;
 
/* =========================================================
   STYLED COMPONENTS — All theme-aware
========================================================= */
 
const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
 
  @media (max-width: 768px) { padding: 16px; }
`;
 
const PageHeader = styled.div`
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 6px;
 
  h1 {
    margin: 0;
    font-size: clamp(1.4rem, 4vw, 1.9rem);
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
    font-size: 0.85rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;
 
const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(0,0,0,0.18);
`;
 
const ControlsCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 22px 24px;
  margin-bottom: 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  animation: ${fadeIn} 0.4s ease both;
  transition: background 0.35s, border-color 0.35s;
 
  @media (max-width: 480px) { padding: 16px; border-radius: 14px; }
`;
 
const FormGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
 
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;
 
const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
 
const FieldLabel = styled.label`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;
`;
 
const SelectWrapper = styled.div`
  position: relative;
 
  svg.chevron {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.muted};
    pointer-events: none;
  }
`;
 
const StyledSelect = styled.select`
  width: 100%;
  padding: 11px 38px 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  appearance: none;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
 
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }
`;
 
const StyledDatePicker = styled(Flatpickr)`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;
 
const SearchWrap = styled.div`
  position: relative;
 
  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.muted};
  }
`;
 
const SearchInput = styled.input`
  width: 100%;
  padding: 11px 14px 11px 38px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;
 
/* Stats Row */
const StatsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
`;
 
const StatPill = styled.div`
  flex: 1;
  min-width: 100px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 14px 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
 
  .val {
    font-size: 1.8rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ accent }) => accent || 'inherit'};
    line-height: 1;
  }
 
  .lbl {
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-top: 4px;
  }
`;
 
/* Actions row */
const ActionsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 14px;
`;
 
const ExportBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
 
  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
`;
 
/* Table */
const TableCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow-x: auto;
  transition: background 0.35s, border-color 0.35s;
 
  @media (max-width: 480px) { border-radius: 14px; }
`;
 
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
`;
 
const Thead = styled.thead`
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.35s;
`;
 
const Th = styled.th`
  padding: 14px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  white-space: nowrap;
  transition: color 0.35s;
`;
 
const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.18s;
 
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;
 
const Td = styled.td`
  padding: 14px 16px;
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
  vertical-align: middle;
`;
 
const StudentName = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;
 
const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  white-space: nowrap;
 
  ${({ status }) => {
    switch (status) {
      case "present": return css`background: rgba(16,185,129,0.15); color: #10b981;`;
      case "absent":  return css`background: rgba(239,68,68,0.15);  color: #ef4444;`;
      case "late":    return css`background: rgba(245,158,11,0.15); color: #f59e0b;`;
      default:        return css`background: rgba(107,114,128,0.15);color: #6b7280;`;
    }
  }}
`;
 
const StatusSelect = styled.select`
  background: transparent;
  border: none;
  color: inherit;
  font-weight: 600;
  font-size: 12px;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  outline: none;
  padding: 0;
 
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }
`;
 
const NotesInput = styled.input`
  width: 100%;
  max-width: 200px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 12.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
 
  @media (max-width: 768px) { max-width: 120px; }
`;
 
const HistoryBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.15s;
 
  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
`;
 
/* Save Button */
const SaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  margin-left: auto;
  margin-top: 20px;
  box-shadow: 0 4px 14px rgba(0,0,0,0.18);
  transition: opacity 0.2s, transform 0.15s;
 
  &:hover:not(:disabled) {
    opacity: 0.88;
    transform: translateY(-2px);
  }
 
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
 
  @media (max-width: 480px) {
    width: 100%;
    justify-content: center;
    margin-left: 0;
  }
`;
 
const SpinIcon = styled(Loader2)`
  animation: ${spin} 0.8s linear infinite;
`;
 
const EmptyState = styled.div`
  padding: 60px 20px;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
 
  svg { margin-bottom: 12px; opacity: 0.3; }
`;
 
/* =========================================================
   COMPONENT
========================================================= */
 
const AttendanceMarking = () => {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const navigate = useNavigate();
 
  const [classes, setClasses] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedClassId, setSelectedClassId] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [roster, setRoster] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
 
  useEffect(() => {
    if (user?.role === "teacher") fetchTeacherClasses();
  }, [user]);
 
  const fetchTeacherClasses = async () => {
    try {
      const res = await api.get("/api/classes/teacher");
      setClasses(res.data || []);
      if (res.data?.length > 0) setSelectedClassId(res.data[0].id);
    } catch (err) {
      console.error("Error fetching classes:", err);
      addToast("Failed to load classes", "error");
    }
  };
 
  useEffect(() => { fetchSemesters(); }, []);
 
  const fetchSemesters = async () => {
    try {
      const res = await api.get("/grade-page/semesters");
      setSemesters(res.data || []);
      if (res.data?.length > 0) {
        const active = res.data.find((s) => s.is_active === true);
        setSelectedSemester(active?.id || res.data[0].id);
      }
    } catch (err) {
      console.error("Error fetching semesters:", err);
      addToast("Failed to load semesters", "error");
    }
  };
 
  useEffect(() => {
    if (selectedClassId && selectedSemester && selectedDate) {
      loadRosterAndAttendance();
    }
  }, [selectedClassId, selectedSemester, selectedDate]);
 
  const loadRosterAndAttendance = async () => {
    setLoading(true);
    try {
      const dateStr = selectedDate.toISOString().split("T")[0];
      const [rosterRes, attendanceRes] = await Promise.all([
        api.get(`/api/class-roster/${selectedClassId}`),
        api.get(`/api/attendance/class/${selectedClassId}/attendance`, {
          params: { date: dateStr, semesterId: selectedSemester },
        }),
      ]);
      const students = rosterRes.data || [];
      const attendance = attendanceRes.data || [];
      setRoster(students);
      const formattedData = {};
      students.forEach((student) => {
        const existing = attendance.find((a) => a.student_id === student.id);
        formattedData[student.id] = {
          status: existing?.status?.toLowerCase() || "present",
          notes: existing?.notes || "",
        };
      });
      setAttendanceData(formattedData);
    } catch (err) {
      console.error("Error loading attendance:", err);
      addToast("Failed to load attendance data", "error");
    } finally {
      setLoading(false);
    }
  };
 
  const filteredRoster = useMemo(() => {
    if (!searchQuery) return roster;
    return roster.filter((s) =>
      `${s.first_name} ${s.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, roster]);
 
  const handleStatusChange = (studentId, status) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: { ...prev[studentId], status } }));
  };
 
  const handleNotesChange = (studentId, notes) => {
    setAttendanceData((prev) => ({ ...prev, [studentId]: { ...prev[studentId], notes } }));
  };
 
  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const dateStr = selectedDate.toISOString().split("T")[0];
      const records = roster.map((student) => ({
        studentId: student.id,
        status: attendanceData[student.id]?.status || "present",
        notes: attendanceData[student.id]?.notes || "",
      }));
      await api.post(`/api/attendance/class/${selectedClassId}/attendance`, {
        records,
        date: dateStr,
        semesterId: selectedSemester,
      });
      addToast("Attendance saved successfully!", "success");
      await loadRosterAndAttendance();
    } catch (err) {
      console.error("Error saving attendance:", err);
      addToast(err?.response?.data?.message || "Failed to save attendance", "error");
    } finally {
      setSubmitting(false);
    }
  };
 
  const getStatusIcon = (status) => {
    switch (status) {
      case "present": return <CheckCircle2 size={14} />;
      case "absent":  return <XCircle size={14} />;
      case "late":    return <Clock size={14} />;
      default:        return <UserCheck size={14} />;
    }
  };
 
  const stats = useMemo(() => {
    const values = Object.values(attendanceData);
    return {
      total:   roster.length,
      present: values.filter((x) => x.status === "present").length,
      absent:  values.filter((x) => x.status === "absent").length,
      late:    values.filter((x) => x.status === "late").length,
    };
  }, [attendanceData, roster]);
 
  const exportToPDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const autoTable = (await import("jspdf-autotable")).default;
      const doc = new jsPDF();
      const className = classes.find((c) => c.id === selectedClassId)?.name || "Class";
      const semesterName = semesters.find((s) => s.id === selectedSemester)?.name || "Semester";
      doc.text("Attendance Report", 14, 20);
      doc.text(`Class: ${className}`, 14, 30);
      doc.text(`Semester: ${semesterName}`, 14, 40);
      doc.text(`Date: ${selectedDate.toISOString().split("T")[0]}`, 14, 50);
      autoTable(doc, {
        startY: 60,
        head: [["#", "Student", "Status", "Notes"]],
        body: roster.map((student, i) => [
          i + 1,
          `${student.first_name} ${student.last_name}`,
          attendanceData[student.id]?.status || "present",
          attendanceData[student.id]?.notes || "",
        ]),
      });
      doc.save(`${className}_${semesterName}.pdf`);
      addToast("PDF exported successfully!", "success");
    } catch (err) {
      console.error("PDF Export Error:", err);
      addToast("Failed to export PDF", "error");
    }
  };
 
  return (
    <Page>
      <PageHeader>
        <h1>
          <IconBox><ClipboardList size={22} /></IconBox>
          Attendance Management
        </h1>
        <p>Mark and track student attendance by class and semester</p>
      </PageHeader>
 
      {/* Controls */}
      <ControlsCard>
        <FormGrid>
          <FieldGroup>
            <FieldLabel>Select Class</FieldLabel>
            <SelectWrapper>
              <StyledSelect
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </StyledSelect>
              <ChevronDown size={15} className="chevron" />
            </SelectWrapper>
          </FieldGroup>
 
          <FieldGroup>
            <FieldLabel>Semester</FieldLabel>
            <SelectWrapper>
              <StyledSelect
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
              >
                {semesters.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </StyledSelect>
              <ChevronDown size={15} className="chevron" />
            </SelectWrapper>
          </FieldGroup>
 
          <FieldGroup>
            <FieldLabel>Attendance Date</FieldLabel>
            <StyledDatePicker
              value={selectedDate}
              onChange={(dates) => setSelectedDate(dates[0])}
              options={{ dateFormat: "Y-m-d" }}
            />
          </FieldGroup>
 
          <FieldGroup>
            <FieldLabel>Search Student</FieldLabel>
            <SearchWrap>
              <Search size={15} />
              <SearchInput
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </SearchWrap>
          </FieldGroup>
        </FormGrid>
      </ControlsCard>
 
      {/* Stats */}
      <StatsRow>
        <StatPill accent={theme.text}>
          <div className="val">{stats.total}</div>
          <div className="lbl">Total</div>
        </StatPill>
        <StatPill accent="#10b981">
          <div className="val">{stats.present}</div>
          <div className="lbl">Present</div>
        </StatPill>
        <StatPill accent="#ef4444">
          <div className="val">{stats.absent}</div>
          <div className="lbl">Absent</div>
        </StatPill>
        <StatPill accent="#f59e0b">
          <div className="val">{stats.late}</div>
          <div className="lbl">Late</div>
        </StatPill>
      </StatsRow>
 
      {/* Export */}
      <ActionsRow>
        <ExportBtn onClick={exportToPDF}>
          <Download size={15} />
          Export PDF
        </ExportBtn>
      </ActionsRow>
 
      {/* Table */}
      <TableCard>
        {loading ? (
          <EmptyState>
            <SpinIcon size={36} color={theme.primary} />
            <p style={{ marginTop: 12 }}>Loading attendance…</p>
          </EmptyState>
        ) : filteredRoster.length === 0 ? (
          <EmptyState>
            <ClipboardList size={36} />
            <p>No students found</p>
          </EmptyState>
        ) : (
          <Table>
            <Thead>
              <tr>
                <Th>Student</Th>
                <Th>Status</Th>
                <Th>Notes</Th>
                <Th>History</Th>
              </tr>
            </Thead>
            <tbody>
              {filteredRoster.map((student) => {
                const data = attendanceData[student.id];
                return (
                  <Tr key={student.id}>
                    <Td>
                      <StudentName>{student.first_name} {student.last_name}</StudentName>
                    </Td>
                    <Td>
                      <StatusBadge status={data?.status}>
                        {getStatusIcon(data?.status)}
                        <StatusSelect
                          value={data?.status}
                          onChange={(e) => handleStatusChange(student.id, e.target.value)}
                        >
                          <option value="present">Present</option>
                          <option value="absent">Absent</option>
                          <option value="late">Late</option>
                        </StatusSelect>
                      </StatusBadge>
                    </Td>
                    <Td>
                      <NotesInput
                        value={data?.notes || ""}
                        onChange={(e) => handleNotesChange(student.id, e.target.value)}
                        placeholder="Notes…"
                      />
                    </Td>
                    <Td>
                      <HistoryBtn
                        onClick={() =>
                          navigate(`/admin/attendance/history/${student.id}?semesterId=${selectedSemester}`)
                        }
                        title="View history"
                      >
                        <History size={16} />
                      </HistoryBtn>
                    </Td>
                  </Tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </TableCard>
 
      {/* Save */}
      <SaveButton onClick={handleSubmit} disabled={submitting || !selectedSemester}>
        {submitting ? (
          <><SpinIcon size={16} /> Saving…</>
        ) : (
          <><Save size={16} /> Save Attendance</>
        )}
      </SaveButton>
    </Page>
  );
};
 
export default AttendanceMarking;