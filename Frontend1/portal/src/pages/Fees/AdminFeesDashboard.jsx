










// // import React, { useState, useEffect, useContext } from "react";
// // import styled, { useTheme } from "styled-components";
// // import api from "../../api/api.js";
// // import { AuthContext } from "../Auth/AuthContext.jsx";
// // import SelectSearch from "react-select";
// // import { useNavigate } from "react-router-dom";
// // import { useToast } from "../../components/Global/Toast.jsx";
// // import {
// //   FaMoneyBillWave, FaSearch, FaFilePdf, FaPlus,
// //   FaTrash, FaEye, FaCheckCircle, FaHourglassHalf, FaTimesCircle,
// // } from "react-icons/fa";

// // const STATUS_COLORS = {
// //   paid: "#10b981",
// //   partial: "#f59e0b",
// //   pending: "#ef4444",
// // };

// // const STATUS_ICONS = {
// //   paid: <FaCheckCircle size={11} />,
// //   partial: <FaHourglassHalf size={11} />,
// //   pending: <FaTimesCircle size={11} />,
// // };

// // /* ================= STYLES ================= */

// // const Page = styled.div`
// //   padding: 28px 32px;
// //   background: ${({ theme }) => theme.background};
// //   min-height: 100vh;
// //   color: ${({ theme }) => theme.text};
// //   transition: background 0.35s, color 0.35s;

// //   @media (max-width: 768px) { padding: 16px; }
// // `;

// // const PageHeader = styled.div`
// //   margin-bottom: 28px;

// //   h1 {
// //     margin: 0 0 6px;
// //     font-size: clamp(1.4rem, 4vw, 1.9rem);
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     display: flex;
// //     align-items: center;
// //     gap: 12px;
// //     transition: color 0.35s;
// //   }

// //   p {
// //     margin: 0;
// //     font-size: 0.85rem;
// //     color: ${({ theme }) => theme.muted};
// //     font-family: 'JetBrains Mono', monospace;
// //     letter-spacing: 0.04em;
// //     transition: color 0.35s;
// //   }
// // `;

// // const IconBox = styled.div`
// //   width: 44px;
// //   height: 44px;
// //   border-radius: 12px;
// //   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   color: #fff;
// //   flex-shrink: 0;
// //   box-shadow: 0 4px 14px rgba(0,0,0,0.18);
// // `;

// // const StatsGrid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
// //   gap: 14px;
// //   margin-bottom: 24px;
// // `;

// // const StatCard = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-left: 4px solid ${({ $color }) => $color};
// //   border-radius: 16px;
// //   padding: 18px 20px;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: background 0.35s, border-color 0.35s, transform 0.2s;

// //   &:hover { transform: translateY(-2px); }

// //   .val {
// //     font-size: 1.6rem;
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ $color }) => $color};
// //     line-height: 1.1;
// //   }

// //   .lbl {
// //     font-size: 11px;
// //     font-weight: 700;
// //     font-family: 'JetBrains Mono', monospace;
// //     text-transform: uppercase;
// //     letter-spacing: 0.06em;
// //     color: ${({ theme }) => theme.muted};
// //     margin-top: 4px;
// //     transition: color 0.35s;
// //   }
// // `;

// // const Controls = styled.div`
// //   display: flex;
// //   gap: 12px;
// //   flex-wrap: wrap;
// //   margin-bottom: 20px;
// //   align-items: center;

// //   @media (max-width: 600px) { flex-direction: column; align-items: stretch; }
// // `;

// // const SearchWrap = styled.div`
// //   position: relative;
// //   flex: 1;
// //   min-width: 180px;

// //   svg {
// //     position: absolute;
// //     left: 12px;
// //     top: 50%;
// //     transform: translateY(-50%);
// //     color: ${({ theme }) => theme.muted};
// //   }
// // `;

// // const SearchInput = styled.input`
// //   width: 100%;
// //   padding: 11px 14px 11px 38px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   outline: none;
// //   box-sizing: border-box;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;

// //   &:focus { border-color: ${({ theme }) => theme.primary}; }
// //   &::placeholder { color: ${({ theme }) => theme.muted}; }
// // `;

// // const StyledSelect = styled.select`
// //   padding: 11px 14px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   outline: none;
// //   min-width: 150px;
// //   cursor: pointer;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;

// //   &:focus { border-color: ${({ theme }) => theme.primary}; }

// //   option {
// //     background: ${({ theme }) => theme.surface};
// //     color: ${({ theme }) => theme.text};
// //   }

// //   @media (max-width: 600px) { min-width: unset; }
// // `;

// // const Button = styled.button`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 7px;
// //   padding: 11px 18px;
// //   border-radius: 12px;
// //   border: none;
// //   background: ${({ $primary, $danger, theme }) =>
// //     $danger ? 'rgba(239,68,68,0.12)' :
// //       $primary ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})` :
// //         theme.backgroundAlt};
// //   color: ${({ $primary, $danger, theme }) =>
// //     $danger ? '#ef4444' :
// //       $primary ? '#fff' :
// //         theme.text};
// //   font-size: 13px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   cursor: pointer;
// //   white-space: nowrap;
// //   border: ${({ $primary, $danger, theme }) =>
// //     $primary ? 'none' :
// //       $danger ? '1px solid rgba(239,68,68,0.3)' :
// //         `1px solid ${theme.border}`};
// //   transition: opacity 0.2s, transform 0.15s, background 0.35s;
// //   box-shadow: ${({ $primary }) => $primary ? '0 4px 14px rgba(0,0,0,0.14)' : 'none'};

// //   &:hover:not(:disabled) {
// //     opacity: 0.88;
// //     transform: translateY(-1px);
// //   }

// //   &:disabled { opacity: 0.55; cursor: not-allowed; }
// // `;

// // /* Table */
// // const TableWrap = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 18px;
// //   overflow: hidden;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   overflow-x: auto;
// //   transition: background 0.35s, border-color 0.35s;
// // `;

// // const Table = styled.table`
// //   width: 100%;
// //   border-collapse: collapse;
// //   min-width: 900px;
// // `;

// // const Thead = styled.thead`
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   transition: background 0.35s;
// // `;

// // const Th = styled.th`
// //   padding: 14px 16px;
// //   text-align: left;
// //   font-size: 11px;
// //   font-weight: 700;
// //   font-family: 'JetBrains Mono', monospace;
// //   text-transform: uppercase;
// //   letter-spacing: 0.07em;
// //   color: ${({ theme }) => theme.muted};
// //   white-space: nowrap;
// //   transition: color 0.35s;
// // `;

// // const Tr = styled.tr`
// //   border-bottom: 1px solid ${({ theme }) => theme.border};
// //   transition: background 0.18s;

// //   &:last-child { border-bottom: none; }
// //   &:hover { background: ${({ theme }) => theme.hoverBg}; }

// //   ${({ $overdue, theme }) => $overdue && `
// //     background: rgba(239,68,68,0.04);
// //   `}
// // `;

// // const Td = styled.td`
// //   padding: 14px 16px;
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   color: ${({ theme }) => theme.text};
// //   transition: color 0.35s;
// //   font-weight: ${({ $bold }) => $bold ? '700' : 'normal'};
// //   vertical-align: middle;
// // `;

// // const StatusBadge = styled.span`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 5px;
// //   padding: 5px 10px;
// //   border-radius: 999px;
// //   font-size: 11px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   background: ${({ $color }) => $color}20;
// //   color: ${({ $color }) => $color};
// //   border: 1px solid ${({ $color }) => $color}30;
// // `;

// // const ActionGroup = styled.div`
// //   display: flex;
// //   gap: 6px;
// //   flex-wrap: wrap;
// // `;

// // const SmallBtn = styled.button`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 5px;
// //   padding: 6px 10px;
// //   border-radius: 8px;
// //   border: none;
// //   font-size: 11.5px;
// //   font-weight: 600;
// //   font-family: 'Sora', sans-serif;
// //   cursor: pointer;
// //   white-space: nowrap;
// //   transition: opacity 0.2s, transform 0.15s;

// //   &:hover { opacity: 0.85; transform: translateY(-1px); }

// //   background: ${({ $variant }) =>
// //     $variant === 'view' ? 'rgba(59,130,246,0.12)' :
// //       $variant === 'pay' ? 'rgba(16,185,129,0.12)' :
// //         $variant === 'delete' ? 'rgba(239,68,68,0.12)' : 'transparent'};

// //   color: ${({ $variant }) =>
// //     $variant === 'view' ? '#3b82f6' :
// //       $variant === 'pay' ? '#10b981' :
// //         $variant === 'delete' ? '#ef4444' : 'inherit'};
// // `;

// // const CenterState = styled.div`
// //   text-align: center;
// //   padding: 60px 20px;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'Sora', sans-serif;
// //   font-size: 14px;
// //   transition: color 0.35s;
// // `;

// // /* Modal */
// // const ModalBackdrop = styled.div`
// //   position: fixed;
// //   inset: 0;
// //   background: rgba(0,0,0,0.55);
// //   backdrop-filter: blur(5px);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   z-index: 2000;
// //   padding: 16px;
// // `;

// // const Modal = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 20px;
// //   padding: 28px;
// //   width: 90%;
// //   max-width: 480px;
// //   max-height: 90vh;
// //   overflow-y: auto;
// //   box-shadow: ${({ theme }) => theme.shadowStrong};
// //   display: flex;
// //   flex-direction: column;
// //   gap: 0;
// //   transition: background 0.35s, border-color 0.35s;

// //   h3 {
// //     margin: 0 0 20px;
// //     font-size: 1.1rem;
// //     font-weight: 700;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }

// //   p {
// //     margin: 0 0 8px;
// //     font-size: 13.5px;
// //     font-family: 'Sora', sans-serif;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }
// // `;

// // const FormGroup = styled.div`
// //   margin-bottom: 16px;
// // `;

// // const FieldLabel = styled.label`
// //   display: block;
// //   font-size: 11px;
// //   font-weight: 700;
// //   font-family: 'JetBrains Mono', monospace;
// //   text-transform: uppercase;
// //   letter-spacing: 0.07em;
// //   color: ${({ theme }) => theme.muted};
// //   margin-bottom: 6px;
// //   transition: color 0.35s;
// // `;

