


// src/pages/Admin/AdminDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import {
  FaUsers, FaChalkboardTeacher, FaUserTie, FaSyncAlt, FaEnvelope, FaExclamationTriangle,
} from "react-icons/fa";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

// Count-up animation
const countUp = (start, end, duration, setter) => {
  if (start === end) return setter(end);
  let startTime = null;
  const animate = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    setter(Math.floor(progress * (end - start) + start));
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
};

// Colors for stat cards
const STAT_COLORS = {
  students: { start: "#a78bfa", end: "#7c3aed" },
  teachers: { start: "#60a5fa", end: "#3b82f6" },
  parents: { start: "#34d399", end: "#059669" },
};

// Styled Components
const Page = styled.div`
  padding: 2rem;
  background: #f8fafc;
  min-height: 100vh;
  color: #1e293b;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  h1 { margin: 0; font-size: 2.5rem; font-weight: 700; }
  p { color: #64748b; margin: 0.5rem 0 0; }
`;

const Controls = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
`;

const RefreshBtn = styled.button`
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 500;
  &:hover { background: #2563eb; }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const SelectContainer = styled.div`
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Select = styled.select`
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 1rem;
  max-width: 200px;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 28px;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, ${p => p.bgStart} 0%, ${p => p.bgEnd} 100%);
  border-radius: 20px;
  padding: 1.8rem 2rem;
  color: white;
  position: relative;
  overflow: hidden;
  min-height: 160px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-6px);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(2px);
    z-index: 1;
  }
`;

const StatContent = styled.div`
  position: relative;
  z-index: 2;
`;

const StatNumber = styled.h3`
  font-size: 3.2rem;
  margin: 0;
  font-weight: 800;
  line-height: 1;
  color: white;
  text-shadow: 0 2px 8px rgba(0,0,0,0.4);
`;

const StatLabel = styled.p`
  font-size: 1.2rem;
  margin: 0.8rem 0 0;
  opacity: 0.95;
  font-weight: 500;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 1.8rem;
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
`;

const ChartCard = styled(Card)`
  h3 { margin-bottom: 1.2rem; }
`;

const CardTitle = styled.h3`
  margin: 0 0 1.2rem;
  font-size: 1.4rem;
  font-weight: 600;
  color: #1e293b;
`;

const ErrorMessage = styled.div`
  background: #fee2e2;
  color: #991b1b;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const AgendaCard = styled(Card)`
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
  color: #1e293b;
`;

const AgendaItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:last-child { border-bottom: none; }
`;

const AgendaTime = styled.span`
  font-weight: 700;
  color: #3b82f6;
  margin-right: 1rem;
  min-width: 60px;
  display: inline-block;
`;

const MessagesCard = styled(Card)`
  background: #f0fdfa;
  margin-top: 24px;
`;

const MessageItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  &:last-child { border-bottom: none; }
  strong { color: #0f766e; }
`;

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    stats: { students: 0, teachers: 0, parents: 0, pendingFees: 0, overdueFees: 0 },
    charts: { monthlyAttendanceTrend: [] },
  });
  const [animatedStats, setAnimatedStats] = useState(dashboardData.stats);
  const [selectedMonth, setSelectedMonth] = useState("all");

  const CACHE_KEY = "admin_dashboard_cache";

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        setDashboardData(parsed);
        animateStats(parsed.stats);
      }

      const res = await api.get("/api/dashboard/admin-summary");
      const data = res.data;
      setDashboardData(data);
      animateStats(data.stats);
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const animateStats = (stats) => {
    Object.keys(stats).forEach(key => {
      countUp(0, stats[key], 1800, v => {
        setAnimatedStats(prev => ({ ...prev, [key]: v }));
      });
    });
  };

  // Safe access to monthly trend data
  const monthlyTrend = dashboardData.charts?.monthlyAttendanceTrend || [];

  // Available months (always include "all")
  const availableMonths = ["all", ...new Set(monthlyTrend.map(item => item.month))];

  // Filtered data based on selected month
  const filteredMonthlyData = selectedMonth === "all"
    ? monthlyTrend
    : monthlyTrend.filter(item => item.month === selectedMonth);

  return (
    <Page>
      <Header>
        <div>
          <h1>Welcome back, {user?.first_name || "Admin"}!</h1>
          <p>School overview • {new Date().toDateString()}</p>
        </div>
        <Controls>
          <RefreshBtn onClick={fetchDashboardData} disabled={loading}>
            <FaSyncAlt /> {loading ? "Refreshing..." : "Refresh"}
          </RefreshBtn>
        </Controls>
      </Header>

      {error && (
        <ErrorMessage>
          <FaExclamationTriangle /> {error}
        </ErrorMessage>
      )}

      <MainGrid>
        {/* Left Column */}
        <div>
          {/* Top Stats */}
          <DashboardGrid>
            <StatCard bgStart={STAT_COLORS.students.start} bgEnd={STAT_COLORS.students.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.students.toLocaleString()}</StatNumber>
                <StatLabel>Students</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart={STAT_COLORS.teachers.start} bgEnd={STAT_COLORS.teachers.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.teachers.toLocaleString()}</StatNumber>
                <StatLabel>Teachers</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart={STAT_COLORS.parents.start} bgEnd={STAT_COLORS.parents.end}>
              <StatContent>
                <StatNumber>{loading ? "—" : animatedStats.parents.toLocaleString()}</StatNumber>
                <StatLabel>Parents</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard bgStart="#ef4444" bgEnd="#b91c1c">
              <StatContent>
                <StatNumber>
                  ₵{loading ? "—" : animatedStats.pendingFees.toLocaleString()}
                </StatNumber>
                <StatLabel>Pending Fees</StatLabel>
                {animatedStats.overdueFees > 0 && (
                  <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                    ({animatedStats.overdueFees} overdue)
                  </span>
                )}
              </StatContent>
            </StatCard>
          </DashboardGrid>

          {/* Monthly Attendance Trend */}
          {/* <ChartCard>
            <CardTitle>Monthly Attendance Rate Trend</CardTitle>
            <SelectContainer>
              <label htmlFor="month-select">Select Month:</label>
              <Select
                id="month-select"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                {availableMonths.map(month => (
                  <option key={month} value={month}>
                    {month === "all" ? "All Months" : month}
                  </option>
                ))}
              </Select>
            </SelectContainer>
            {loading ? (
              <p>Loading...</p>
            ) : filteredMonthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={filteredMonthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} name="Attendance Rate" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No attendance data available yet. Record attendance to see trends.</p>
            )}
          </ChartCard> */}
          {/* <ChartCard>
  <CardTitle>Monthly Attendance Rate Trend</CardTitle>
  <SelectContainer>
    <label htmlFor="month-select">Select Month:</label>
    <Select
      id="month-select"
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
    >
      {availableMonths.map(month => (
        <option key={month} value={month}>
          {month === "all" ? "All Months" : month}
        </option>
      ))}
    </Select>
  </SelectContainer>
  {loading ? (
    <p>Loading...</p>
  ) : filteredMonthlyData.length > 0 ? (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={filteredMonthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis domain={[0, 100]} label={{ value: '%', angle: -90, position: 'insideLeft' }} />
        <Tooltip formatter={(value) => `${value}%`} />
        <Line 
          type="monotone" 
          dataKey="rate" 
          stroke="#3b82f6" 
          strokeWidth={3} 
          name="Attendance Rate (Present + Late)" 
          dot={{ r: 4 }} 
        />
        <Line 
          type="monotone" 
          dataKey="absent_rate" 
          stroke="#ef4444" 
          strokeWidth={3} 
          name="Absent Rate" 
          dot={{ r: 4 }} 
        />
      </LineChart>
    </ResponsiveContainer>
  ) : (
    <p>No attendance data available yet. Record attendance to see trends.</p>
  )}
</ChartCard> */}



<ChartCard>
  <CardTitle>Monthly Attendance Rate Trend</CardTitle>

  <SelectContainer>
    <label htmlFor="month-select">Select Month:</label>
    <Select
      id="month-select"
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
    >
      {availableMonths.map((month) => (
        <option key={month} value={month}>
          {month === "all" ? "All Months" : month}
        </option>
      ))}
    </Select>
  </SelectContainer>

  {loading ? (
    <p>Loading...</p>
  ) : filteredMonthlyData.length > 0 ? (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={filteredMonthlyData.map((item) => ({
          ...item,
          rate: Number(item.rate),          // ✅ convert to number
          absent_rate: Number(item.absent_rate), // ✅ convert to number
        }))}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis
          domain={[0, 100]}
          label={{ value: "%", angle: -90, position: "insideLeft" }}
        />
        <Tooltip formatter={(value) => `${value}%`} />

        <Line
          type="monotone"
          dataKey="rate"
          stroke="#3b82f6"
          strokeWidth={3}
          name="Attendance Rate (Present + Late)"
          dot={{ r: 4 }}
        />

        <Line
          type="monotone"
          dataKey="absent_rate"
          stroke="#ef4444"
          strokeWidth={3}
          name="Absent Rate"
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  ) : (
    <p>No attendance data available yet. Record attendance to see trends.</p>
  )}
</ChartCard>
        </div>

        {/* Right Column */}
        <div>
          <AgendaCard>
            <CardTitle>Today's Agenda</CardTitle>
            <div style={{ fontWeight: 600, marginBottom: '1rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
            <AgendaItem><AgendaTime>08:00</AgendaTime> Morning Assembly</AgendaItem>
            <AgendaItem><AgendaTime>09:00</AgendaTime> Homeroom</AgendaItem>
            <AgendaItem><AgendaTime>10:00</AgendaTime> Mathematics (All Grades)</AgendaItem>
            <AgendaItem><AgendaTime>12:00</AgendaTime> Lunch Break</AgendaItem>
            <AgendaItem><AgendaTime>14:00</AgendaTime> Science Lab (Grades 6-8)</AgendaItem>
          </AgendaCard>

          <MessagesCard>
            <CardTitle>Recent Messages</CardTitle>
            <MessageItem>
              <strong>Dr. Lila Ramirez</strong> · 9:15 AM<br />
              Parent-Teacher meeting scheduled for tomorrow
            </MessageItem>
            <MessageItem>
              <strong>Finance Office</strong> · Yesterday<br />
              New fee payment of ₵45,000 received
            </MessageItem>
          </MessagesCard>
        </div>
      </MainGrid>
    </Page>
  );
};

export default AdminDashboard;