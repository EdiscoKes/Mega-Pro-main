


// // src/pages/fees/AdminFeesDashboard.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// import SelectSearch from "react-select";
// import { useNavigate } from "react-router-dom";

// const STATUS_COLORS = {
//   paid: "#10b981",
//   partial: "#f59e0b",
//   pending: "#ef4444",
// };



// export default function AdminFeesDashboard() {
//   const { user } = useContext(AuthContext);
//   // const TERM_OPTIONS = generateTermOptions(2);

//   const [students, setStudents] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [fees, setFees] = useState([]);
//   const [filteredFees, setFilteredFees] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedTerm, setSelectedTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [semesters, setSemesters] = useState([]);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedFee, setSelectedFee] = useState(null);
//   const [feeToDelete, setFeeToDelete] = useState(null);
//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const navigate = useNavigate();

//   // const [formData, setFormData] = useState({
//   //   student_id: "",
//   //   class_id: "",
//   //   term: "",
//   //   total_due: "",
//   // });

//   const [formData, setFormData] = useState({
//   student_id: "",
//   class_id: "",
//   term: "",
//   total_due: "",
//   due_date: "",
//   notes: "",
// });


//   const [paymentData, setPaymentData] = useState({
//     amount: "",
//     metadata: "",
//   });

//   /* ================= FETCH DATA ================= */
//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       // const [studentsRes, classesRes, feesRes] = await Promise.all([
//       //   api.get("/api/students"),
//       //   api.get("/api/classes"),
//       //   api.get("/api/fees/all"),
//       // ]);

//       const [
//   studentsRes,
//   classesRes,
//   feesRes,
//   semestersRes
// ] = await Promise.all([
//   api.get("/api/students"),
//   api.get("/api/classes"),
//   api.get("/api/fees/all"),
//   api.get("/grade-page/semesters"),
// ]);


//       const getArray = (res) => {
//         const data = res.data;
//         if (Array.isArray(data)) return data;
//         if (data?.data) return data.data;
//         if (data?.students) return data.students;
//         if (data?.classes) return data.classes;
//         if (data?.fees) return data.fees;
//         return [];
//       };

//       setStudents(getArray(studentsRes));
//       setClasses(getArray(classesRes));
//       setFees(getArray(feesRes));
//       setFilteredFees(getArray(feesRes));
//       setSemesters(semestersRes.data || []);
//     } catch (err) {
//       console.error("Fetch error:", err);
//       alert("Failed to load data");
//       setStudents([]);
//       setClasses([]);
//       setFees([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= FILTERING ================= */
//   useEffect(() => {
//     let data = [...fees];
//     if (searchTerm) {
//       data = data.filter(f => 
//         f.student_name?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
//     if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
//     if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
//     setFilteredFees(data);
//   }, [searchTerm, selectedTerm, selectedStatus, fees]);

//   /* ================= STATS ================= */
//   const stats = fees.reduce(
//     (acc, f) => {
//       acc.totalDue += Number(f.total_due || 0);
//       acc.totalPaid += Number(f.amount_paid || 0);
//       acc.outstanding += Number(f.outstanding_balance || 0);
//       acc.credit += Number(f.credit || 0);
//       return acc;
//     },
//     { totalDue: 0, totalPaid: 0, outstanding: 0, credit: 0 }
//   );

//   /* ================= CREATE FEE ================= */
//   const handleStudentChange = async (studentId) => {
//     setFormData({ ...formData, student_id: studentId });
    
//     if (studentId) {
//       try {
//         const res = await api.get(`/api/students/${studentId}`);
//         setSelectedStudent(res.data);
//         setFormData(prev => ({
//           ...prev,
//           class_id: res.data.current_class_id || "",
//         }));
//       } catch (err) {
//         console.error(err);
//       }
//     } else {
//       setSelectedStudent(null);
//       setFormData(prev => ({ ...prev, class_id: "" }));
//     }
//   };


// const handleCreateFee = async () => {
 

//   try {
//     // await api.post("/api/fees/create", {
//     //   student_id: formData.student_id,
//     //   class_id: formData.class_id || null,
//     //   term: formData.term,
//     //   total_due: Number(formData.total_due),
//     // });

//   await api.post("/api/fees/create", {
//   student_id: formData.student_id,
//   class_id: formData.class_id || null,
//   term: formData.term,
//   total_due: Number(formData.total_due),
//   due_date: formData.due_date || null,
//   notes: formData.notes,
// });

//     alert("Fee record created successfully!");
//     setShowCreateModal(false);
//     // setFormData({ student_id: "", class_id: "", term: "", total_due: "" });

//     setFormData({
//   student_id: "",
//   class_id: "",
//   term: "",
//   total_due: "",
//   due_date: "",
//   notes: "",
// });
//     setSelectedStudent(null);

//     // Force immediate refresh
//     await fetchData();  // ← Ensures table shows new class
//   } catch (err) {
//     console.error(err);
//     alert("Failed to create fee");
//   }
// };
//   /* ================= RECORD PAYMENT ================= */
//   const handleRecordPayment = async () => {
//     const amount = Number(paymentData.amount);
//     if (amount <= 0) {
//       alert("Amount must be greater than zero");
//       return;
//     }