// // const Input = styled.input`
// //   width: 100%;
// //   padding: 11px 14px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   outline: none;
// //   box-sizing: border-box;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;

// //   &:focus { border-color: ${({ theme }) => theme.primary}; }
// //   &::placeholder { color: ${({ theme }) => theme.muted}; }
// //   &:read-only { opacity: 0.6; cursor: default; }
// // `;

// // const Textarea = styled.textarea`
// //   width: 100%;
// //   padding: 11px 14px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   outline: none;
// //   min-height: 90px;
// //   resize: vertical;
// //   box-sizing: border-box;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;

// //   &:focus { border-color: ${({ theme }) => theme.primary}; }
// //   &::placeholder { color: ${({ theme }) => theme.muted}; }
// // `;

// // const ModalSelect = styled.select`
// //   width: 100%;
// //   padding: 11px 14px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   outline: none;
// //   box-sizing: border-box;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;

// //   &:focus { border-color: ${({ theme }) => theme.primary}; }
// //   option { background: ${({ theme }) => theme.surface}; color: ${({ theme }) => theme.text}; }
// // `;

// // const ModalActions = styled.div`
// //   display: flex;
// //   gap: 10px;
// //   justify-content: flex-end;
// //   margin-top: 20px;
// //   padding-top: 16px;
// //   border-top: 1px solid ${({ theme }) => theme.border};
// //   transition: border-color 0.35s;

// //   @media (max-width: 400px) { flex-direction: column; }
// // `;

// // const WarnText = styled.p`
// //   color: #ef4444 !important;
// //   font-size: 13px !important;
// //   background: rgba(239,68,68,0.08);
// //   border-radius: 10px;
// //   padding: 10px 14px;
// //   margin-top: 8px !important;
// // `;

// // /* ================= COMPONENT ================= */

// // export default function AdminFeesDashboard() {
// //   const { user } = useContext(AuthContext);
// //   const { addToast } = useToast();
// //   const theme = useTheme();
// //   const navigate = useNavigate();

// //   const [students, setStudents] = useState([]);
// //   const [classes, setClasses] = useState([]);
// //   const [fees, setFees] = useState([]);
// //   const [filteredFees, setFilteredFees] = useState([]);
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [selectedTerm, setSelectedTerm] = useState("");
// //   const [selectedStatus, setSelectedStatus] = useState("");
// //   const [loading, setLoading] = useState(true);
// //   const [semesters, setSemesters] = useState([]);

// //   const [showCreateModal, setShowCreateModal] = useState(false);
// //   const [showPaymentModal, setShowPaymentModal] = useState(false);
// //   const [showDeleteModal, setShowDeleteModal] = useState(false);
// //   const [selectedFee, setSelectedFee] = useState(null);
// //   const [feeToDelete, setFeeToDelete] = useState(null);
// //   const [selectedStudent, setSelectedStudent] = useState(null);

// //   const [formData, setFormData] = useState({
// //     student_id: "", class_id: "", term: "", total_due: "", due_date: "", notes: "",
// //   });

// //   const [paymentData, setPaymentData] = useState({ amount: "", metadata: "" });

// //   useEffect(() => { fetchData(); }, []);

// //   const fetchData = async () => {
// //     setLoading(true);
// //     try {
// //       const [studentsRes, classesRes, feesRes, semestersRes] = await Promise.all([
// //         api.get("/api/students"),
// //         api.get("/api/classes"),
// //         api.get("/api/fees/all"),
// //         api.get("/grade-page/semesters"),
// //       ]);
// //       const getArray = (res) => {
// //         const d = res.data;
// //         if (Array.isArray(d)) return d;
// //         return d?.data || d?.students || d?.classes || d?.fees || [];
// //       };
// //       setStudents(getArray(studentsRes));
// //       setClasses(getArray(classesRes));
// //       setFees(getArray(feesRes));
// //       setFilteredFees(getArray(feesRes));
// //       setSemesters(semestersRes.data || []);
// //     } catch (err) {
// //       console.error("Fetch error:", err);
// //       addToast("Failed to load fee data", "error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     let data = [...fees];
// //     if (searchTerm) data = data.filter(f => f.student_name?.toLowerCase().includes(searchTerm.toLowerCase()));
// //     if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
// //     if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
// //     setFilteredFees(data);
// //   }, [searchTerm, selectedTerm, selectedStatus, fees]);

// //   const stats = fees.reduce(
// //     (acc, f) => {
// //       acc.totalDue += Number(f.total_due || 0);
// //       acc.totalPaid += Number(f.amount_paid || 0);
// //       acc.outstanding += Number(f.outstanding_balance || 0);
// //       acc.credit += Number(f.credit || 0);
// //       return acc;
// //     },
// //     { totalDue: 0, totalPaid: 0, outstanding: 0, credit: 0 }
// //   );

// //   const handleStudentChange = async (studentId) => {
// //     setFormData({ ...formData, student_id: studentId });
// //     if (studentId) {
// //       try {
// //         const res = await api.get(`/api/students/${studentId}`);
// //         setSelectedStudent(res.data);
// //         setFormData(prev => ({ ...prev, class_id: res.data.current_class_id || "" }));
// //       } catch (err) { console.error(err); }
// //     } else {
// //       setSelectedStudent(null);
// //       setFormData(prev => ({ ...prev, class_id: "" }));
// //     }
// //   };

// // const handleCreateFee = async () => {
// //   if (!formData.student_id || !formData.total_due) {
// //     addToast("Please fill in all required fields", "warning");
// //     return;
// //   }
// //   try {
// //     await api.post("/api/fees/create", {
// //       student_id: formData.student_id,
// //       class_id: formData.class_id || null,
// //       term: formData.term,
// //       total_due: Number(formData.total_due),
// //       due_date: formData.due_date || null,
// //       notes: formData.notes,
// //     });
// //     addToast("Fee record created successfully!", "success");
// //     setShowCreateModal(false);
// //     setFormData({ student_id: "", class_id: "", term: "", total_due: "", due_date: "", notes: "" });
// //     setSelectedStudent(null);
// //     await fetchData();
// //   } catch (err) {
// //     console.error(err);
// //     addToast(err?.response?.data?.error || "Failed to create fee", "error");
// //   }
// // };

// //   const handleRecordPayment = async () => {
// //     const amount = Number(paymentData.amount);
// //     if (amount <= 0) {
// //       addToast("Amount must be greater than zero", "warning");
// //       return;
// //     }
// //     try {
// //       await api.post("/api/fees/payment", {
// //         fee_id: selectedFee.id,
// //         amount,
// //         metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
// //       });
// //       addToast("Payment recorded successfully!", "success");
// //       setShowPaymentModal(false);
// //       setPaymentData({ amount: "", metadata: "" });
// //       fetchData();
// //     } catch (err) {
// //       console.error(err);
// //       addToast(err?.response?.data?.error || "Payment failed", "error");
// //     }
// //   };

// //   const handleDeleteFee = async () => {
// //     if (!feeToDelete) return;
// //     try {
// //       await api.delete(`/api/fees/${feeToDelete.id}`);
// //       addToast("Fee record deleted", "success");
// //       setShowDeleteModal(false);
// //       setFeeToDelete(null);
// //       fetchData();
// //     } catch (err) {
// //       console.error(err);
// //       addToast("Failed to delete fee record", "error");
// //     }
// //   };



// //   const exportToPDF = async () => {
// //     if (filteredFees.length === 0) {
// //       addToast("No data to export", "warning");
// //       return;
// //     }

// //     try {
// //       addToast("Generating PDF...", "info");

// //       const { jsPDF } = await import("jspdf");
// //       const { default: autoTable } = await import("jspdf-autotable");

// //       const doc = new jsPDF("l", "mm", "a4");

// //       // Title
// //       doc.setFontSize(20);
// //       doc.text("School Fees Report", 14, 20);

// //       doc.setFontSize(11);
// //       doc.text(
// //         `Generated on: ${new Date().toLocaleString()}`,
// //         14,
// //         28
// //       );

// //       // Summary
// //       doc.setFontSize(10);
// //       doc.text(
// //         `Total Due: GHS ${stats.totalDue.toLocaleString()} | Total Paid: GHS ${stats.totalPaid.toLocaleString()} | Outstanding: GHS ${stats.outstanding.toLocaleString()}`,
// //         14,
// //         35
// //       );

// //       autoTable(doc, {
// //         startY: 42,

// //         head: [[
// //           "#",
// //           "Student",
// //           "Class",
// //           "Semester",
// //           "Total Due",
// //           "Paid",
// //           "Balance",
// //           "Status"
// //         ]],

// //         body: filteredFees.map((f, i) => [
// //           i + 1,
// //           f.student_name || "Unknown",
// //           f.class_name || "-",
// //           f.term || "-",
// //           `GHS ${Number(f.total_due || 0).toLocaleString()}`,
// //           `GHS ${Number(f.amount_paid || 0).toLocaleString()}`,
// //           `GHS ${Number(f.outstanding_balance || 0).toLocaleString()}`,
// //           (f.status || "pending").toUpperCase(),
// //         ]),

// //         styles: {
// //           fontSize: 9,
// //           cellPadding: 4,
// //           overflow: "linebreak",
// //         },

// //         headStyles: {
// //           fillColor: [30, 41, 59],
// //           textColor: 255,
// //           fontStyle: "bold",
// //         },

// //         alternateRowStyles: {
// //           fillColor: [248, 250, 252],
// //         },

// //         columnStyles: {
// //           0: { cellWidth: 10 },
// //           1: { cellWidth: 45 },
// //           2: { cellWidth: 30 },
// //           3: { cellWidth: 45 },
// //           4: { cellWidth: 30 },
// //           5: { cellWidth: 30 },
// //           6: { cellWidth: 30 },
// //           7: { cellWidth: 25 },
// //         },
// //       });

// //       doc.save(
// //         `fees-report-${new Date().toISOString().split("T")[0]}.pdf`
// //       );

// //       addToast("PDF exported successfully!", "success");
// //     } catch (error) {
// //       console.error(error);
// //       addToast("Failed to export PDF", "error");
// //     }
// //   };


// //   if (user?.role !== "admin") {
// //     return <Page><CenterState>Unauthorized Access</CenterState></Page>;
// //   }

