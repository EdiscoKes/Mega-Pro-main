


// src/pages/HelpCenter.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import api from '../api/api.js';
import { useToast } from '../components/Global/Toast.jsx';
import {
  FaPlus, FaTicketAlt, FaQuestionCircle, FaClock,
  FaChevronDown, FaReply, FaArrowLeft,
  FaInbox, FaLightbulb, FaPaperPlane,
} from 'react-icons/fa';

/* ══════════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════════ */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(59, 130, 246, 0); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* ══════════════════════════════════════════════
   LAYOUT
══════════════════════════════════════════════ */
const Page = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  padding: 24px 20px 80px;
  overflow-y: auto;
  inset:0;

  @media (max-width: 480px) {
    padding: 16px 14px 60px;
  }
`;

const Inner = styled.div`
  max-width: 920px;
  margin: 0 auto;
`;

const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.muted};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  margin-bottom: 32px;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.text};
    transform: translateX(-4px);
    box-shadow: 0 4px 12px ${({ theme }) => theme.shadow};
  }
`;

/* Hero */
const HeroSection = styled.div`
  text-align: center;
  margin-bottom: 48px;
  animation: ${fadeUp} 0.6s ease both;
`;

const HeroIcon = styled.div`
  width: 78px;
  height: 78px;
  border-radius: 24px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  box-shadow: 0 12px 30px ${({ theme }) => theme.primary}50;
  animation: ${pulse} 3s infinite;
`;

const HeroTitle = styled.h1`
  margin: 0 0 12px;
  font-size: clamp(1.8rem, 6vw, 2.6rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  background: linear-gradient(90deg, ${({ theme }) => theme.text}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const HeroSub = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 15.5px;
  max-width: 420px;
  margin: 0 auto;
  line-height: 1.5;
`;

/* Tabs */
const TabRow = styled.div`
  display: flex;
  gap: 8px;
  padding: 6px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 20px;
  margin-bottom: 32px;
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.06);
`;

const TabBtn = styled.button`
  flex: 1;
  padding: 14px 16px;
  border-radius: 16px;
  border: none;
  background: ${({ $active, theme }) => $active
    ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
    : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.primaryText : theme.muted};
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s ease;
  box-shadow: ${({ $active }) => $active ? '0 6px 16px rgba(0,0,0,0.2)' : 'none'};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    font-size: 12.5px;
    padding: 12px 10px;
  }
`;

/* Card */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  padding: 32px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: all 0.35s ease;

  @media (max-width: 480px) {
    padding: 24px 20px;
    border-radius: 20px;
  }
`;

const SectionTitle = styled.h2`
  margin: 0 0 24px;
  font-size: 1.25rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 12px;
`;

/* Form */
const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 15px;
  font-family: 'Sora', sans-serif;
  transition: all 0.25s;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}20;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 15px;
  font-family: 'Sora', sans-serif;
  min-height: 160px;
  resize: vertical;
  transition: all 0.25s;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}20;
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 16px;
  border-radius: 16px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 15px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 8px;
  transition: all 0.25s ease;
  box-shadow: 0 8px 20px ${({ theme }) => theme.primary}40;

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px ${({ theme }) => theme.primary}50;
  }
`;

/* Ticket & FAQ Styles */
const TicketList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TicketItem = styled.div`
  border: 1.5px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  background: ${({ theme }) => theme.backgroundAlt};
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary}40;
    box-shadow: 0 10px 30px ${({ theme }) => theme.shadow};
  }
`;

const TicketHead = styled.div`
  padding: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 14px;
`;

const TicketDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $status }) => $status === 'resolved' ? '#10b981' : '#f59e0b'};
  box-shadow: 0 0 0 4px ${({ $status }) => $status === 'resolved' ? '#10b98130' : '#f59e0b30'};
`;

const TicketInfo = styled.div`
  flex: 1;
`;

const TicketSubject = styled.div`
  font-weight: 700;
  font-size: 15.5px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 4px;
