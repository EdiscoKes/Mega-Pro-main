import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import api from '../../api/api'; // your axios/fetch wrapper

// Icons (using react-icons)
import { 
  FaMoneyBillWave, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaHistory, 
  FaArrowLeft,
  FaUserGraduate,
  FaCalendarAlt
} from 'react-icons/fa';

const ParentFees = () => {
  const { studentId } = useParams();
  const [fees, setFees] = useState([]);
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const formatDate = (dateString) => {

  if (!dateString) return "—";

  const date = new Date(dateString);

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  ).replace(
    /(\d{4})$/,
    ", $1"
  );
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Get student basic info (name, class, etc.)
        // const studentRes = await api.get(`api/students/${studentId}`); // adjust endpoint if needed
        // Change this line:
      const studentRes = await api.get(`/api/parents/parent/student/${studentId}/profile`);
// instead of /students/${studentId}
        setStudentInfo(studentRes.data);

        // 2. Get fees for this student
        const feesRes = await api.get(`/api/fees/parent/${studentId}/fees`); // or use getStudentFees endpoint
        setFees(feesRes.data.fees || feesRes.data || []);
      } catch (err) {
        console.error("Fees fetch error:", err); 
        setError("Could not load fee information. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchData();
    }
  }, [studentId]);

  // Calculate overall summary
  const totalDue = fees.reduce((sum, f) => sum + Number(f.total_due || 0), 0);
  const totalPaid = fees.reduce((sum, f) => sum + Number(f.amount_paid || 0), 0);
  const totalOutstanding = totalDue - totalPaid;
  const hasOverpayment = fees.some(f => Number(f.amount_paid || 0) > Number(f.total_due || 0));

  if (loading) {
    return (
      <LoadingContainer>
        <div className="spinner"></div>
        <p>Loading fee details...</p>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <ErrorContainer>
        <FaExclamationTriangle size={48} color="#e74c3c" />
        <h2>Oops!</h2>
        <p>{error}</p>
        <Link to="/parent/dashboard">← Back to Dashboard</Link>
      </ErrorContainer>
    );
  }



  return (
    <Container>
      {/* Header */}
      <Header>
        <div className="back">
          <Link to="/parent/dashboard" className="back-link">
            <FaArrowLeft /> Back to Dashboard
          </Link>
        </div>
        <h1>Fees Overview</h1>
      </Header>

      {/* Student Info Card */}
      {studentInfo && (
        <StudentCard>
          <div className="avatar">
            <FaUserGraduate size={42} />
          </div>
          <div className="info">
            <h2>{studentInfo.first_name} {studentInfo.last_name}</h2>
            <p className="details">
              <FaCalendarAlt /> Term Overview • {studentInfo.class_name || studentInfo.class || 'Class not assigned'}
            </p>
            <p className="admission">Student Code: {studentInfo.admission_no || '—'}</p>
          </div>
        </StudentCard>
      )}

      {/* Summary Cards */}
      <SummaryGrid>
        <SummaryCard color="#2ecc71">
          <div className="icon"><FaMoneyBillWave /></div>
          <div className="content">
            <h3>Total Due</h3>
            <p className="amount">GHS {totalDue.toFixed(2)}</p>
          </div>
        </SummaryCard>

        <SummaryCard color="#3498db">
          <div className="icon"><FaCheckCircle /></div>
          <div className="content">
            <h3>Total Paid</h3>
            <p className="amount">GHS {totalPaid.toFixed(2)}</p>
          </div>
        </SummaryCard>

        <SummaryCard color={totalOutstanding > 0 ? "#e74c3c" : "#27ae60"}>
          <div className="icon">
            {totalOutstanding > 0 ? <FaExclamationTriangle /> : <FaCheckCircle />}
          </div>
          <div className="content">
            <h3>Outstanding</h3>
            <p className="amount">
              {totalOutstanding > 0 
                ? `GHS ${totalOutstanding.toFixed(2)}` 
                : hasOverpayment ? "Overpaid" : "Fully Paid"}
            </p>
          </div>
        </SummaryCard>
      </SummaryGrid>

      {/* Fees Table */}
      <FeesSection>
        <h2>Term-wise Fee Details</h2>

        {fees.length === 0 ? (
          <EmptyState>
            <FaMoneyBillWave size={60} color="#bdc3c7" />
            <h3>No fee records found</h3>
            <p>Fees for this term have not been posted yet.</p>
          </EmptyState>
        ) : (
          <TableContainer>
            <table>
              {/* <thead>
                <tr>
                  <th>Term</th>
                  <th>Total Due</th>
                  <th>Paid</th>
                  
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                </tr>
              </thead> */}


              <thead>
  <tr>
    <th>Term</th>
    <th>Total Due</th>
    <th>Paid</th>
    <th>Balance</th>
    <th>Due Date</th>
    <th>Notes</th>
    <th>Status</th>
    <th>Last Updated</th>
  </tr>
</thead>
              {/* <tbody>
                {fees.map((fee) => {
                  const balance = Number(fee.total_due) - Number(fee.amount_paid);
                  const statusColor = 
                    fee.status === 'paid' ? '#2ecc71' :
                    fee.status === 'partial' ? '#f39c12' : '#e74c3c';

                  return (
                    <tr key={fee.id}>
                      <td>{fee.term}</td>
                      <td>GHS {Number(fee.total_due).toFixed(2)}</td>
                      <td>GHS {Number(fee.amount_paid).toFixed(2)}</td>
                      <td style={{ 
                        color: balance > 0 ? '#e74c3c' : balance < 0 ? '#27ae60' : '#2ecc71',
                        fontWeight: 'bold'
                      }}>
                        {balance > 0 
                          ? `GHS ${balance.toFixed(2)}` 
                          : balance < 0 
                            ? `Credit GHS ${Math.abs(balance).toFixed(2)}` 
                            : 'Cleared'}
                      </td>
                      <td>
                        <StatusBadge status={fee.status}>
                          {fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                        </StatusBadge>
                      </td>
                      <td>{new Date(fee.last_updated).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody> */}



              <tbody>
  {fees.map((fee) => {
    const balance =
      Number(fee.total_due) -
      Number(fee.amount_paid);

    return (
      <tr key={fee.id}>
        <td>{fee.term}</td>

        <td>
          GHS {Number(fee.total_due).toFixed(2)}
        </td>

        <td>
          GHS {Number(fee.amount_paid).toFixed(2)}
        </td>

        <td
          style={{
            color:
              balance > 0
                ? "#e74c3c"
                : balance < 0
                ? "#27ae60"
                : "#2ecc71",

            fontWeight: "bold",
          }}
        >
          {balance > 0
            ? `GHS ${balance.toFixed(2)}`
            : balance < 0
            ? `Credit GHS ${Math.abs(balance).toFixed(2)}`
            : "Cleared"}
        </td>

        <td>
          {formatDate(fee.due_date)}
        </td>

        <td
          style={{
            maxWidth: "220px",
            whiteSpace: "normal",
            wordBreak: "break-word",
            color: "#475569",
            fontSize: "0.95rem",
          }}
        >
          {fee.notes  || "—"}
        </td>

        <td>
          <StatusBadge status={fee.status}>
            {fee.status.charAt(0).toUpperCase() +
              fee.status.slice(1)}
          </StatusBadge>
        </td>

        <td>
          {formatDate(fee.last_updated)}
        </td>
      </tr>
    );
  })}
</tbody>

            </table>
          </TableContainer>
        )}
      </FeesSection>

      {/* Quick Actions */}
      <Actions>
        <button className="primary">Make Payment</button>
        <button className="outline">Download Receipt</button>
        <button className="outline">Contact Finance</button>
      </Actions>
    </Container>
  );
};