//     try {
//       await api.post("/api/fees/payment", {
//         fee_id: selectedFee.id,
//         amount,
//         metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
//       });

//       alert("Payment recorded!");
//       setShowPaymentModal(false);
//       setPaymentData({ amount: "", metadata: "" });
//       fetchData();
//     } catch (err) {
//       console.error(err);
//       alert("Payment failed");
//     }
//   };

//   /* ================= DELETE FEE ================= */
//   const handleDeleteFee = async () => {
//     if (!feeToDelete) return;

//     if (!window.confirm("Are you sure you want to delete this fee record? This cannot be undone.")) return;

//     try {
//       await api.delete(`/api/fees/${feeToDelete.id}`);
//       alert("Fee record deleted successfully!");
//       setShowDeleteModal(false);
//       setFeeToDelete(null);
//       fetchData();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete fee record");
//     }
//   };

//   /* ================= PDF EXPORT ================= */
//   const exportToPDF = () => {
//     if (filteredFees.length === 0) {
//       alert("No data to export");
//       return;
//     }

//     import("jspdf").then(({ jsPDF }) => {
//       import("jspdf-autotable").then(({ default: autoTable }) => {
//         const doc = new jsPDF("l", "mm", "a4");

//         doc.setFontSize(20);
//         doc.text("School Fees Report", 14, 22);
//         doc.setFontSize(12);
//         doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);

//         const tableData = filteredFees.map((f, i) => [
//           i + 1,
//           f.student_name || "Unknown",
//           f.class_name || "-",
//           f.term || "-",
//           `₵${Number(f.total_due || 0).toLocaleString()}`,
//           `₵${Number(f.amount_paid || 0).toLocaleString()}`,
//           `₵${Number(f.outstanding_balance || 0).toLocaleString()}`,
//           (f.status || "pending").toUpperCase(),
//         ]);

//         autoTable(doc, {
//           head: [["#", "Student", "Class","Total Due", "Paid", "Balance", "Status"]],
//           body: tableData,
//           startY: 40,
//           styles: { fontSize: 10, cellPadding: 6 },
//           headStyles: { fillColor: [30, 41, 59], textColor: 255 },
//           alternateRowStyles: { fillColor: [248, 250, 252] },
//         });

//         doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
//       });
//     });
//   };

//   if (user?.role !== "admin") {
//     return <Center>Unauthorized Access</Center>;
//   }






//   const formatDate = (dateString) => {

//   if (!dateString) return "—";

//   const date = new Date(dateString);

//   return date.toLocaleDateString(
//     "en-GB",
//     {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//     }
//   ).replace(
//     /(\d{4})$/,
//     ", $1"
//   );
// };


// const studentOptions = students.map((s) => ({
//   value: s.id,
//   label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
// }));


//   return (
//     <Page>
//       <Container>
//         <Header>
//           <Title>Fees Management Dashboard</Title>
//           <Subtitle>Track payments, balances & credits</Subtitle>
//         </Header>

//         <StatsGrid>
//           <StatCard color="#3b82f6">
//             <StatValue>₵{stats.totalDue.toLocaleString()}</StatValue>
//             <StatLabel>Total Due</StatLabel>
//           </StatCard>
//           <StatCard color="#10b981">
//             <StatValue>₵{stats.totalPaid.toLocaleString()}</StatValue>
//             <StatLabel>Total Paid</StatLabel>
//           </StatCard>
//           <StatCard color="#ef4444">
//             <StatValue>₵{stats.outstanding.toLocaleString()}</StatValue>
//             <StatLabel>Outstanding</StatLabel>
//           </StatCard>
//           <StatCard color="#8b5cf6">
//             <StatValue>₵{stats.credit.toLocaleString()}</StatValue>
//             <StatLabel>Credits</StatLabel>
//           </StatCard>
//         </StatsGrid>

//         <Controls>
//           <SearchInput
//             placeholder="Search student..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <Select value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
//            <option value="">All Semesters</option>
//             {/* {TERM_OPTIONS.map((t) => (
//               <option key={t} value={t}>
//                 {t}
//               </option>
//             ))} */}
//             {semesters.map((semester) => (
//   <option
//     key={semester.id}
//     value={semester.name}
//   >
//     {semester.name}
//   </option>
// ))}

//           </Select>
//           <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
//             <option value="">All Status</option>
//             <option value="paid">Paid</option>
//             <option value="partial">Partial</option>
//             <option value="pending">Pending</option>
//           </Select>
//           <Button primary onClick={() => setShowCreateModal(true)}>
//             + New Fee Record
//           </Button>
//           <Button onClick={exportToPDF}>📄 Export PDF</Button>
//         </Controls>

//         {loading ? (
//           <Center>Loading fees...</Center>
//         ) : filteredFees.length === 0 ? (
//           <Center>No fee records found</Center>
//         ) : (
      