// //   const studentOptions = students.map((s) => ({
// //     value: s.id,
// //     label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
// //   }));

// //   const selectStyles = {
// //     control: (base) => ({
// //       ...base,
// //       borderRadius: 12,
// //       borderColor: theme.border,
// //       background: theme.backgroundAlt,
// //       boxShadow: "none",
// //       fontSize: 13,
// //       minHeight: 44,
// //       "&:hover": { borderColor: theme.primary },
// //     }),
// //     menu: (base) => ({ ...base, zIndex: 9999, background: theme.surface, borderRadius: 12 }),
// //     option: (base, state) => ({
// //       ...base,
// //       backgroundColor: state.isFocused ? theme.hoverBg : theme.surface,
// //       color: theme.text,
// //       fontSize: 13,
// //       cursor: "pointer",
// //     }),
// //     singleValue: (base) => ({ ...base, color: theme.text }),
// //     input: (base) => ({ ...base, color: theme.text }),
// //     placeholder: (base) => ({ ...base, color: theme.muted }),
// //   };

// //   return (
// //     <Page>
// //       <PageHeader>
// //         <h1>
// //           <IconBox><FaMoneyBillWave size={20} /></IconBox>
// //           Fees Management
// //         </h1>
// //         <p>Track payments, balances and credits across all students</p>
// //       </PageHeader>

// //       {/* Stats */}
// //       <StatsGrid>
// //         <StatCard $color="#3b82f6">
// //           <div className="val">₵{stats.totalDue.toLocaleString()}</div>
// //           <div className="lbl">Total Due</div>
// //         </StatCard>
// //         <StatCard $color="#10b981">
// //           <div className="val">₵{stats.totalPaid.toLocaleString()}</div>
// //           <div className="lbl">Total Paid</div>
// //         </StatCard>
// //         <StatCard $color="#ef4444">
// //           <div className="val">₵{stats.outstanding.toLocaleString()}</div>
// //           <div className="lbl">Outstanding</div>
// //         </StatCard>
// //         <StatCard $color="#8b5cf6">
// //           <div className="val">₵{stats.credit.toLocaleString()}</div>
// //           <div className="lbl">Credits</div>
// //         </StatCard>
// //       </StatsGrid>

// //       {/* Controls */}
// //       <Controls>
// //         <SearchWrap>
// //           <FaSearch size={13} />
// //           <SearchInput
// //             placeholder="Search student…"
// //             value={searchTerm}
// //             onChange={(e) => setSearchTerm(e.target.value)}
// //           />
// //         </SearchWrap>

// //         <StyledSelect value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
// //           <option value="">All Semesters</option>
// //           {semesters.map((s) => (
// //             <option key={s.id} value={s.name}>{s.name}</option>
// //           ))}
// //         </StyledSelect>

// //         <StyledSelect value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
// //           <option value="">All Status</option>
// //           <option value="paid">Paid</option>
// //           <option value="partial">Partial</option>
// //           <option value="pending">Pending</option>
// //         </StyledSelect>

// //         <Button $primary onClick={() => setShowCreateModal(true)}>
// //           <FaPlus size={11} /> New Fee Record
// //         </Button>

// //         <Button onClick={exportToPDF}>
// //           <FaFilePdf size={11} /> Export PDF
// //         </Button>
// //       </Controls>

// //       {/* Table */}
// //       {loading ? (
// //         <CenterState>Loading fees…</CenterState>
// //       ) : filteredFees.length === 0 ? (
// //         <CenterState>No fee records found</CenterState>
// //       ) : (
// //         <TableWrap>
// //           <Table>
// //             <Thead>
// //               <tr>
// //                 <Th>#</Th>
// //                 <Th>Student</Th>
// //                 <Th>Class</Th>
// //                 <Th>Semester</Th>
// //                 <Th>Total Due</Th>
// //                 <Th>Paid</Th>
// //                 <Th>Balance</Th>
// //                 <Th>Status</Th>
// //                 <Th>Actions</Th>
// //               </tr>
// //             </Thead>
// //             <tbody>
// //               {filteredFees.map((f, i) => (
// //                 <Tr key={f.id} $overdue={Number(f.outstanding_balance || 0) > 0}>
// //                   <Td>{i + 1}</Td>
// //                   <Td><strong>{f.student_name}</strong></Td>
// //                   <Td style={{ color: f.class_name === "No Class Assigned" ? theme.muted : theme.text }}>
// //                     {f.class_name || "No Class Assigned"}
// //                   </Td>
// //                   <Td>{f.term}</Td>
// //                   <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>
// //                   <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>
// //                   <Td $bold={Number(f.outstanding_balance || 0) > 0}>
// //                     ₵{Number(f.outstanding_balance || 0).toLocaleString()}
// //                   </Td>
// //                   <Td>
// //                     <StatusBadge $color={STATUS_COLORS[f.status || "pending"]}>
// //                       {STATUS_ICONS[f.status || "pending"]}
// //                       {(f.status || "pending").toUpperCase()}
// //                     </StatusBadge>
// //                   </Td>
// //                   <Td>
// //                     <ActionGroup>
// //                       <SmallBtn $variant="view" onClick={() => navigate(`/admin/fees/${f.id}`)}>
// //                         <FaEye size={10} /> View
// //                       </SmallBtn>
// //                       <SmallBtn $variant="pay" onClick={() => { setSelectedFee(f); setShowPaymentModal(true); }}>
// //                         Record Payment
// //                       </SmallBtn>
// //                       <SmallBtn $variant="delete" onClick={() => { setFeeToDelete(f); setShowDeleteModal(true); }}>
// //                         <FaTrash size={10} />
// //                       </SmallBtn>
// //                     </ActionGroup>
// //                   </Td>
// //                 </Tr>
// //               ))}
// //             </tbody>
// //           </Table>
// //         </TableWrap>
// //       )}

// //       {/* Create Fee Modal */}
// //       {showCreateModal && (
// //         <ModalBackdrop onClick={() => setShowCreateModal(false)}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <h3>Create New Fee Record</h3>

// //             <FormGroup>
// //               <FieldLabel>Student *</FieldLabel>
// //               <SelectSearch
// //                 options={studentOptions}
// //                 value={studentOptions.find((o) => o.value === formData.student_id) || null}
// //                 onChange={(opt) => handleStudentChange(opt?.value || "")}
// //                 placeholder="Search student…"
// //                 isClearable
// //                 styles={selectStyles}
// //               />
// //             </FormGroup>

// //             {selectedStudent && (
// //               <FormGroup>
// //                 <FieldLabel>Current Class (Auto-set)</FieldLabel>
// //                 <Input value={selectedStudent.class_name || "No class assigned"} readOnly />
// //               </FormGroup>
// //             )}

// //             <FormGroup>
// //               <FieldLabel>Semester</FieldLabel>
// //               <ModalSelect value={formData.term} onChange={(e) => setFormData({ ...formData, term: e.target.value })}>
// //                 <option value="">Select semester…</option>
// //                 {semesters.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
// //               </ModalSelect>
// //             </FormGroup>

// //             <FormGroup>
// //               <FieldLabel>Total Due (₵) *</FieldLabel>
// //               <Input
// //                 type="number"
// //                 min="0"
// //                 value={formData.total_due}
// //                 onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
// //                 placeholder="e.g. 500"
// //               />
// //             </FormGroup>

// //             <FormGroup>
// //               <FieldLabel>Due Date</FieldLabel>
// //               <Input
// //                 type="date"
// //                 value={formData.due_date}
// //                 onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
// //               />
// //             </FormGroup>

// //             <FormGroup>
// //               <FieldLabel>Notes (optional)</FieldLabel>
// //               <Textarea
// //                 value={formData.notes}
// //                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
// //                 placeholder="e.g. Includes textbook fees"
// //               />
// //             </FormGroup>

// //             <ModalActions>
// //               <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
// //               <Button $primary onClick={handleCreateFee}>Save Fee</Button>
// //             </ModalActions>
// //           </Modal>
// //         </ModalBackdrop>
// //       )}

// //       {/* Record Payment Modal */}
// //       {showPaymentModal && selectedFee && (
// //         <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <h3>Record Payment</h3>
// //             <p><strong>Student:</strong> {selectedFee.student_name}</p>
// //             <p><strong>Semester:</strong> {selectedFee.term}</p>
// //             <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>

// //             <FormGroup>
// //               <FieldLabel>Amount Paid (₵)</FieldLabel>
// //               <Input
// //                 type="number"
// //                 min="1"
// //                 value={paymentData.amount}
// //                 onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
// //                 placeholder="Enter amount"
// //               />
// //             </FormGroup>

// //             <FormGroup>
// //               <FieldLabel>Notes (optional)</FieldLabel>
// //               <Textarea
// //                 value={paymentData.metadata}
// //                 onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
// //                 placeholder="e.g. Paid via bank transfer"
// //               />
// //             </FormGroup>

// //             <ModalActions>
// //               <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
// //               <Button $primary onClick={handleRecordPayment}>Record Payment</Button>
// //             </ModalActions>
// //           </Modal>
// //         </ModalBackdrop>
// //       )}

// //       {/* Delete Modal */}
// //       {showDeleteModal && feeToDelete && (
// //         <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
// //           <Modal onClick={(e) => e.stopPropagation()}>
// //             <h3>Delete Fee Record?</h3>
// //             <p><strong>Student:</strong> {feeToDelete.student_name}</p>
// //             <p><strong>Term:</strong> {feeToDelete.term}</p>
// //             <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
// //             <WarnText>
// //               This will permanently delete the fee record and all its payment history. This cannot be undone.
// //             </WarnText>
// //             <ModalActions>
// //               <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
// //               <Button $danger onClick={handleDeleteFee}>Yes, Delete</Button>
// //             </ModalActions>
// //           </Modal>
// //         </ModalBackdrop>
// //       )}
// //     </Page>
// //   );
// // }



// import React, { useState, useEffect, useContext } from "react";
// import styled, { useTheme } from "styled-components";
// import api from "../../api/api.js";
// import { AuthContext } from "../Auth/AuthContext.jsx";
// import SelectSearch from "react-select";
// import { useNavigate } from "react-router-dom";
// import { useToast } from "../../components/Global/Toast.jsx";
// import {
//   FaMoneyBillWave, FaSearch, FaFilePdf, FaPlus,
//   FaTrash, FaEye, FaCheckCircle, FaHourglassHalf, FaTimesCircle,
// } from "react-icons/fa";

