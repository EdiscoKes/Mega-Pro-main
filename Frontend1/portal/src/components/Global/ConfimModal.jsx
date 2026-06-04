// src/components/Global/ConfirmModal.jsx
import React from "react";
import styled, { keyframes } from "styled-components";
import { FaTimes, FaExclamationTriangle } from "react-icons/fa";

/* =============================================
   KEYFRAMES
============================================= */

const backdropIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: scale(0.93) translateY(16px); }
  to   { opacity: 1; transform: scale(1)    translateY(0);    }
`;

/* =============================================
   STYLED COMPONENTS
============================================= */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
  animation: ${backdropIn} 0.2s ease;

  @media (min-width: 640px) {
    align-items: center;
    padding: 1rem;
  }
`;

const ModalBox = styled.div`
  background: ${({ theme }) => theme.card || theme.surface || "#1e1e2e"};
  border-radius: 24px 24px 0 0;
  padding: 2rem 1.5rem 2.5rem;
  width: 100%;
  max-width: 440px;
  animation: ${slideUp} 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  border: 1px solid ${({ theme }) => theme.border};

  @media (min-width: 640px) {
    border-radius: 22px;
    padding: 2.2rem 2rem;
  }
`;

const DragHandle = styled.div`
  width: 40px;
  height: 4px;
  background: ${({ theme }) => theme.border};
  border-radius: 4px;
  margin: 0 auto 1.6rem;

  @media (min-width: 640px) { display: none; }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition: background 0.18s, color 0.18s, border-color 0.18s;

  &:hover {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.3);
  }
`;

const IconWrap = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(239, 68, 68, 0.1);
  border: 1.5px solid rgba(239, 68, 68, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  color: #ef4444;
  margin: 0 auto 1.2rem;
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  text-align: center;
  margin: 0 0 0.6rem;
  line-height: 1.25;
`;

const ModalMessage = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};
  text-align: center;
  line-height: 1.6;
  margin: 0 0 1.8rem;

  strong {
    color: ${({ theme }) => theme.text};
    font-weight: 700;
  }
`;

const BtnRow = styled.div`
  display: flex;
  gap: 0.75rem;

  @media (max-width: 360px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: none;
  color: ${({ theme }) => theme.muted};
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  transition: background 0.18s, color 0.18s, border-color 0.18s;

  &:hover {
    background: ${({ theme }) => theme.surface || "rgba(255,255,255,0.05)"};
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.text};
  }
`;

const ConfirmBtn = styled.button`
  flex: 1;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(239, 68, 68, 0.35);
  transition: transform 0.18s, box-shadow 0.18s, opacity 0.18s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(239, 68, 68, 0.45);
  }

  &:active { transform: translateY(0); }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

/* =============================================
   COMPONENT
============================================= */

/**
 * ConfirmModal — drop-in replacement for window.confirm
 *
 * Props:
 *   open        {boolean}   — whether the modal is visible
 *   title       {string}    — modal heading  (default: "Are you sure?")
 *   message     {ReactNode} — body text; wrap the item name in <strong>
 *   confirmText {string}    — confirm button label  (default: "Delete")
 *   cancelText  {string}    — cancel button label   (default: "Cancel")
 *   onConfirm   {function}  — called when user clicks confirm
 *   onCancel    {function}  — called when user clicks cancel or overlay
 *   loading     {boolean}   — disables confirm btn and shows "Deleting…"
 *
 * Usage:
 *   <ConfirmModal
 *     open={!!pendingDelete}
 *     title="Delete Class?"
 *     message={<>This will permanently remove <strong>{pendingDelete?.name}</strong>.</>}
 *     onConfirm={handleConfirmDelete}
 *     onCancel={() => setPendingDelete(null)}
 *     loading={busy}
 *   />
 */
export default function ConfirmModal({
    open,
    title = "Are you sure?",
    message = "This action cannot be undone.",
    confirmText = "Delete",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    loading = false,
}) {
    if (!open) return null;

    return (
        <Overlay onClick={onCancel}>
            <ModalBox onClick={(e) => e.stopPropagation()}>
                <DragHandle />

                <CloseBtn onClick={onCancel} disabled={loading}>
                    <FaTimes />
                </CloseBtn>

                <IconWrap>
                    <FaExclamationTriangle />
                </IconWrap>

                <ModalTitle>{title}</ModalTitle>
                <ModalMessage>{message}</ModalMessage>

                <BtnRow>
                    <CancelBtn onClick={onCancel} disabled={loading}>
                        {cancelText}
                    </CancelBtn>
                    <ConfirmBtn onClick={onConfirm} disabled={loading}>
                        {loading ? "Deleting…" : confirmText}
                    </ConfirmBtn>
                </BtnRow>
            </ModalBox>
        </Overlay>
    );
}