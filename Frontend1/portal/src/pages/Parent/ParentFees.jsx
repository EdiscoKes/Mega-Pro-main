// import React, { useEffect, useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import styled from 'styled-components';
// import api from '../../api/api'; // your axios/fetch wrapper

// // Icons (using react-icons)
// import { 
//   FaMoneyBillWave, 
//   FaCheckCircle, 
//   FaExclamationTriangle, 
//   FaHistory, 
//   FaArrowLeft,
//   FaUserGraduate,
//   FaCalendarAlt
// } from 'react-icons/fa';

// const ParentFees = () => {
//   const { studentId } = useParams();
//   const [fees, setFees] = useState([]);
//   const [studentInfo, setStudentInfo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);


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

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         // 1. Get student basic info (name, class, etc.)
//         // const studentRes = await api.get(`api/students/${studentId}`); // adjust endpoint if needed
//         // Change this line:
//       const studentRes = await api.get(`/api/parents/parent/student/${studentId}/profile`);
// // instead of /students/${studentId}
//         setStudentInfo(studentRes.data);

//         // 2. Get fees for this student
//         const feesRes = await api.get(`/api/fees/parent/${studentId}/fees`); // or use getStudentFees endpoint
//         setFees(feesRes.data.fees || feesRes.data || []);
//       } catch (err) {
//         console.error("Fees fetch error:", err); 
//         setError("Could not load fee information. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (studentId) {
//       fetchData();
//     }
//   }, [studentId]);

//   // Calculate overall summary
//   const totalDue = fees.reduce((sum, f) => sum + Number(f.total_due || 0), 0);
//   const totalPaid = fees.reduce((sum, f) => sum + Number(f.amount_paid || 0), 0);
//   const totalOutstanding = totalDue - totalPaid;
//   const hasOverpayment = fees.some(f => Number(f.amount_paid || 0) > Number(f.total_due || 0));

//   if (loading) {
//     return (
//       <LoadingContainer>
//         <div className="spinner"></div>
//         <p>Loading fee details...</p>
//       </LoadingContainer>
//     );
//   }

//   if (error) {
//     return (
//       <ErrorContainer>
//         <FaExclamationTriangle size={48} color="#e74c3c" />
//         <h2>Oops!</h2>
//         <p>{error}</p>
//         <Link to="/parent/dashboard">← Back to Dashboard</Link>
//       </ErrorContainer>
//     );
//   }



//   return (
//     <Container>
//       {/* Header */}
//       <Header>
//         <div className="back">
//           <Link to="/parent/dashboard" className="back-link">
//             <FaArrowLeft /> Back to Dashboard
//           </Link>
//         </div>
//         <h1>Fees Overview</h1>
//       </Header>

//       {/* Student Info Card */}
//       {studentInfo && (
//         <StudentCard>
//           <div className="avatar">
//             <FaUserGraduate size={42} />
//           </div>
//           <div className="info">
//             <h2>{studentInfo.first_name} {studentInfo.last_name}</h2>
//             <p className="details">
//               <FaCalendarAlt /> Term Overview • {studentInfo.class_name || studentInfo.class || 'Class not assigned'}
//             </p>
//             <p className="admission">Student Code: {studentInfo.admission_no || '—'}</p>
//           </div>
//         </StudentCard>
//       )}

//       {/* Summary Cards */}
//       <SummaryGrid>
//         <SummaryCard color="#2ecc71">
//           <div className="icon"><FaMoneyBillWave /></div>
//           <div className="content">
//             <h3>Total Due</h3>
//             <p className="amount">GHS {totalDue.toFixed(2)}</p>
//           </div>
//         </SummaryCard>

//         <SummaryCard color="#3498db">
//           <div className="icon"><FaCheckCircle /></div>
//           <div className="content">
//             <h3>Total Paid</h3>
//             <p className="amount">GHS {totalPaid.toFixed(2)}</p>
//           </div>
//         </SummaryCard>