// const STATUS_COLORS = {
//   paid: "#10b981",
//   partial: "#f59e0b",
//   pending: "#ef4444",
// };

// const STATUS_ICONS = {
//   paid: <FaCheckCircle size={11} />,
//   partial: <FaHourglassHalf size={11} />,
//   pending: <FaTimesCircle size={11} />,
// };

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   @media (max-width: 768px) { padding: 16px; }
// `;

// const PageHeader = styled.div`
//   margin-bottom: 28px;
//   h1 {
//     margin: 0 0 6px;
//     font-size: clamp(1.4rem, 4vw, 1.9rem);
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
//     font-size: 0.85rem;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// const IconBox = styled.div`
//   width: 44px;
//   height: 44px;
//   border-radius: 12px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   flex-shrink: 0;
//   box-shadow: 0 4px 14px rgba(0,0,0,0.18);
// `;

// const StatsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//   gap: 14px;
//   margin-bottom: 24px;
// `;

// const StatCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-left: 4px solid ${({ $color }) => $color};
//   border-radius: 16px;
//   padding: 18px 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, transform 0.2s;
//   &:hover { transform: translateY(-2px); }
//   .val {
//     font-size: 1.6rem;
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ $color }) => $color};
//     line-height: 1.1;
//   }
//   .lbl {
//     font-size: 11px;
//     font-weight: 700;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.06em;
//     color: ${({ theme }) => theme.muted};
//     margin-top: 4px;
//     transition: color 0.35s;
//   }
// `;

// const Controls = styled.div`
//   display: flex;
//   gap: 12px;
//   flex-wrap: wrap;
//   margin-bottom: 20px;
//   align-items: center;
//   @media (max-width: 600px) { flex-direction: column; align-items: stretch; }
// `;

// const SearchWrap = styled.div`
//   position: relative;
//   flex: 1;
//   min-width: 180px;
//   svg {
//     position: absolute;
//     left: 12px;
//     top: 50%;
//     transform: translateY(-50%);
//     color: ${({ theme }) => theme.muted};
//   }
// `;

// const SearchInput = styled.input`
//   width: 100%;
//   padding: 11px 14px 11px 38px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const StyledSelect = styled.select`
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   min-width: 150px;
//   cursor: pointer;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   option {
//     background: ${({ theme }) => theme.surface};
//     color: ${({ theme }) => theme.text};
//   }
//   @media (max-width: 600px) { min-width: unset; }
// `;

// // const Button = styled.button`
// //   display: inline-flex;
// //   align-items: center;
// //   gap: 7px;
// //   padding: 11px 18px;
// //   border-radius: 12px;
// //   border: none;
// //   background: ${({ $primary, $danger, theme }) =>
// //     $danger ? 'rgba(239,68,68,0.12)' :
// //       $primary ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})` :
// //         theme.backgroundAlt};
// //   color: ${({ $primary, $danger, theme }) =>
// //     $danger ? '#ef4444' :
// //       $primary ? '#fff' :
// //         theme.text};
// //   font-size: 13px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   cursor: pointer;
// //   white-space: nowrap;
// //   border: ${({ $primary, $danger, theme }) =>
// //     $primary ? 'none' :
// //       $danger ? '1px solid rgba(239,68,68,0.3)' :
// //         `1px solid ${theme.border}`};
// //   transition: opacity 0.2s, transform 0.15s, background 0.35s;
// //   box-shadow: ${({ $primary }) => $primary ? '0 4px 14px rgba(0,0,0,0.14)' : 'none'};
// //   &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
// //   &:disabled { opacity: 0.55; cursor: not-allowed; }
// // `;


// const Button = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 7px;
//   padding: 11px 18px;
//   border-radius: 12px;
//   border: none;
//   position: relative;
//   overflow: hidden;

//   background: ${({ $primary, $danger, theme }) =>
//     $danger
//       ? 'rgba(239,68,68,0.12)'
//       : $primary
//         ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
//         : theme.backgroundAlt};

//   color: ${({ $primary, $danger, theme }) =>
//     $danger ? '#ef4444' : $primary ? '#fff' : theme.text};

//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   white-space: nowrap;

//   border: ${({ $primary, $danger, theme }) =>
//     $primary
//       ? 'none'
//       : $danger
//         ? '1px solid rgba(239,68,68,0.3)'
//         : `1px solid ${theme.border}`};

//   box-shadow: ${({ $primary }) =>
//     $primary ? '0 4px 14px rgba(0,0,0,0.14)' : 'none'};

//   transition:
//     transform 0.18s ease,
//     box-shadow 0.25s ease,
//     opacity 0.2s ease;

//   &:hover:not(:disabled) {
//     transform: translateY(-3px);
//     box-shadow: 0 8px 20px rgba(0,0,0,0.18);
//   }

//   &:active:not(:disabled) {
//     transform: scale(0.95);
//     box-shadow: 0 2px 8px rgba(0,0,0,0.15);
//   }

//   &:disabled {
//     opacity: 0.55;
//     cursor: not-allowed;
//   }

//   /* Shine effect */
//   &::before {
//     content: "";
//     position: absolute;
//     top: 0;
//     left: -120%;
//     width: 120%;
//     height: 100%;
//     background: linear-gradient(
//       120deg,
//       transparent,
//       rgba(255,255,255,0.25),
//       transparent
//     );
//     transition: left 0.6s ease;
//   }

//   &:hover::before {
//     left: 120%;
//   }
// `;




// const SaveButton = styled(Button)`
//   animation: pulseGlow 2s infinite;

//   @keyframes pulseGlow {
//     0% {
//       box-shadow: 0 0 0 rgba(0,0,0,0);
//     }
//     50% {
//       box-shadow: 0 0 20px rgba(59,130,246,0.35);
//     }
//     100% {
//       box-shadow: 0 0 0 rgba(0,0,0,0);
//     }
//   }

//   &:hover {
//     animation: none;
//   }
// `;

// /* Table */
// const TableWrap = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   overflow-x: auto;
//   transition: background 0.35s, border-color 0.35s;
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   min-width: 900px;
// `;

// const Thead = styled.thead`
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: background 0.35s;
// `;

// const Th = styled.th`
//   padding: 14px 16px;
//   text-align: left;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted};
//   white-space: nowrap;
//   transition: color 0.35s;
// `;

// /* Sticky header cell for the Student column */
// const ThSticky = styled(Th)`
//   position: sticky;
//   left: 0;
//   z-index: 3;
//   background: ${({ theme }) => theme.backgroundAlt};
//   /* subtle right shadow to indicate sticky */
//   &::after {
//     content: '';
//     position: absolute;
//     top: 0; right: -8px; bottom: 0;
//     width: 8px;
//     background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
//     pointer-events: none;
//   }
// `;

// const Tr = styled.tr`
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.18s;
//   &:last-child { border-bottom: none; }
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
//   ${({ $overdue }) => $overdue && `background: rgba(239,68,68,0.04);`}
// `;

// const Td = styled.td`
//   padding: 14px 16px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
//   font-weight: ${({ $bold }) => $bold ? '700' : 'normal'};
//   vertical-align: middle;
// `;

// /* Sticky data cell for the Student column */
// const TdSticky = styled(Td)`
//   position: sticky;
//   left: 0;
//   z-index: 2;
//   background: ${({ theme }) => theme.surface};
//   /* match the overdue row tint when parent row is overdue */
//   ${Tr}:hover & { background: ${({ theme }) => theme.hoverBg}; }
//   &::after {
//     content: '';
//     position: absolute;
//     top: 0; right: -8px; bottom: 0;
//     width: 8px;
//     background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
//     pointer-events: none;
//   }
// `;

// const StatusBadge = styled.span`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   padding: 5px 10px;
//   border-radius: 999px;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   background: ${({ $color }) => $color}20;
//   color: ${({ $color }) => $color};
//   border: 1px solid ${({ $color }) => $color}30;
// `;

// const ActionGroup = styled.div`
//   display: flex;
//   gap: 6px;
//   flex-wrap: wrap;
// `;

// const SmallBtn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   padding: 6px 10px;
//   border-radius: 8px;
//   border: none;
//   font-size: 11.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   white-space: nowrap;
//   transition: opacity 0.2s, transform 0.15s;
//   &:hover { opacity: 0.85; transform: translateY(-1px); }
//   background: ${({ $variant }) =>
//     $variant === 'view' ? 'rgba(59,130,246,0.12)' :
//       $variant === 'pay' ? 'rgba(16,185,129,0.12)' :
//         $variant === 'delete' ? 'rgba(239,68,68,0.12)' : 'transparent'};
//   color: ${({ $variant }) =>
//     $variant === 'view' ? '#3b82f6' :
//       $variant === 'pay' ? '#10b981' :
//         $variant === 'delete' ? '#ef4444' : 'inherit'};
// `;

// const CenterState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
//   transition: color 0.35s;
// `;

// /* Modal */
// const ModalBackdrop = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.55);
//   backdrop-filter: blur(5px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 2000;
//   padding: 16px;
// `;

// const Modal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   width: 90%;
//   max-width: 480px;
//   max-height: 90vh;
//   overflow-y: auto;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   display: flex;
//   flex-direction: column;
//   gap: 0;
//   transition: background 0.35s, border-color 0.35s;
//   h3 {
//     margin: 0 0 20px;
//     font-size: 1.1rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }
//   p {
//     margin: 0 0 8px;
//     font-size: 13.5px;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }
// `;

// const FormGroup = styled.div`margin-bottom: 16px;`;

// const FieldLabel = styled.label`
//   display: block;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 6px;
//   transition: color 0.35s;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
//   &:read-only { opacity: 0.6; cursor: default; }
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   min-height: 90px;
//   resize: vertical;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const ModalSelect = styled.select`
//   width: 100%;
//   padding: 11px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   option { background: ${({ theme }) => theme.surface}; color: ${({ theme }) => theme.text}; }
// `;