//           <TableContainer>
//   <Table>
//     <thead>
//   <tr>
//     <Th>#</Th>
//     <Th>Student</Th>
//     <Th>Class</Th>
//     <Th>Semester</Th>
//     <Th>Total Due</Th>
//     <Th>Paid</Th>
//     <Th>Balance</Th>
//     <Th>Status</Th>
//     <Th>Actions</Th>
//   </tr>
// </thead>

// <tbody>
//   {filteredFees.map((f, i) => (
//     <Tr key={f.id} overdue={Number(f.outstanding_balance || 0) > 0}>
//       <Td>{i + 1}</Td>

//       <Td>
//         <strong>{f.student_name}</strong>
//       </Td>

//       <Td>
//         <span
//           style={{
//             color:
//               f.class_name === "No Class Assigned"
//                 ? "#9ca3af"
//                 : "#1e293b",
//             fontWeight:
//               f.class_name === "No Class Assigned"
//                 ? "normal"
//                 : "600",
//           }}
//         >
//           {f.class_name || "No Class Assigned"}
//         </span>
//       </Td>

//       <Td>
//         {f.term}
//       </Td>

//       <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>

//       <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>

//       <Td bold={Number(f.outstanding_balance || 0) > 0}>
//         ₵{Number(f.outstanding_balance || 0).toLocaleString()}
//       </Td>

//       <Td>
//         <StatusBadge color={STATUS_COLORS[f.status || "pending"]}>
//           {(f.status || "pending").toUpperCase()}
//         </StatusBadge>
//       </Td>

//       {/* <Td>
//         <ActionBtn
//           onClick={() => {
//             setSelectedFee(f);
//             setShowPaymentModal(true);
//           }}
//         >
//           Record Payment
//         </ActionBtn>

//         <DeleteBtn
//           onClick={() => {
//             setFeeToDelete(f);
//             setShowDeleteModal(true);
//           }}
//         >
//           Delete
//         </DeleteBtn>
//       </Td> */}

//       <Td>
//   <ViewBtn
//     onClick={() => navigate(`/admin/fees/${f.id}`)}
//   >
//     View Details
//   </ViewBtn>

//   <ActionBtn
//     onClick={() => {
//       setSelectedFee(f);
//       setShowPaymentModal(true);
//     }}
//   >
//     Record Payment
//   </ActionBtn>

//   <DeleteBtn
//     onClick={() => {
//       setFeeToDelete(f);
//       setShowDeleteModal(true);
//     }}
//   >
//     Delete
//   </DeleteBtn>
// </Td>

//     </Tr>
//   ))}
// </tbody>
    

//   </Table>
// </TableContainer>
//         )}
//       </Container>

//       {/* Create Fee Modal */}
//       {showCreateModal && (
//         <ModalBackdrop onClick={() => setShowCreateModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Create New Fee Record</h3>
          

//             <FormGroup>
//   <Label>Student *</Label>

//   <SelectSearch
//     options={studentOptions}

//     value={
//       studentOptions.find(
//         (option) =>
//           option.value === formData.student_id
//       ) || null
//     }

//     onChange={(selectedOption) =>
//       handleStudentChange(
//         selectedOption?.value || ""
//       )
//     }

//     placeholder="Search student..."

//     isClearable

//     styles={{
//       control: (base) => ({
//         ...base,
//         minHeight: "2px",
//         borderRadius: "12px",
//         borderColor: "#e2e8f0",
//         boxShadow: "none",
//         fontSize: "1rem",
//       }),

//       menu: (base) => ({
//         ...base,
//         zIndex: 9999,
//       }),

//       option: (base, state) => ({
//         ...base,
//         backgroundColor: state.isFocused
//           ? "#eff6ff"
//           : "white",
//         color: "#111827",
//         padding: "12px",
//         cursor: "pointer",
//       }),
//     }}
//   />
// </FormGroup>

//             {selectedStudent && (
//               <FormGroup>
//                 <Label>Current Class (Auto-set)</Label>
//                 <Input
//                   value={selectedStudent.class_name || "No class assigned"}
//                   readOnly
//                   style={{ background: "#f3f4f6", color: "#6b7280" }}
//                 />
//               </FormGroup>
//             )}

//             <FormGroup>
//              <Label>Semester</Label>
//               <Select
//                 value={formData.term}
//                 onChange={(e) => setFormData({ ...formData, term: e.target.value })}
//               >
//                 <option value="">
//               Select semester...
//             </option>

//             {semesters.map((semester) => (
//               <option
//                 key={semester.id}
//                 value={semester.name}
//               >
//                 {semester.name}
//               </option>

//                             ))}
//               </Select>
//             </FormGroup>

//             <FormGroup>
//               <Label>Total Due (₵) *</Label>
//               <Input
//                 type="number"
//                 min="0"
//                 value={formData.total_due}
//                 onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
//                 placeholder="50000"
//               />
//             </FormGroup>

//             <FormGroup>
//   <Label>Due Date</Label>
//   <Input
//     type="date"
//     value={formData.due_date}
//     onChange={(e) =>
//       setFormData({
//         ...formData,
//         due_date: e.target.value,
//       })
//     }
//   />
// </FormGroup>