//         <SummaryCard color={totalOutstanding > 0 ? "#e74c3c" : "#27ae60"}>
//           <div className="icon">
//             {totalOutstanding > 0 ? <FaExclamationTriangle /> : <FaCheckCircle />}
//           </div>
//           <div className="content">
//             <h3>Outstanding</h3>
//             <p className="amount">
//               {totalOutstanding > 0 
//                 ? `GHS ${totalOutstanding.toFixed(2)}` 
//                 : hasOverpayment ? "Overpaid" : "Fully Paid"}
//             </p>
//           </div>
//         </SummaryCard>
//       </SummaryGrid>

//       {/* Fees Table */}
//       <FeesSection>
//         <h2>Term-wise Fee Details</h2>

//         {fees.length === 0 ? (
//           <EmptyState>
//             <FaMoneyBillWave size={60} color="#bdc3c7" />
//             <h3>No fee records found</h3>
//             <p>Fees for this term have not been posted yet.</p>
//           </EmptyState>
//         ) : (
//           <TableContainer>
//             <table>
              

//               <thead>
//   <tr>
//     <th>Term</th>
//     <th>Total Due</th>
//     <th>Paid</th>
//     <th>Balance</th>
//     <th>Due Date</th>
//     <th>Notes</th>
//     <th>Status</th>
//     <th>Last Updated</th>
//   </tr>
// </thead>
              



//               <tbody>
//   {fees.map((fee) => {
//     const balance =
//       Number(fee.total_due) -
//       Number(fee.amount_paid);

//     return (
//       <tr key={fee.id}>
//         <td>{fee.term}</td>

//         <td>
//           GHS {Number(fee.total_due).toFixed(2)}
//         </td>

//         <td>
//           GHS {Number(fee.amount_paid).toFixed(2)}
//         </td>

//         <td
//           style={{
//             color:
//               balance > 0
//                 ? "#e74c3c"
//                 : balance < 0
//                 ? "#27ae60"
//                 : "#2ecc71",

//             fontWeight: "bold",
//           }}
//         >
//           {balance > 0
//             ? `GHS ${balance.toFixed(2)}`
//             : balance < 0
//             ? `Credit GHS ${Math.abs(balance).toFixed(2)}`
//             : "Cleared"}
//         </td>

//         <td>
//           {formatDate(fee.due_date)}
//         </td>

//         <td
//           style={{
//             maxWidth: "220px",
//             whiteSpace: "normal",
//             wordBreak: "break-word",
//             color: "#475569",
//             fontSize: "0.95rem",
//           }}
//         >
//           {fee.notes  || "—"}
//         </td>

//         <td>
//           <StatusBadge status={fee.status}>
//             {fee.status.charAt(0).toUpperCase() +
//               fee.status.slice(1)}
//           </StatusBadge>
//         </td>

//         <td>
//           {formatDate(fee.last_updated)}
//         </td>
//       </tr>
//     );
//   })}
// </tbody>

//             </table>
//           </TableContainer>
//         )}
//       </FeesSection>

//       {/* Quick Actions */}
//       <Actions>
//         <button className="primary">Make Payment</button>
//         <button className="outline">Download Receipt</button>
//         <button className="outline">Contact Finance</button>
//       </Actions>
//     </Container>
//   );
// };

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const Container = styled.div`
//   max-width: 1100px;
//   margin: 0 auto;
//   padding: 24px 16px;
// `;

// const Header = styled.div`
//   margin-bottom: 32px;

//   h1 {
//     font-size: 28px;
//     margin: 8px 0 0 0;
//     color: #2c3e50;
//   }

//   .back-link {
//     display: inline-flex;
//     align-items: center;
//     gap: 8px;
//     color: #3498db;
//     text-decoration: none;
//     font-weight: 500;
//     transition: color 0.2s;

//     &:hover {
//       color: #2980b9;
//     }
//   }
// `;

// const StudentCard = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 24px;
//   margin-bottom: 32px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
//   display: flex;
//   align-items: center;
//   gap: 20px;