// const ModalActions = styled.div`
//   display: flex;
//   gap: 10px;
//   justify-content: flex-end;
//   margin-top: 20px;
//   padding-top: 16px;
//   border-top: 1px solid ${({ theme }) => theme.border};
//   transition: border-color 0.35s;
//   @media (max-width: 400px) { flex-direction: column; }
// `;

// const WarnText = styled.p`
//   color: #ef4444 !important;
//   font-size: 13px !important;
//   background: rgba(239,68,68,0.08);
//   border-radius: 10px;
//   padding: 10px 14px;
//   margin-top: 8px !important;
// `;

// /* ================= COMPONENT ================= */

// export default function AdminFeesDashboard() {
//   const { user } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const theme = useTheme();
//   const navigate = useNavigate();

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

//   // const [formData, setFormData] = useState({
//   //   student_id: "", class_id: "", term: "", total_due: "", due_date: "", notes: "",
//   // });
//   const [formData, setFormData] = useState({
//     student_id: "",
//     class_id: "",

//     semester_id: "",
//     total_due: "",
//     due_date: "",
//     notes: "",
//   });


//   const [paymentData, setPaymentData] = useState({ amount: "", metadata: "" });

//   useEffect(() => { fetchData(); }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [studentsRes, classesRes, feesRes, semestersRes] = await Promise.all([
//         api.get("/api/students"),
//         api.get("/api/classes"),
//         api.get("/api/fees/all"),
//         api.get("/grade-page/semesters"),
//       ]);
//       const getArray = (res) => {
//         const d = res.data;
//         if (Array.isArray(d)) return d;
//         return d?.data || d?.students || d?.classes || d?.fees || [];
//       };
//       setStudents(getArray(studentsRes));
//       setClasses(getArray(classesRes));
//       setFees(getArray(feesRes));
//       setFilteredFees(getArray(feesRes));
//       setSemesters(semestersRes.data || []);
//     } catch (err) {
//       console.error("Fetch error:", err);
//       addToast("Failed to load fee data", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     let data = [...fees];
//     if (searchTerm) data = data.filter(f => f.student_name?.toLowerCase().includes(searchTerm.toLowerCase()));
//     if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
//     if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
//     setFilteredFees(data);
//   }, [searchTerm, selectedTerm, selectedStatus, fees]);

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

//   // const handleStudentChange = async (studentId) => {
//   //   setFormData({ ...formData, student_id: studentId });
//   //   if (studentId) {
//   //     try {
//   //       const res = await api.get(`/api/students/${studentId}`);
//   //       setSelectedStudent(res.data);
//   //       setFormData(prev => ({ ...prev, class_id: res.data.current_class_id || "" }));
//   //     } catch (err) { console.error(err); }
//   //   } else {
//   //     setSelectedStudent(null);
//   //     setFormData(prev => ({ ...prev, class_id: "" }));
//   //   }
//   // };

//   // ✅ FIXED: handleStudentChange — pure functional updater, no stale spread
//   const handleStudentChange = async (opt) => {
//     const studentId = opt?.value || null;

//     if (studentId) {
//       setFormData(prev => ({ ...prev, student_id: studentId })); // set immediately
//       try {
//         const res = await api.get(`/api/students/${studentId}`);
//         setSelectedStudent(res.data);
//         setFormData(prev => ({
//           ...prev,
//           student_id: studentId,                          // re-confirm, never lose it
//           class_id: res.data.current_class_id || "",
//         }));
//       } catch (err) {
//         console.error(err);
//       }
//     } else {
//       setSelectedStudent(null);
//       setFormData(prev => ({ ...prev, student_id: "", class_id: "" }));
//     }
//   };


//   // const handleCreateFee = async () => {
//   //   if (!formData.student_id || !formData.total_due || !formData.semester_id) {
//   //     addToast("Please fill in all required fields", "warning");
//   //     return;
//   //   }
//   //   try {
//   //     await api.post("/api/fees/create", {
//   //       student_id: formData.student_id,
//   //       class_id: formData.class_id || null,
//   //       term: formData.term,
//   //       semester_id: formData.semester_id,   // ← ADD THIS
//   //       total_due: Number(formData.total_due),
//   //       due_date: formData.due_date || null,
//   //       notes: formData.notes,
//   //     });

//   //     addToast("Fee record created successfully!", "success");
//   //     setShowCreateModal(false);
//   //     setFormData({ student_id: "", class_id: "", term: "", semester_id: "", total_due: "", due_date: "", notes: "" });
//   //     setSelectedStudent(null);
//   //     await fetchData();
//   //   } catch (err) {
//   //     console.error(err);
//   //     addToast(err?.response?.data?.error || err?.response?.data?.message || "Failed to create fee", "error");
//   //   }
//   // };



//   // // handleCreateFee - send semester_id as Number, no term
//   // const handleCreateFee = async () => {
//   //   if (!formData.student_id || !formData.total_due || !formData.semester_id) {
//   //     addToast("Please fill in all required fields", "warning");
//   //     return;
//   //   }
//   //   try {
//   //     await api.post("/api/fees/create", {
//   //       student_id: formData.student_id,
//   //       class_id: formData.class_id || null,
//   //       semester_id: Number(formData.semester_id),  // ← cast to number
//   //       total_due: Number(formData.total_due),
//   //       due_date: formData.due_date || null,
//   //       notes: formData.notes,
//   //     });

//   //     addToast("Fee record created successfully!", "success");
//   //     setShowCreateModal(false);
//   //     setFormData({ student_id: "", class_id: "", semester_id: "", total_due: "", due_date: "", notes: "" });
//   //     setSelectedStudent(null);
//   //     await fetchData();
//   //   } catch (err) {
//   //     console.error(err);
//   //     addToast(err?.response?.data?.message || "Failed to create fee", "error");
//   //   }
//   // };

//   // 2. handleStudentChange — use functional updater to avoid stale closure

//   // ✅ FIXED: handleCreateFee — all Number() casts, no term
//   const handleCreateFee = async () => {
//     console.log("📤 Submitting formData:", formData);

//     const missing = [
//       !formData.student_id && "Student",
//       !formData.semester_id && "Semester",
//       !formData.total_due && "Total Due",
//     ].filter(Boolean);

//     if (missing.length > 0) {
//       addToast(`Missing: ${missing.join(", ")}`, "warning");
//       return;
//     }

//     try {
//       await api.post("/api/fees/create", {
//         student_id: Number(formData.student_id),
//         class_id: formData.class_id ? Number(formData.class_id) : null,
//         semester_id: Number(formData.semester_id),
//         total_due: Number(formData.total_due),
//         due_date: formData.due_date || null,
//         notes: formData.notes || null,
//       });

//       addToast("Fee record created successfully!", "success");
//       setShowCreateModal(false);
//       setFormData({ student_id: "", class_id: "", semester_id: "", total_due: "", due_date: "", notes: "" });
//       setSelectedStudent(null);
//       await fetchData();
//     } catch (err) {
//       console.error("❌ Create fee error:", err.response?.data);
//       addToast(err?.response?.data?.message || "Failed to create fee", "error");
//     }
//   };


//   const handleRecordPayment = async () => {
//     const amount = Number(paymentData.amount);
//     if (amount <= 0) {
//       addToast("Amount must be greater than zero", "warning");
//       return;
//     }
//     try {
//       await api.post("/api/fees/payment", {
//         fee_id: selectedFee.id,
//         amount,
//         metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
//       });
//       addToast("Payment recorded successfully!", "success");
//       setShowPaymentModal(false);
//       setPaymentData({ amount: "", metadata: "" });
//       fetchData();
//     } catch (err) {
//       console.error(err);
//       addToast(err?.response?.data?.error || "Payment failed", "error");
//     }
//   };

//   const handleDeleteFee = async () => {
//     if (!feeToDelete) return;
//     try {
//       await api.delete(`/api/fees/${feeToDelete.id}`);
//       addToast("Fee record deleted", "success");
//       setShowDeleteModal(false);
//       setFeeToDelete(null);
//       fetchData();
//     } catch (err) {
//       console.error(err);
//       addToast("Failed to delete fee record", "error");
//     }
//   };

//   const exportToPDF = async () => {
//     if (filteredFees.length === 0) {
//       addToast("No data to export", "warning");
//       return;
//     }
//     try {
//       addToast("Generating PDF...", "info");
//       const { jsPDF } = await import("jspdf");
//       const { default: autoTable } = await import("jspdf-autotable");
//       const doc = new jsPDF("l", "mm", "a4");
//       doc.setFontSize(20);
//       doc.text("School Fees Report", 14, 20);
//       doc.setFontSize(11);
//       doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
//       doc.setFontSize(10);
//       doc.text(
//         `Total Due: GHS ${stats.totalDue.toLocaleString()} | Total Paid: GHS ${stats.totalPaid.toLocaleString()} | Outstanding: GHS ${stats.outstanding.toLocaleString()}`,
//         14, 35
//       );
//       autoTable(doc, {
//         startY: 42,
//         head: [["#", "Student", "Class", "Semester", "Total Due", "Paid", "Balance", "Status"]],
//         body: filteredFees.map((f, i) => [
//           i + 1,
//           f.student_name || "Unknown",
//           f.class_name || "-",
//           f.term || "-",
//           `GHS ${Number(f.total_due || 0).toLocaleString()}`,
//           `GHS ${Number(f.amount_paid || 0).toLocaleString()}`,
//           `GHS ${Number(f.outstanding_balance || 0).toLocaleString()}`,
//           (f.status || "pending").toUpperCase(),
//         ]),
//         styles: { fontSize: 9, cellPadding: 4, overflow: "linebreak" },
//         headStyles: { fillColor: [30, 41, 59], textColor: 255, fontStyle: "bold" },
//         alternateRowStyles: { fillColor: [248, 250, 252] },
//         columnStyles: {
//           0: { cellWidth: 10 }, 1: { cellWidth: 45 }, 2: { cellWidth: 30 },
//           3: { cellWidth: 45 }, 4: { cellWidth: 30 }, 5: { cellWidth: 30 },
//           6: { cellWidth: 30 }, 7: { cellWidth: 25 },
//         },
//       });
//       doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
//       addToast("PDF exported successfully!", "success");
//     } catch (error) {
//       console.error(error);
//       addToast("Failed to export PDF", "error");
//     }
//   };

