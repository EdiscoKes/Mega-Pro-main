// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import api from '../api/api';
// import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaCheckCircle } from 'react-icons/fa';


// const Container = styled.div`
//   padding: 30px;
//   max-width: 1100px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 40px;
//   h1 {
//     font-size: 2.4rem;
//     color: #1e293b;
//   }
//   p {
//     color: #64748b;
//     font-size: 1.1rem;
//   }
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 30px;
//   border-bottom: 2px solid #e2e8f0;
// `;

// const Tab = styled.button`
//   padding: 14px 24px;
//   border: none;
//   background: ${props => props.active ? '#3b82f6' : 'transparent'};
//   color: ${props => props.active ? 'white' : '#64748b'};
//   border-radius: 8px 8px 0 0;
//   font-weight: 600;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: all 0.3s;

//   &:hover {
//     background: ${props => props.active ? '#3b82f6' : '#f1f5f9'};
//   }
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 30px;
//   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 16px;

//   input, textarea {
//     padding: 14px;
//     border: 1px solid #cbd5e1;
//     border-radius: 10px;
//     font-size: 1rem;
//   }

//   button {
//     padding: 14px;
//     background: #3b82f6;
//     color: white;
//     border: none;
//     border-radius: 10px;
//     font-size: 1.05rem;
//     font-weight: 600;
//     cursor: pointer;
//   }
// `;

// const TicketCard = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
//   border-left: 5px solid #3b82f6;
// `;

// const TicketHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-bottom: 10px;
// `;

// const Status = styled.span`
//   padding: 6px 14px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;

// const FaqItem = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: #64748b;
//   font-style: italic;
// `;

// const HelpCenter = () => {
//   const [tickets, setTickets] = useState([]);
//   const [faqs, setFaqs] = useState([]);
//   const [activeTab, setActiveTab] = useState('submit');
//   const [loading, setLoading] = useState(true);

//   const [subject, setSubject] = useState('');
//   const [message, setMessage] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const [ticketsRes, faqsRes] = await Promise.all([
//         api.get('/api/help/my-tickets'),
//         api.get('/api/help/faqs')
//       ]);
//       setTickets(ticketsRes.data);
//       setFaqs(faqsRes.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!subject || !message) return;

//     setSubmitting(true);
//     try {
//       await api.post('/api/help/tickets', { subject, message });
//       alert("✅ Complaint submitted successfully!");
//       setSubject('');
//       setMessage('');
//       fetchData();
//       setActiveTab('my-tickets');
//     } catch (err) {
//       alert("Failed to submit complaint.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Help Center</h1>
//         <p>We're here to help you with any issues or questions</p>
//       </Header>

//       <TabContainer>
//         <Tab active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
//           <FaPlus /> New Complaint
//         </Tab>
//         <Tab active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
//           <FaTicketAlt /> My Tickets
//         </Tab>
//         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
//           <FaQuestionCircle /> FAQs
//         </Tab>
//       </TabContainer>

//       {activeTab === 'submit' && (
//         <Card>
//           <h2>Submit a New Issue</h2>
//           <Form onSubmit={handleSubmit}>
//             <input
//               type="text"
//               placeholder="Subject (e.g. Grade Error, Payment Issue)"
//               value={subject}
//               onChange={(e) => setSubject(e.target.value)}
//               required
//             />
//             <textarea
//               placeholder="Please explain your issue in detail..."
//               rows="7"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//             />
//             <button type="submit" disabled={submitting}>
//               {submitting ? "Submitting..." : "Submit Complaint"}
//             </button>
//           </Form>
//         </Card>
//       )}

//       {activeTab === 'my-tickets' && (
//         <Card>
//           <h2>My Tickets ({tickets.length})</h2>
//           {tickets.length === 0 ? (
//             <EmptyState>No tickets submitted yet.</EmptyState>
//           ) : (
//             tickets.map(ticket => (
//               <TicketCard key={ticket.id}>
//                 <TicketHeader>
//                   <strong>{ticket.subject}</strong>
//                   <Status status={ticket.status}>{ticket.status}</Status>
//                 </TicketHeader>
//                 <p>{ticket.message}</p>
//                 <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
//               </TicketCard>
//             ))
//           )}
//         </Card>
//       )}

