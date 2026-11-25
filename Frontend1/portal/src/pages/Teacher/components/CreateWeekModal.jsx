// src/pages/Teacher/components/CreateWeekModal.jsx
import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { FaTimes, FaCalendarWeek, FaPlus } from 'react-icons/fa';
import api from '../../../api/api';
import { useToast } from '../../../components/Global/Toast';

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS (reuse pattern from CreateMonthModal)
══════════════════════════════════════════════════════ */
const Overlay = styled.div`
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px; padding: 32px;
  width: 100%; max-width: 440px;
  box-shadow: 0 24px 60px rgba(0,0,0,0.18);
  animation: slideUp 0.22s ease;
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px;
`;

const ModalTitle = styled.h2`
  margin: 0; font-size: 1.1rem; font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: flex; align-items: center; gap: 9px;
`;

const CloseBtn = styled.button`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px; padding: 7px;
  cursor: pointer; display: flex; align-items: center;
  color: ${({ theme }) => theme.muted};
  transition: all 0.2s;
  &:hover { color: ${({ theme }) => theme.text}; background: ${({ theme }) => theme.border}; }
`;

const Field = styled.div`
  margin-bottom: 18px;
`;

const Label = styled.label`
  display: block; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted}; margin-bottom: 7px;
`;

const Select = styled.select`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px; font-family: 'Sora', sans-serif;
  outline: none; box-sizing: border-box; cursor: pointer;
  transition: border-color 0.2s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
  option { background: ${({ theme }) => theme.surface}; }
`;

const Input = styled.input`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px; font-family: 'Sora', sans-serif;
  outline: none; box-sizing: border-box;
  transition: border-color 0.2s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const Hint = styled.p`
  margin: 5px 0 0; font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
`;

const SubmitBtn = styled.button`
  width: 100%; padding: 13px; border-radius: 14px; border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
  color: #fff; font-size: 14px; font-weight: 700;
  font-family: 'Sora', sans-serif; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  margin-top: 6px;
  box-shadow: 0 4px 14px rgba(59,130,246,0.3);
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */
const CreateWeekModal = ({ monthId, existingCount, onClose, onCreated }) => {
    const theme = useTheme();
    const { addToast } = useToast();

    const nextNum = existingCount + 1;
    const [weekNum, setWeekNum] = useState(nextNum);
    const [label, setLabel] = useState(`Week ${nextNum}`);
    const [submitting, setSubmitting] = useState(false);

    const handleWeekNumChange = (val) => {
        const n = parseInt(val);
        setWeekNum(n);
        setLabel(`Week ${n}`);
    };

    const handleSubmit = async () => {
        if (!label.trim()) {
            addToast('Please enter a label', 'error');
            return;
        }
        setSubmitting(true);
        try {
            const res = await api.post(
                `/api/lesson-notes/teacher/months/${monthId}/weeks`,
                { weekNumber: weekNum, label: label.trim() }
            );
            onCreated(res.data);
            addToast('Week created!', 'success');
            onClose();
        } catch (err) {
            addToast(err?.response?.data?.message || 'Failed to create week', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Overlay onClick={onClose}>
            <Modal onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <ModalTitle>
                        <FaCalendarWeek size={16} color={theme.primary} />
                        Add Week
                    </ModalTitle>
                    <CloseBtn onClick={onClose}><FaTimes size={14} /></CloseBtn>
                </ModalHeader>

                <Field>
                    <Label>Week Number</Label>
                    <Select value={weekNum} onChange={(e) => handleWeekNumChange(e.target.value)}>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>Week {n}</option>
                        ))}
                    </Select>
                </Field>

                <Field>
                    <Label>Label / Date Range</Label>
                    <Input
                        placeholder="e.g. Week 1 (Jan 6 – Jan 10)"
                        value={label}
                        onChange={(e) => setLabel(e.target.value)}
                    />
                    <Hint>Add a date range to help identify the week easily.</Hint>
                </Field>

                <SubmitBtn onClick={handleSubmit} disabled={submitting}>
                    <FaPlus size={13} />
                    {submitting ? 'Creating…' : `Add "${label}"`}
                </SubmitBtn>
            </Modal>
        </Overlay>
    );
};

export default CreateWeekModal;