// <FormGroup>
//               <Label>Notes (optional)</Label>
//               <Textarea
//                 value={paymentData.metadata}
//                 onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
//                 placeholder="e.g., Paid via bank transfer"
                
//               />
//             </FormGroup>

//             <ButtonRow>
//               <Button primary onClick={handleCreateFee}>
//                 Save Fee
//               </Button>
//               <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Record Payment Modal */}
//       {showPaymentModal && selectedFee && (
//         <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Record Payment</h3>
//             <p><strong>Student:</strong> {selectedFee.student_name}</p>
//             {/* <p><strong>Term:</strong> {selectedFee.term}</p> */}
//             <p>
//   <strong>Semester:</strong>
//   {" "}
//   {selectedFee.term}
// </p>
//             <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>
//             <FormGroup>
//               <Label>Amount Paid (₵)</Label>
//               <Input
//                 type="number"
//                 min="1"
//                 value={paymentData.amount}
//                 onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
//               />
//             </FormGroup>

//             {/* <FormGroup>
//   <Label>Due Date</Label>

//   <Input
//     type="date"
//     value={formData.due_date}
//     onChange={(e) =>
//       setFormData({
//         ...formData,
//         due_date: e.target.value,
//       })
//     }
//   />
// </FormGroup> */}



//             <FormGroup>
//               <Label>Notes (optional)</Label>
//               <Textarea
//                 value={paymentData.metadata}
//                 onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
//                 placeholder="e.g., Paid via bank transfer"
//               />
//             </FormGroup>
//             <ButtonRow>
//               <Button primary onClick={handleRecordPayment}>
//                 Record Payment
//               </Button>
//               <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && feeToDelete && (
//         <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Delete Fee Record</h3>
//             <p><strong>Student:</strong> {feeToDelete.student_name}</p>
//             <p><strong>Term:</strong> {feeToDelete.term}</p>
//             <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
//             <p style={{ color: "#ef4444" }}>
//               This will delete the fee and all its payment history. Are you sure?
//             </p>
//             <ButtonRow>
//               <Button danger onClick={handleDeleteFee}>
//                 Yes, Delete
//               </Button>
//               <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }

// /* ================= STYLES ================= */
// const Page = styled.div`background:#f1f5f9; min-height:100vh; padding:2rem 1rem;`;
// const Container = styled.div`max-width:1400px; margin:auto;`;
// const Header = styled.div`text-align:center; margin-bottom:3rem;`;
// const Title = styled.h1`font-size:2.8rem; color:#1e293b;`;
// const Subtitle = styled.p`color:#64748b; font-size:1.2rem;`;
// const StatsGrid = styled.div`display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1.5rem; margin:2rem 0;`;
// const StatCard = styled.div`background:${p=>p.color}20; border-radius:16px; padding:2rem; text-align:center; border:2px solid ${p=>p.color}40;`;
// const StatValue = styled.div`font-size:2.8rem; font-weight:bold; color:${p=>p.color};`;
// const StatLabel = styled.div`font-size:1.1rem; color:#4b5563; margin-top:0.5rem;`;
// const Controls = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin:2rem 0; align-items:end;`;
// const SearchInput = styled.input`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; width:300px; font-size:1rem;`;
// const Select = styled.select`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-width:180px;`;
// const Button = styled.button`
//   padding:1rem 2rem; border:none; border-radius:12px; font-weight:600; cursor:pointer;
//   background:${p=>p.primary?"#3b82f6":"#6b7280"}; color:white;
//   transition:all 0.2s;
//   &:hover{opacity:0.9; transform:translateY(-2px);}
//   &.danger { background:#ef4444; }
// `;
// const TableContainer = styled.div`background:white; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.1); overflow-x:auto;`;
// const Table = styled.table`width:100%; min-width:1000px; border-collapse:collapse;`;
// const Th = styled.th`background:#1e293b; color:white; padding:1.2rem; text-align:left;`;
// const Tr = styled.tr`
//   &:nth-child(even){background:#f8fafc;}
//   background:${p => p.overdue ? "#fee2e2" : "transparent"};
// `;
// const Td = styled.td`padding:1.2rem; border-bottom:1px solid #e2e8f0; font-weight:${p=>p.bold?"bold":"normal"};`;
// const StatusBadge = styled.span`padding:0.5rem 1rem; border-radius:50px; color:white; background:${p=>p.color}; font-weight:bold;`;
// const ActionBtn = styled.button`background:#10b981; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600; margin-right:0.5rem;`;
// const DeleteBtn = styled.button`background:#ef4444; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600;`;
// // // const ModalBackdrop = styled.div`position:fixed; inset:0; background:rgba(0,0,0,0.7); display:grid; place-items:center; z-index:1000;`;
// // const Modal = styled.div`background:white; padding:2rem; border-radius:20px; width:90%; max-width:500px; box-shadow:0 20px 60px rgba(0,0,0,0.3);`;
// // const FormGroup = styled.div`margin-bottom:1.5rem;`;
// // const Label = styled.label`display:block; margin-bottom:0.5rem; font-weight:600; color:#374151;`;
// // const Input = styled.input`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; font-size:1rem;`;
// // const Textarea = styled.textarea`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-height:100px; font-size:1rem;`;
// // const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:2rem;`;
// // const Center = styled.div`text-align:center; padding:5rem; color:#64748b; font-size:1.5rem;`;


