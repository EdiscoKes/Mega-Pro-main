



// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable"; // Correct import for modern bundlers
// import { useNavigate } from "react-router-dom";

// const STATUS_OPTIONS = {
//   Present: { color: "#10b981", label: "Present" },
//   Late: { color: "#f59e0b", label: "Late" },
//   Absent: { color: "#ef4444", label: "Absent" },
// };

// export default function AdminAttendance() {
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");
//   const [selectedDate, setSelectedDate] = useState(
//     new Date().toISOString().split("T")[0]
//   );
//   const [roster, setRoster] = useState([]);
//   const [filteredRoster, setFilteredRoster] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [attendance, setAttendance] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");

//   // Fetch all classes
//   useEffect(() => {
//     api
//       .get("/api/classes")
//       .then((res) => setClasses(res.data))
//       .catch(console.error);
//   }, []);

//   // Fetch roster + attendance for selected class/date
//   useEffect(() => {
//     if (!selectedClass) return;

//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const [rosterRes, attRes] = await Promise.all([
//           api.get(`/api/attendance/class/${selectedClass}/roster`),
//           api.get(`/api/attendance/class/${selectedClass}/attendance?date=${selectedDate}`),
//         ]);

//         const students = rosterRes.data;
//         const existingMap = {};
//         attRes.data.forEach((rec) => {
//           existingMap[rec.student_id] = { status: rec.status, notes: rec.notes || "" };
//         });

//         const initialAttendance = {};
//         students.forEach((s) => {
//           initialAttendance[s.id] = existingMap[s.id] || { status: "Present", notes: "" };
//         });

//         setAttendance(initialAttendance);
//         setRoster(students);
//         setFilteredRoster(students);
//       } catch (err) {
//         console.error(err);
//         setMessage("Could not load data for this date.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [selectedClass, selectedDate]);

//   // Apply search + status filter
//   useEffect(() => {
//     let filtered = roster;

//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       filtered = filtered.filter(
//         (s) =>
//           `${s.first_name} ${s.last_name}`.toLowerCase().includes(q) ||
//           s.admission_no?.toLowerCase().includes(q)
//       );
//     }

//     if (statusFilter) {
//       filtered = filtered.filter((s) => attendance[s.id]?.status === statusFilter);
//     }

//     setFilteredRoster(filtered);
//   }, [searchQuery, statusFilter, roster, attendance]);

//   const handleStatusChange = (studentId, status) => {
//     setAttendance((prev) => ({
//       ...prev,
//       [studentId]: { ...prev[studentId], status },
//     }));
//   };

//   const handleNotesChange = (studentId, notes) => {
//     setAttendance((prev) => ({
//       ...prev,
//       [studentId]: { ...prev[studentId], notes },
//     }));
//   };

//   const bulkAction = (status) => {
//     const updated = { ...attendance };
//     filteredRoster.forEach((s) => {
//       updated[s.id] = { ...updated[s.id], status };
//     });
//     setAttendance(updated);
//   };

//   const handleSubmit = async () => {
//     if (!selectedClass || !selectedDate || filteredRoster.length === 0) {
//       setMessage("Please select class and date.");
//       return;
//     }

//     setSaving(true);
//     setMessage("");

//     const records = filteredRoster.map((s) => ({
//       studentId: s.id,
//       status: attendance[s.id]?.status || "Present",
//       notes: attendance[s.id]?.notes || null,
//     }));

//     try {
//       await api.post(`/api/attendance/class/${selectedClass}/attendance`, {
//         records,
//         date: selectedDate,
//       });
//       setMessage("✅ Attendance saved successfully!");
//       setTimeout(() => setMessage(""), 5000);
//     } catch (err) {
//       setMessage("❌ Failed to save attendance.");
//       console.error(err);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const exportToPDF = () => {
//     if (filteredRoster.length === 0) {
//       alert("No students to export.");
//       return;
//     }

//     const doc = new jsPDF("l", "mm", "a4"); // Landscape for better table fit

//     const className = classes.find((c) => c.id === selectedClass)?.name || "Unknown Class";

//     doc.setFontSize(20);
//     doc.text(`Attendance Report - ${className}`, 14, 25);

//     doc.setFontSize(12);
//     doc.text(`Date: ${selectedDate} | Generated: ${new Date().toLocaleDateString()}`, 14, 35);