//   .avatar {
//     width: 80px;
//     height: 80px;
//     background: #ecf0f1;
//     border-radius: 50%;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     color: #7f8c8d;
//   }

//   .info h2 {
//     margin: 0 0 6px 0;
//     font-size: 22px;
//   }

//   .details {
//     margin: 0;
//     color: #7f8c8d;
//     font-size: 15px;
//     display: flex;
//     align-items: center;
//     gap: 8px;
//   }

//   .admission {
//     margin: 4px 0 0 0;
//     color: #95a5a6;
//     font-size: 14px;
//   }

//   @media (max-width: 768px) {
//     flex-direction: column;
//     text-align: center;
//   }
// `;

// const SummaryGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//   gap: 20px;
//   margin-bottom: 40px;
// `;

// const SummaryCard = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 24px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.06);
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   border-left: 6px solid ${({ color }) => color};

//   .icon {
//     font-size: 42px;
//     color: ${({ color }) => color};
//     opacity: 0.9;
//   }

//   .content h3 {
//     margin: 0 0 4px 0;
//     font-size: 15px;
//     color: #7f8c8d;
//     text-transform: uppercase;
//     letter-spacing: 0.5px;
//   }

//   .amount {
//     margin: 0;
//     font-size: 28px;
//     font-weight: 700;
//     color: #2c3e50;
//   }
// `;

// const FeesSection = styled.section`
//   background: white;
//   border-radius: 12px;
//   padding: 28px;
//   box-shadow: 0 4px 20px rgba(0,0,0,0.06);

//   h2 {
//     margin-top: 0;
//     color: #2c3e50;
//   }
// `;

// // const TableContainer = styled.div`
// //   overflow-x: auto;

// //   table {
// //     width: 100%;
// //     border-collapse: collapse;

// //     th, td {
// //       padding: 14px 12px;
// //       text-align: left;
// //       border-bottom: 1px solid #eee;
// //     }

// //     th {
// //       background: #f8f9fa;
// //       font-weight: 600;
// //       color: #34495e;
// //       text-transform: uppercase;
// //       font-size: 13px;
// //       letter-spacing: 0.5px;
// //     }

// //     tr:hover {
// //       background: #f9fbfc;
// //     }
// //   }
// // `;


// const TableContainer = styled.div`
//   overflow-x: auto;

//   table {
//     width: 100%;
//     min-width: 1000px;
//     border-collapse: collapse;

//     th,
//     td {
//       padding: 14px 12px;
//       text-align: left;
//       border-bottom: 1px solid #eee;
//       vertical-align: top;
//     }

//     th {
//       background: #f8f9fa;
//       font-weight: 600;
//       color: #34495e;
//       text-transform: uppercase;
//       font-size: 13px;
//       letter-spacing: 0.5px;
//       white-space: nowrap;
//     }

//     tr:hover {
//       background: #f9fbfc;
//     }
//   }
// `;

// const StatusBadge = styled.span`
//   padding: 6px 12px;
//   border-radius: 20px;
//   font-size: 13px;
//   font-weight: 500;
//   background: ${({ status }) => 
//     status === 'paid' ? '#e8f5e9' :
//     status === 'partial' ? '#fff3e0' : '#ffebee'};
//   color: ${({ status }) => 
//     status === 'paid' ? '#27ae60' :
//     status === 'partial' ? '#f39c12' : '#e74c3c'};
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: #95a5a6;

//   svg {
//     margin-bottom: 16px;
//     opacity: 0.6;
//   }

//   h3 {
//     margin: 12px 0 8px;
//     font-size: 20px;
//   }

//   p {
//     margin: 0;
//   }
// `;

// const Actions = styled.div`
//   margin-top: 32px;
//   display: flex;
//   gap: 16px;
//   flex-wrap: wrap;

//   button {
//     padding: 12px 24px;
//     border-radius: 8px;
//     font-size: 15px;
//     font-weight: 500;
//     cursor: pointer;
//     transition: all 0.2s;

//     &.primary {
//       background: #3498db;
//       color: white;
//       border: none;

