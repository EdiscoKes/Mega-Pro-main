// src/pages/parents/ParentDetailPage.jsx
// NEW FILE — linked from ParentsPage "View" button
// Route: /admin/parents/:parentId

import React, { useEffect, useState } from "react";
import styled, { useTheme } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";
import {
  FaArrowLeft, FaUserFriends, FaEnvelope, FaPhone,
  FaChild, FaUsers, FaIdCard, FaGraduationCap,
  FaTrash,
} from "react-icons/fa";

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};

  &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 20px;
  align-items: start;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const ProfileBanner = styled.div`
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  padding: 32px 24px 24px;
  text-align: center;
`;

const BigAvatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  border: 3px solid rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.8rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  margin: 0 auto 14px;
`;

const ProfileName = styled.h2`
  margin: 0 0 4px;
  font-size: 1.25rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: #fff;
`;

const ProfileRole = styled.p`
  margin: 0;
  font-size: 12px;
  font-family: 'JetBrains Mono', monospace;
  color: rgba(255,255,255,0.8);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const InfoBody = styled.div`
  padding: 20px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;

  &:last-child { border-bottom: none; }

  .icon {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: ${({ $c }) => $c || '#6366f1'}18;
    color: ${({ $c }) => $c || '#6366f1'};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .label {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 2px;
    transition: color 0.35s;
  }

  .value {
    font-size: 13.5px;
    font-weight: 600;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    word-break: break-word;
    transition: color 0.35s;
  }
`;

const DeleteParentBtn = styled.button`
  width: calc(100% - 40px);
  margin: 0 20px 20px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(239,68,68,0.35);
  background: rgba(239,68,68,0.07);
  color: #ef4444;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover { background: rgba(239,68,68,0.15); transform: translateY(-1px); }
`;

const SectionHead = styled.div`
  padding: 18px 20px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;

  h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.35s;
  }
`;

const CountBadge = styled.span`
  padding: 3px 10px;
  border-radius: 20px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  margin-left: auto;
`;

const WardsBody = styled.div`
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const WardCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary}44;
    transform: translateX(3px);
  }
`;

const WardAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  flex-shrink: 0;
`;

const WardInfo = styled.div`
  flex: 1;

  .name {
    font-weight: 700;
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  .meta {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    margin-top: 3px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    transition: color 0.35s;
  }
`;

const AdmBadge = styled.span`
  padding: 2px 8px;
  border-radius: 6px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
`;

const ClassBadge = styled.span`
  padding: 2px 8px;
  border-radius: 6px;
  background: #10b98118;
  color: #10b981;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
`;

const EmptyWards = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { opacity: 0.2; margin-bottom: 10px; }
  p { margin: 0; font-size: 14px; font-weight: 600; }
  small { font-size: 12px; }
`;

const LoadingState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 12px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
`;

const Spinner = styled.div`
  width: 36px; height: 36px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const ConfirmOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 16px;
`;

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 380px;
  width: 100%;
  box-shadow: 0 24px 60px rgba(0,0,0,0.25);
  transition: background 0.35s;

  h3 { margin: 0 0 10px; font-size: 1.1rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
  p  { margin: 0 0 22px; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; line-height: 1.6; }
`;

const ModalActions = styled.div`
  display: flex; gap: 10px;
  @media (max-width: 360px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1; padding: 12px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-weight: 600; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: background 0.2s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ConfirmDelBtn = styled.button`
  flex: 1; padding: 12px; border-radius: 12px;
  border: none; background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff; font-size: 13.5px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: opacity 0.2s;
  &:hover { opacity: 0.88; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */

export default function ParentDetailPage() {
  const { parentId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [parent, setParent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const res = await api.get(`/api/parents/${parentId}`);
        setParent(res.data);
      } catch {
        addToast("Failed to load parent details", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchParent();
  }, [parentId]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/parents/${parentId}`);
      addToast("Parent deleted successfully", "success");
      navigate("/admin/parents");
    } catch {
      addToast("Failed to delete parent", "error");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <Page><LoadingState><Spinner /> Loading parent details…</LoadingState></Page>
  );

  if (!parent) return (
    <Page><LoadingState>Parent not found.</LoadingState></Page>
  );

  const initials = `${parent.first_name?.[0] || 'P'}${parent.last_name?.[0] || ''}`.toUpperCase();

  return (
    <Page>
      <TopBar>
        <BackBtn onClick={() => navigate("/admin/parents")}>
          <FaArrowLeft size={12} /> Back to Parents
        </BackBtn>
      </TopBar>

      <MainGrid>
        {/* Left: Profile Card */}
        <div>
          <Card>
            <ProfileBanner>
              <BigAvatar>{initials}</BigAvatar>
              <ProfileName>{parent.first_name} {parent.last_name}</ProfileName>
              <ProfileRole>Parent / Guardian</ProfileRole>
            </ProfileBanner>

            <InfoBody>
              <InfoRow $c="#ec4899">
                <div className="icon"><FaEnvelope size={14} /></div>
                <div>
                  <div className="label">Email</div>
                  <div className="value">{parent.email || "—"}</div>
                </div>
              </InfoRow>

              <InfoRow $c="#f59e0b">
                <div className="icon"><FaPhone size={14} /></div>
                <div>
                  <div className="label">Phone</div>
                  <div className="value">{parent.phone || "—"}</div>
                </div>
              </InfoRow>

              <InfoRow $c="#3b82f6">
                <div className="icon"><FaChild size={14} /></div>
                <div>
                  <div className="label">Wards Linked</div>
                  <div className="value">{parent.wards?.length || 0} child{parent.wards?.length !== 1 ? 'ren' : ''}</div>
                </div>
              </InfoRow>

              {/* <InfoRow $c="#10b981">
                <div className="icon"><FaIdCard size={14} /></div>
                <div>
                  <div className="label">Account ID</div>
                  <div className="value">#{parent.id}</div>
                </div>
              </InfoRow> */}
            </InfoBody>

            <DeleteParentBtn onClick={() => setShowConfirm(true)}>
              <FaTrash size={13} /> Delete Parent Account
            </DeleteParentBtn>
          </Card>
        </div>

        {/* Right: Wards */}
        <Card>
          <SectionHead>
            <h3>
              <FaChild size={14} color={theme.primary} />
              Linked Wards (Children)
              <CountBadge>{parent.wards?.length || 0}</CountBadge>
            </h3>
          </SectionHead>

          {!parent.wards || parent.wards.length === 0 ? (
            <WardsBody>
              <EmptyWards>
                <FaChild size={36} />
                <p>No wards linked</p>
                <small>This parent has no students linked to their account</small>
              </EmptyWards>
            </WardsBody>
          ) : (
            <WardsBody>
              {parent.wards.map((ward, i) => (
                <WardCard key={ward.id}>
                  <WardAvatar>
                    {ward.first_name?.[0]}{ward.last_name?.[0]}
                  </WardAvatar>
                  <WardInfo>
                    <div className="name">{ward.first_name} {ward.last_name}</div>
                    <div className="meta">
                      <AdmBadge>#{ward.admission_no}</AdmBadge>
                      {ward.class_name && <ClassBadge><FaGraduationCap size={9} style={{ marginRight: 3 }} />{ward.class_name}</ClassBadge>}
                      {ward.class_code && <span style={{ fontSize: '11px' }}>({ward.class_code})</span>}
                    </div>
                  </WardInfo>
                </WardCard>
              ))}
            </WardsBody>
          )}
        </Card>
      </MainGrid>

      {/* Confirm Delete */}
      {showConfirm && (
        <ConfirmOverlay onClick={() => setShowConfirm(false)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <h3>Delete Parent Account?</h3>
            <p>
              This will permanently remove <strong>{parent.first_name} {parent.last_name}</strong> and unlink all their wards.
              This action cannot be undone.
            </p>
            <ModalActions>
              <CancelBtn onClick={() => setShowConfirm(false)}>Cancel</CancelBtn>
              <ConfirmDelBtn onClick={handleDelete} disabled={deleting}>
                {deleting ? "Deleting…" : "Yes, Delete"}
              </ConfirmDelBtn>
            </ModalActions>
          </ConfirmModal>
        </ConfirmOverlay>
      )}
    </Page>
  );
}