`;

const TicketMeta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Badge = styled.span`
  padding: 5px 12px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b98120' :
      $type === 'pending' ? '#f59e0b20' : theme.primary + '22'};
  color: ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b981' :
      $type === 'pending' ? '#f59e0b' : theme.primary};
  border: 1px solid ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b98140' :
      $type === 'pending' ? '#f59e0b40' : theme.primary + '44'};
`;

const TicketBody = styled.div`
  padding: 0 20px 24px;
  animation: ${fadeUp} 0.4s ease;
`;

const MessageBox = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 18px;
  font-size: 14.5px;
  line-height: 1.7;
  margin-bottom: 20px;
`;

const ReplyCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border-left: 4px solid #10b981;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
`;

const NoReply = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${({ theme }) => theme.muted};
  font-style: italic;
`;

/* FAQ */
const FaqList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FaqItem = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1.5px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  overflow: hidden;
  transition: all 0.3s;
`;

const FaqQuestion = styled.div`
  padding: 20px;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const FaqAnswer = styled.div`
  padding: 0 20px 24px;
  font-size: 14.5px;
  line-height: 1.75;
  color: ${({ theme }) => theme.muted};
`;

/* Empty & Loading */
const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.muted};

  svg {
    opacity: 0.15;
    margin-bottom: 16px;
  }
`;

const Spinner = styled.div`
  width: 18px;
  height: 18px;
  border: 2.5px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  display: inline-block;
