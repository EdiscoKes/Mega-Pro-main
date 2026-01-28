import React from 'react';
import styled from 'styled-components';
import { FaCalendarCheck, FaMoneyBillWave, FaBullseye, FaChild } from 'react-icons/fa';
import StatCard from '../../components/Dashboard/StatCard';
import ChartsPlaceholder from '../../components/Dashboard/ChartsPlaceholder';

// --- Styled Components ---

const DashboardContainer = styled.div`
  /* Ensures padding and overall look is consistent */
`;

const HeaderSection = styled.div`
  margin-bottom: 30px;
  h1 {
    display: flex;
    align-items: center;
    gap: 10px;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const ChartSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const NotificationCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  padding: 20px;
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.boxShadow};
  border-left: 5px solid ${({ theme }) => theme.primary};
`;

// --- Component ---

const ParentDashboard = () => {
  // Mock Parent Data - In a real app, this would be fetched based on the logged-in user's child ID(s)
  const childName = "Alex Johnson (Grade 8)";
  
  const stats = [
    { title: 'Weekly Attendance Rate', value: '98%', icon: FaCalendarCheck, color: '#28A745' },
    { title: 'Outstanding Fee Balance', value: '$250', icon: FaMoneyBillWave, color: '#DC3545' },
    { title: 'Recent Test Score', value: 'B+', icon: FaBullseye, color: '#FFC107' },
    { title: 'Upcoming Events', value: 'PTA Meeting (Fri)', icon: FaChild, color: '#007BFF' },
  ];
  
  return (
    <DashboardContainer>
      <HeaderSection>
        <h1>Welcome, Parent! 👋</h1>
        <h2>Monitoring: **{childName}**</h2>
      </HeaderSection>
      
      {/* 1. Key Statistics Cards */}
      <DashboardGrid>
        {stats.map((stat, index) => (
          <StatCard 
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            iconColor={stat.color}
          />
        ))}
      </DashboardGrid>
      
      <hr />

      {/* 2. Notifications & Quick Status */}
      <h2>Important Updates</h2>
      <NotificationCard>
        <p><strong>Official Alert:</strong> Grade 8 Mid-Term Exams will be held next week. Please check the timetable in the notifications section.</p>
        <p style={{ marginTop: '10px', fontSize: '0.85em', color: '#6c757d' }}>Posted by Admin on Oct 25, 2025</p>
      </NotificationCard>
      
      <hr />

      {/* 3. Academic & Trend Charts (Visual Summary) */}
      <h2>Child's Performance Trends</h2>
      <ChartSection>
        <ChartsPlaceholder title="Weekly Attendance Trends" />
        <ChartsPlaceholder title="Academic Performance Progress (Last 3 Terms)" />
      </ChartSection>
      
      {/* 4. Homework & Project Results Summary (New Feature) */}
      <hr />
      <h2>Recent Grades Summary</h2>
      <p>This section provides a summary of the child's results for homework, classwork, and projects, allowing parents to see the overall semester performance and final grade.</p>
      
      <NotificationCard style={{ borderLeft: '5px solid #00BFFF' }}>
        <strong>Current Semester Grade: A-</strong> (Updated: October 30)
        <p style={{ margin: '10px 0 0' }}>**Homework Average:** 92% | **Project Average:** 85%</p>
      </NotificationCard>

    </DashboardContainer>
  );
};

export default ParentDashboard;