//   if (user?.role !== "admin") {
//     return <Page><CenterState>Unauthorized Access</CenterState></Page>;
//   }

//   const studentOptions = students.map((s) => ({
//     value: s.id,
//     label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
//   }));

//   const selectStyles = {
//     control: (base) => ({
//       ...base,
//       borderRadius: 12,
//       borderColor: theme.border,
//       background: theme.backgroundAlt,
//       boxShadow: "none",
//       fontSize: 13,
//       minHeight: 44,
//       "&:hover": { borderColor: theme.primary },
//     }),
//     menu: (base) => ({ ...base, zIndex: 9999, background: theme.surface, borderRadius: 12 }),
//     option: (base, state) => ({
//       ...base,
//       backgroundColor: state.isFocused ? theme.hoverBg : theme.surface,
//       color: theme.text,
//       fontSize: 13,
//       cursor: "pointer",
//     }),
//     singleValue: (base) => ({ ...base, color: theme.text }),
//     input: (base) => ({ ...base, color: theme.text }),
//     placeholder: (base) => ({ ...base, color: theme.muted }),
//   };

//   return (
//     <Page>
//       <PageHeader>
//         <h1>
//           <IconBox><FaMoneyBillWave size={20} /></IconBox>
//           Fees Management
//         </h1>
//         <p>Track payments, balances and credits across all students</p>
//       </PageHeader>

//       {/* Stats */}
//       <StatsGrid>
//         <StatCard $color="#3b82f6">
//           <div className="val">₵{stats.totalDue.toLocaleString()}</div>
//           <div className="lbl">Total Due</div>
//         </StatCard>
//         <StatCard $color="#10b981">
//           <div className="val">₵{stats.totalPaid.toLocaleString()}</div>
//           <div className="lbl">Total Paid</div>
//         </StatCard>
//         <StatCard $color="#ef4444">
//           <div className="val">₵{stats.outstanding.toLocaleString()}</div>
//           <div className="lbl">Outstanding</div>
//         </StatCard>
//         <StatCard $color="#8b5cf6">
//           <div className="val">₵{stats.credit.toLocaleString()}</div>
//           <div className="lbl">Credits</div>
//         </StatCard>
//       </StatsGrid>

//       {/* Controls */}
//       <Controls>
//         <SearchWrap>
//           <FaSearch size={13} />
//           <SearchInput
//             placeholder="Search student…"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </SearchWrap>

//         <StyledSelect value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
//           <option value="">All Semesters</option>
//           {semesters.map((s) => (
//             <option key={s.id} value={s.name}>{s.name}</option>
//           ))}
//         </StyledSelect>

//         <StyledSelect value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
//           <option value="">All Status</option>
//           <option value="paid">Paid</option>
//           <option value="partial">Partial</option>
//           <option value="pending">Pending</option>
//         </StyledSelect>

//         <Button $primary onClick={() => setShowCreateModal(true)}>
//           <FaPlus size={11} /> New Fee Record
//         </Button>

//         <Button onClick={exportToPDF}>
//           <FaFilePdf size={11} /> Export PDF
//         </Button>
//       </Controls>

//       {/* Table */}
//       {loading ? (
//         <CenterState>Loading fees…</CenterState>
//       ) : filteredFees.length === 0 ? (
//         <CenterState>No fee records found</CenterState>
//       ) : (
//         <TableWrap>
//           <Table>
//             <Thead>
//               <tr>
//                 <Th>#</Th>
//                 <ThSticky>Student</ThSticky>
//                 <Th>Class</Th>
//                 <Th>Semester</Th>
//                 <Th>Total Due</Th>
//                 <Th>Paid</Th>
//                 <Th>Balance</Th>
//                 <Th>Status</Th>
//                 <Th>Actions</Th>
//               </tr>
//             </Thead>
//             <tbody>
//               {filteredFees.map((f, i) => (
//                 <Tr key={f.id} $overdue={Number(f.outstanding_balance || 0) > 0}>
//                   <Td>{i + 1}</Td>
//                   <TdSticky>
//                     <strong>{f.student_name}</strong>
//                   </TdSticky>
//                   <Td style={{ color: f.class_name === "No Class Assigned" ? theme.muted : theme.text }}>
//                     {f.class_name || "No Class Assigned"}
//                   </Td>
//                   <Td>{f.term}</Td>
//                   <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>
//                   <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>
//                   <Td $bold={Number(f.outstanding_balance || 0) > 0}>
//                     ₵{Number(f.outstanding_balance || 0).toLocaleString()}
//                   </Td>
//                   <Td>
//                     <StatusBadge $color={STATUS_COLORS[f.status || "pending"]}>
//                       {STATUS_ICONS[f.status || "pending"]}
//                       {(f.status || "pending").toUpperCase()}
//                     </StatusBadge>
//                   </Td>
//                   <Td>
//                     <ActionGroup>
//                       <SmallBtn $variant="view" onClick={() => navigate(`/admin/fees/${f.id}`)}>
//                         <FaEye size={10} /> View
//                       </SmallBtn>
//                       <SmallBtn $variant="pay" onClick={() => { setSelectedFee(f); setShowPaymentModal(true); }}>
//                         Record Payment
//                       </SmallBtn>
//                       <SmallBtn $variant="delete" onClick={() => { setFeeToDelete(f); setShowDeleteModal(true); }}>
//                         <FaTrash size={10} />
//                       </SmallBtn>
//                     </ActionGroup>
//                   </Td>
//                 </Tr>
//               ))}
//             </tbody>
//           </Table>
//         </TableWrap>
//       )}

//       {/* Create Fee Modal */}
//       {showCreateModal && (
//         <ModalBackdrop onClick={() => setShowCreateModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Create New Fee Record</h3>

//             <FormGroup>
//               <FieldLabel>Student *</FieldLabel>
//               {/* <SelectSearch
//                 options={studentOptions}
//                 value={studentOptions.find((o) => o.value === formData.student_id) || null}
//                 onChange={(opt) => handleStudentChange(opt?.value || "")}
//                 placeholder="Search student…"
//                 isClearable
//                 styles={selectStyles}
//               /> */}


//               <SelectSearch
//                 options={studentOptions}
//                 value={studentOptions.find((o) => o.value === formData.student_id) || null}
//                 onChange={handleStudentChange}   // ← pass opt directly, handler extracts value
//                 placeholder="Search student…"
//                 isClearable
//                 styles={selectStyles}
//               />
//             </FormGroup>

//             {selectedStudent && (
//               <FormGroup>
//                 <FieldLabel>Current Class (Auto-set)</FieldLabel>
//                 <Input value={selectedStudent.class_name || "No class assigned"} readOnly />
//               </FormGroup>
//             )}

//             <FormGroup>
//               <FieldLabel>Semester</FieldLabel>
//               {/* <ModalSelect value={formData.term} onChange={(e) => setFormData({ ...formData, term: e.target.value })}>
//                 <option value="">Select semester…</option>
//                 {semesters.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
//               </ModalSelect> */}

//               {/* <ModalSelect
//                 value={formData.semester_id}
//                 onChange={(e) => {
//                   const selected = semesters.find((s) => s.id === Number(e.target.value));
//                   setFormData({
//                     ...formData,
//                     semester_id: e.target.value,
//                     term: selected?.name || "",   // keeps term in sync
//                   });
//                 }}
//               >
//                 <option value="">Select semester…</option>
//                 {semesters.map((s) => (
//                   <option key={s.id} value={s.id}>{s.name}</option>
//                 ))}
//               </ModalSelect> */}
//               <ModalSelect
//                 value={formData.semester_id}
//                 onChange={(e) => setFormData({ ...formData, semester_id: e.target.value })}
//               >
//                 <option value="">Select semester…</option>
//                 {semesters.map((s) => (
//                   <option key={s.id} value={s.id}>{s.name}</option>
//                 ))}
//               </ModalSelect>


//               <Button onClick={() => {
//                 setShowCreateModal(false);
//                 setFormData({ student_id: "", class_id: "", semester_id: "", total_due: "", due_date: "", notes: "" });
//                 setSelectedStudent(null);
//               }}>
//                 Cancel
//               </Button>


//             </FormGroup>

//             <FormGroup>
//               <FieldLabel>Total Due (₵) *</FieldLabel>
//               <Input
//                 type="number"
//                 min="0"
//                 value={formData.total_due}
//                 onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
//                 placeholder="e.g. 500"
//               />
//             </FormGroup>

//             <FormGroup>
//               <FieldLabel>Due Date</FieldLabel>
//               <Input
//                 type="date"
//                 value={formData.due_date}
//                 onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
//               />
//             </FormGroup>

//             <FormGroup>
//               <FieldLabel>Notes (optional)</FieldLabel>
//               <Textarea
//                 value={formData.notes}
//                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                 placeholder="e.g. Includes textbook fees"
//               />
//             </FormGroup>

//             <ModalActions>
//               <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
//               <Button $primary onClick={handleCreateFee}>Save Fee</Button>
//             </ModalActions>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Record Payment Modal */}
//       {showPaymentModal && selectedFee && (
//         <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Record Payment</h3>
//             <p><strong>Student:</strong> {selectedFee.student_name}</p>
//             <p><strong>Semester:</strong> {selectedFee.term}</p>
//             <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>

//             <FormGroup>
//               <FieldLabel>Amount Paid (₵)</FieldLabel>
//               <Input
//                 type="number"
//                 min="1"
//                 value={paymentData.amount}
//                 onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
//                 placeholder="Enter amount"
//               />
//             </FormGroup>

//             <FormGroup>
//               <FieldLabel>Notes (optional)</FieldLabel>
//               <Textarea
//                 value={paymentData.metadata}
//                 onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
//                 placeholder="e.g. Paid via bank transfer"
//               />
//             </FormGroup>

//             <ModalActions>
//               <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
//               <Button $primary onClick={handleRecordPayment}>Record Payment</Button>
//             </ModalActions>
//           </Modal>
//         </ModalBackdrop>
//       )}

