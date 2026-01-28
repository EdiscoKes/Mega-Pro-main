import React from 'react';
import styled from 'styled-components';
import { FaGraduationCap } from 'react-icons/fa'; // Example Icon

const Card = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.text};
  padding: 20px;
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.boxShadow};
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: transform 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const Content = styled.div`
  h3 {
    margin: 0 0 5px 0;
    font-size: 1.5em;
    color: ${({ theme }) => theme.primary};
  }
  p {
    margin: 0;
    color: ${({ theme }) => theme.secondary};
    font-size: 0.9em;
  }
`;

const IconWrapper = styled.div`
  background: ${({ iconColor }) => iconColor}30; // Light opacity
  color: ${({ iconColor }) => iconColor};
  padding: 10px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatCard = ({ title, value, icon: Icon, iconColor = '#007BFF' }) => {
  return (
    <Card>
      <Content>
        <p>{title}</p>
        <h3>{value}</h3>
      </Content>
      <IconWrapper iconColor={iconColor}>
        <Icon size={30} />
      </IconWrapper>
    </Card>
  );
};

export default StatCard;