//       &:hover {
//         background: #2980b9;
//       }
//     }

//     &.outline {
//       background: transparent;
//       border: 2px solid #bdc3c7;
//       color: #34495e;

//       &:hover {
//         border-color: #3498db;
//         color: #3498db;
//       }
//     }
//   }
// `;

// const LoadingContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   min-height: 60vh;
//   color: #7f8c8d;

//   .spinner {
//     width: 48px;
//     height: 48px;
//     border: 5px solid #f3f3f3;
//     border-top: 5px solid #3498db;
//     border-radius: 50%;
//     animation: spin 1s linear infinite;
//     margin-bottom: 16px;
//   }

//   @keyframes spin {
//     0% { transform: rotate(0deg); }
//     100% { transform: rotate(360deg); }
//   }
// `;

// const ErrorContainer = styled.div`
//   text-align: center;
//   padding: 80px 20px;
//   color: #e74c3c;

//   h2 {
//     margin: 16px 0 8px;
//   }

//   a {
//     margin-top: 24px;
//     display: inline-block;
//     color: #3498db;
//     text-decoration: none;
//     font-weight: 500;
//   }
// `;

// export default ParentFees;





import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import api from '../../api/api';
import {
  FaMoneyBillWave,
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowLeft,
  FaUserGraduate,
  FaCalendarAlt,
  FaDownload,
  FaPhone,
} from 'react-icons/fa';
import { useToast } from '../../components/Global/Toast';

/* ══════════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};

  &:hover {
    background: ${({ theme }) => theme.backgroundAlt};
    transform: translateY(-1px);
  }
`;

const PageTitle = styled.h1`
  flex: 1;
  margin: 0;
  font-size: clamp(1.3rem, 4vw, 1.9rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 12px;
  transition: color 0.35s;

  @media (max-width: 600px) {
    flex: 1 1 100%;
    order: 1;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  margin-bottom: 20px;

  @media (max-width: 480px) {
    padding: 16px;
    border-radius: 16px;
  }
`;

const StudentCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 580px) {
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }
`;

const Avatar = styled.div`
  width: 76px;
  height: 76px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.8rem;
  flex-shrink: 0;
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);

  @media (max-width: 480px) { width: 62px; height: 62px; font-size: 1.4rem; }
`;

const StudentInfo = styled.div`
  flex: 1;

  h2 {
    margin: 0 0 6px;
    font-size: 1.3rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.muted};
    font-size: 13px;
    font-family: 'Sora', sans-serif;
    margin-bottom: 4px;
    flex-wrap: wrap;
    transition: color 0.35s;

    @media (max-width: 580px) { justify-content: center; }
  }

  .admission {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    transition: color 0.35s;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 20px;

  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 10px; }
`;

const SummaryCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-left: 4px solid ${({ accent }) => accent};
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;

  .icon {
    font-size: 2rem;
    color: ${({ accent }) => accent};
    flex-shrink: 0;
  }

  .label {
    font-size: 11px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 4px;
    transition: color 0.35s;
  }

  .amount {
    font-size: 1.5rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;

    @media (max-width: 480px) { font-size: 1.3rem; }
  }
`;

const SectionCard = styled(Card)`
  padding: 0;
  overflow: hidden;
`;

const SectionHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;

  h2 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 9px;
    transition: color 0.35s;
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  min-width: 820px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 13px 16px;
  text-align: left;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;
  transition: background 0.35s, color 0.35s, border-color 0.35s;
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.2s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;

const Td = styled.td`
  padding: 14px 16px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  vertical-align: middle;
  transition: color 0.35s;
`;

const TermBadge = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  transition: background 0.35s, color 0.35s;
`;

const BalanceCell = styled.span`
  font-weight: 800;
  font-size: 13.5px;
  color: ${({ positive }) => positive ? '#ef4444' : '#10b981'};
`;

const NoteCell = styled.span`
  font-size: 12.5px;
  color: ${({ theme }) => theme.muted};
  max-width: 200px;
  display: block;
  word-break: break-word;
  line-height: 1.5;
  transition: color 0.35s;
`;

const StatusBadge = styled.span`
  padding: 5px 13px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ status }) =>
    status === 'paid' ? '#10b98122' :
    status === 'partial' ? '#f59e0b22' : '#ef444422'};
  color: ${({ status }) =>
    status === 'paid' ? '#10b981' :
    status === 'partial' ? '#f59e0b' : '#ef4444'};
  border: 1px solid ${({ status }) =>
    status === 'paid' ? '#10b98144' :
    status === 'partial' ? '#f59e0b44' : '#ef444444'};
`;

const ActionsRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 20px;

  @media (max-width: 480px) { flex-direction: column; gap: 10px; }
`;

const ActionBtn = styled.button`
  padding: 12px 22px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;

  &.primary {
    border: none;
    background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
    color: ${({ theme }) => theme.primaryText};
    box-shadow: 0 4px 14px rgba(0,0,0,0.15);

    &:hover { opacity: 0.88; transform: translateY(-1px); }
  }

  &.outline {
    border: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};

    &:hover {
      background: ${({ theme }) => theme.backgroundAlt};
      transform: translateY(-1px);
    }
  }

  @media (max-width: 480px) { justify-content: center; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 56px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { opacity: 0.2; margin-bottom: 14px; }
  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 16px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 15px;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;

  @keyframes spin { to { transform: rotate(360deg); } }
`;

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 16px;
  color: #ef4444;
  font-family: 'Sora', sans-serif;
  text-align: center;
  padding: 20px;

  p { font-size: 15px; margin: 0; }
`;

/* ══════════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════════ */