//       {activeTab === 'faq' && (
//         <Card>
//           <h2>Frequently Asked Questions</h2>
//           {faqs.map(faq => (
//             <FaqItem key={faq.id}>
//               <strong>Q: {faq.question}</strong>
//               <p>A: {faq.answer}</p>
//             </FaqItem>
//           ))}
//         </Card>
//       )}
//     </Container>
//   );
// };

// export default HelpCenter;






// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import api from '../api/api';
// import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaChevronDown, FaChevronUp, FaReply } from 'react-icons/fa';


// const Container = styled.div`
//   padding: 30px;
//   max-width: 1100px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 40px;
//   h1 {
//     font-size: 2.4rem;
//     color: #1e293b;
//   }
//   p {
//     color: #64748b;
//     font-size: 1.1rem;
//   }
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 30px;
//   border-bottom: 2px solid #e2e8f0;
// `;

// const Tab = styled.button`
//   padding: 14px 24px;
//   border: none;
//   background: ${props => props.active ? '#3b82f6' : 'transparent'};
//   color: ${props => props.active ? 'white' : '#64748b'};
//   border-radius: 8px 8px 0 0;
//   font-weight: 600;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: all 0.3s;

//   &:hover {
//     background: ${props => props.active ? '#3b82f6' : '#f1f5f9'};
//   }
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 30px;
//   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 16px;

//   input, textarea {
//     padding: 14px;
//     border: 1px solid #cbd5e1;
//     border-radius: 10px;
//     font-size: 1rem;
//   }

//   button {
//     padding: 14px;
//     background: #3b82f6;
//     color: white;
//     border: none;
//     border-radius: 10px;
//     font-size: 1.05rem;
//     font-weight: 600;
//     cursor: pointer;
//   }
// `;

// const TicketCard = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
//   border-left: 5px solid #3b82f6;
// `;

// const TicketHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-bottom: 10px;
// `;

// const Status = styled.span`
//   padding: 6px 14px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;

// const FaqItem = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: #64748b;
//   font-style: italic;
// `;


// const TicketCard = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
//   border-left: 5px solid #3b82f6;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover {
//     box-shadow: 0 8px 20px rgba(0,0,0,0.1);
//   }
// `;

// const TicketHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// `;

// const Status = styled.span`
//   padding: 6px 14px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;

// const RepliesSection = styled.div`
//   margin-top: 20px;
//   padding-top: 15px;
//   border-top: 1px solid #e2e8f0;
// `;

// const ReplyItem = styled.div`
//   background: white;
//   padding: 15px;
//   border-radius: 10px;
//   margin-bottom: 12px;
//   border-left: 4px solid #10b981;
// `;

// const NoReply = styled.p`
//   color: #64748b;
//   font-style: italic;
//   text-align: center;
//   padding: 20px;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: #64748b;
//   font-style: italic;
// `;

// const FaqItem = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
// `;
// const HelpCenter = () => {
//   const [tickets, setTickets] = useState([]);
//   const [faqs, setFaqs] = useState([]);
//   const [activeTab, setActiveTab] = useState('submit');
//   const [expandedTicket, setExpandedTicket] = useState(null);
//   const [replies, setReplies] = useState({});
//   const [loading, setLoading] = useState(true);

//   const [subject, setSubject] = useState('');
//   const [message, setMessage] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const [ticketsRes, faqsRes] = await Promise.all([
//         api.get('/api/help/my-tickets'),
//         api.get('/api/help/faqs')
//       ]);
//       setTickets(ticketsRes.data);
//       setFaqs(faqsRes.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchReplies = async (ticketId) => {
//     try {
//       const res = await api.get(`/api/help/tickets/${ticketId}/replies`);
//       setReplies(prev => ({ ...prev, [ticketId]: res.data }));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const toggleTicket = (ticketId) => {
//     if (expandedTicket === ticketId) {
//       setExpandedTicket(null);
//     } else {
//       setExpandedTicket(ticketId);
//       if (!replies[ticketId]) {
//         fetchReplies(ticketId);
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!subject || !message) return;

//     setSubmitting(true);
//     try {
//       await api.post('/api/help/tickets', { subject, message });
//       alert("✅ Complaint submitted successfully!");
//       setSubject('');
//       setMessage('');
//       fetchData();
//       setActiveTab('my-tickets');
//     } catch (err) {
//       alert("Failed to submit complaint.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Help Center</h1>
//         <p>We're here to help you with any issues or questions</p>
//       </Header>