// const ModalBackdrop = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.7);
//   display: grid;
//   place-items: center;
//   z-index: 1000;
//   padding: 1rem; /* prevents edge cutoff on mobile */
// `;

// const Modal = styled.div`
//   background: white;
//   padding: 2rem;
//   border-radius: 20px;
//   width: 90%;
//   max-width: 500px;
//   max-height: 90vh;      /* KEY FIX */
//   overflow-y: auto;      /* KEY FIX */
//   box-shadow: 0 20px 60px rgba(0,0,0,0.3);

//   display: flex;
//   flex-direction: column;
// `;

// const FormGroup = styled.div`
//   margin-bottom: 1.5rem;
// `;


// const Label = styled.label`
//   display: block;
//   margin-bottom: 0.5rem;
//   font-weight: 600;
//   color: #374151;
// `;

// const ButtonRow = styled.div`
//   display: flex;
//   gap: 1rem;
//   justify-content: flex-end;
//   margin-top: auto;   /* pushes buttons to bottom nicely */
//   padding-top: 1.5rem;
//   border-top: 1px solid #e5e7eb;
//   background: white;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid #e2e8f0;
//   font-size: 1rem;
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid #e2e8f0;
//   min-height: 100px;
//   font-size: 1rem;
// `;


// const Center = styled.div`
//   text-align: center;
//   padding: 5rem;
//   color: #64748b;
//   font-size: 1.5rem;
// `;



// const ViewBtn = styled.button`
//   background:#3b82f6;
//   color:white;
//   border:none;
//   padding:0.6rem 1rem;
//   border-radius:8px;
//   cursor:pointer;
//   font-weight:600;
//   margin-right:0.5rem;
// `;













import React, { useState, useEffect, useContext } from "react";
import styled, { useTheme } from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import SelectSearch from "react-select";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../components/Global/Toast";
import {
  FaMoneyBillWave, FaSearch, FaFilePdf, FaPlus,
  FaTrash, FaEye, FaCheckCircle, FaHourglassHalf, FaTimesCircle,
} from "react-icons/fa";
 
const STATUS_COLORS = {
  paid:    "#10b981",
  partial: "#f59e0b",
  pending: "#ef4444",
};
 
const STATUS_ICONS = {
  paid:    <FaCheckCircle size={11} />,
  partial: <FaHourglassHalf size={11} />,
  pending: <FaTimesCircle size={11} />,
};
 
/* ================= STYLES ================= */
 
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
 
  h1 {
    margin: 0 0 6px;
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
    font-size: 0.85rem;
    color: ${({ theme }) => theme.muted};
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
 
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin-bottom: 24px;
`;
 
const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 4px solid ${({ $color }) => $color};
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
 
  &:hover { transform: translateY(-2px); }
 
  .val {
    font-size: 1.6rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ $color }) => $color};
    line-height: 1.1;
  }
 
  .lbl {
    font-size: 11px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-top: 4px;
    transition: color 0.35s;
  }
`;
 
const Controls = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
  align-items: center;
 
  @media (max-width: 600px) { flex-direction: column; align-items: stretch; }
`;
 
const SearchWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 180px;
 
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
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;
 
const StyledSelect = styled.select`
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  min-width: 150px;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
 
  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }
 
  @media (max-width: 600px) { min-width: unset; }
`;
 
const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 11px 18px;
  border-radius: 12px;
  border: none;
  background: ${({ $primary, $danger, theme }) =>
    $danger ? 'rgba(239,68,68,0.12)' :
    $primary ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})` :
    theme.backgroundAlt};
  color: ${({ $primary, $danger, theme }) =>
    $danger ? '#ef4444' :
    $primary ? '#fff' :
    theme.text};
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  border: ${({ $primary, $danger, theme }) =>
    $primary ? 'none' :
    $danger ? '1px solid rgba(239,68,68,0.3)' :
    `1px solid ${theme.border}`};
  transition: opacity 0.2s, transform 0.15s, background 0.35s;
  box-shadow: ${({ $primary }) => $primary ? '0 4px 14px rgba(0,0,0,0.14)' : 'none'};
 
  &:hover:not(:disabled) {
    opacity: 0.88;
    transform: translateY(-1px);
  }
 
  &:disabled { opacity: 0.55; cursor: not-allowed; }
`;
 
/* Table */
const TableWrap = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow-x: auto;
  transition: background 0.35s, border-color 0.35s;
`;
 
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 900px;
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
 
  ${({ $overdue, theme }) => $overdue && `
    background: rgba(239,68,68,0.04);
  `}
`;
 
const Td = styled.td`
  padding: 14px 16px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
  font-weight: ${({ $bold }) => $bold ? '700' : 'normal'};
  vertical-align: middle;
`;
 
const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ $color }) => $color}20;
  color: ${({ $color }) => $color};
  border: 1px solid ${({ $color }) => $color}30;
`;
 
