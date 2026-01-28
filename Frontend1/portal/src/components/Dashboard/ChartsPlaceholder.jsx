import React from 'react';
import styled from 'styled-components';

const ChartPlaceholderBox = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.secondary};
  padding: 20px;
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.boxShadow};
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
`;

const ChartsPlaceholder = ({ title }) => {
  return (
    <ChartPlaceholderBox>
      <p>Chart Placeholder: {title}</p>
    </ChartPlaceholderBox>
  );
};

export default ChartsPlaceholder;