//       <TabContainer>
//         <Tab active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
//           <FaPlus /> New Complaint
//         </Tab>
//         <Tab active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
//           <FaTicketAlt /> My Tickets
//         </Tab>
//         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
//           <FaQuestionCircle /> FAQs
//         </Tab>
//       </TabContainer>

//       {/* Submit New Ticket */}
//       {activeTab === 'submit' && (
//         <Card>
//           <h2>Submit a New Issue</h2>
//           <Form onSubmit={handleSubmit}>
//             <input
//               type="text"
//               placeholder="Subject (e.g. Grade Error, Payment Issue)"
//               value={subject}
//               onChange={(e) => setSubject(e.target.value)}
//               required
//             />
//             <textarea
//               placeholder="Please explain your issue in detail..."
//               rows="7"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//             />
//             <button type="submit" disabled={submitting}>
//               {submitting ? "Submitting..." : "Submit Complaint"}
//             </button>
//           </Form>
//         </Card>
//       )}

//       {/* My Tickets - Now Expandable */}
//       {activeTab === 'my-tickets' && (
//         <Card>
//           <h2>My Tickets ({tickets.length})</h2>
//           {tickets.length === 0 ? (
//             <EmptyState>No tickets submitted yet.</EmptyState>
//           ) : (
//             tickets.map(ticket => (
//               <TicketCard key={ticket.id}>
//                 <TicketHeader onClick={() => toggleTicket(ticket.id)}>
//                   <div>
//                     <strong>{ticket.subject}</strong>
//                     <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
//                   </div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     <Status status={ticket.status}>{ticket.status}</Status>
//                     {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
//                   </div>
//                 </TicketHeader>

//                 <p>{ticket.message}</p>

//                 {/* Admin Replies Section */}
//                 {expandedTicket === ticket.id && (
//                   <RepliesSection>
//                     <h4><FaReply /> Admin Replies</h4>
//                     {replies[ticket.id] && replies[ticket.id].length > 0 ? (
//                       replies[ticket.id].map(reply => (
//                         <ReplyItem key={reply.id}>
//                           <strong>{reply.first_name} {reply.last_name} ({reply.role})</strong>
//                           <p>{reply.message}</p>
//                           <small>{new Date(reply.created_at).toLocaleString()}</small>
//                         </ReplyItem>
//                       ))
//                     ) : (
//                       <NoReply>No reply from admin yet.</NoReply>
//                     )}
//                   </RepliesSection>
//                 )}
//               </TicketCard>
//             ))
//           )}
//         </Card>
//       )}

//       {/* FAQs */}
//       {activeTab === 'faq' && (
//         <Card>
//           <h2>Frequently Asked Questions</h2>
//           {faqs.map(faq => (
//             <FaqItem key={faq.id}>
//               <strong>Q: {faq.question}</strong>
//               <p>A: {faq.answer}</p>
//             </FaqItem>
//           ))}
//         </Card>
//       )}
//     </Container>
//   );
// };

// export default HelpCenter;



import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaChevronDown, FaChevronUp, FaReply, FaArrowLeft } from 'react-icons/fa';




const Container = styled.div`
  padding: 30px;
  max-width: 1100px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
  h1 {
    font-size: 2.4rem;
    color: #1e293b;
  }
  p {
    color: #64748b;
    font-size: 1.1rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #e2e8f0;
`;

const Tab = styled.button`
  padding: 14px 24px;
  border: none;
  background: ${props => props.active ? '#3b82f6' : 'transparent'};
  color: ${props => props.active ? 'white' : '#64748b'};
  border-radius: 8px 8px 0 0;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;

  &:hover {
    background: ${props => props.active ? '#3b82f6' : '#f1f5f9'};
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;

  input, textarea {
    padding: 14px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    font-size: 1rem;
  }

  button {
    padding: 14px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 1.05rem;
    font-weight: 600;
    cursor: pointer;
  }
`;

const TicketCard = styled.div`
  background: #f8fafc;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  border-left: 5px solid #3b82f6;
`;


const Status = styled.span`
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
  color: white;
`;




const RepliedBadge = styled.span`
  background: #f59e0b;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const TicketHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

const RepliesSection = styled.div`
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #e2e8f0;
`;

const ReplyItem = styled.div`
  background: white;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 12px;
  border-left: 4px solid #10b981;
`;

const NoReply = styled.p`
  color: #64748b;
  font-style: italic;
  text-align: center;
  padding: 20px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
  font-style: italic;