//       {/* Delete Modal */}
//       {showDeleteModal && feeToDelete && (
//         <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <h3>Delete Fee Record?</h3>
//             <p><strong>Student:</strong> {feeToDelete.student_name}</p>
//             <p><strong>Term:</strong> {feeToDelete.term}</p>
//             <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
//             <WarnText>
//               This will permanently delete the fee record and all its payment history. This cannot be undone.
//             </WarnText>
//             <ModalActions>
//               <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
//               <Button $danger onClick={handleDeleteFee}>Yes, Delete</Button>
//             </ModalActions>
//           </Modal>
//         </ModalBackdrop>
//       )}
//     </Page>
//   );
// }



import React, { useState, useEffect, useContext, useRef } from "react";
import styled, { useTheme } from "styled-components";
import api from "../../api/api.js";
import { AuthContext } from "../Auth/AuthContext.jsx";
import SelectSearch from "react-select";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../components/Global/Toast.jsx";
import {
  FaMoneyBillWave, FaSearch, FaFilePdf, FaPlus,
  FaTrash, FaEye, FaCheckCircle, FaHourglassHalf, FaTimesCircle,
} from "react-icons/fa";

const STATUS_COLORS = {
  paid: "#10b981",
  partial: "#f59e0b",
  pending: "#ef4444",
};

const STATUS_ICONS = {
  paid: <FaCheckCircle size={11} />,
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
  width: 44px; height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex; align-items: center; justify-content: center;
  color: #fff; flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(0,0,0,0.18);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px; margin-bottom: 24px;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 4px solid ${({ $color }) => $color};
  border-radius: 16px; padding: 18px 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, transform 0.2s;
  &:hover { transform: translateY(-2px); }
  .val {
    font-size: 1.6rem; font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ $color }) => $color}; line-height: 1.1;
  }
  .lbl {
    font-size: 11px; font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase; letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted}; margin-top: 4px;
    transition: color 0.35s;
  }
`;

const Controls = styled.div`
  display: flex; gap: 12px; flex-wrap: wrap;
  margin-bottom: 20px; align-items: center;
  @media (max-width: 600px) { flex-direction: column; align-items: stretch; }
`;

const SearchWrap = styled.div`
  position: relative; flex: 1; min-width: 180px;
  svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: ${({ theme }) => theme.muted}; }
`;

const SearchInput = styled.input`
  width: 100%; padding: 11px 14px 11px 38px;
  border-radius: 12px; border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif; outline: none; box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const StyledSelect = styled.select`
  padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif;
  outline: none; min-width: 150px; cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; color: ${({ theme }) => theme.text}; }
  @media (max-width: 600px) { min-width: unset; }
`;

const Button = styled.button`
  display: inline-flex; align-items: center; gap: 7px;
  padding: 11px 18px; border-radius: 12px; border: none;
  position: relative; overflow: hidden;
  background: ${({ $primary, $danger, theme }) =>
    $danger ? 'rgba(239,68,68,0.12)' :
      $primary ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})` :
        theme.backgroundAlt};
  color: ${({ $primary, $danger, theme }) =>
    $danger ? '#ef4444' : $primary ? '#fff' : theme.text};
  font-size: 13px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; white-space: nowrap;
  border: ${({ $primary, $danger, theme }) =>
    $primary ? 'none' :
      $danger ? '1px solid rgba(239,68,68,0.3)' :
        `1px solid ${theme.border}`};
  box-shadow: ${({ $primary }) => $primary ? '0 4px 14px rgba(0,0,0,0.14)' : 'none'};
  transition: transform 0.18s ease, box-shadow 0.25s ease, opacity 0.2s ease;
  &:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.18); }
  &:active:not(:disabled) { transform: scale(0.95); }
  &:disabled { opacity: 0.55; cursor: not-allowed; }
  &::before {
    content: ""; position: absolute; top: 0; left: -120%; width: 120%; height: 100%;
    background: linear-gradient(120deg, transparent, rgba(255,255,255,0.25), transparent);
    transition: left 0.6s ease;
  }
  &:hover::before { left: 120%; }
`;

const TableWrap = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  overflow-x: auto;
  transition: background 0.35s, border-color 0.35s;
`;

const Table = styled.table`
  width: 100%; border-collapse: collapse; min-width: 900px;
`;

const Thead = styled.thead`
  background: ${({ theme }) => theme.backgroundAlt}; transition: background 0.35s;
`;

const Th = styled.th`
  padding: 14px 16px; text-align: left; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
  letter-spacing: 0.07em; color: ${({ theme }) => theme.muted};
  white-space: nowrap; transition: color 0.35s;
`;

const ThSticky = styled(Th)`
  position: sticky; left: 0; z-index: 3;
  background: ${({ theme }) => theme.backgroundAlt};
  &::after {
    content: ''; position: absolute; top: 0; right: -8px; bottom: 0; width: 8px;
    background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
    pointer-events: none;
  }
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.18s;
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
  ${({ $overdue }) => $overdue && `background: rgba(239,68,68,0.04);`}
`;

const Td = styled.td`
  padding: 14px 16px; font-size: 13.5px; font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text}; transition: color 0.35s;
  font-weight: ${({ $bold }) => $bold ? '700' : 'normal'}; vertical-align: middle;
`;

const TdSticky = styled(Td)`
  position: sticky; left: 0; z-index: 2;
  background: ${({ theme }) => theme.surface};
  ${Tr}:hover & { background: ${({ theme }) => theme.hoverBg}; }
  &::after {
    content: ''; position: absolute; top: 0; right: -8px; bottom: 0; width: 8px;
    background: linear-gradient(to right, ${({ theme }) => theme.border}40, transparent);
    pointer-events: none;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex; align-items: center; gap: 5px;
  padding: 5px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ $color }) => $color}20; color: ${({ $color }) => $color};
  border: 1px solid ${({ $color }) => $color}30;
`;

const ActionGroup = styled.div`display: flex; gap: 6px; flex-wrap: wrap;`;

const SmallBtn = styled.button`
  display: inline-flex; align-items: center; gap: 5px;
  padding: 6px 10px; border-radius: 8px; border: none;
  font-size: 11.5px; font-weight: 600; font-family: 'Sora', sans-serif;
  cursor: pointer; white-space: nowrap;
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.85; transform: translateY(-1px); }
  background: ${({ $variant }) =>
    $variant === 'view' ? 'rgba(59,130,246,0.12)' :
      $variant === 'pay' ? 'rgba(16,185,129,0.12)' :
        $variant === 'delete' ? 'rgba(239,68,68,0.12)' : 'transparent'};
  color: ${({ $variant }) =>
    $variant === 'view' ? '#3b82f6' :
      $variant === 'pay' ? '#10b981' :
        $variant === 'delete' ? '#ef4444' : 'inherit'};
`;

const CenterState = styled.div`
  text-align: center; padding: 60px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif; font-size: 14px; transition: color 0.35s;
`;

const ModalBackdrop = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.55);
  backdrop-filter: blur(5px); display: flex; align-items: center;
  justify-content: center; z-index: 2000; padding: 16px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px; padding: 28px; width: 90%; max-width: 480px;
  max-height: 90vh; overflow-y: auto;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  display: flex; flex-direction: column; gap: 0;
  transition: background 0.35s, border-color 0.35s;
  h3 {
    margin: 0 0 20px; font-size: 1.1rem; font-weight: 700;
    font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s;
  }
  p { margin: 0 0 8px; font-size: 13.5px; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; transition: color 0.35s; }
`;

const FormGroup = styled.div`margin-bottom: 16px;`;

const FieldLabel = styled.label`
  display: block; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
  letter-spacing: 0.07em; color: ${({ theme }) => theme.muted};
  margin-bottom: 6px; transition: color 0.35s;
`;

const Input = styled.input`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif; outline: none; box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
  &:read-only { opacity: 0.6; cursor: default; }
`;

const Textarea = styled.textarea`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif; outline: none;
  min-height: 90px; resize: vertical; box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const ModalSelect = styled.select`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif; outline: none; box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; color: ${({ theme }) => theme.text}; }
`;

const ModalActions = styled.div`
  display: flex; gap: 10px; justify-content: flex-end;
  margin-top: 20px; padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;
  @media (max-width: 400px) { flex-direction: column; }
`;

const WarnText = styled.p`
  color: #ef4444 !important; font-size: 13px !important;
  background: rgba(239,68,68,0.08); border-radius: 10px;
  padding: 10px 14px; margin-top: 8px !important;
`;

/* ================= EMPTY FORM ================= */
const EMPTY_FORM = {
  student_id: "",   // UUID string
  class_id: "",     // UUID string
  semester_id: "",  // UUID string  ← NOT a Number, it's a UUID
  total_due: "",
  due_date: "",
  notes: "",
};

/* ================= COMPONENT ================= */