//     const tableData = filteredRoster.map((student, i) => [
//       i + 1,
//       `${student.first_name} ${student.last_name}`,
//       student.admission_no || "-",
//       (attendance[student.id]?.status || "Present").toUpperCase(),
//       attendance[student.id]?.notes || "-",
//     ]);

//     autoTable(doc, {
//       head: [["#", "Student Name", "Admission No", "Status", "Notes"]],
//       body: tableData,
//       startY: 45,
//       theme: "grid",
//       headStyles: {
//         fillColor: [30, 41, 59],
//         textColor: 255,
//         fontStyle: "bold",
//         fontSize: 11,
//       },
//       styles: { fontSize: 10, cellPadding: 5, overflow: "linebreak" },
//       columnStyles: {
//         0: { cellWidth: 15, halign: "center" },
//         1: { cellWidth: 60 },
//         2: { cellWidth: 35, halign: "center" },
//         3: { cellWidth: 30, halign: "center" },
//         4: { cellWidth: 50 },
//       },
//       margin: { top: 45, left: 14, right: 14 },
//     });

//     doc.save(`Attendance_${className.replace(/[^a-zA-Z0-9]/g, "_")}_${selectedDate}.pdf`);
//   };

//   const stats = filteredRoster.reduce(
//     (acc, s) => {
//       const st = attendance[s.id]?.status || "Present";
//       acc[st] = (acc[st] || 0) + 1;
//       return acc;
//     },
//     { Present: 0, Late: 0, Absent: 0 }
//   );

//   if (!["admin", "teacher"].includes(user?.role)) {
//     return <Center>Unauthorized Access</Center>;
//   }

//   return (
//     <Page>
//       <Container>
//         <Header>
//           <Title>Record & View Attendance</Title>
//           <Subtitle>Mark attendance and export reports</Subtitle>
//         </Header>

//         <ControlsGrid>
//           <Card>
//             <Label>Select Class</Label>
//             <Select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
//               <option value="">-- Choose a class --</option>
//               {classes.map((c) => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </Select>
//           </Card>

//           <Card>
//             <Label>Date</Label>
//             <DateInput
//               type="date"
//               value={selectedDate}
//               onChange={(e) => setSelectedDate(e.target.value)}
//             />
//           </Card>

//           <Card>
//             <Label>Search Student</Label>
//             <SearchInput
//               placeholder="Name or admission no..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </Card>

//           <Card>
//             <Label>Filter by Status</Label>
//             <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//               <option value="">All</option>
//               {Object.keys(STATUS_OPTIONS).map((s) => (
//                 <option key={s} value={s}>
//                   {s}
//                 </option>
//               ))}
//             </Select>
//           </Card>

//           <PDFButton
//             onClick={exportToPDF}
//             disabled={!selectedClass || filteredRoster.length === 0}
//           >
//             📄 Export to PDF
//           </PDFButton>
//         </ControlsGrid>

//         {loading && <Center>Loading attendance data...</Center>}

//         {selectedClass && filteredRoster.length > 0 && (
//           <>
//             <StatsGrid>
//               {Object.entries(STATUS_OPTIONS).map(([key, { color, label }]) => (
//                 <StatCard key={key} color={color}>
//                   <StatNumber>{stats[key] || 0}</StatNumber>
//                   <StatLabel>{label}</StatLabel>
//                 </StatCard>
//               ))}
//               <StatCard color="#6366f1">
//                 <StatNumber>{filteredRoster.length}</StatNumber>
//                 <StatLabel>Total Shown</StatLabel>
//               </StatCard>
//             </StatsGrid>

//             <BulkActions>
//               <BulkButton onClick={() => bulkAction("Present")}>Mark All Present</BulkButton>
//               <BulkButton onClick={() => bulkAction("Absent")} color="#ef4444">
//                 Mark All Absent
//               </BulkButton>
//               <BulkButton onClick={() => bulkAction("Late")} color="#f59e0b">
//                 Mark All Late
//               </BulkButton>
//             </BulkActions>