const ActionGroup = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;
 
const SmallBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 8px;
  border: none;
  font-size: 11.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.15s;
 
  &:hover { opacity: 0.85; transform: translateY(-1px); }
 
  background: ${({ $variant }) =>
    $variant === 'view'   ? 'rgba(59,130,246,0.12)'  :
    $variant === 'pay'    ? 'rgba(16,185,129,0.12)'  :
    $variant === 'delete' ? 'rgba(239,68,68,0.12)'   : 'transparent'};
 
  color: ${({ $variant }) =>
    $variant === 'view'   ? '#3b82f6' :
    $variant === 'pay'    ? '#10b981' :
    $variant === 'delete' ? '#ef4444' : 'inherit'};
`;
 
const CenterState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  transition: color 0.35s;
`;
 
/* Modal */
const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 16px;
`;
 
const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  width: 90%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  display: flex;
  flex-direction: column;
  gap: 0;
  transition: background 0.35s, border-color 0.35s;
 
  h3 {
    margin: 0 0 20px;
    font-size: 1.1rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
 
  p {
    margin: 0 0 8px;
    font-size: 13.5px;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
`;
 
const FormGroup = styled.div`
  margin-bottom: 16px;
`;
 
const FieldLabel = styled.label`
  display: block;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 6px;
  transition: color 0.35s;
`;
 
const Input = styled.input`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
  &:read-only { opacity: 0.6; cursor: default; }
`;
 
const Textarea = styled.textarea`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  min-height: 90px;
  resize: vertical;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;
 
const ModalSelect = styled.select`
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
 
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; color: ${({ theme }) => theme.text}; }
`;
 
const ModalActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;
 
  @media (max-width: 400px) { flex-direction: column; }
`;
 
const WarnText = styled.p`
  color: #ef4444 !important;
  font-size: 13px !important;
  background: rgba(239,68,68,0.08);
  border-radius: 10px;
  padding: 10px 14px;
  margin-top: 8px !important;
`;
 
/* ================= COMPONENT ================= */
 