const ParentFees = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [fees, setFees] = useState([]);
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'long', year: 'numeric',
    });
  };

  useEffect(() => {
    if (!studentId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [studentRes, feesRes] = await Promise.all([
          api.get(`/api/parents/parent/student/${studentId}/profile`),
          api.get(`/api/fees/parent/${studentId}/fees`),
        ]);

        setStudentInfo(studentRes.data);
        setFees(feesRes.data.fees || feesRes.data || []);
      } catch (err) {
        const msg = 'Could not load fee information. Please try again.';
        setError(msg);
        addToast(msg, 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [studentId]);

  const totalDue = fees.reduce((sum, f) => sum + Number(f.total_due || 0), 0);
  const totalPaid = fees.reduce((sum, f) => sum + Number(f.amount_paid || 0), 0);
  const totalOutstanding = totalDue - totalPaid;
  const hasOverpayment = fees.some((f) => Number(f.amount_paid || 0) > Number(f.total_due || 0));

  const handleMakePayment = () => addToast('Payment portal coming soon', 'info');
  const handleDownloadReceipt = () => addToast('Receipt download coming soon', 'info');
  const handleContactFinance = () => addToast('Contact form coming soon', 'info');

  if (loading) {
    return (
      <Page>
        <LoadingContainer>
          <Spinner />
          Loading fee details…
        </LoadingContainer>
      </Page>
    );
  }

  if (error) {
    return (
      <Page>
        <ErrorContainer>
          <FaExclamationTriangle size={48} />
          <p>{error}</p>
          <ActionBtn className="outline" onClick={() => navigate('/parent/dashboard')}>
            <FaArrowLeft size={13} /> Back to Dashboard
          </ActionBtn>
        </ErrorContainer>
      </Page>
    );
  }

  return (
    <Page>
      <TopBar>
        <BackButton onClick={() => navigate('/parent/dashboard')}>
          <FaArrowLeft size={13} /> Back
        </BackButton>
        <PageTitle>
          <FaMoneyBillWave size={22} color={theme.primary} />
          Fees Overview
        </PageTitle>
      </TopBar>

      {/* Student Info */}
      {studentInfo && (
        <StudentCard>
          <Avatar>
            <FaUserGraduate size={28} />
          </Avatar>
          <StudentInfo>
            <h2>{studentInfo.first_name} {studentInfo.last_name}</h2>
            <div className="meta">
              <FaCalendarAlt size={11} />
              Term Overview
              <span>•</span>
              {studentInfo.class_name || studentInfo.class || 'Class not assigned'}
            </div>
            <div className="admission">
              Student Code: {studentInfo.admission_no || '—'}
            </div>
          </StudentInfo>
        </StudentCard>
      )}

      {/* Summary */}
      <SummaryGrid>
        <SummaryCard accent="#10b981">
          <div className="icon"><FaMoneyBillWave /></div>
          <div>
            <div className="label">Total Due</div>
            <div className="amount">GHS {totalDue.toFixed(2)}</div>
          </div>
        </SummaryCard>

        <SummaryCard accent="#3b82f6">
          <div className="icon"><FaCheckCircle /></div>
          <div>
            <div className="label">Total Paid</div>
            <div className="amount">GHS {totalPaid.toFixed(2)}</div>
          </div>
        </SummaryCard>

        <SummaryCard accent={totalOutstanding > 0 ? '#ef4444' : '#10b981'}>
          <div className="icon">
            {totalOutstanding > 0 ? <FaExclamationTriangle /> : <FaCheckCircle />}
          </div>
          <div>
            <div className="label">Outstanding</div>
            <div className="amount">
              {totalOutstanding > 0
                ? `GHS ${totalOutstanding.toFixed(2)}`
                : hasOverpayment ? 'Overpaid' : 'Fully Paid'}
            </div>
          </div>
        </SummaryCard>
      </SummaryGrid>

      {/* Table */}
      <SectionCard>
        <SectionHeader>
          <h2>
            <FaCalendarAlt size={15} color={theme.primary} />
            Term-wise Fee Details
          </h2>
        </SectionHeader>

        {fees.length === 0 ? (
          <EmptyState>
            <FaMoneyBillWave size={40} />
            <p>No fee records found</p>
            <small>Fees for this term have not been posted yet</small>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <Th>Term</Th>
                  <Th>Total Due</Th>
                  <Th>Paid</Th>
                  <Th>Balance</Th>
                  <Th>Due Date</Th>
                  <Th>Notes</Th>
                  <Th>Status</Th>
                  <Th>Last Updated</Th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee) => {
                  const balance = Number(fee.total_due) - Number(fee.amount_paid);
                  return (
                    <Tr key={fee.id}>
                      <Td><TermBadge>{fee.term}</TermBadge></Td>
                      <Td>GHS {Number(fee.total_due).toFixed(2)}</Td>
                      <Td>GHS {Number(fee.amount_paid).toFixed(2)}</Td>
                      <Td>
                        <BalanceCell positive={balance > 0}>
                          {balance > 0
                            ? `GHS ${balance.toFixed(2)}`
                            : balance < 0
                            ? `Credit GHS ${Math.abs(balance).toFixed(2)}`
                            : 'Cleared'}
                        </BalanceCell>
                      </Td>
                      <Td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12.5px' }}>
                        {formatDate(fee.due_date)}
                      </Td>
                      <Td><NoteCell>{fee.notes || '—'}</NoteCell></Td>
                      <Td>
                        <StatusBadge status={fee.status}>
                          {fee.status?.charAt(0).toUpperCase() + fee.status?.slice(1)}
                        </StatusBadge>
                      </Td>
                      <Td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12.5px' }}>
                        {formatDate(fee.last_updated)}
                      </Td>
                    </Tr>
                  );
                })}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </SectionCard>

      {/* Actions */}
      <ActionsRow>
        <ActionBtn className="primary" onClick={handleMakePayment}>
          <FaMoneyBillWave size={13} /> Make Payment
        </ActionBtn>
        <ActionBtn className="outline" onClick={handleDownloadReceipt}>
          <FaDownload size={13} /> Download Receipt
        </ActionBtn>
        <ActionBtn className="outline" onClick={handleContactFinance}>
          <FaPhone size={13} /> Contact Finance
        </ActionBtn>
      </ActionsRow>
    </Page>
  );
};

export default ParentFees;