//             <TableContainer>
//               <Table>
//                 <thead>
//                   <tr>
//                     <Th>#</Th>
//                     <Th>Student Name</Th>
//                     <Th>Admission No</Th>
//                     <Th>Status</Th>
//                     <Th>Notes</Th>
//                     <Th>History</Th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredRoster.map((s, i) => (
//                     <Tr
//                       key={s.id}
//                       style={{
//                         backgroundColor: STATUS_OPTIONS[attendance[s.id]?.status]?.color + "20",
//                       }}
//                     >
//                       <Td>{i + 1}</Td>
//                       <Td>
//                         {s.first_name} {s.last_name}
//                       </Td>
//                       <Td>{s.admission_no}</Td>
//                       <Td>
//                         <StatusButtons>
//                           {Object.entries(STATUS_OPTIONS).map(([status, { color }]) => (
//                             <StatusBtn
//                               key={status}
//                               color={color}
//                               // Fix: convert boolean to string to avoid React warning
//                               active={(attendance[s.id]?.status === status).toString()}
//                               onClick={() => handleStatusChange(s.id, status)}
//                             >
//                               {status}
//                             </StatusBtn>
//                           ))}
//                         </StatusButtons>
//                       </Td>
//                       <Td>
//                         <NotesInput
//                           type="text"
//                           placeholder="Optional note..."
//                           value={attendance[s.id]?.notes || ""}
//                           onChange={(e) => handleNotesChange(s.id, e.target.value)}
//                         />
//                       </Td>
//                       <Td>
//                         <button
//                           onClick={() => navigate(`/admin/attendance/history/${s.id}`)}
//                         >
//                           View History
//                         </button>
//                       </Td>
//                     </Tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </TableContainer>

//             <SubmitSection>
//               {message && (
//                 <Message success={message.includes("✅")}>{message}</Message>
//               )}
//               <SubmitButton onClick={handleSubmit} disabled={saving}>
//                 {saving ? "Saving..." : "Save Attendance"}
//               </SubmitButton>
//             </SubmitSection>
//           </>
//         )}

//         {selectedClass && filteredRoster.length === 0 && !loading && (
//           <Center>
//             {searchQuery ? "No students match your search." : "No students enrolled in this class."}
//           </Center>
//         )}
//       </Container>
//     </Page>
//   );
// }

// /* STYLES (unchanged) */
// const Page = styled.div`min-height:100vh;padding:2rem 1rem;background:#f8fafc;`;
// const Container = styled.div`max-width:1400px;margin:0 auto;`;
// const Header = styled.div`text-align:center;margin-bottom:2.5rem;`;
// const Title = styled.h1`font-size:2.8rem;color:#1e293b;`;
// const Subtitle = styled.p`color:#64748b;font-size:1.2rem;`;
// const ControlsGrid = styled.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem;margin-bottom:2rem;align-items:end;`;
// const Card = styled.div`background:white;padding:1.5rem;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);`;
// const Label = styled.label`display:block;font-weight:600;margin-bottom:0.8rem;color:#374151;`;
// const Select = styled.select`width:100%;padding:1rem;border-radius:12px;border:1px solid #e2e8f0;font-size:1.1rem;`;
// const DateInput = styled.input`width:100%;padding:1rem;border-radius:12px;border:1px solid #e2e8f0;font-size:1.1rem;`;
// const SearchInput = styled.input`width:100%;padding:1rem;border-radius:12px;border:1px solid #e2e8f0;font-size:1.1rem;`;
// const PDFButton = styled.button`padding:1rem 2rem;background:#4f46e5;color:white;border:none;border-radius:12px;font-weight:bold;cursor:pointer;font-size:1.1rem;align-self:end;&:disabled{opacity:0.6;cursor:not-allowed;}`;
// const StatsGrid = styled.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem;margin:2rem 0;`;
// const StatCard = styled.div`background:${p=>p.color}20;padding:1.5rem;border-radius:16px;text-align:center;border:2px solid ${p=>p.color}40;`;
// const StatNumber = styled.div`font-size:2.8rem;font-weight:bold;color:${p=>p.color||"#6366f1"};`;
// const StatLabel = styled.div`font-size:1.1rem;color:#4b5563;`;
// const BulkActions = styled.div`display:flex;gap:1rem;margin-bottom:1.5rem;flex-wrap:wrap;`;
// const BulkButton = styled.button`padding:0.8rem 1.5rem;background:${p=>p.color||"#10b981"};color:white;border:none;border-radius:10px;font-weight:600;cursor:pointer;`;
// const TableContainer = styled.div`background:white;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);margin-bottom:2rem;overflow-x:auto;`;
// const Table = styled.table`width:100%;min-width:800px;border-collapse:collapse;`;
// const Th = styled.th`background:#0f172a;color:white;padding:1.2rem;text-align:left;`;
// const Tr = styled.tr`&:nth-child(even){background:#f8fafc;}`;
// const Td = styled.td`padding:1rem;border-bottom:1px solid #e2e8f0;`;
// const StatusButtons = styled.div`display:flex;gap:0.5rem;flex-wrap:wrap;`;
// const StatusBtn = styled.button`
//   padding: 0.5rem 1rem;
//   border: none;
//   border-radius: 8px;
//   font-weight: 600;
//   background: ${p => (p.active === "true" ? p.color : "#e2e8f0")};
//   color: ${p => (p.active === "true" ? "white" : "#64748b")};
//   cursor: pointer;
//   transition: all 0.2s;
// `;
// const NotesInput = styled.input`width:100%;padding:0.8rem;border-radius:8px;border:1px solid #cbd5e1;`;
// const SubmitSection = styled.div`text-align:center;margin-top:2rem;`;
// const Message = styled.div`padding:1rem;border-radius:12px;margin-bottom:1rem;font-weight:600;background:${p=>p.success?"#d1fae5":"#fee2e2"};color:${p=>p.success?"#065f46":"#991b1b"};`;
// const SubmitButton = styled.button`padding:1.2rem 4rem;background:#10b981;color:white;font-size:1.3rem;font-weight:bold;border:none;border-radius:12px;cursor:pointer;box-shadow:0 10px 30px rgba(16,185,129,0.3);&:hover{transform:translateY(-4px);}&:disabled{opacity:0.7;cursor:not-allowed;}`;
// const Center = styled.div`text-align:center;padding:4rem;color:#64748b;font-size:1.3rem;`;


