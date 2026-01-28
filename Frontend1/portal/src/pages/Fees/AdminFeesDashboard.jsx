// // src/pages/fees/AdminFeesDashboard.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// const STATUS_COLORS = {
//   paid: "#10b981",
//   partial: "#f59e0b",
//   pending: "#ef4444",
// };

// export default function AdminFeesDashboard() {
//   const { user } = useContext(AuthContext);
//   const [students, setStudents] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [fees, setFees] = useState([]);
//   const [filteredFees, setFilteredFees] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedTerm, setSelectedTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [selectedFee, setSelectedFee] = useState(null);

//   // Form states
//   const [formData, setFormData] = useState({
//     student_id: "",
//     class_id: "",
//     term: "",
//     total_due: "",
//   });
//   const [paymentData, setPaymentData] = useState({ amount: "", metadata: "" });

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const [studentsRes, classesRes, feesRes] = await Promise.all([
//         api.get("/api/students"),
//         api.get("/api/classes"),
//         api.get("/api/fees/all"), // You'll need this endpoint (see below)
//       ]);
//       setStudents(studentsRes.data);
//       setClasses(classesRes.data);
//       setFees(feesRes.data);
//       setFilteredFees(feesRes.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Filtering
//   useEffect(() => {
//     let filtered = fees;
//     if (searchTerm) {
//       filtered = filtered.filter(f =>
//         `${f.student_name}`.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
//     if (selectedTerm) filtered = filtered.filter(f => f.term === selectedTerm);
//     if (selectedStatus) filtered = filtered.filter(f => f.status === selectedStatus);
//     setFilteredFees(filtered);
//   }, [searchTerm, selectedTerm, selectedStatus, fees]);

//   // Stats
//   const stats = fees.reduce(
//     (acc, f) => {
//       acc.totalDue += parseFloat(f.total_due || 0);
//       acc.totalPaid += parseFloat(f.amount_paid || 0);
//       acc.outstanding += parseFloat(f.outstanding_balance || 0);
//       acc.credit += parseFloat(f.credit || 0);
//       return acc;
//     },
//     { totalDue: 0, totalPaid: 0, outstanding: 0, credit: 0 }
//   );

//   const handleCreateFee = async () => {
//     try {
//       await api.post("/api/fees/create", formData);
//       setShowCreateModal(false);
//       setFormData({ student_id: "", class_id: "", term: "", total_due: "" });
//       fetchData();
//       alert("Fee record created/updated!");
//     } catch (err) {
//       alert("Failed to save fee record");
//     }
//   };

//   const handleRecordPayment = async () => {
//     try {
//       await api.post("/api/fees/payment", {
//         fee_id: selectedFee.id,
//         amount: paymentData.amount,
//         metadata: { note: paymentData.metadata },
//       });
//       setShowPaymentModal(false);
//       setPaymentData({ amount: "", metadata: "" });
//       fetchData();
//       alert("Payment recorded!");
//     } catch (err) {
//       alert("Failed to record payment");
//     }
//   };

//   const exportToPDF = () => {
//     import("jspdf").then(({ jsPDF }) => {
//       import("jspdf-autotable").then(({ default: autoTable }) => {
//         const doc = new jsPDF("l", "mm", "a4");
//         doc.setFontSize(20);
//         doc.text("School Fee Report", 14, 20);
//         doc.setFontSize(12);
//         doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 30);

//         const tableData = filteredFees.map((f, i) => [
//           i + 1,
//           f.student_name,
//           f.term,
//           `₦${parseFloat(f.total_due).toLocaleString()}`,
//           `₦${parseFloat(f.amount_paid || 0).toLocaleString()}`,
//           `₦${parseFloat(f.outstanding_balance || 0).toLocaleString()}`,
//           f.status.toUpperCase(),
//         ]);

//         autoTable(doc, {
//           head: [["#", "Student", "Term", "Total Due", "Paid", "Balance", "Status"]],
//           body: tableData,
//           startY: 40,
//           styles: { fontSize: 10 },
//           headStyles: { fillColor: [30, 41, 59] },
//         });

//         doc.save("fees-report.pdf");
//       });
//     });
//   };

//   if (!["admin"].includes(user?.role)) {
//     return <Center>Unauthorized Access</Center>;
//   }

//   return (
//     <Page>
//       <Container>
//         <Header>
//           <Title>Fees Management Dashboard</Title>
//           <Subtitle>Manage student fees, record payments, and track balances</Subtitle>
//         </Header>

//         <StatsGrid>
//           <StatCard color="#3b82f6">
//             <StatValue>₦{stats.totalDue.toLocaleString()}</StatValue>
//             <StatLabel>Total Due</StatLabel>
//           </StatCard>
//           <StatCard color="#10b981">
//             <StatValue>₦{stats.totalPaid.toLocaleString()}</StatValue>
//             <StatLabel>Total Paid</StatLabel>
//           </StatCard>
//           <StatCard color="#ef4444">
//             <StatValue>₦{stats.outstanding.toLocaleString()}</StatValue>
//             <StatLabel>Outstanding</StatLabel>
//           </StatCard>
//           <StatCard color="#8b5cf6">
//             <StatValue>₦{stats.credit.toLocaleString()}</StatValue>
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
//             <option value="">All Terms</option>
//             <option>1st Term</option>
//             <option>2nd Term</option>
//             <option>3rd Term</option>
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
//         ) : (
//           <TableContainer>
//             <Table>
//               <thead>
//                 <tr>
//                   <Th>#</Th>
//                   <Th>Student</Th>
//                   <Th>Class</Th>
//                   <Th>Term</Th>
//                   <Th>Total Due</Th>
//                   <Th>Paid</Th>
//                   <Th>Balance</Th>
//                   <Th>Status</Th>
//                   <Th>Actions</Th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredFees.map((fee, i) => (
//                   <Tr key={fee.id} overdue={fee.outstanding_balance > 0}>
//                     <Td>{i + 1}</Td>
//                     <Td><strong>{fee.student_name}</strong></Td>
//                     <Td>{fee.class_name || "-"}</Td>
//                     <Td>{fee.term}</Td>
//                     <Td>₦{parseFloat(fee.total_due).toLocaleString()}</Td>
//                     <Td>₦{parseFloat(fee.amount_paid || 0).toLocaleString()}</Td>
//                     <Td bold={fee.outstanding_balance > 0}>
//                       ₦{parseFloat(fee.outstanding_balance || 0).toLocaleString()}
//                     </Td>
//                     <Td>
//                       <StatusBadge color={STATUS_COLORS[fee.status]}>
//                         {fee.status.toUpperCase()}
//                       </StatusBadge>
//                     </Td>
//                     <Td>
//                       <ActionBtn onClick={() => {
//                         setSelectedFee(fee);
//                         setShowPaymentModal(true);
//                       }}>
//                         Record Payment
//                       </ActionBtn>
//                     </Td>
//                   </Tr>
//                 ))}
//               </tbody>
//             </Table>
//           </TableContainer>
//         )}
//       </Container>

//       {/* Create Fee Modal */}
//       {showCreateModal && (
//         <ModalBackdrop onClick={() => setShowCreateModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Create/Update Fee Record</h3>
//             <FormGroup>
//               <Label>Student</Label>
//               <Select value={formData.student_id} onChange={(e) => setFormData({...formData, student_id: e.target.value})}>
//                 <option value="">Select student</option>
//                 {students.map(s => (
//                   <option key={s.id} value={s.id}>{s.first_name} {s.last_name}</option>
//                 ))}
//               </Select>
//             </FormGroup>
//             <FormGroup>
//               <Label>Term</Label>
//               <Input value={formData.term} onChange={(e) => setFormData({...formData, term: e.target.value})} placeholder="e.g., 1st Term 2024/2025" />
//             </FormGroup>
//             <FormGroup>
//               <Label>Total Due (₦)</Label>
//               <Input type="number" value={formData.total_due} onChange={(e) => setFormData({...formData, total_due: e.target.value})} />
//             </FormGroup>
//             <ButtonRow>
//               <Button primary onClick={handleCreateFee}>Save</Button>
//               <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Record Payment Modal */}
//       {showPaymentModal && selectedFee && (
//         <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Record Payment - {selectedFee.student_name}</h3>
//             <p><strong>Term:</strong> {selectedFee.term}</p>
//             <p><strong>Outstanding:</strong> ₦{parseFloat(selectedFee.outstanding_balance || 0).toLocaleString()}</p>
//             <FormGroup>
//               <Label>Amount Paid (₦)</Label>
//               <Input type="number" value={paymentData.amount} onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})} />
//             </FormGroup>
//             <FormGroup>
//               <Label>Notes (optional)</Label>
//               <Textarea value={paymentData.metadata} onChange={(e) => setPaymentData({...paymentData, metadata: e.target.value})} placeholder="e.g., Paid via bank transfer" />
//             </FormGroup>
//             <ButtonRow>
//               <Button primary onClick={handleRecordPayment}>Record Payment</Button>
//               <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
//             </ButtonRow>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }

// /* ================= STYLES ================= */
// const Page = styled.div`min-height: 100vh; padding: 2rem 1rem; background: #f1f5f9;`;
// const Container = styled.div`max-width: 1400px; margin: 0 auto;`;
// const Header = styled.div`text-align: center; margin-bottom: 3rem;`;
// const Title = styled.h1`font-size: 3rem; color: #1e293b; margin: 0;`;
// const Subtitle = styled.p`color: #64748b; font-size: 1.3rem;`;
// const StatsGrid = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; margin: 2rem 0;`;
// const StatCard = styled.div`background: ${p => p.color}20; padding: 2rem; border-radius: 20px; text-align: center; border: 3px solid ${p => p.color}40;`;
// const StatValue = styled.div`font-size: 2.8rem; font-weight: bold; color: ${p => p.color || "#6366f1"};`;
// const StatLabel = styled.div`font-size: 1.2rem; color: #4b5563; margin-top: 0.5rem;`;
// const Controls = styled.div`display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem; align-items: end;`;
// const SearchInput = styled.input`padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; width: 300px; font-size: 1.1rem;`;
// const Select = styled.select`padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; min-width: 180px;`;
// const Button = styled.button`
//   padding: 1rem 2rem; border: none; border-radius: 12px; font-weight: bold; cursor: pointer;
//   background: ${p => p.primary ? "#3b82f6" : "#6b7280"}; color: white;
//   &:hover { opacity: 0.9; transform: translateY(-2px); }
// `;
// const TableContainer = styled.div`background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);`;
// const Table = styled.table`width: 100%; border-collapse: collapse;`;
// const Th = styled.th`background: #1e293b; color: white; padding: 1.5rem; text-align: left;`;
// const Tr = styled.tr`
//   &:nth-child(even) { background: #f8fafc; }
//   background: ${p => p.overdue ? "#fef2f2" : "transparent"};
// `;
// const Td = styled.td`padding: 1.2rem; border-bottom: 1px solid #e2e8f0; font-weight: ${p => p.bold ? "bold" : "normal"};`;
// const StatusBadge = styled.span`padding: 0.5rem 1rem; border-radius: 50px; font-weight: bold; color: white; background: ${p => p.color};`;
// const ActionBtn = styled.button`background: #10b981; color: white; border: none; padding: 0.6rem 1rem; border-radius: 8px; cursor: pointer;`;
// const ModalBackdrop = styled.div`position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); display: grid; place-items: center; z-index: 1000;`;
// const Modal = styled.div`background: white; padding: 2rem; border-radius: 20px; width: 90%; max-width: 500px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);`;
// const FormGroup = styled.div`margin-bottom: 1.5rem;`;
// const Label = styled.label`display: block; margin-bottom: 0.5rem; font-weight: 600;`;
// const Input = styled.input`width: 100%; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0;`;
// const Textarea = styled.textarea`width: 100%; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; min-height: 100px;`;
// const ButtonRow = styled.div`display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;`;
// const Center = styled.div`text-align: center; padding: 5rem; color: #64748b; font-size: 1.5rem;`;




// import React, { useState, useEffect, useContext } from "react";
// import styled from "styled-components";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// /* ================= CONSTANTS ================= */
// const STATUS_COLORS = {
//   paid: "#10b981",
//   partial: "#f59e0b",
//   pending: "#ef4444",
// };

// export default function AdminFeesDashboard() {
//   const { user } = useContext(AuthContext);

//   /* ================= STATE ================= */
//   const [students, setStudents] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [fees, setFees] = useState([]);
//   const [filteredFees, setFilteredFees] = useState([]);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedTerm, setSelectedTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState("");

//   const [loading, setLoading] = useState(true);

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [selectedFee, setSelectedFee] = useState(null);

//   const [formData, setFormData] = useState({
//     student_id: "",
//     class_id: "",
//     term: "",
//     total_due: "",
//   });

//   const [paymentData, setPaymentData] = useState({
//     amount: "",
//     metadata: "",
//   });

//   /* ================= FETCH DATA ================= */
//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const [studentsRes, classesRes, feesRes] = await Promise.all([
//         api.get("/api/students"),
//         api.get("/api/classes"),
//         api.get("/api/fees/all"),
//       ]);

//       setStudents(studentsRes.data);
//       setClasses(classesRes.data);
//       setFees(feesRes.data);
//       setFilteredFees(feesRes.data);
//     } catch (err) {
//       console.error("Fetch error:", err);
//       alert("Failed to load fees data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= FILTERING ================= */
//   useEffect(() => {
//     let data = [...fees];

//     if (searchTerm) {
//       data = data.filter(f =>
//         f.student_name.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     if (selectedTerm) {
//       data = data.filter(f => f.term === selectedTerm);
//     }

//     if (selectedStatus) {
//       data = data.filter(f => f.status === selectedStatus);
//     }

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

//   /* ================= ACTIONS ================= */
//   const handleCreateFee = async () => {
//     if (!formData.student_id || !formData.term || !formData.total_due) {
//       alert("Student, term and total due are required");
//       return;
//     }

//     try {
//       await api.post("/api/fees/create", formData);
//       setShowCreateModal(false);
//       setFormData({ student_id: "", class_id: "", term: "", total_due: "" });
//       fetchData();
//     } catch {
//       alert("Failed to save fee record");
//     }
//   };

//   const handleRecordPayment = async () => {
//     if (Number(paymentData.amount) <= 0) {
//       alert("Payment amount must be greater than zero");
//       return;
//     }

//     if (Number(paymentData.amount) > Number(selectedFee.outstanding_balance)) {
//       const proceed = window.confirm(
//         "This payment exceeds the outstanding balance. Continue?"
//       );
//       if (!proceed) return;
//     }

//     try {
//       await api.post("/api/fees/payment", {
//         fee_id: selectedFee.id,
//         amount: paymentData.amount,
//         metadata: { note: paymentData.metadata },
//       });

//       setShowPaymentModal(false);
//       setPaymentData({ amount: "", metadata: "" });
//       fetchData();
//     } catch {
//       alert("Payment failed");
//     }
//   };

//   /* ================= PDF EXPORT ================= */
//   const exportToPDF = () => {
//     const doc = new jsPDF("l", "mm", "a4");
//     doc.setFontSize(18);
//     doc.text("School Fees Report", 14, 20);
//     doc.setFontSize(11);
//     doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 30);

//     doc.autoTable({
//       head: [["#", "Student", "Class", "Term", "Total (₵)", "Paid (₵)", "Balance (₵)", "Status"]],
//       body: filteredFees.map((f, i) => [
//         i + 1,
//         f.student_name,
//         f.class_name || "-",
//         f.term,
//         f.total_due,
//         f.amount_paid,
//         f.outstanding_balance,
//         f.status.toUpperCase(),
//       ]),
//       startY: 40,
//     });

//     doc.save("fees-report.pdf");
//   };

//   /* ================= ACCESS CONTROL ================= */
//   if (user?.role !== "admin") {
//     return <Center>Unauthorized Access</Center>;
//   }

//   /* ================= UI ================= */
//   return (
//     <Page>
//       <Container>
//         <Header>
//           <Title>Fees Management</Title>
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
//           <SearchInput placeholder="Search student..." onChange={e => setSearchTerm(e.target.value)} />
//           <Select onChange={e => setSelectedTerm(e.target.value)}>
//             <option value="">All Terms</option>
//             <option>1st Term</option>
//             <option>2nd Term</option>
//             <option>3rd Term</option>
//           </Select>
//           <Select onChange={e => setSelectedStatus(e.target.value)}>
//             <option value="">All Status</option>
//             <option value="paid">Paid</option>
//             <option value="partial">Partial</option>
//             <option value="pending">Pending</option>
//           </Select>
//           <Button primary onClick={() => setShowCreateModal(true)}>+ New Fee</Button>
//           <Button onClick={exportToPDF}>📄 Export PDF</Button>
//         </Controls>

//         {loading ? (
//           <Center>Loading...</Center>
//         ) : (
//           <Table>
//             <thead>
//               <tr>
//                 <Th>#</Th>
//                 <Th>Student</Th>
//                 <Th>Class</Th>
//                 <Th>Term</Th>
//                 <Th>Total (₵)</Th>
//                 <Th>Paid (₵)</Th>
//                 <Th>Balance (₵)</Th>
//                 <Th>Status</Th>
//                 <Th>Action</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredFees.map((f, i) => (
//                 <tr key={f.id}>
//                   <Td>{i + 1}</Td>
//                   <Td>{f.student_name}</Td>
//                   <Td>{f.class_name || "-"}</Td>
//                   <Td>{f.term}</Td>
//                   <Td>₵{f.total_due}</Td>
//                   <Td>₵{f.amount_paid}</Td>
//                   <Td>₵{f.outstanding_balance}</Td>
//                   <Td>
//                     <StatusBadge color={STATUS_COLORS[f.status]}>
//                       {f.status.toUpperCase()}
//                     </StatusBadge>
//                   </Td>
//                   <Td>
//                     <ActionBtn onClick={() => { setSelectedFee(f); setShowPaymentModal(true); }}>
//                       Record Payment
//                     </ActionBtn>
//                   </Td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         )}
//       </Container>
//     </Page>
//   );
// }

// /* ================= STYLES ================= */
// const Page = styled.div`background:#f1f5f9;min-height:100vh;padding:2rem;`;
// const Container = styled.div`max-width:1400px;margin:auto;`;
// const Header = styled.div`text-align:center;margin-bottom:2rem;`;
// const Title = styled.h1`font-size:2.5rem;color:#1e293b;`;
// const Subtitle = styled.p`color:#64748b;`;
// const StatsGrid = styled.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;`;
// const StatCard = styled.div`background:${p=>p.color}20;border-radius:16px;padding:1.5rem;text-align:center;`;
// const StatValue = styled.div`font-size:2rem;font-weight:bold;`;
// const StatLabel = styled.div`color:#475569;`;
// const Controls = styled.div`display:flex;gap:1rem;flex-wrap:wrap;margin:2rem 0;`;
// const SearchInput = styled.input`padding:0.8rem;border-radius:10px;border:1px solid #ccc;`;
// const Select = styled.select`padding:0.8rem;border-radius:10px;`;
// const Button = styled.button`padding:0.8rem 1.5rem;border:none;border-radius:10px;background:${p=>p.primary?"#3b82f6":"#64748b"};color:white;cursor:pointer;`;
// const Table = styled.table`width:100%;background:white;border-radius:16px;overflow:hidden;`;
// const Th = styled.th`padding:1rem;background:#1e293b;color:white;text-align:left;`;
// const Td = styled.td`padding:1rem;border-bottom:1px solid #e5e7eb;`;
// const StatusBadge = styled.span`padding:0.4rem 0.8rem;border-radius:20px;color:white;background:${p=>p.color};`;
// const ActionBtn = styled.button`background:#10b981;color:white;border:none;padding:0.5rem 1rem;border-radius:8px;`;
// const Center = styled.div`text-align:center;padding:4rem;color:#64748b;`;




// src/pages/fees/AdminFeesDashboard.jsx
import React, { useState, useEffect, useContext } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";

const STATUS_COLORS = {
  paid: "#10b981",
  partial: "#f59e0b",
  pending: "#ef4444",
};

// Dynamic term generator
const generateTermOptions = (yearsAhead = 2) => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const startYear = currentMonth >= 9 ? currentYear : currentYear - 1;
  const options = [];

  for (let y = 0; y <= yearsAhead; y++) {
    const year1 = startYear + y;
    const year2 = year1 + 1;
    const academicYear = `${year1}/${year2}`;
    options.push(`1st Term ${academicYear}`);
    options.push(`2nd Term ${academicYear}`);
    options.push(`3rd Term ${academicYear}`);
  }
  return options;
};

export default function AdminFeesDashboard() {
  const { user } = useContext(AuthContext);
  const TERM_OPTIONS = generateTermOptions(2);

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [fees, setFees] = useState([]);
  const [filteredFees, setFilteredFees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTerm, setSelectedTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [feeToDelete, setFeeToDelete] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [formData, setFormData] = useState({
    student_id: "",
    class_id: "",
    term: "",
    total_due: "",
  });

  const [paymentData, setPaymentData] = useState({
    amount: "",
    metadata: "",
  });

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, classesRes, feesRes] = await Promise.all([
        api.get("/api/students"),
        api.get("/api/classes"),
        api.get("/api/fees/all"),
      ]);

      const getArray = (res) => {
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data?.data) return data.data;
        if (data?.students) return data.students;
        if (data?.classes) return data.classes;
        if (data?.fees) return data.fees;
        return [];
      };

      setStudents(getArray(studentsRes));
      setClasses(getArray(classesRes));
      setFees(getArray(feesRes));
      setFilteredFees(getArray(feesRes));
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to load data");
      setStudents([]);
      setClasses([]);
      setFees([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTERING ================= */
  useEffect(() => {
    let data = [...fees];
    if (searchTerm) {
      data = data.filter(f => 
        f.student_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
    if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
    setFilteredFees(data);
  }, [searchTerm, selectedTerm, selectedStatus, fees]);

  /* ================= STATS ================= */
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

  /* ================= CREATE FEE ================= */
  const handleStudentChange = async (studentId) => {
    setFormData({ ...formData, student_id: studentId });
    
    if (studentId) {
      try {
        const res = await api.get(`/api/students/${studentId}`);
        setSelectedStudent(res.data);
        setFormData(prev => ({
          ...prev,
          class_id: res.data.current_class_id || "",
        }));
      } catch (err) {
        console.error(err);
      }
    } else {
      setSelectedStudent(null);
      setFormData(prev => ({ ...prev, class_id: "" }));
    }
  };

  // const handleCreateFee = async () => {
  //   if (!formData.student_id || !formData.term || !formData.total_due) {
  //     alert("Student, term, and total due are required");
  //     return;
  //   }

  //   try {
  //     await api.post("/api/fees/create", {
  //       student_id: formData.student_id,
  //       class_id: formData.class_id || null,
  //       term: formData.term,
  //       total_due: Number(formData.total_due),
  //     });

  //     alert("Fee record created successfully!");
  //     setShowCreateModal(false);
  //     setFormData({ student_id: "", class_id: "", term: "", total_due: "" });
  //     setSelectedStudent(null);
  //     fetchData();
  //   } catch (err) {
  //     console.error(err);
  //     alert("Failed to create fee");
  //   }
  // };
const handleCreateFee = async () => {
  // ... validation ...

  try {
    await api.post("/api/fees/create", {
      student_id: formData.student_id,
      class_id: formData.class_id || null,
      term: formData.term,
      total_due: Number(formData.total_due),
    });

    alert("Fee record created successfully!");
    setShowCreateModal(false);
    setFormData({ student_id: "", class_id: "", term: "", total_due: "" });
    setSelectedStudent(null);

    // Force immediate refresh
    await fetchData();  // ← Ensures table shows new class
  } catch (err) {
    console.error(err);
    alert("Failed to create fee");
  }
};
  /* ================= RECORD PAYMENT ================= */
  const handleRecordPayment = async () => {
    const amount = Number(paymentData.amount);
    if (amount <= 0) {
      alert("Amount must be greater than zero");
      return;
    }

    try {
      await api.post("/api/fees/payment", {
        fee_id: selectedFee.id,
        amount,
        metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
      });

      alert("Payment recorded!");
      setShowPaymentModal(false);
      setPaymentData({ amount: "", metadata: "" });
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  /* ================= DELETE FEE ================= */
  const handleDeleteFee = async () => {
    if (!feeToDelete) return;

    if (!window.confirm("Are you sure you want to delete this fee record? This cannot be undone.")) return;

    try {
      await api.delete(`/api/fees/${feeToDelete.id}`);
      alert("Fee record deleted successfully!");
      setShowDeleteModal(false);
      setFeeToDelete(null);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete fee record");
    }
  };

  /* ================= PDF EXPORT ================= */
  const exportToPDF = () => {
    if (filteredFees.length === 0) {
      alert("No data to export");
      return;
    }

    import("jspdf").then(({ jsPDF }) => {
      import("jspdf-autotable").then(({ default: autoTable }) => {
        const doc = new jsPDF("l", "mm", "a4");

        doc.setFontSize(20);
        doc.text("School Fees Report", 14, 22);
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);

        const tableData = filteredFees.map((f, i) => [
          i + 1,
          f.student_name || "Unknown",
          f.class_name || "-",
          f.term || "-",
          `₵${Number(f.total_due || 0).toLocaleString()}`,
          `₵${Number(f.amount_paid || 0).toLocaleString()}`,
          `₵${Number(f.outstanding_balance || 0).toLocaleString()}`,
          (f.status || "pending").toUpperCase(),
        ]);

        autoTable(doc, {
          head: [["#", "Student", "Class", "Term", "Total Due", "Paid", "Balance", "Status"]],
          body: tableData,
          startY: 40,
          styles: { fontSize: 10, cellPadding: 6 },
          headStyles: { fillColor: [30, 41, 59], textColor: 255 },
          alternateRowStyles: { fillColor: [248, 250, 252] },
        });

        doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
      });
    });
  };

  if (user?.role !== "admin") {
    return <Center>Unauthorized Access</Center>;
  }

  return (
    <Page>
      <Container>
        <Header>
          <Title>Fees Management Dashboard</Title>
          <Subtitle>Track payments, balances & credits</Subtitle>
        </Header>

        <StatsGrid>
          <StatCard color="#3b82f6">
            <StatValue>₵{stats.totalDue.toLocaleString()}</StatValue>
            <StatLabel>Total Due</StatLabel>
          </StatCard>
          <StatCard color="#10b981">
            <StatValue>₵{stats.totalPaid.toLocaleString()}</StatValue>
            <StatLabel>Total Paid</StatLabel>
          </StatCard>
          <StatCard color="#ef4444">
            <StatValue>₵{stats.outstanding.toLocaleString()}</StatValue>
            <StatLabel>Outstanding</StatLabel>
          </StatCard>
          <StatCard color="#8b5cf6">
            <StatValue>₵{stats.credit.toLocaleString()}</StatValue>
            <StatLabel>Credits</StatLabel>
          </StatCard>
        </StatsGrid>

        <Controls>
          <SearchInput
            placeholder="Search student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
            <option value="">All Terms</option>
            {TERM_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="partial">Partial</option>
            <option value="pending">Pending</option>
          </Select>
          <Button primary onClick={() => setShowCreateModal(true)}>
            + New Fee Record
          </Button>
          <Button onClick={exportToPDF}>📄 Export PDF</Button>
        </Controls>

        {loading ? (
          <Center>Loading fees...</Center>
        ) : filteredFees.length === 0 ? (
          <Center>No fee records found</Center>
        ) : (
          // <TableContainer>
          //   <Table>
          //     <thead>
          //       <tr>
          //         <Th>#</Th>
          //         <Th>Student</Th>
          //         <Th>Class</Th>
          //         <Th>Term</Th>
          //         <Th>Total Due</Th>
          //         <Th>Paid</Th>
          //         <Th>Balance</Th>
          //         <Th>Status</Th>
          //         <Th>Actions</Th>
          //       </tr>
          //     </thead>
          //     <tbody>
          //       {filteredFees.map((f, i) => (
          //         <Tr key={f.id} overdue={Number(f.outstanding_balance || 0) > 0}>
          //           <Td>{i + 1}</Td>
          //           <Td><strong>{f.student_name}</strong></Td>
          //           <Td>{f.class_name || "-"}</Td>
          //           <Td>{f.term}</Td>
          //           <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>
          //           <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>
          //           <Td bold={Number(f.outstanding_balance || 0) > 0}>
          //             ₵{Number(f.outstanding_balance || 0).toLocaleString()}
          //           </Td>
          //           <Td>
          //             <StatusBadge color={STATUS_COLORS[f.status || "pending"]}>
          //               {(f.status || "pending").toUpperCase()}
          //             </StatusBadge>
          //           </Td>
          //           <Td>
          //             <ActionBtn
          //               onClick={() => {
          //                 setSelectedFee(f);
          //                 setShowPaymentModal(true);
          //               }}
          //             >
          //               Record Payment
          //             </ActionBtn>
          //             <DeleteBtn
          //               onClick={() => {
          //                 setFeeToDelete(f);
          //                 setShowDeleteModal(true);
          //               }}
          //             >
          //               Delete
          //             </DeleteBtn>
          //           </Td>
          //         </Tr>
          //       ))}
          //     </tbody>
          //   </Table>
          // </TableContainer>
          <TableContainer>
  <Table>
    <thead>
      <tr>
        <Th>#</Th>
        <Th>Student</Th>
        <Th>Class</Th>
        <Th>Term</Th>
        <Th>Total Due</Th>
        <Th>Paid</Th>
        <Th>Balance</Th>
        <Th>Status</Th>
        <Th>Actions</Th>
      </tr>
    </thead>
    <tbody>
      {filteredFees.map((f, i) => (
        <Tr key={f.id} overdue={Number(f.outstanding_balance || 0) > 0}>
          <Td>{i + 1}</Td>
          <Td><strong>{f.student_name}</strong></Td>
          <Td>
            <span style={{ 
              color: f.class_name === 'No Class Assigned' ? '#9ca3af' : '#1e293b',
              fontWeight: f.class_name === 'No Class Assigned' ? 'normal' : '600'
            }}>
              {f.class_name || "No Class Assigned"}
            </span>
          </Td>
          <Td>{f.term}</Td>
          <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>
          <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>
          <Td bold={Number(f.outstanding_balance || 0) > 0}>
            ₵{Number(f.outstanding_balance || 0).toLocaleString()}
          </Td>
          <Td>
            <StatusBadge color={STATUS_COLORS[f.status || "pending"]}>
              {(f.status || "pending").toUpperCase()}
            </StatusBadge>
          </Td>
          <Td>
            <ActionBtn
              onClick={() => {
                setSelectedFee(f);
                setShowPaymentModal(true);
              }}
            >
              Record Payment
            </ActionBtn>
            <DeleteBtn
              onClick={() => {
                setFeeToDelete(f);
                setShowDeleteModal(true);
              }}
            >
              Delete
            </DeleteBtn>
          </Td>
        </Tr>
      ))}
    </tbody>
  </Table>
</TableContainer>
        )}
      </Container>

      {/* Create Fee Modal */}
      {showCreateModal && (
        <ModalBackdrop onClick={() => setShowCreateModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Create New Fee Record</h3>
            <FormGroup>
              <Label>Student *</Label>
              <Select
                value={formData.student_id}
                onChange={(e) => handleStudentChange(e.target.value)}
              >
                <option value="">Select student...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.first_name} {s.last_name} ({s.admission_no || "No ID"})
                  </option>
                ))}
              </Select>
            </FormGroup>

            {selectedStudent && (
              <FormGroup>
                <Label>Current Class (Auto-set)</Label>
                <Input
                  value={selectedStudent.class_name || "No class assigned"}
                  readOnly
                  style={{ background: "#f3f4f6", color: "#6b7280" }}
                />
              </FormGroup>
            )}

            <FormGroup>
              <Label>Term *</Label>
              <Select
                value={formData.term}
                onChange={(e) => setFormData({ ...formData, term: e.target.value })}
              >
                <option value="">Select term...</option>
                {TERM_OPTIONS.map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Total Due (₵) *</Label>
              <Input
                type="number"
                min="0"
                value={formData.total_due}
                onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
                placeholder="50000"
              />
            </FormGroup>

            <ButtonRow>
              <Button primary onClick={handleCreateFee}>
                Save Fee
              </Button>
              <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Record Payment Modal */}
      {showPaymentModal && selectedFee && (
        <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Record Payment</h3>
            <p><strong>Student:</strong> {selectedFee.student_name}</p>
            <p><strong>Term:</strong> {selectedFee.term}</p>
            <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>
            <FormGroup>
              <Label>Amount Paid (₵)</Label>
              <Input
                type="number"
                min="1"
                value={paymentData.amount}
                onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
              />
            </FormGroup>
            <FormGroup>
              <Label>Notes (optional)</Label>
              <Textarea
                value={paymentData.metadata}
                onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
                placeholder="e.g., Paid via bank transfer"
              />
            </FormGroup>
            <ButtonRow>
              <Button primary onClick={handleRecordPayment}>
                Record Payment
              </Button>
              <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && feeToDelete && (
        <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Delete Fee Record</h3>
            <p><strong>Student:</strong> {feeToDelete.student_name}</p>
            <p><strong>Term:</strong> {feeToDelete.term}</p>
            <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
            <p style={{ color: "#ef4444" }}>
              This will delete the fee and all its payment history. Are you sure?
            </p>
            <ButtonRow>
              <Button danger onClick={handleDeleteFee}>
                Yes, Delete
              </Button>
              <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}
    </Page>
  );
}

/* ================= STYLES ================= */
const Page = styled.div`background:#f1f5f9; min-height:100vh; padding:2rem 1rem;`;
const Container = styled.div`max-width:1400px; margin:auto;`;
const Header = styled.div`text-align:center; margin-bottom:3rem;`;
const Title = styled.h1`font-size:2.8rem; color:#1e293b;`;
const Subtitle = styled.p`color:#64748b; font-size:1.2rem;`;
const StatsGrid = styled.div`display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1.5rem; margin:2rem 0;`;
const StatCard = styled.div`background:${p=>p.color}20; border-radius:16px; padding:2rem; text-align:center; border:2px solid ${p=>p.color}40;`;
const StatValue = styled.div`font-size:2.8rem; font-weight:bold; color:${p=>p.color};`;
const StatLabel = styled.div`font-size:1.1rem; color:#4b5563; margin-top:0.5rem;`;
const Controls = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin:2rem 0; align-items:end;`;
const SearchInput = styled.input`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; width:300px; font-size:1rem;`;
const Select = styled.select`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-width:180px;`;
const Button = styled.button`
  padding:1rem 2rem; border:none; border-radius:12px; font-weight:600; cursor:pointer;
  background:${p=>p.primary?"#3b82f6":"#6b7280"}; color:white;
  transition:all 0.2s;
  &:hover{opacity:0.9; transform:translateY(-2px);}
  &.danger { background:#ef4444; }
`;
const TableContainer = styled.div`background:white; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.1); overflow-x:auto;`;
const Table = styled.table`width:100%; min-width:1000px; border-collapse:collapse;`;
const Th = styled.th`background:#1e293b; color:white; padding:1.2rem; text-align:left;`;
const Tr = styled.tr`
  &:nth-child(even){background:#f8fafc;}
  background:${p => p.overdue ? "#fee2e2" : "transparent"};
`;
const Td = styled.td`padding:1.2rem; border-bottom:1px solid #e2e8f0; font-weight:${p=>p.bold?"bold":"normal"};`;
const StatusBadge = styled.span`padding:0.5rem 1rem; border-radius:50px; color:white; background:${p=>p.color}; font-weight:bold;`;
const ActionBtn = styled.button`background:#10b981; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600; margin-right:0.5rem;`;
const DeleteBtn = styled.button`background:#ef4444; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600;`;
const ModalBackdrop = styled.div`position:fixed; inset:0; background:rgba(0,0,0,0.7); display:grid; place-items:center; z-index:1000;`;
const Modal = styled.div`background:white; padding:2rem; border-radius:20px; width:90%; max-width:500px; box-shadow:0 20px 60px rgba(0,0,0,0.3);`;
const FormGroup = styled.div`margin-bottom:1.5rem;`;
const Label = styled.label`display:block; margin-bottom:0.5rem; font-weight:600; color:#374151;`;
const Input = styled.input`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; font-size:1rem;`;
const Textarea = styled.textarea`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-height:100px; font-size:1rem;`;
const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:2rem;`;
const Center = styled.div`text-align:center; padding:5rem; color:#64748b; font-size:1.5rem;`;