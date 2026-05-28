

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  ArrowLeft,
  Loader2,
  CalendarDays,
  BookOpen,
  Download,
} from "lucide-react";

import styled, { keyframes } from "styled-components";

import api from "../../api/api.js";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* =========================================================
   ANIMATIONS
========================================================= */

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

/* =========================================================
   COMPONENT
========================================================= */

const StudentHistory = () => {

  const { studentId } = useParams();

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);

  const [studentName, setStudentName] =
    useState("Student");

  const [loading, setLoading] =
    useState(true);

  const [exporting, setExporting] =
    useState(false);

  const [error, setError] =
    useState(null);

  const [semesters, setSemesters] =
    useState([]);

  const [selectedSemester, setSelectedSemester] =
    useState("");

  /* =========================================================
     LOAD SEMESTERS
  ========================================================= */

  useEffect(() => {

    const fetchSemesters = async () => {

      try {

        const res = await api.get(
          "/grade-page/semesters"
        );

        setSemesters(res.data);

        if (res.data.length > 0) {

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

  /* =========================================================
     FETCH HISTORY
  ========================================================= */

  useEffect(() => {

    if (!selectedSemester) return;

    const fetchHistory = async () => {

      try {

        setLoading(true);

        const res = await api.get(
          `/api/attendance/student/${studentId}/history`,
          {
            params: {
              semesterId: selectedSemester
            }
          }
        );

        setHistory(
          res.data.attendance || []
        );

        setStudentName(
          res.data.student_name || "Student"
        );

      } catch (err) {

        console.error(err);

        setError(
          "Failed to load attendance history"
        );

      } finally {

        setLoading(false);
      }
    };

    fetchHistory();

  }, [studentId, selectedSemester]);

  /* =========================================================
     EXPORT PDF
  ========================================================= */

  const exportToPDF = () => {

    if (history.length === 0) {

      alert("No attendance records");

      return;
    }

    setExporting(true);

    try {

      const doc = new jsPDF();

      const semesterName =
        semesters.find(
          (s) => s.id === selectedSemester
        )?.name || "Semester";

      doc.setFontSize(20);

      doc.text(
        "Attendance History Report",
        14,
        20
      );

      doc.setFontSize(13);

      doc.text(
        `Student: ${studentName}`,
        14,
        32
      );

      doc.text(
        `Semester: ${semesterName}`,
        14,
        42
      );

      doc.text(
        `Generated: ${new Date().toLocaleDateString()}`,
        14,
        52
      );

      const rows = history.map((record) => [

        record.date,

        record.status,

        record.class_name,

        record.notes || "-"
      ]);

      autoTable(doc, {

        head: [[
          "Date",
          "Status",
          "Class",
          "Notes"
        ]],

        body: rows,

        startY: 65,

        theme: "grid",

        headStyles: {
          fillColor: [79, 70, 229]
        }
      });

      doc.save(
        `${studentName}_${semesterName}_attendance.pdf`
      );

    } catch (err) {

      console.error(err);

    } finally {

      setExporting(false);
    }
  };

  /* =========================================================
     STATUS ICON
  ========================================================= */

  const getStatusIcon = (status) => {

    switch (status?.toLowerCase()) {

      case "present":
        return <CheckCircle2 size={18} />;

      case "absent":
        return <XCircle size={18} />;

      case "late":
        return <Clock size={18} />;

      default:
        return <UserCheck size={18} />;
    }
  };

  /* =========================================================
     STATS
  ========================================================= */

  const stats = {

    total: history.length,

    present: history.filter(
      (x) =>
        x.status?.toLowerCase() === "present"
    ).length,

    absent: history.filter(
      (x) =>
        x.status?.toLowerCase() === "absent"
    ).length,

    late: history.filter(
      (x) =>
        x.status?.toLowerCase() === "late"
    ).length,
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {

    return (

      <PageContainer>

        <Center>

          <Loader2
            size={60}
            className="animate-spin"
          />

        </Center>

      </PageContainer>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error) {

    return (

      <PageContainer>

        <Center>
          {error}
        </Center>

      </PageContainer>
    );
  }

  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <PageContainer>

      <HeaderSection>

        <BackButton
          onClick={() => navigate(-1)}
        >

          <ArrowLeft size={20} />

          Back

        </BackButton>

        <div>

          <SemesterSelect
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

          </SemesterSelect>

        </div>

        <ExportButton
          onClick={exportToPDF}
          disabled={exporting}
        >

          {exporting ? (

            <>
              <Loader2
                size={18}
                className="animate-spin"
              />
              Exporting...
            </>

          ) : (

            <>
              <Download size={18} />
              Export PDF
            </>
          )}

        </ExportButton>

      </HeaderSection>

      <Header>

        <Title>
          Attendance Histor
        </Title>

        <Subtitle>
          {studentName}
        </Subtitle>

      </Header>

      {/* STATS */}

      <StatsCard>

        <StatItem>
          <StatValue>
            {stats.total}
          </StatValue>
          <StatLabel>Total</StatLabel>
        </StatItem>

        <StatItem>
          <StatValue
            style={{ color: "#34d399" }}
          >
            {stats.present}
          </StatValue>

          <StatLabel>
            Present
          </StatLabel>

        </StatItem>

        <StatItem>
          <StatValue
            style={{ color: "#f87171" }}
          >
            {stats.absent}
          </StatValue>

          <StatLabel>
            Absent
          </StatLabel>

        </StatItem>

        <StatItem>
          <StatValue
            style={{ color: "#fbbf24" }}
          >
            {stats.late}
          </StatValue>

          <StatLabel>
            Late
          </StatLabel>

        </StatItem>

      </StatsCard>

      <HistoryContainer>

        {history.length === 0 ? (

          <NoData>
            No attendance records found
          </NoData>

        ) : (

          <Table>

            <Thead>

              <tr>

                <Th>Date</Th>

                <Th>Status</Th>

                <Th>Class</Th>

                <Th>Semester</Th>

                <Th>Notes</Th>


              </tr>

            </Thead>

            <tbody>

              {history.map((record, index) => (

                <Tr
                  key={index}
                  index={index}
                >

                  <Td>

                    <RowFlex>
                      <CalendarDays size={16} />
                      {record.date}
                    </RowFlex>

                  </Td>

                  <Td>

                    <StatusBadge
                      status={record.status?.toLowerCase()}
                    >

                      {getStatusIcon(
                        record.status
                      )}

                      {record.status}

                    </StatusBadge>

                  </Td>

                  <Td>

                    <RowFlex>
                      <BookOpen size={16} />
                      {record.class_name}
                    </RowFlex>

                  </Td>

                  <Td>
                    {record.semester_name}
                  </Td>

                  <Td>
                    {record.notes || "-"}
                  </Td>

                </Tr>

              ))}

            </tbody>

          </Table>
        )}

      </HistoryContainer>

    </PageContainer>
  );
};

export default StudentHistory;

/* =========================================================
   STYLES
========================================================= */

const PageContainer = styled.div`
  min-height: 100vh;

  padding: 2rem;

  background: linear-gradient(
    135deg,
    #667eea,
    #764ba2,
    #c84e92
  );

  color: white;
`;

const HeaderSection = styled.div`
  display: flex;

  justify-content: space-between;

  align-items: center;

  gap: 1rem;

  flex-wrap: wrap;

  margin-bottom: 2rem;
`;

const Header = styled.div`
  text-align: center;

  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
`;

const Subtitle = styled.p`
  opacity: 0.9;
`;

const BackButton = styled.button`
  border: none;

  padding: 0.8rem 1.5rem;

  border-radius: 999px;

  background: rgba(255,255,255,0.2);

  color: white;

  display: flex;

  align-items: center;

  gap: 0.5rem;

  cursor: pointer;
`;

const ExportButton = styled.button`
  border: none;

  padding: 0.8rem 1.5rem;

  border-radius: 999px;

  background: #22c55e;

  color: white;

  display: flex;

  align-items: center;

  gap: 0.5rem;

  cursor: pointer;
`;

const SemesterSelect = styled.select`
  padding: 0.8rem 1rem;

  border-radius: 12px;

  border: none;

  outline: none;
`;

const StatsCard = styled.div`
  display: grid;

  grid-template-columns:
    repeat(auto-fit, minmax(150px, 1fr));

  gap: 1rem;

  margin-bottom: 2rem;
`;

const StatItem = styled.div`
  background: rgba(255,255,255,0.15);

  padding: 1.5rem;

  border-radius: 20px;

  text-align: center;
`;

const StatValue = styled.div`
  font-size: 2rem;

  font-weight: bold;
`;

const StatLabel = styled.div`
  opacity: 0.9;
`;

const HistoryContainer = styled.div`
  background: rgba(255,255,255,0.12);

  border-radius: 20px;

  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;

  border-collapse: collapse;
`;

const Thead = styled.thead`
  background: rgba(255,255,255,0.15);
`;

const Th = styled.th`
  padding: 1rem;

  text-align: left;
`;

const Td = styled.td`
  padding: 1rem;
`;

const Tr = styled.tr`
  &:hover {
    background: rgba(255,255,255,0.08);
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;

  align-items: center;

  gap: 0.5rem;

  padding: 0.5rem 1rem;

  border-radius: 999px;

  animation: ${pulse} 2s infinite;

  ${({ status }) => {

    switch (status) {

      case "present":
        return `
          background:#10b981;
        `;

      case "absent":
        return `
          background:#ef4444;
        `;

      case "late":
        return `
          background:#f59e0b;
        `;

      default:
        return `
          background:#6b7280;
        `;
    }
  }}
`;

const NoData = styled.div`
  text-align: center;

  padding: 4rem;
`;

const RowFlex = styled.div`
  display: flex;

  align-items: center;

  gap: 0.5rem;
`;

const Center = styled.div`
  display: flex;

  align-items: center;

  justify-content: center;

  min-height: 80vh;
`;