import React, { useState, useEffect, useContext } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";

const STATUS_OPTIONS = {
  Present: { color: "#10b981", label: "Present" },
  Late: { color: "#f59e0b", label: "Late" },
  Absent: { color: "#ef4444", label: "Absent" },
};

export default function AdminAttendance() {

  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);

  const [semesters, setSemesters] = useState([]);

  const [selectedSemester, setSelectedSemester] = useState("");

  const [selectedClass, setSelectedClass] = useState("");

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [roster, setRoster] = useState([]);

  const [filteredRoster, setFilteredRoster] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");

  const [attendance, setAttendance] = useState({});

  const [loading, setLoading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [statusFilter, setStatusFilter] = useState("");

  // ======================================================
  // FETCH CLASSES
  // ======================================================

  useEffect(() => {

    const fetchClasses = async () => {

      try {

        let res;

        if (user?.role === "teacher") {

          res = await api.get("/api/classes/teacher");

        } else {

          res = await api.get("/api/classes");
        }

        setClasses(res.data);

      } catch (err) {

        console.error(err);
      }
    };

    fetchClasses();

  }, [user]);

  // ======================================================
  // FETCH SEMESTERS
  // ======================================================

  useEffect(() => {

    const fetchSemesters = async () => {

      try {

        const res = await api.get("/grade-page/semesters");

        setSemesters(res.data);

        const activeSemester =
          res.data.find((s) => s.is_active);

        if (activeSemester) {

          setSelectedSemester(activeSemester.id);

        } else if (res.data.length > 0) {

          setSelectedSemester(res.data[0].id);
        }

      } catch (err) {

        console.error(err);
      }
    };

    fetchSemesters();

  }, []);

  // ======================================================
  // FETCH ROSTER + ATTENDANCE
  // ======================================================

  useEffect(() => {

    if (
      !selectedClass ||
      !selectedSemester ||
      !selectedDate
    ) return;

    const fetchData = async () => {

      setLoading(true);

      try {

        const [rosterRes, attRes] = await Promise.all([

          api.get(
            `/api/class-roster/${selectedClass}`
          ),

          api.get(
            `/api/attendance/class/${selectedClass}/attendance`,
            {
              params: {
                date: selectedDate,
                semesterId: selectedSemester
              }
            }
          )
        ]);

        const students = rosterRes.data || [];

        const attendanceMap = {};

        attRes.data.forEach((rec) => {

          attendanceMap[rec.student_id] = {

            status: rec.status || "Present",

            notes: rec.notes || ""
          };
        });

        const initialAttendance = {};

        students.forEach((student) => {

          initialAttendance[student.id] =

            attendanceMap[student.id] || {

              status: "Present",

              notes: ""
            };
        });

        setRoster(students);

        setFilteredRoster(students);

        setAttendance(initialAttendance);

      } catch (err) {

        console.error(err);

        setMessage(
          "❌ Failed to load attendance data"
        );

      } finally {

        setLoading(false);
      }
    };

    fetchData();

  }, [
    selectedClass,
    selectedSemester,
    selectedDate
  ]);

  // ======================================================
  // SEARCH + FILTER
  // ======================================================

  useEffect(() => {

    let filtered = [...roster];

    if (searchQuery.trim()) {

      const query =
        searchQuery.toLowerCase();

      filtered = filtered.filter((student) =>

        `${student.first_name}
         ${student.last_name}`
          .toLowerCase()
          .includes(query)

        ||

        student.admission_no
          ?.toLowerCase()
          ?.includes(query)
      );
    }

    if (statusFilter) {

      filtered = filtered.filter(

        (student) =>
          attendance[student.id]?.status
          === statusFilter
      );
    }

    setFilteredRoster(filtered);

  }, [
    roster,
    searchQuery,
    statusFilter,
    attendance
  ]);

  // ======================================================
  // HANDLE STATUS
  // ======================================================

  const handleStatusChange = (
    studentId,
    status
  ) => {

    setAttendance((prev) => ({
      ...prev,

      [studentId]: {
        ...prev[studentId],

        status
      }
    }));
  };

  // ======================================================
  // HANDLE NOTES
  // ======================================================

  const handleNotesChange = (
    studentId,
    notes
  ) => {

    setAttendance((prev) => ({
      ...prev,

      [studentId]: {
        ...prev[studentId],

        notes
      }
    }));
  };

  // ======================================================
  // BULK ACTIONS
  // ======================================================

  const bulkAction = (status) => {

    const updated = {
      ...attendance
    };

    filteredRoster.forEach((student) => {

      updated[student.id] = {

        ...updated[student.id],

        status
      };
    });

    setAttendance(updated);
  };

  // ======================================================
  // SAVE ATTENDANCE
  // ======================================================

  const handleSubmit = async () => {

    if (
      !selectedClass ||
      !selectedSemester
    ) {

      setMessage(
        "❌ Please select class and semester"
      );

      return;
    }

    setSaving(true);

    setMessage("");

    try {

      const records = roster.map(
        (student) => ({

          studentId: student.id,

          status:
            attendance[student.id]?.status
            || "Present",

          notes:
            attendance[student.id]?.notes
            || ""
        })
      );

      await api.post(

        `/api/attendance/class/${selectedClass}/attendance`,

        {
          records,

          date: selectedDate,

          semesterId: selectedSemester
        }
      );

      setMessage(
        "✅ Attendance saved successfully"
      );

      setTimeout(() => {
        setMessage("");
      }, 5000);

    } catch (err) {

      console.error(err);

      setMessage(
        "❌ Failed to save attendance"
      );

    } finally {

      setSaving(false);
    }
  };

  // ======================================================
  // EXPORT PDF
  // ======================================================

  const exportToPDF = () => {

    if (filteredRoster.length === 0) {

      alert("No students available");

      return;
    }

    const doc = new jsPDF(
      "landscape",
      "mm",
      "a4"
    );

    const className =
      classes.find(
        (c) => c.id === selectedClass
      )?.name || "Class";

    const semesterName =
      semesters.find(
        (s) => s.id === selectedSemester
      )?.name || "Semester";

    doc.setFontSize(20);

    doc.text(
      `Attendance Report`,
      14,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Class: ${className}`,
      14,
      30
    );

    doc.text(
      `Semester: ${semesterName}`,
      14,
      38
    );

    doc.text(
      `Date: ${selectedDate}`,
      14,
      46
    );

    autoTable(doc, {

      startY: 55,

      head: [[
        "#",
        "Student Name",
        "Admission No",
        "Status",
        "Notes"
      ]],

      body: filteredRoster.map(
        (student, index) => [

          index + 1,

          `${student.first_name}
           ${student.last_name}`,

          student.admission_no || "-",

          attendance[student.id]?.status,

          attendance[student.id]?.notes || "-"
        ]
      ),

      theme: "grid",

      headStyles: {
        fillColor: [15, 23, 42]
      }
    });

    doc.save(
      `${className}_${semesterName}_${selectedDate}.pdf`
    );
  };

  // ======================================================
  // STATS
  // ======================================================

  const stats = filteredRoster.reduce(

    (acc, student) => {

      const status =
        attendance[student.id]?.status
        || "Present";

      acc[status] =
        (acc[status] || 0) + 1;

      return acc;
    },

    {
      Present: 0,
      Late: 0,
      Absent: 0
    }
  );

  // ======================================================
  // AUTHORIZATION
  // ======================================================

  if (
    !["admin", "teacher"]
      .includes(user?.role)
  ) {

    return (
      <Center>
        Unauthorized Access
      </Center>
    );
  }

  // ======================================================
  // UI
  // ======================================================

  return (

    <Page>

      <Container>

        <Header>

          <Title>
            Attendance Management
          </Title>

          <Subtitle>
            Record attendance by semester
          </Subtitle>

        </Header>

        <ControlsGrid>

          {/* CLASS */}

          <Card>

            <Label>
              Select Class
            </Label>

            <Select
              value={selectedClass}

              onChange={(e) =>
                setSelectedClass(
                  e.target.value
                )
              }
            >

              <option value="">
                -- Select Class --
              </option>

              {classes.map((c) => (

                <option
                  key={c.id}
                  value={c.id}
                >
                  {c.name}
                </option>

              ))}

            </Select>

          </Card>

          {/* SEMESTER */}

          <Card>

            <Label>
              Select Semester
            </Label>

            <Select
              value={selectedSemester}

              onChange={(e) =>
                setSelectedSemester(
                  e.target.value
                )
              }
            >

              <option value="">
                -- Select Semester --
              </option>

              {semesters.map((semester) => (

                <option
                  key={semester.id}
                  value={semester.id}
                >
                  {semester.name}
                </option>

              ))}

            </Select>

          </Card>

          {/* DATE */}

          <Card>

            <Label>
              Attendance Date
            </Label>

            <DateInput
              type="date"

              value={selectedDate}

              onChange={(e) =>
                setSelectedDate(
                  e.target.value
                )
              }
            />

          </Card>

          {/* SEARCH */}

          <Card>

            <Label>
              Search Student
            </Label>

            <SearchInput
              placeholder="Search student..."

              value={searchQuery}

              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
            />

          </Card>

          {/* FILTER */}

          <Card>

            <Label>
              Filter Status
            </Label>

            <Select
              value={statusFilter}

              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
            >

              <option value="">
                All
              </option>

              {Object.keys(
                STATUS_OPTIONS
              ).map((status) => (

                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>

              ))}

            </Select>

          </Card>

          {/* PDF */}

          <PDFButton
            onClick={exportToPDF}
          >
            Export PDF
          </PDFButton>

        </ControlsGrid>

        {/* LOADING */}

        {loading && (
          <Center>
            Loading attendance...
          </Center>
        )}

        {/* TABLE */}

        {!loading &&
          filteredRoster.length > 0 && (
        <>

          {/* STATS */}

          <StatsGrid>

            {Object.entries(
              STATUS_OPTIONS
            ).map(([key, value]) => (

              <StatCard
                key={key}
                color={value.color}
              >

                <StatNumber>
                  {stats[key] || 0}
                </StatNumber>

                <StatLabel>
                  {value.label}
                </StatLabel>

              </StatCard>

            ))}

            <StatCard color="#6366f1">

              <StatNumber>
                {filteredRoster.length}
              </StatNumber>

              <StatLabel>
                Total Students
              </StatLabel>

            </StatCard>

          </StatsGrid>

          {/* BULK */}

          <BulkActions>

            <BulkButton
              onClick={() =>
                bulkAction("Present")
              }
            >
              Mark All Present
            </BulkButton>

            <BulkButton
              color="#ef4444"

              onClick={() =>
                bulkAction("Absent")
              }
            >
              Mark All Absent
            </BulkButton>

            <BulkButton
              color="#f59e0b"

              onClick={() =>
                bulkAction("Late")
              }
            >
              Mark All Late
            </BulkButton>

          </BulkActions>

          {/* TABLE */}

          <TableContainer>

            <Table>

              <thead>

                <tr>

                  <Th>#</Th>

                  <Th>Student</Th>

                  <Th>Admission No</Th>

                  <Th>Status</Th>

                  <Th>Notes</Th>

                  <Th>History</Th>

                </tr>

              </thead>

              <tbody>

                {filteredRoster.map(
                  (student, index) => (

                  <Tr key={student.id}>

                    <Td>
                      {index + 1}
                    </Td>

                    <Td>
                      {student.first_name}
                      {" "}
                      {student.last_name}
                    </Td>

                    <Td>
                      {student.admission_no}
                    </Td>

                    <Td>

                      <StatusButtons>

                        {Object.entries(
                          STATUS_OPTIONS
                        ).map(
                          ([status, value]) => (

                          <StatusBtn
                            key={status}

                            color={value.color}

                            active={
                              (
                                attendance[
                                  student.id
                                ]?.status
                                === status
                              ).toString()
                            }

                            onClick={() =>
                              handleStatusChange(
                                student.id,
                                status
                              )
                            }
                          >
                            {status}
                          </StatusBtn>

                        ))}

                      </StatusButtons>

                    </Td>

                    <Td>

                      <NotesInput
                        type="text"

                        placeholder="Notes..."

                        value={
                          attendance[
                            student.id
                          ]?.notes || ""
                        }

                        onChange={(e) =>
                          handleNotesChange(
                            student.id,
                            e.target.value
                          )
                        }
                      />

                    </Td>

                    <Td>

                      <button
                        onClick={() =>
                          navigate(
                            `/admin/attendance/history/${student.id}`
                          )
                        }
                      >
                        View History
                      </button>

                    </Td>

                  </Tr>

                ))}

              </tbody>

            </Table>

          </TableContainer>

          {/* SAVE */}

          <SubmitSection>

            {message && (

              <Message
                success={message.includes("✅")}
              >
                {message}
              </Message>

            )}

            <SubmitButton
              onClick={handleSubmit}

              disabled={saving}
            >

              {saving
                ? "Saving..."
                : "Save Attendance"}

            </SubmitButton>

          </SubmitSection>

        </>
        )}

        {!loading &&
          selectedClass &&
          filteredRoster.length === 0 && (

          <Center>

            No students found

          </Center>
        )}

      </Container>

    </Page>
  );
}

/* ======================================================
   STYLES
====================================================== */

const Page = styled.div`
  min-height: 100vh;
  padding: 2rem 1rem;
  background: #f8fafc;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  color: #1e293b;
`;

const Subtitle = styled.p`
  color: #64748b;
`;

const ControlsGrid = styled.div`
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(220px, 1fr));

  gap: 1rem;

  margin-bottom: 2rem;
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 0.7rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem;
  border-radius: 10px;
`;

const DateInput = styled.input`
  width: 100%;
  padding: 1rem;
  border-radius: 10px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem;
  border-radius: 10px;
`;

const PDFButton = styled.button`
  padding: 1rem;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(180px, 1fr));

  gap: 1rem;

  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: ${(p) => p.color}20;
  border: 2px solid ${(p) => p.color}40;
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
`;

const StatLabel = styled.div`
  color: #475569;
`;

const BulkActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const BulkButton = styled.button`
  padding: 0.8rem 1.3rem;
  border: none;
  border-radius: 10px;
  background: ${(p) => p.color || "#10b981"};
  color: white;
  cursor: pointer;
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 16px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: #0f172a;
  color: white;
  padding: 1rem;
  text-align: left;
`;

const Tr = styled.tr`
  border-bottom: 1px solid #e2e8f0;
`;

const Td = styled.td`
  padding: 1rem;
`;

const StatusButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const StatusBtn = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;

  background:
    ${(p) =>
      p.active === "true"
        ? p.color
        : "#e2e8f0"};

  color:
    ${(p) =>
      p.active === "true"
        ? "white"
        : "#475569"};

  cursor: pointer;
`;

const NotesInput = styled.input`
  width: 100%;
  padding: 0.7rem;
`;

const SubmitSection = styled.div`
  text-align: center;
  margin-top: 2rem;
`;

const Message = styled.div`
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 10px;

  background:
    ${(p) =>
      p.success
        ? "#d1fae5"
        : "#fee2e2"};

  color:
    ${(p) =>
      p.success
        ? "#065f46"
        : "#991b1b"};
`;

const SubmitButton = styled.button`
  padding: 1rem 3rem;
  border: none;
  border-radius: 10px;
  background: #10b981;
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
`;

const Center = styled.div`
  text-align: center;
  padding: 4rem;
`;