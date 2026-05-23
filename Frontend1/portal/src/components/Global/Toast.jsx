// src/components/Global/Toast.jsx
import React, { useState, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaCheck, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-12px);
  }
`;

const ToastContainer = styled.div`
  position: fixed;
  top: 76px;
  right: 16px;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;

  @media (max-width: 480px) {
    right: 8px;
    left: 8px;
    top: 70px;
  }
`;

const ToastItem = styled.div`
  background: ${({ $type, theme }) =>
    $type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)'
    : $type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)'
    : $type === 'warning' ? 'linear-gradient(135deg, #f59e0b, #d97706)'
    : 'linear-gradient(135deg, #3b82f6, #1e40af)'};
  color: #fff;
  padding: 14px 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  animation: ${props => props.$exit ? slideOut : slideIn} 0.3s ease forwards;
  max-width: 380px;
  pointer-events: all;
  font-family: 'Sora', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  word-break: break-word;
  line-height: 1.4;

  @media (max-width: 480px) {
    max-width: 100%;
    padding: 12px 14px;
    font-size: 12.5px;
  }
`;

const CloseBtn = styled.button`
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  margin-left: auto;
  flex-shrink: 0;
  opacity: 0.7;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

export const ToastContext = React.createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now();
    const toast = { id, message, type, exit: false };

    setToasts(prev => [...prev, toast]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev =>
          prev.map(t => (t.id === id ? { ...t, exit: true } : t))
        );
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== id));
        }, 300);
      }, duration);
    }

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev =>
      prev.map(t => (t.id === id ? { ...t, exit: true } : t))
    );
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 300);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastContainer>
        {toasts.map(toast => (
          <ToastItem key={toast.id} $type={toast.type} $exit={toast.exit}>
            {toast.type === 'success' && <FaCheck size={14} />}
            {toast.type === 'error' && <FaExclamationCircle size={14} />}
            {toast.type === 'warning' && <FaExclamationCircle size={14} />}
            {toast.type === 'info' && <FaInfoCircle size={14} />}
            <span>{toast.message}</span>
            <CloseBtn onClick={() => removeToast(toast.id)}>
              <FaTimes size={12} />
            </CloseBtn>
          </ToastItem>
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};
