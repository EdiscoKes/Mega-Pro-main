// src/components/students/StudentCard.jsx
import React from "react";
import styled from "styled-components";
import { FaUserGraduate, FaTrash, FaPen, FaEye } from "react-icons/fa";

export default function StudentCard({ student, onEdit, onView, onDelete, disabled }) {
  return (
    <Card>
      <Top>
        <Avatar>
          <FaUserGraduate size={28} />
        </Avatar>
        <Name>
          {student.first_name} {student.last_name}
        </Name>
      </Top>

      <Meta>Admission: <strong>{student.admission_no}</strong></Meta>
      <Meta>Gender: {student.gender}</Meta>
      <Meta>DOB: {student.dob}</Meta>

      <Actions>
        <Btn onClick={onView} title="View"><FaEye /> View</Btn>
        <Btn onClick={onEdit} primary title="Edit"><FaPen /> Edit</Btn>
        <Btn onClick={onDelete} danger disabled={disabled} title="Delete"><FaTrash /> Delete</Btn>
      </Actions>
    </Card>
  );
}

/* Styled */
const Card = styled.div`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  padding: 16px;
  border-radius: 12px;
  box-shadow: ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Top = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const Avatar = styled.div`
  width: 56px;
  height: 56px;
  background: ${({ theme }) => theme.accent}22;
  color: ${({ theme }) => theme.accent};
  border-radius: 50%;
  display: grid;
  place-items: center;
`;

const Name = styled.h3`
  font-size: 18px;
  margin: 0;
`;

const Meta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
`;

const Actions = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`;

const Btn = styled.button`
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 7px 10px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: ${({ primary, danger, theme }) =>
    primary ? theme.accent : danger ? "#ef4444" : theme.card};
  color: ${({ primary }) => (primary ? "#fff" : undefined)};
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