export default function AdminFeesDashboard() {
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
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

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [paymentData, setPaymentData] = useState({ amount: "", metadata: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, feesRes, semestersRes] = await Promise.all([
        api.get("/api/students"),
        api.get("/api/fees/all"),
        api.get("/grade-page/semesters"),
      ]);
      const getArray = (res) => {
        const d = res.data;
        if (Array.isArray(d)) return d;
        return d?.data || d?.students || d?.fees || [];
      };
      setStudents(getArray(studentsRes));
      setFees(getArray(feesRes));
      setFilteredFees(getArray(feesRes));
      setSemesters(Array.isArray(semestersRes.data) ? semestersRes.data : semestersRes.data?.data || []);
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

  /* ---------- reset helpers ---------- */
  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setSelectedStudent(null);
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    resetForm();
  };

  /* ---------- student select ---------- */
  // react-select calls onChange with the full option object { value, label } or null
  // const handleStudentChange = async (opt) => {
  //   const studentId = opt ? opt.value : null;

  //   if (!studentId) {
  //     setSelectedStudent(null);
  //     setFormData(prev => ({ ...prev, student_id: "", class_id: "" }));
  //     return;
  //   }

  //   // Immediately store student_id using functional updater (avoids stale closure)
  //   setFormData(prev => ({ ...prev, student_id: studentId }));

  //   try {
  //     const res = await api.get(`/api/students/${studentId}`);
  //     const student = res.data?.student || res.data; // handle both shapes
  //     setSelectedStudent(student);
  //     setFormData(prev => ({
  //       ...prev,
  //       student_id: studentId,                               // re-affirm — never gets lost
  //       class_id: student?.current_class_id || student?.class_id || "",
  //     }));
  //   } catch (err) {
  //     console.error("Failed to fetch student:", err);
  //     // keep student_id even if extra data fetch fails
  //   }
  // };

  const handleStudentChange = async (opt) => {
    const studentId = opt ? opt.value : null;

    if (!studentId) {
      setSelectedStudent(null);
      setFormData(prev => ({ ...prev, student_id: "", class_id: "" }));
      return;
    }

    setFormData(prev => ({ ...prev, student_id: studentId }));

    try {
      const res = await api.get(`/api/students/${studentId}`);
      const student = res.data?.student || res.data;

      // console.log("📋 Raw student fields:", Object.keys(student));
      // console.log("📋 class_id:", student.class_id);
      // console.log("📋 current_class_id:", student.current_class_id);

      const classId = student?.class_id || student?.current_class_id || "";

      const className = student?.class_name || student?.current_class_name || "No class assigned";

      setSelectedStudent({ ...student, class_name: className });
      setFormData(prev => ({
        ...prev,
        student_id: studentId,
        class_id: classId,
      }));
    } catch (err) {
      console.error("Failed to fetch student:", err);
    }
  };
  /* ---------- create fee ---------- */
  const handleCreateFee = async () => {
    // Log what we're about to send — helps debug
    // console.log("📤 formData at submit:", formData);

    const missing = [];
    if (!formData.student_id) missing.push("Student");
    if (!formData.semester_id) missing.push("Semester");
    if (!formData.total_due) missing.push("Total Due");

    if (missing.length > 0) {
      addToast(`Please fill in: ${missing.join(", ")}`, "warning");
      return;
    }

    setSubmitting(true);
    try {
      // Send raw UUID strings — do NOT convert semester_id/student_id to Number
      // The backend and PostgreSQL expect UUID strings
      await api.post("/api/fees/create", {
        student_id: formData.student_id,          // UUID string
        class_id: formData.class_id || null,    // UUID string or null
        semester_id: formData.semester_id,         // UUID string
        total_due: Number(formData.total_due),   // numeric
        due_date: formData.due_date || null,
        notes: formData.notes || null,
      });

      addToast("Fee record created successfully!", "success");
      closeCreateModal();
      await fetchData();
    } catch (err) {
      console.error("❌ Create fee error:", err.response?.data);
      addToast(err?.response?.data?.message || "Failed to create fee", "error");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- record payment ---------- */
  const handleRecordPayment = async () => {
    const amount = Number(paymentData.amount);
    if (!amount || amount <= 0) {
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
      addToast(err?.response?.data?.message || "Payment failed", "error");
    }
  };

  /* ---------- delete fee ---------- */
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

  /* ---------- export PDF ---------- */
  const exportToPDF = async () => {
    if (filteredFees.length === 0) { addToast("No data to export", "warning"); return; }
    try {
      addToast("Generating PDF...", "info");
      const { jsPDF } = await import("jspdf");
      const { default: autoTable } = await import("jspdf-autotable");
      const doc = new jsPDF("l", "mm", "a4");
      doc.setFontSize(20); doc.text("School Fees Report", 14, 20);
      doc.setFontSize(11); doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
      doc.setFontSize(10);
      doc.text(`Total Due: GHS ${stats.totalDue.toLocaleString()} | Total Paid: GHS ${stats.totalPaid.toLocaleString()} | Outstanding: GHS ${stats.outstanding.toLocaleString()}`, 14, 35);
      autoTable(doc, {
        startY: 42,
        head: [["#", "Student", "Class", "Semester", "Total Due", "Paid", "Balance", "Status"]],
        body: filteredFees.map((f, i) => [
          i + 1, f.student_name || "Unknown", f.class_name || "-", f.term || "-",
          `GHS ${Number(f.total_due || 0).toLocaleString()}`,
          `GHS ${Number(f.amount_paid || 0).toLocaleString()}`,
          `GHS ${Number(f.outstanding_balance || 0).toLocaleString()}`,
          (f.status || "pending").toUpperCase(),
        ]),
        styles: { fontSize: 9, cellPadding: 4 },
        headStyles: { fillColor: [30, 41, 59], textColor: 255, fontStyle: "bold" },
        alternateRowStyles: { fillColor: [248, 250, 252] },
      });
      doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
      addToast("PDF exported successfully!", "success");
    } catch (error) {
      console.error(error);
      addToast("Failed to export PDF", "error");
    }
  };

  if (user?.role !== "admin") {
    return <Page><CenterState>Unauthorized Access</CenterState></Page>;
  }

  /* ---------- react-select options ---------- */
  const studentOptions = students.map((s) => ({
    value: s.id,  // UUID string
    label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
  }));

  const selectStyles = {
    control: (base) => ({
      ...base, borderRadius: 12, borderColor: theme.border,
      background: theme.backgroundAlt, boxShadow: "none", fontSize: 13, minHeight: 44,
      "&:hover": { borderColor: theme.primary },
    }),
    menu: (base) => ({ ...base, zIndex: 9999, background: theme.surface, borderRadius: 12 }),
    option: (base, state) => ({ ...base, backgroundColor: state.isFocused ? theme.hoverBg : theme.surface, color: theme.text, fontSize: 13, cursor: "pointer" }),
    singleValue: (base) => ({ ...base, color: theme.text }),
    input: (base) => ({ ...base, color: theme.text }),
    placeholder: (base) => ({ ...base, color: theme.muted }),
  };

  return (
    <Page>
      <PageHeader>
        <h1><IconBox><FaMoneyBillWave size={20} /></IconBox>Fees Management</h1>
        <p>Track payments, balances and credits across all students</p>
      </PageHeader>

      {/* Stats */}
      <StatsGrid>
        <StatCard $color="#3b82f6"><div className="val">₵{stats.totalDue.toLocaleString()}</div><div className="lbl">Total Due</div></StatCard>
        <StatCard $color="#10b981"><div className="val">₵{stats.totalPaid.toLocaleString()}</div><div className="lbl">Total Paid</div></StatCard>
        <StatCard $color="#ef4444"><div className="val">₵{stats.outstanding.toLocaleString()}</div><div className="lbl">Outstanding</div></StatCard>
        <StatCard $color="#8b5cf6"><div className="val">₵{stats.credit.toLocaleString()}</div><div className="lbl">Credits</div></StatCard>
      </StatsGrid>

      {/* Controls */}
      <Controls>
        <SearchWrap>
          <FaSearch size={13} />
          <SearchInput placeholder="Search student…" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </SearchWrap>

        <StyledSelect value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
          <option value="">All Semesters</option>
          {semesters.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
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
                <ThSticky>Student</ThSticky>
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
                  <TdSticky><strong>{f.student_name}</strong></TdSticky>
                  <Td style={{ color: !f.class_name || f.class_name === "No Class Assigned" ? theme.muted : theme.text }}>
                    {f.class_name || "No Class Assigned"}
                  </Td>
                  <Td>{f.term || "—"}</Td>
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

      {/* ========== CREATE FEE MODAL ========== */}
      {showCreateModal && (
        <ModalBackdrop onClick={closeCreateModal}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Create New Fee Record</h3>

            {/* Student */}
            <FormGroup>
              <FieldLabel>Student *</FieldLabel>
              <SelectSearch
                options={studentOptions}
                value={studentOptions.find((o) => o.value === formData.student_id) || null}
                onChange={handleStudentChange}
                placeholder="Search student…"
                isClearable
                styles={selectStyles}
              />
            </FormGroup>

            {/* Auto-set class */}
            {selectedStudent && (
              <FormGroup>
                <FieldLabel>Current Class (Auto-set)</FieldLabel>
                <Input
                  value={selectedStudent.class_name || selectedStudent.current_class_name || "No class assigned"}
                  readOnly
                />
              </FormGroup>
            )}

            {/* Semester — value is UUID string */}
            <FormGroup>
              <FieldLabel>Semester *</FieldLabel>
              {/* <ModalSelect
                value={formData.semester_id}
                onChange={(e) => {
                  // e.target.value is the UUID string from option value={s.id}
                  setFormData(prev => ({ ...prev, semester_id: e.target.value }));
                }}
              >
                <option value="">Select semester…</option>
                {semesters.map((s) => (
                  // value={s.id} — this is a UUID string, keep it as-is
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </ModalSelect> */}

              <ModalSelect
                value={formData.semester_id}
                onChange={(e) => setFormData(prev => ({ ...prev, semester_id: e.target.value }))}
              >
                <option value="">Select semester…</option>
                {semesters.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </ModalSelect>

            </FormGroup>

            {/* Total Due */}
            <FormGroup>
              <FieldLabel>Total Due (₵) *</FieldLabel>
              <Input
                type="number" min="0"
                value={formData.total_due}
                onChange={(e) => setFormData(prev => ({ ...prev, total_due: e.target.value }))}
                placeholder="e.g. 500"
              />
            </FormGroup>


            <FormGroup>
              <FieldLabel>Due Date</FieldLabel>
              {/* <Input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
              /> */}

              {/* Due Date */}
              <Input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData(prev => ({ ...prev, due_date: e.target.value }))}
              />
            </FormGroup>

            {/* Notes */}
            <FormGroup>
              <FieldLabel>Notes (optional)</FieldLabel>
              {/* <Textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="e.g. Includes textbook fees"
              /> */}

              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="e.g. Includes textbook fees"
              />

            </FormGroup>

            <ModalActions>
              <Button onClick={closeCreateModal}>Cancel</Button>
              <Button $primary onClick={handleCreateFee} disabled={submitting}>
                {submitting ? "Saving…" : "Save Fee"}
              </Button>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}

      {/* ========== RECORD PAYMENT MODAL ========== */}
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
                type="number" min="1"
                value={paymentData.amount}
                onChange={(e) => setPaymentData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="Enter amount"
              />
            </FormGroup>

            <FormGroup>
              <FieldLabel>Notes (optional)</FieldLabel>
              <Textarea
                value={paymentData.metadata}
                onChange={(e) => setPaymentData(prev => ({ ...prev, metadata: e.target.value }))}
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

      {/* ========== DELETE MODAL ========== */}
      {showDeleteModal && feeToDelete && (
        <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Delete Fee Record?</h3>
            <p><strong>Student:</strong> {feeToDelete.student_name}</p>
            <p><strong>Semester:</strong> {feeToDelete.term}</p>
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