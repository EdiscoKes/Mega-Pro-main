// src/pages/Teacher/components/UploadNoteModal.jsx
import React, { useState, useRef, useEffect } from 'react';
import styled, { useTheme } from 'styled-components';
import { FaTimes, FaCloudUploadAlt, FaFilePdf, FaFileWord, FaFileAlt, FaCheck } from 'react-icons/fa';
import api from '../../../api/api';
import { useToast } from '../../../components/Global/Toast';

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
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
  width: 100%; max-width: 480px;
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

const WeekChip = styled.span`
  font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
  padding: 3px 9px; border-radius: 20px;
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

const DropZone = styled.div`
  border: 2px dashed ${({ $active, $hasFile, theme }) =>
        $hasFile ? theme.primary : $active ? theme.primary : theme.border};
  border-radius: 16px;
  padding: 32px 20px;
  text-align: center;
  cursor: pointer;
  background: ${({ $active, $hasFile, theme }) =>
        $hasFile ? theme.primary + '0a' : $active ? theme.primary + '08' : theme.backgroundAlt};
  transition: all 0.22s;
  margin-bottom: 18px;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primary + '08'};
  }
`;

const DropIcon = styled.div`
  margin-bottom: 10px;
  color: ${({ $hasFile, theme }) => $hasFile ? theme.primary : theme.muted};
`;

const DropText = styled.p`
  margin: 0 0 4px; font-size: 14px; font-weight: 600;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const DropSub = styled.p`
  margin: 0; font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
`;

const FilePreview = styled.div`
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 10px; border: 1px solid ${({ theme }) => theme.border};
  margin-bottom: 18px;
`;

const FilePreviewInfo = styled.div`
  flex: 1; min-width: 0;
  p { margin: 0 0 2px; font-size: 13px; font-weight: 600;
      font-family: 'Sora', sans-serif;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  span { font-size: 11px; font-family: 'JetBrains Mono', monospace;
         color: ${({ theme }) => theme.muted}; }
`;

const RemoveFile = styled.button`
  background: none; border: none; cursor: pointer;
  color: ${({ theme }) => theme.muted};
  padding: 4px; border-radius: 6px;
  transition: color 0.2s;
  &:hover { color: #ef4444; }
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

const Textarea = styled.textarea`
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-family: 'Sora', sans-serif;
  outline: none; box-sizing: border-box; resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const ProgressBar = styled.div`
  height: 4px; border-radius: 4px;
  background: ${({ theme }) => theme.border};
  overflow: hidden; margin-bottom: 16px;
`;

const ProgressFill = styled.div`
  height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
  width: ${({ $pct }) => $pct}%;
  transition: width 0.3s;
`;

const SubmitBtn = styled.button`
  width: 100%; padding: 13px; border-radius: 14px; border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || theme.primary});
  color: #fff; font-size: 14px; font-weight: 700;
  font-family: 'Sora', sans-serif; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  box-shadow: 0 4px 14px rgba(59,130,246,0.3);
  transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

const formatBytes = (b) => {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(1)} MB`;
};

const getIcon = (type) => {
    if (type?.includes('pdf')) return <FaFilePdf size={20} color="#ef4444" />;
    if (type?.includes('word') || type?.includes('document'))
        return <FaFileWord size={20} color="#3b82f6" />;
    return <FaFileAlt size={20} color="#6b7280" />;
};

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */
const UploadNoteModal = ({ week, onClose, onUploaded }) => {
    const theme = useTheme();
    const { addToast } = useToast();
    const inputRef = useRef();

    const [file, setFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [subjects, setSubjects] = useState([]);
    const [subjectId, setSubjectId] = useState('');
    const [notes, setNotes] = useState('');
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // optionally load subjects the teacher teaches for this week's class
        api.get('/api/lesson-notes/teacher/classes')
            .then((res) => setSubjects(res.data || []))
            .catch(() => { });
    }, []);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragActive(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) setFile(dropped);
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) setFile(e.target.files[0]);
    };

    const handleSubmit = async () => {
        if (!file) { addToast('Please select a file', 'error'); return; }

        setUploading(true);
        setProgress(10);

        const fd = new FormData();
        fd.append('file', file);
        if (subjectId) fd.append('subjectId', subjectId);
        if (notes.trim()) fd.append('notes', notes.trim());

        try {
            // Simulate progress ticks
            const tick = setInterval(() => setProgress((p) => Math.min(p + 12, 85)), 300);

            const res = await api.post(
                `/api/lesson-notes/teacher/weeks/${week.id}/uploads`,
                fd,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            clearInterval(tick);
            setProgress(100);
            setTimeout(() => {
                onUploaded(res.data);
                addToast('File uploaded successfully!', 'success');
            }, 300);
        } catch (err) {
            addToast(err?.response?.data?.message || 'Upload failed', 'error');
            setUploading(false);
            setProgress(0);
        }
    };

    return (
        <Overlay onClick={onClose}>
            <Modal onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <ModalTitle>
                        <FaCloudUploadAlt size={18} color={theme.primary} />
                        Upload Lesson Note
                        <WeekChip>{week.label}</WeekChip>
                    </ModalTitle>
                    <CloseBtn onClick={onClose}><FaTimes size={14} /></CloseBtn>
                </ModalHeader>

                {/* Drop Zone */}
                {!file ? (
                    <DropZone
                        $active={dragActive}
                        onClick={() => inputRef.current?.click()}
                        onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
                        onDragLeave={() => setDragActive(false)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDrop}
                    >
                        <DropIcon>
                            <FaCloudUploadAlt size={36} />
                        </DropIcon>
                        <DropText>Drop your file here or click to browse</DropText>
                        <DropSub>PDF, DOC, DOCX, PPT, PPTX · Max 50 MB</DropSub>
                        <input
                            ref={inputRef}
                            type="file"
                            accept=".pdf,.doc,.docx,.ppt,.pptx"
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                    </DropZone>
                ) : (
                    <FilePreview>
                        {getIcon(file.type)}
                        <FilePreviewInfo>
                            <p>{file.name}</p>
                            <span>{formatBytes(file.size)}</span>
                        </FilePreviewInfo>
                        {!uploading && (
                            <RemoveFile onClick={() => setFile(null)}>
                                <FaTimes size={14} />
                            </RemoveFile>
                        )}
                    </FilePreview>
                )}

                {/* Progress bar */}
                {uploading && (
                    <ProgressBar>
                        <ProgressFill $pct={progress} />
                    </ProgressBar>
                )}

                {/* Notes */}
                <Field>
                    <Label>Description (optional)</Label>
                    <Textarea
                        placeholder="Brief note about what this lesson covers…"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        disabled={uploading}
                    />
                </Field>

                <SubmitBtn onClick={handleSubmit} disabled={uploading || !file}>
                    {uploading
                        ? <><FaCloudUploadAlt size={14} /> Uploading… {progress}%</>
                        : <><FaCheck size={13} /> Upload File</>
                    }
                </SubmitBtn>
            </Modal>
        </Overlay>
    );
};

export default UploadNoteModal;