`;

const FaqItem = styled.div`
  background: #f8fafc;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
`;


const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f1f5f9;
  color: #475569;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 25px;
  transition: all 0.3s;

  &:hover {
    background: #e2e8f0;
    transform: translateX(-4px);
  }
`;




const HelpCenter = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [activeTab, setActiveTab] = useState('submit');
  const [expandedTicket, setExpandedTicket] = useState(null);
  const [replies, setReplies] = useState({});
  const [loading, setLoading] = useState(true);

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ticketsRes, faqsRes] = await Promise.all([
        api.get('/api/help/my-tickets'),
        api.get('/api/help/faqs')
      ]);
      setTickets(ticketsRes.data);
      setFaqs(faqsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReplies = async (ticketId) => {
    try {
      const res = await api.get(`/api/help/tickets/${ticketId}/replies`);
      setReplies(prev => ({ ...prev, [ticketId]: res.data }));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTicket = (ticketId) => {
    if (expandedTicket === ticketId) {
      setExpandedTicket(null);
    } else {
      setExpandedTicket(ticketId);
      if (!replies[ticketId]) {
        fetchReplies(ticketId);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject || !message) return;

    setSubmitting(true);
    try {
      await api.post('/api/help/tickets', { subject, message });
      alert("✅ Complaint submitted successfully!");
      setSubject('');
      setMessage('');
      fetchData();
      setActiveTab('my-tickets');
    } catch (err) {
      alert("Failed to submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  const hasReply = (ticketId) => {
    return replies[ticketId] && replies[ticketId].length > 0;
  };

  return (
    <Container>
      {/* Back Button */}
      <BackButton onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back to Dashboard
      </BackButton>

      <Header>
        <h1>Help Center</h1>
        <p>We're here to help you with any issues or questions</p>
      </Header>

      <TabContainer>
        <Tab active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
          <FaPlus /> New Complaint
        </Tab>
        <Tab active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
          <FaTicketAlt /> My Tickets
        </Tab>
        <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
          <FaQuestionCircle /> FAQs
        </Tab>
      </TabContainer>

      {/* Submit New Ticket */}
      {activeTab === 'submit' && (
        <Card>
          <h2>Submit a New Issue</h2>
          <Form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Subject (e.g. Grade Error, Payment Issue)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
            <textarea
              placeholder="Please explain your issue in detail..."
              rows="7"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Complaint"}
            </button>
          </Form>
        </Card>
      )}

      {/* My Tickets */}
      {activeTab === 'my-tickets' && (
        <Card>
          <h2>My Tickets ({tickets.length})</h2>
          {tickets.length === 0 ? (
            <EmptyState>No tickets submitted yet.</EmptyState>
          ) : (
            tickets.map(ticket => (
              <TicketCard key={ticket.id}>
                <TicketHeader onClick={() => toggleTicket(ticket.id)}>
                  <div style={{ flex: 1 }}>
                    <strong>{ticket.subject}</strong>
                    <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {hasReply(ticket.id) && <RepliedBadge>Replied</RepliedBadge>}
                    <Status status={ticket.status}>{ticket.status}</Status>
                    {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </TicketHeader>

                <p>{ticket.message}</p>

                {expandedTicket === ticket.id && (
                  <RepliesSection>
                    <h4><FaReply /> Admin Replies</h4>
                    {replies[ticket.id] && replies[ticket.id].length > 0 ? (
                      replies[ticket.id].map(reply => (
                        <ReplyItem key={reply.id}>
                          <strong>{reply.first_name} {reply.last_name} ({reply.role})</strong>
                          <p>{reply.message}</p>
                          <small>{new Date(reply.created_at).toLocaleString()}</small>
                        </ReplyItem>
                      ))
                    ) : (
                      <NoReply>No reply from admin yet.</NoReply>
                    )}
                  </RepliesSection>
                )}
              </TicketCard>
            ))
          )}
        </Card>
      )}

      {/* FAQs */}
      {activeTab === 'faq' && (
        <Card>
          <h2>Frequently Asked Questions</h2>
          {faqs.map(faq => (
            <FaqItem key={faq.id}>
              <strong>Q: {faq.question}</strong>
              <p>A: {faq.answer}</p>
            </FaqItem>
          ))}
        </Card>
      )}
    </Container>
  );
};

export default HelpCenter;