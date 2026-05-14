// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import styled from 'styled-components';
// import api from '../../api/api'; // Assuming this is your API client for making requests

// const ParentAttendance = () => {
//   const { studentId } = useParams(); // Assuming the route is something like /student/:studentId/attendance
//   const [attendanceData, setAttendanceData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);





//   useEffect(() => {
//   if (!studentId || studentId === 'undefined') {
//     setError('No student ID provided. Please select a student.');
//     setLoading(false);
//     return;
//   }

//   const fetchAttendance = async () => {
//     try {
//       const response = await api.get(`/api/attendance/student/${studentId}/history`);
//       setAttendanceData(response.data);
//     } catch (err) {
//       console.error(err);
//       setError(
//         err.response?.data?.error || 
//         'Failed to load attendance history'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchAttendance();
// }, [studentId]);

//   if (loading) {
//     return <LoadingContainer>Loading attendance history...</LoadingContainer>;
//   }

//   if (error) {
//     return <ErrorContainer>{error}</ErrorContainer>;
//   }

//   if (!attendanceData || attendanceData.attendance.length === 0) {
//     return <EmptyContainer>No attendance records found for {attendanceData?.student_name || 'this student'}.</EmptyContainer>;
//   }

//   return (
//     <Container>
//       <Title>{attendanceData.student_name}'s Attendance History</Title>
//       <AttendanceTable>
//         <thead>
//           <tr>
//             <TableHeader>Date</TableHeader>
//             <TableHeader>Status</TableHeader>
//             <TableHeader>Class</TableHeader>
//             <TableHeader>Notes</TableHeader>
//           </tr>
//         </thead>
//         <tbody>
//           {attendanceData.attendance.map((record, index) => (
//             <tr key={index}>
//               <TableCell>{record.date}</TableCell>
//               <TableCell>
//                 <StatusBadge status={record.status.toLowerCase()}>
//                   {record.status}
//                 </StatusBadge>
//               </TableCell>
//               <TableCell>{record.class_name}</TableCell>
//               <TableCell>{record.notes || '—'}</TableCell>
//             </tr>
//           ))}
//         </tbody>
//       </AttendanceTable>
//     </Container>
//   );
// };

// const Container = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 20px;
//   background-color: #f9f9f9;
//   border-radius: 8px;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
// `;

// const Title = styled.h1`
//   font-size: 24px;
//   margin-bottom: 20px;
//   color: #333;
//   text-align: center;
// `;

// const AttendanceTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   margin-top: 20px;

//   th, td {
//     padding: 12px;
//     text-align: left;
//     border-bottom: 1px solid #ddd;
//   }

//   thead {
//     background-color: #f2f2f2;
//   }

//   tbody tr:hover {
//     background-color: #f5f5f5;
//   }
// `;

// const TableHeader = styled.th`
//   font-weight: bold;
//   color: #555;
// `;

// const TableCell = styled.td`
//   color: #333;
// `;

// const StatusBadge = styled.span`
//   padding: 4px 8px;
//   border-radius: 4px;
//   font-size: 12px;
//   color: white;
//   background-color: ${({ status }) => {
//     switch (status) {
//       case 'present':
//         return 'green';
//       case 'absent':
//         return 'red';
//       case 'late':
//         return 'orange';
//       default:
//         return 'gray';
//     }
//   }};
// `;

// const LoadingContainer = styled.div`
//   text-align: center;
//   padding: 20px;
//   font-size: 18px;
//   color: #666;
// `;

// const ErrorContainer = styled.div`
//   text-align: center;
//   padding: 20px;
//   font-size: 18px;
//   color: red;
// `;

// const EmptyContainer = styled.div`
//   text-align: center;
//   padding: 20px;
//   font-size: 18px;
//   color: #666;
// `;

// export default ParentAttendance;





import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";

