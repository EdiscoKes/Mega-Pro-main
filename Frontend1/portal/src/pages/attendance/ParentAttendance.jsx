import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import api from '../../api/api'; // Assuming this is your API client for making requests

const ParentAttendance = () => {
  const { studentId } = useParams(); // Assuming the route is something like /student/:studentId/attendance
  const [attendanceData, setAttendanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);





  useEffect(() => {
  if (!studentId || studentId === 'undefined') {
    setError('No student ID provided. Please select a student.');
    setLoading(false);
    return;
  }

  const fetchAttendance = async () => {
    try {
      const response = await api.get(`/api/attendance/student/${studentId}/history`);
      setAttendanceData(response.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.error || 
        'Failed to load attendance history'
      );
    } finally {
      setLoading(false);
    }
  };

  fetchAttendance();
}, [studentId]);

  if (loading) {
    return <LoadingContainer>Loading attendance history...</LoadingContainer>;
  }

  if (error) {
    return <ErrorContainer>{error}</ErrorContainer>;
  }

  if (!attendanceData || attendanceData.attendance.length === 0) {
    return <EmptyContainer>No attendance records found for {attendanceData?.student_name || 'this student'}.</EmptyContainer>;
  }

  return (
    <Container>
      <Title>{attendanceData.student_name}'s Attendance History</Title>
      <AttendanceTable>
        <thead>
          <tr>
            <TableHeader>Date</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader>Class</TableHeader>
            <TableHeader>Notes</TableHeader>
          </tr>
        </thead>
        <tbody>
          {attendanceData.attendance.map((record, index) => (
            <tr key={index}>
              <TableCell>{record.date}</TableCell>
              <TableCell>
                <StatusBadge status={record.status.toLowerCase()}>
                  {record.status}
                </StatusBadge>
              </TableCell>
              <TableCell>{record.class_name}</TableCell>
              <TableCell>{record.notes || '—'}</TableCell>
            </tr>
          ))}
        </tbody>
      </AttendanceTable>
    </Container>
  );
};

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
`;

const AttendanceTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;

  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  thead {
    background-color: #f2f2f2;
  }

  tbody tr:hover {
    background-color: #f5f5f5;
  }
`;

const TableHeader = styled.th`
  font-weight: bold;
  color: #555;
`;

const TableCell = styled.td`
  color: #333;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: white;
  background-color: ${({ status }) => {
    switch (status) {
      case 'present':
        return 'green';
      case 'absent':
        return 'red';
      case 'late':
        return 'orange';
      default:
        return 'gray';
    }
  }};
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #666;
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: red;
`;

const EmptyContainer = styled.div`
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #666;
`;

export default ParentAttendance;