`;

const HelpCenter = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [tickets, setTickets] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [activeTab, setActiveTab] = useState('submit');
  const [expandedTicket, setExpandedTicket] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [replies, setReplies] = useState({});
  const [loadingData, setLoadingData] = useState(true);

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoadingData(true);
      const [ticketsRes, faqsRes] = await Promise.all([
        api.get('/api/help/my-tickets'),
        api.get('/api/help/faqs'),
      ]);
      setTickets(ticketsRes.data || []);
      setFaqs(faqsRes.data || []);
    } catch (err) {
      addToast('Failed to load help center data', 'error');
    } finally {
      setLoadingData(false);
    }
  };

  const fetchReplies = async (ticketId) => {
    try {
      const res = await api.get(`/api/help/tickets/${ticketId}/replies`);
      setReplies(prev => ({ ...prev, [ticketId]: res.data }));
    } catch { }
  };

  const toggleTicket = (id) => {
    if (expandedTicket === id) {
      setExpandedTicket(null);
      return;
    }
    setExpandedTicket(id);
    if (!replies[id]) fetchReplies(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      addToast('Please fill in both subject and message', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/api/help/tickets', { subject: subject.trim(), message: message.trim() });
      addToast('Ticket submitted successfully!', 'success');
      setSubject('');
      setMessage('');
      fetchData();
      setActiveTab('my-tickets');
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to submit ticket', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Page>
      <Inner>
        <BackBtn onClick={() => navigate(-1)}>
          <FaArrowLeft size={13} /> Back to Dashboard
        </BackBtn>

        <HeroSection>
          <HeroIcon>
            <FaQuestionCircle size={32} color="#fff" />
          </HeroIcon>
          <HeroTitle>Help Center</HeroTitle>
          <HeroSub>We're here to support you every step of the way</HeroSub>
        </HeroSection>

        <TabRow>
          <TabBtn $active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
            <FaPlus size={13} /> Report an Issue
          </TabBtn>
          <TabBtn $active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
            <FaTicketAlt size={13} /> My Issues and Replies
            {tickets.length > 0 && <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.3)', padding: '1px 8px', borderRadius: '50px' }}>{tickets.length}</span>}
          </TabBtn>
          <TabBtn $active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
            <FaLightbulb size={13} /> FAQs
          </TabBtn>
        </TabRow>

        {/* Submit Tab */}
        {activeTab === 'submit' && (
          <Card>
            <SectionTitle>
              <FaPaperPlane size={18} color={theme.primary} />
              Submit a New Issue / Concern
            </SectionTitle>
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <label style={{ fontSize: '12px', fontWeight: '700', marginBottom: '8px', display: 'block', color: theme.muted }}>
                  SUBJECT
                </label>
                <Input
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  placeholder="Brief title of your issue"
                  disabled={submitting}
                />
              </FormGroup>

              <FormGroup>
                <label style={{ fontSize: '12px', fontWeight: '700', marginBottom: '8px', display: 'block', color: theme.muted }}>
                  DESCRIPTION
                </label>
                <Textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Please describe your issue in detail..."
                  disabled={submitting}
                />
              </FormGroup>

              <SubmitBtn type="submit" disabled={submitting || !subject.trim() || !message.trim()}>
                {submitting ? <><Spinner /> Submitting...</> : <><FaPaperPlane /> Submit Issue</>}
              </SubmitBtn>
            </form>
          </Card>
        )}

        {/* My Tickets Tab */}
        {activeTab === 'my-tickets' && (
          <Card>
            <SectionTitle>
              <FaInbox size={18} color={theme.primary} />
              My Issues/Replies ({tickets.length})
            </SectionTitle>

            {loadingData ? (
              <EmptyState><Spinner /><p>Loading your Issues/Replies...</p></EmptyState>
            ) : tickets.length === 0 ? (
              <EmptyState>
                <FaTicketAlt size={48} />
                <p>No Issues/Replies yet</p>
                <small>Submit your first request from the New Issue tab</small>
              </EmptyState>
            ) : (
              <TicketList>
                {tickets.map(ticket => (
                  <TicketItem key={ticket.id}>
                    <TicketHead onClick={() => toggleTicket(ticket.id)}>
                      <TicketDot $status={ticket.status} />
                      <TicketInfo>
                        <TicketSubject>{ticket.subject}</TicketSubject>
                        <TicketMeta>
                          <FaClock size={11} /> {new Date(ticket.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </TicketMeta>
                      </TicketInfo>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        {replies[ticket.id]?.length > 0 && <Badge $type="replied">Replied</Badge>}
                        <Badge $type={ticket.status}>{ticket.status}</Badge>
                        <FaChevronDown size={14} style={{ transform: expandedTicket === ticket.id ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }} />
                      </div>
                    </TicketHead>

                    {expandedTicket === ticket.id && (
                      <TicketBody>
                        <MessageBox>{ticket.message}</MessageBox>
                        <h4 style={{ margin: '16px 0 12px', fontSize: '13px', color: theme.muted }}>ADMIN REPLIES</h4>
                        {!replies[ticket.id] ? (
                          <NoReply><Spinner /></NoReply>
                        ) : replies[ticket.id].length === 0 ? (
                          <NoReply>No reply yet. We'll respond shortly.</NoReply>
                        ) : (
                          replies[ticket.id].map(reply => (
                            <ReplyCard key={reply.id}>
                              <div style={{ fontWeight: '700', color: '#10b981', marginBottom: '6px' }}>
                                {reply.first_name} {reply.last_name} • {reply.role}
                              </div>
                              <div>{reply.message}</div>
                              <small style={{ color: theme.muted, marginTop: '10px', display: 'block' }}>
                                {new Date(reply.created_at).toLocaleString()}
                              </small>
                            </ReplyCard>
                          ))
                        )}
                      </TicketBody>
                    )}
                  </TicketItem>
                ))}
              </TicketList>
            )}
          </Card>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <Card>
            <SectionTitle>
              <FaLightbulb size={18} color={theme.primary} />
              Frequently Asked Questions
            </SectionTitle>

            {loadingData ? (
              <EmptyState><Spinner /></EmptyState>
            ) : faqs.length === 0 ? (
              <EmptyState>
                <FaQuestionCircle size={48} />
                <p>No FAQs available yet</p>
              </EmptyState>
            ) : (
              <FaqList>
                {faqs.map(faq => (
                  <FaqItem key={faq.id}>
                    <FaqQuestion onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}>
                      <span>{faq.question}</span>
                      <FaChevronDown size={14} style={{ transform: expandedFaq === faq.id ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }} />
                    </FaqQuestion>
                    {expandedFaq === faq.id && <FaqAnswer>{faq.answer}</FaqAnswer>}
                  </FaqItem>
                ))}
              </FaqList>
            )}
          </Card>
        )}
      </Inner>
    </Page>
  );
};

export default HelpCenter;