import {
  CalendarDays,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";

import api from "../../api/api";

const ParentAttendance = () => {
  const { studentId } = useParams();

  const [attendanceData, setAttendanceData] = useState(null);

  const [history, setHistory] = useState([]);

  const [semesters, setSemesters] = useState([]);

  const [selectedSemester, setSelectedSemester] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  /* =========================================
      FETCH SEMESTERS
  ========================================= */

  useEffect(() => {
    const fetchSemesters = async () => {
      try {
        const res = await api.get(
          "/grade-page/semesters"
        );

        setSemesters(res.data || []);

        // Auto-select first semester
        if (res.data?.length > 0) {
          setSelectedSemester(
            res.data[0].id
          );
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchSemesters();
  }, []);

  /* =========================================
      FETCH ATTENDANCE
      ONLY FOR SELECTED SEMESTER
  ========================================= */

  useEffect(() => {
    if (
      !studentId ||
      studentId === "undefined" ||
      !selectedSemester
    ) {
      return;
    }

    const fetchAttendance = async () => {
      try {
        setLoading(true);

        const response = await api.get(
          `/api/attendance/student/${studentId}/history`,
          {
            params: {
              semesterId: selectedSemester,
            },
          }
        );

        setAttendanceData(response.data);

        // Backend already filters semester
        setHistory(
          response.data.attendance || []
        );

      } catch (err) {

        console.error(err);

        setError(
          err.response?.data?.error ||
            "Failed to load attendance history"
        );

      } finally {

        setLoading(false);
      }
    };

    fetchAttendance();

  }, [studentId, selectedSemester]);





  /* =========================================
      STATUS ICON
  ========================================= */

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "present":
        return <CheckCircle2 size={16} />;

      case "absent":
        return <XCircle size={16} />;

      case "late":
        return <Clock size={16} />;

      case "excused":
        return <UserCheck size={16} />;

      default:
        return null;
    }
  };



  ///////////////////////////////////////////////////////////////////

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

  /* =========================================
      STATS
  ========================================= */

  const stats = {
    total: history.length,

    present: history.filter(
      (x) =>
        x.status?.toLowerCase() ===
        "present"
    ).length,

    absent: history.filter(
      (x) =>
        x.status?.toLowerCase() ===
        "absent"
    ).length,

    late: history.filter(
      (x) =>
        x.status?.toLowerCase() ===
        "late"
    ).length,

    excused: history.filter(
      (x) =>
        x.status?.toLowerCase() ===
        "excused"
    ).length,
  };

  /* =========================================
      LOADING
  ========================================= */

  if (loading) {
    return (
      <LoadingContainer>
        <Loader2
          size={45}
          className="spin"
        />

        <p>
          Loading attendance history...
        </p>
      </LoadingContainer>
    );
  }

  /* =========================================
      ERROR
  ========================================= */

  if (error) {
    return (
      <ErrorContainer>
        <AlertCircle size={45} />
        <p>{error}</p>
      </ErrorContainer>
    );
  }

  return (
    <Container>

      <Title>
        {attendanceData?.student_name}
        's Attendance History
      </Title>

      {/* =====================================
          SEMESTER SELECTOR
      ====================================== */}

      <FilterCard>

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

          {semesters.map((semester) => (
            <option
              key={semester.id}
              value={semester.id}
            >
              {semester.name}
            </option>
          ))}

        </Select>

      </FilterCard>

      {/* =====================================
          STATS
      ====================================== */}

      <StatsGrid>

        <StatCard>
          <StatValue>
            {stats.total}
          </StatValue>

          <StatLabel>
            Total
          </StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#10b981">
            {stats.present}
          </StatValue>

          <StatLabel>
            Present
          </StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#ef4444">
            {stats.absent}
          </StatValue>

          <StatLabel>
            Absent
          </StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#f59e0b">
            {stats.late}
          </StatValue>

          <StatLabel>
            Late
          </StatLabel>
        </StatCard>

        <StatCard>
          <StatValue color="#3b82f6">
            {stats.excused}
          </StatValue>

          <StatLabel>
            Excused
          </StatLabel>
        </StatCard>

      </StatsGrid>

      {/* =====================================
          TABLE
      ====================================== */}

      {history.length === 0 ? (

        <EmptyContainer>
          No attendance records found
          for this semester.
        </EmptyContainer>

      ) : (

        <TableWrapper>

          <AttendanceTable>

            <thead>

              <tr>

                <TableHeader>
                  Date
                </TableHeader>

                <TableHeader>
                  Status
                </TableHeader>

                <TableHeader>
                  Class
                </TableHeader>

                <TableHeader>
                  Notes
                </TableHeader>

              </tr>

            </thead>

            <tbody>

              {history.map(
                (record, index) => (

                  <tr key={index}>

                    <TableCell>

                      <CellFlex>

                        <CalendarDays
                          size={16}
                        />

                       {formatDate(record.date)}

                      </CellFlex>

                    </TableCell>

                    <TableCell>

                      <StatusBadge
                        status={record.status?.toLowerCase()}
                      >

                        {getStatusIcon(
                          record.status
                        )}

                        {record.status}

                      </StatusBadge>

                    </TableCell>

                    <TableCell>

                      <CellFlex>

                        <BookOpen
                          size={16}
                        />

                        {record.class_name}

                      </CellFlex>

                    </TableCell>

                    <TableCell>
                      {record.notes || "—"}
                    </TableCell>

                  </tr>
                )
              )}

            </tbody>

          </AttendanceTable>

        </TableWrapper>
      )}

    </Container>
  );
};

/* =========================================================
   STYLES
========================================================= */

const Container = styled.div`
  max-width: 1200px;

  margin: 0 auto;

  padding: 2rem;

  background: white;

  border-radius: 1.5rem;

  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
`;

const Title = styled.h1`
  font-size: 2rem;

  text-align: center;

  margin-bottom: 2rem;

  color: #111827;
`;

const FilterCard = styled.div`
  margin-bottom: 2rem;
`;

const Label = styled.label`
  display: block;

  margin-bottom: 0.7rem;

  font-weight: 600;

  color: #374151;
`;

const Select = styled.select`
  width: 100%;

  padding: 1rem;

  border-radius: 1rem;

  border: 1px solid #d1d5db;

  outline: none;

  font-size: 1rem;
`;

const StatsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(
    auto-fit,
    minmax(150px,1fr)
  );

  gap: 1rem;

  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: #f9fafb;

  padding: 1.5rem;

  border-radius: 1rem;

  text-align: center;
`;

const StatValue = styled.h2`
  font-size: 2rem;

  margin: 0;

  color: ${({ color }) =>
    color || "#111827"};
`;

const StatLabel = styled.p`
  margin-top: 0.5rem;

  color: #6b7280;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
`;

const AttendanceTable = styled.table`
  width: 100%;

  border-collapse: collapse;

  overflow: hidden;

  border-radius: 1rem;

  thead {
    background: #f3f4f6;
  }

  tbody tr:hover {
    background: #f9fafb;
  }
`;

const TableHeader = styled.th`
  padding: 1rem;

  text-align: left;

  color: #374151;
`;

const TableCell = styled.td`
  padding: 1rem;

  border-top: 1px solid #e5e7eb;
`;

const CellFlex = styled.div`
  display: flex;

  align-items: center;

  gap: 0.5rem;
`;

const StatusBadge = styled.span`
  display: inline-flex;

  align-items: center;

  gap: 0.4rem;

  padding: 0.45rem 0.9rem;

  border-radius: 999px;

  font-size: 0.85rem;

  font-weight: 600;

  color: white;

  background: ${({ status }) => {
    switch (status) {
      case "present":
        return "#10b981";

      case "absent":
        return "#ef4444";

      case "late":
        return "#f59e0b";

      case "excused":
        return "#3b82f6";

      default:
        return "#6b7280";
    }
  }};
`;

const LoadingContainer = styled.div`
  min-height: 50vh;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  gap: 1rem;

  font-size: 1.1rem;

  .spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const ErrorContainer = styled.div`
  min-height: 50vh;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  gap: 1rem;

  color: #ef4444;

  font-size: 1.1rem;
`;

const EmptyContainer = styled.div`
  padding: 3rem;

  text-align: center;

  color: #6b7280;

  font-size: 1.1rem;
`;

export default ParentAttendance;