export default function AdminFeesDashboard() {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const navigate = useNavigate();
 
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [fees, setFees] = useState([]);
  const [filteredFees, setFilteredFees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTerm, setSelectedTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [semesters, setSemesters] = useState([]);
 
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [feeToDelete, setFeeToDelete] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
 
  const [formData, setFormData] = useState({
    student_id: "", class_id: "", term: "", total_due: "", due_date: "", notes: "",
  });
 
  const [paymentData, setPaymentData] = useState({ amount: "", metadata: "" });
 
  useEffect(() => { fetchData(); }, []);
 
  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, classesRes, feesRes, semestersRes] = await Promise.all([
        api.get("/api/students"),
        api.get("/api/classes"),
        api.get("/api/fees/all"),
        api.get("/grade-page/semesters"),
      ]);
      const getArray = (res) => {
        const d = res.data;
        if (Array.isArray(d)) return d;
        return d?.data || d?.students || d?.classes || d?.fees || [];
      };
      setStudents(getArray(studentsRes));
      setClasses(getArray(classesRes));
      setFees(getArray(feesRes));
      setFilteredFees(getArray(feesRes));
      setSemesters(semestersRes.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
      addToast("Failed to load fee data", "error");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    let data = [...fees];
    if (searchTerm) data = data.filter(f => f.student_name?.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
    if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
    setFilteredFees(data);
  }, [searchTerm, selectedTerm, selectedStatus, fees]);
 
  const stats = fees.reduce(
    (acc, f) => {
      acc.totalDue += Number(f.total_due || 0);
      acc.totalPaid += Number(f.amount_paid || 0);
      acc.outstanding += Number(f.outstanding_balance || 0);
      acc.credit += Number(f.credit || 0);
      return acc;
    },
    { totalDue: 0, totalPaid: 0, outstanding: 0, credit: 0 }
  );
 
  const handleStudentChange = async (studentId) => {
    setFormData({ ...formData, student_id: studentId });
    if (studentId) {
      try {
        const res = await api.get(`/api/students/${studentId}`);
        setSelectedStudent(res.data);
        setFormData(prev => ({ ...prev, class_id: res.data.current_class_id || "" }));
      } catch (err) { console.error(err); }
    } else {
      setSelectedStudent(null);
      setFormData(prev => ({ ...prev, class_id: "" }));
    }
  };
 
  const handleCreateFee = async () => {
    if (!formData.student_id || !formData.total_due) {
      addToast("Please fill in all required fields", "warning");
      return;
    }
    try {
      await api.post("/api/fees/create", {
        student_id: formData.student_id,
        class_id: formData.class_id || null,
        term: formData.term,
        total_due: Number(formData.total_due),
        due_date: formData.due_date || null,
        notes: formData.notes,
      });
      addToast("Fee record created successfully!", "success");
      setShowCreateModal(false);
      setFormData({ student_id: "", class_id: "", term: "", total_due: "", due_date: "", notes: "" });
      setSelectedStudent(null);
      await fetchData();
    } catch (err) {
      console.error(err);
      addToast(err?.response?.data?.error || "Failed to create fee", "error");
    }
  };
 
  const handleRecordPayment = async () => {
    const amount = Number(paymentData.amount);
    if (amount <= 0) {
      addToast("Amount must be greater than zero", "warning");
      return;
    }
    try {
      await api.post("/api/fees/payment", {
        fee_id: selectedFee.id,
        amount,
        metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
      });
      addToast("Payment recorded successfully!", "success");
      setShowPaymentModal(false);
      setPaymentData({ amount: "", metadata: "" });
      fetchData();
    } catch (err) {
      console.error(err);
      addToast(err?.response?.data?.error || "Payment failed", "error");
    }
  };
 
  const handleDeleteFee = async () => {
    if (!feeToDelete) return;
    try {
      await api.delete(`/api/fees/${feeToDelete.id}`);
      addToast("Fee record deleted", "success");
      setShowDeleteModal(false);
      setFeeToDelete(null);
      fetchData();
    } catch (err) {
      console.error(err);
      addToast("Failed to delete fee record", "error");
    }
  };
 
  const exportToPDF = () => {
    if (filteredFees.length === 0) {
      addToast("No data to export", "warning");
      return;
    }
    import("jspdf").then(({ jsPDF }) => {
      import("jspdf-autotable").then(({ default: autoTable }) => {
        const doc = new jsPDF("l", "mm", "a4");
        doc.setFontSize(20);
        doc.text("School Fees Report", 14, 22);
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);
        autoTable(doc, {
          head: [["#", "Student", "Class", "Semester", "Total Due", "Paid", "Balance", "Status"]],
          body: filteredFees.map((f, i) => [
            i + 1,
            f.student_name || "Unknown",
            f.class_name || "-",
            f.term || "-",
            `₵${Number(f.total_due || 0).toLocaleString()}`,
            `₵${Number(f.amount_paid || 0).toLocaleString()}`,
            `₵${Number(f.outstanding_balance || 0).toLocaleString()}`,
            (f.status || "pending").toUpperCase(),
          ]),
          startY: 40,
          styles: { fontSize: 10, cellPadding: 6 },
          headStyles: { fillColor: [30, 41, 59], textColor: 255 },
          alternateRowStyles: { fillColor: [248, 250, 252] },
        });
        doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
        addToast("PDF exported!", "success");
      });
    });
  };
 
  if (user?.role !== "admin") {
    return <Page><CenterState>Unauthorized Access</CenterState></Page>;
  }
 
  const studentOptions = students.map((s) => ({
    value: s.id,
    label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
  }));
 
  const selectStyles = {
    control: (base) => ({
      ...base,
      borderRadius: 12,
      borderColor: theme.border,
      background: theme.backgroundAlt,
      boxShadow: "none",
      fontSize: 13,
      minHeight: 44,
      "&:hover": { borderColor: theme.primary },
    }),
    menu: (base) => ({ ...base, zIndex: 9999, background: theme.surface, borderRadius: 12 }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? theme.hoverBg : theme.surface,
      color: theme.text,
      fontSize: 13,
      cursor: "pointer",
    }),
    singleValue: (base) => ({ ...base, color: theme.text }),
    input: (base) => ({ ...base, color: theme.text }),
    placeholder: (base) => ({ ...base, color: theme.muted }),
  };
 
  return (
    <Page>
      <PageHeader>
        <h1>
          <IconBox><FaMoneyBillWave size={20} /></IconBox>
          Fees Management
        </h1>
        <p>Track payments, balances and credits across all students</p>
      </PageHeader>
 
      {/* Stats */}
      <StatsGrid>
        <StatCard $color="#3b82f6">
          <div className="val">₵{stats.totalDue.toLocaleString()}</div>
          <div className="lbl">Total Due</div>
        </StatCard>
        <StatCard $color="#10b981">
          <div className="val">₵{stats.totalPaid.toLocaleString()}</div>
          <div className="lbl">Total Paid</div>
        </StatCard>
        <StatCard $color="#ef4444">
          <div className="val">₵{stats.outstanding.toLocaleString()}</div>
          <div className="lbl">Outstanding</div>
        </StatCard>
        <StatCard $color="#8b5cf6">
          <div className="val">₵{stats.credit.toLocaleString()}</div>
          <div className="lbl">Credits</div>
        </StatCard>
      </StatsGrid>
 
      {/* Controls */}
      <Controls>
        <SearchWrap>
          <FaSearch size={13} />
          <SearchInput
            placeholder="Search student…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchWrap>
 
        <StyledSelect value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
          <option value="">All Semesters</option>
          {semesters.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </StyledSelect>
 
        <StyledSelect value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="paid">Paid</option>
          <option value="partial">Partial</option>
          <option value="pending">Pending</option>
        </StyledSelect>
 
        <Button $primary onClick={() => setShowCreateModal(true)}>
          <FaPlus size={11} /> New Fee Record
        </Button>
 
        <Button onClick={exportToPDF}>
          <FaFilePdf size={11} /> Export PDF
        </Button>
      </Controls>
 
      {/* Table */}
      {loading ? (
        <CenterState>Loading fees…</CenterState>
      ) : filteredFees.length === 0 ? (
        <CenterState>No fee records found</CenterState>
      ) : (
        <TableWrap>
          <Table>
            <Thead>
              <tr>
                <Th>#</Th>
                <Th>Student</Th>
                <Th>Class</Th>
                <Th>Semester</Th>
                <Th>Total Due</Th>
                <Th>Paid</Th>
                <Th>Balance</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </tr>
            </Thead>
            <tbody>
              {filteredFees.map((f, i) => (
                <Tr key={f.id} $overdue={Number(f.outstanding_balance || 0) > 0}>
                  <Td>{i + 1}</Td>
                  <Td><strong>{f.student_name}</strong></Td>
                  <Td style={{ color: f.class_name === "No Class Assigned" ? theme.muted : theme.text }}>
                    {f.class_name || "No Class Assigned"}
                  </Td>
                  <Td>{f.term}</Td>
                  <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>
                  <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>
                  <Td $bold={Number(f.outstanding_balance || 0) > 0}>
                    ₵{Number(f.outstanding_balance || 0).toLocaleString()}
                  </Td>
                  <Td>
                    <StatusBadge $color={STATUS_COLORS[f.status || "pending"]}>
                      {STATUS_ICONS[f.status || "pending"]}
                      {(f.status || "pending").toUpperCase()}
                    </StatusBadge>
                  </Td>
                  <Td>
                    <ActionGroup>
                      <SmallBtn $variant="view" onClick={() => navigate(`/admin/fees/${f.id}`)}>
                        <FaEye size={10} /> View
                      </SmallBtn>
                      <SmallBtn $variant="pay" onClick={() => { setSelectedFee(f); setShowPaymentModal(true); }}>
                        Record Payment
                      </SmallBtn>
                      <SmallBtn $variant="delete" onClick={() => { setFeeToDelete(f); setShowDeleteModal(true); }}>
                        <FaTrash size={10} />
                      </SmallBtn>
                    </ActionGroup>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      )}
 
      {/* Create Fee Modal */}
      {showCreateModal && (
        <ModalBackdrop onClick={() => setShowCreateModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Create New Fee Record</h3>
 
            <FormGroup>
              <FieldLabel>Student *</FieldLabel>
              <SelectSearch
                options={studentOptions}
                value={studentOptions.find((o) => o.value === formData.student_id) || null}
                onChange={(opt) => handleStudentChange(opt?.value || "")}
                placeholder="Search student…"
                isClearable
                styles={selectStyles}
              />
            </FormGroup>
 
            {selectedStudent && (
              <FormGroup>
                <FieldLabel>Current Class (Auto-set)</FieldLabel>
                <Input value={selectedStudent.class_name || "No class assigned"} readOnly />
              </FormGroup>
            )}
 
            <FormGroup>
              <FieldLabel>Semester</FieldLabel>
              <ModalSelect value={formData.term} onChange={(e) => setFormData({ ...formData, term: e.target.value })}>
                <option value="">Select semester…</option>
                {semesters.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
              </ModalSelect>
            </FormGroup>
 
            <FormGroup>
              <FieldLabel>Total Due (₵) *</FieldLabel>
              <Input
                type="number"
                min="0"
                value={formData.total_due}
                onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
                placeholder="e.g. 500"
              />
            </FormGroup>
 
            <FormGroup>
              <FieldLabel>Due Date</FieldLabel>
              <Input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
              />
            </FormGroup>
 
            <FormGroup>
              <FieldLabel>Notes (optional)</FieldLabel>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="e.g. Includes textbook fees"
              />
            </FormGroup>
 
            <ModalActions>
              <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button $primary onClick={handleCreateFee}>Save Fee</Button>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}
 
      {/* Record Payment Modal */}
      {showPaymentModal && selectedFee && (
        <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Record Payment</h3>
            <p><strong>Student:</strong> {selectedFee.student_name}</p>
            <p><strong>Semester:</strong> {selectedFee.term}</p>
            <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>
 
            <FormGroup>
              <FieldLabel>Amount Paid (₵)</FieldLabel>
              <Input
                type="number"
                min="1"
                value={paymentData.amount}
                onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                placeholder="Enter amount"
              />
            </FormGroup>
 
            <FormGroup>
              <FieldLabel>Notes (optional)</FieldLabel>
              <Textarea
                value={paymentData.metadata}
                onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
                placeholder="e.g. Paid via bank transfer"
              />
            </FormGroup>
 
            <ModalActions>
              <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
              <Button $primary onClick={handleRecordPayment}>Record Payment</Button>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}
 
      {/* Delete Modal */}
      {showDeleteModal && feeToDelete && (
        <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Delete Fee Record?</h3>
            <p><strong>Student:</strong> {feeToDelete.student_name}</p>
            <p><strong>Term:</strong> {feeToDelete.term}</p>
            <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
            <WarnText>
              This will permanently delete the fee record and all its payment history. This cannot be undone.
            </WarnText>
            <ModalActions>
              <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
              <Button $danger onClick={handleDeleteFee}>Yes, Delete</Button>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}
    </Page>
  );
}