// ────────────────────────────────────────────────
// Styled Components
// ────────────────────────────────────────────────

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px;
`;

const Header = styled.div`
  margin-bottom: 32px;

  h1 {
    font-size: 28px;
    margin: 8px 0 0 0;
    color: #2c3e50;
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #3498db;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: #2980b9;
    }
  }
`;

const StudentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  align-items: center;
  gap: 20px;

  .avatar {
    width: 80px;
    height: 80px;
    background: #ecf0f1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #7f8c8d;
  }

  .info h2 {
    margin: 0 0 6px 0;
    font-size: 22px;
  }

  .details {
    margin: 0;
    color: #7f8c8d;
    font-size: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .admission {
    margin: 4px 0 0 0;
    color: #95a5a6;
    font-size: 14px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const SummaryCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  display: flex;
  align-items: center;
  gap: 20px;
  border-left: 6px solid ${({ color }) => color};

  .icon {
    font-size: 42px;
    color: ${({ color }) => color};
    opacity: 0.9;
  }

  .content h3 {
    margin: 0 0 4px 0;
    font-size: 15px;
    color: #7f8c8d;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .amount {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
  }
`;

const FeesSection = styled.section`
  background: white;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);

  h2 {
    margin-top: 0;
    color: #2c3e50;
  }
`;

// const TableContainer = styled.div`
//   overflow-x: auto;

//   table {
//     width: 100%;
//     border-collapse: collapse;

//     th, td {
//       padding: 14px 12px;
//       text-align: left;
//       border-bottom: 1px solid #eee;
//     }

//     th {
//       background: #f8f9fa;
//       font-weight: 600;
//       color: #34495e;
//       text-transform: uppercase;
//       font-size: 13px;
//       letter-spacing: 0.5px;
//     }

//     tr:hover {
//       background: #f9fbfc;
//     }
//   }
// `;


const TableContainer = styled.div`
  overflow-x: auto;

  table {
    width: 100%;
    min-width: 1000px;
    border-collapse: collapse;

    th,
    td {
      padding: 14px 12px;
      text-align: left;
      border-bottom: 1px solid #eee;
      vertical-align: top;
    }

    th {
      background: #f8f9fa;
      font-weight: 600;
      color: #34495e;
      text-transform: uppercase;
      font-size: 13px;
      letter-spacing: 0.5px;
      white-space: nowrap;
    }

    tr:hover {
      background: #f9fbfc;
    }
  }
`;

const StatusBadge = styled.span`
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  background: ${({ status }) => 
    status === 'paid' ? '#e8f5e9' :
    status === 'partial' ? '#fff3e0' : '#ffebee'};
  color: ${({ status }) => 
    status === 'paid' ? '#27ae60' :
    status === 'partial' ? '#f39c12' : '#e74c3c'};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #95a5a6;

  svg {
    margin-bottom: 16px;
    opacity: 0.6;
  }

  h3 {
    margin: 12px 0 8px;
    font-size: 20px;
  }

  p {
    margin: 0;
  }
`;

const Actions = styled.div`
  margin-top: 32px;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;

  button {
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &.primary {
      background: #3498db;
      color: white;
      border: none;

      &:hover {
        background: #2980b9;
      }
    }

    &.outline {
      background: transparent;
      border: 2px solid #bdc3c7;
      color: #34495e;

      &:hover {
        border-color: #3498db;
        color: #3498db;
      }
    }
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  color: #7f8c8d;

  .spinner {
    width: 48px;
    height: 48px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: #e74c3c;

  h2 {
    margin: 16px 0 8px;
  }

  a {
    margin-top: 24px;
    display: inline-block;
    color: #3498db;
    text-decoration: none;
    font-weight: 500;
  }
`;

export default ParentFees;