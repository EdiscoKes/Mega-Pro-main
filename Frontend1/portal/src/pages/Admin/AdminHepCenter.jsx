// // src/pages/Admin/AdminHelpCenter.jsx
// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import api from '../../api/api';
// import { FaTicketAlt, FaQuestionCircle, FaReply, FaCheck } from 'react-icons/fa';


// const Container = styled.div`
//   padding: 30px;
//   max-width: 1200px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 40px;
//   h1 {
//     font-size: 2.5rem;
//     color: #1e293b;
//   }
//   p {
//     color: #64748b;
//     font-size: 1.1rem;
//   }
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 12px;
//   margin-bottom: 30px;
//   border-bottom: 2px solid #e2e8f0;
// `;

// const Tab = styled.button`
//   padding: 14px 28px;
//   border: none;
//   background: ${props => props.active ? '#1e40af' : '#f1f5f9'};
//   color: ${props => props.active ? 'white' : '#475569'};
//   border-radius: 10px 10px 0 0;
//   font-weight: 600;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 10px;
// `;

// const TicketsContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
// `;

// const TicketCard = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 24px;
//   box-shadow: 0 8px 25px rgba(0,0,0,0.08);
//   border-left: 6px solid #3b82f6;
// `;

// const TicketHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-bottom: 12px;
// `;

// const TicketSubject = styled.div`
//   font-size: 1.2rem;
//   font-weight: 700;
//   color: #1e293b;
// `;

// const TicketUser = styled.div`
//   color: #64748b;
//   font-size: 0.95rem;
// `;

// const TicketMessage = styled.p`
//   color: #334155;
//   line-height: 1.6;
//   margin: 15px 0;
// `;

// const StatusBadge = styled.span`
//   padding: 6px 16px;
//   border-radius: 30px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;

// const ReplySection = styled.div`
//   margin-top: 20px;
//   textarea {
//     width: 100%;
//     padding: 14px;
//     border: 1px solid #cbd5e1;
//     border-radius: 10px;
//     min-height: 100px;
//     margin-bottom: 12px;
//   }
// `;

// const ReplyButton = styled.button`
//   background: #1e40af;
//   color: white;
//   border: none;
//   padding: 12px 24px;
//   border-radius: 10px;
//   cursor: pointer;
//   font-weight: 600;
// `;

// const FaqContainer = styled.div``;

// const FaqFormCard = styled.div`
//   background: white;
//   padding: 30px;
//   border-radius: 16px;
//   box-shadow: 0 8px 25px rgba(0,0,0,0.08);
//   margin-bottom: 40px;

//   input, textarea, select {
//     width: 100%;
//     padding: 14px;
//     margin-bottom: 16px;
//     border: 1px solid #cbd5e1;
//     border-radius: 10px;
//   }

//   button {
//     background: #1e40af;
//     color: white;
//     border: none;
//     padding: 14px 28px;
//     border-radius: 10px;
//     font-weight: 600;
//   }
// `;

// const FaqItem = styled.div`
//   background: #f8fafc;
//   padding: 20px;
//   border-radius: 12px;
//   margin-bottom: 16px;
//   border-left: 5px solid #3b82f6;
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 80px 20px;
//   color: #64748b;
//   font-size: 1.1rem;
// `;


// const AdminHelpCenter = () => {
//   const [tickets, setTickets] = useState([]);
//   const [faqs, setFaqs] = useState([]);
//   const [activeTab, setActiveTab] = useState('tickets');

//   const [newFaq, setNewFaq] = useState({ question: '', answer: '', target_role: 'all' });
//   const [replyingTo, setReplyingTo] = useState(null);
//   const [replyMessage, setReplyMessage] = useState('');

//   useEffect(() => {
//     fetchTickets();
//     fetchFaqs();
//   }, []);

//   const fetchTickets = async () => {
//     try {
//       const res = await api.get('/api/help/tickets');
//       setTickets(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchFaqs = async () => {
//     try {
//       const res = await api.get('/api/help/faqs');
//       setFaqs(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const sendReply = async (ticketId) => {
//     if (!replyMessage.trim()) return;
    
//     try {
//       await api.post(`/api/help/tickets/${ticketId}/reply`, { message: replyMessage });
//       setReplyMessage('');
//       setReplyingTo(null);
//       fetchTickets();
//       alert("Reply sent successfully!");
//     } catch (err) {
//       alert("Failed to send reply");
//     }
//   };

//   const addFaq = async () => {
//     if (!newFaq.question || !newFaq.answer) return;

//     try {
//       await api.post('/api/help/faqs', newFaq);
//       setNewFaq({ question: '', answer: '', target_role: 'all' });
//       fetchFaqs();
//       alert("FAQ added successfully!");
//     } catch (err) {
//       alert("Failed to add FAQ");
//     }
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Admin Help Center</h1>
//         <p>Manage complaints and FAQs</p>
//       </Header>

//       <TabContainer>
//         <Tab active={activeTab === 'tickets'} onClick={() => setActiveTab('tickets')}>
//           <FaTicketAlt /> All Complaints
//         </Tab>
//         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
//           <FaQuestionCircle /> Manage FAQs
//         </Tab>
//       </TabContainer>

//       {/* All Tickets Tab */}
//       {activeTab === 'tickets' && (
//         <TicketsContainer>
//           {tickets.length === 0 ? (
//             <EmptyState>No complaints received yet.</EmptyState>
//           ) : (
//             tickets.map(ticket => (
//               <TicketCard key={ticket.id}>
//                 <TicketHeader>
//                   <div>
//                     <TicketSubject>{ticket.subject}</TicketSubject>
//                     <TicketUser>
//                       {ticket.first_name} {ticket.last_name} • {ticket.role}
//                     </TicketUser>
//                   </div>
//                   <StatusBadge status={ticket.status}>
//                     {ticket.status}
//                   </StatusBadge>
//                 </TicketHeader>

//                 <TicketMessage>{ticket.message}</TicketMessage>

//                 <ReplySection>
//                   <textarea
//                     placeholder="Write your response to the user..."
//                     value={replyingTo === ticket.id ? replyMessage : ''}
//                     onChange={(e) => {
//                       setReplyingTo(ticket.id);
//                       setReplyMessage(e.target.value);
//                     }}
//                   />
//                   <ReplyButton onClick={() => sendReply(ticket.id)}>
//                     <FaReply /> Send Reply
//                   </ReplyButton>
//                 </ReplySection>
//               </TicketCard>
//             ))
//           )}
//         </TicketsContainer>
//       )}

//       {/* FAQ Management Tab */}
//       {activeTab === 'faq' && (
        // <FaqContainer>
        //   <FaqFormCard>
        //     <h2>Add New FAQ</h2>
        //     <input
        //       placeholder="Question"
        //       value={newFaq.question}
        //       onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
        //     />
        //     <textarea
        //       placeholder="Answer"
        //       rows="4"
        //       value={newFaq.answer}
        //       onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
        //     />
        //     <select 
        //       value={newFaq.target_role} 
        //       onChange={(e) => setNewFaq({ ...newFaq, target_role: e.target.value })}
        //     >
        //       <option value="all">All Users</option>
        //       <option value="teacher">Teachers Only</option>
        //       <option value="parent">Parents Only</option>
        //     </select>
        //     <button onClick={addFaq}>Add FAQ</button>
        //   </FaqFormCard>

        //   <h2>Existing FAQs ({faqs.length})</h2>
        //   {faqs.map(faq => (
        //     <FaqItem key={faq.id}>
        //       <strong>Q: {faq.question}</strong>
        //       <p><strong>A:</strong> {faq.answer}</p>
        //       <small>Visible to: {faq.target_role === 'all' ? 'Everyone' : faq.target_role}</small>
        //     </FaqItem>
        //   ))}
        // </FaqContainer>
//       )}
//     </Container>
//   );
// };

// export default AdminHelpCenter;













// src/pages/Admin/AdminHelpCenter.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import api from '../../api/api';
import { FaTicketAlt, FaQuestionCircle, FaReply, FaTrash, FaEdit, FaChevronDown, FaChevronUp } from 'react-icons/fa';


const Container = styled.div`
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
  h1 {
    font-size: 2.5rem;
    color: #1e293b;
  }
  p {
    color: #64748b;
    font-size: 1.1rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 30px;
  border-bottom: 2px solid #e2e8f0;
`;

const Tab = styled.button`
  padding: 14px 28px;
  border: none;
  background: ${props => props.active ? '#1e40af' : '#f1f5f9'};
  color: ${props => props.active ? 'white' : '#475569'};
  border-radius: 10px 10px 0 0;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const TicketsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TicketCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  border-left: 6px solid #3b82f6;
`;

const TicketHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const TicketSubject = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e293b;
`;

const TicketUser = styled.div`
  color: #64748b;
  font-size: 0.95rem;
`;

const TicketMessage = styled.p`
  color: #334155;
  line-height: 1.6;
  margin: 15px 0;
`;

const StatusBadge = styled.span`
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
  color: white;
`;

const ReplySection = styled.div`
  margin-top: 20px;
  textarea {
    width: 100%;
    padding: 14px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    min-height: 100px;
    margin-bottom: 12px;
  }
`;

// const ReplyButton = styled.button`
//   background: #1e40af;
//   color: white;
//   border: none;
//   padding: 12px 24px;
//   border-radius: 10px;
//   cursor: pointer;
//   font-weight: 600;
// `;

const NoReply = styled.p`
  color: #64748b;
  font-style: italic;
  text-align: center;
  padding: 20px;
`;

const FaqContainer = styled.div``;

const FaqFormCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  margin-bottom: 40px;

  input, textarea, select {
    width: 100%;
    padding: 14px;
    margin-bottom: 16px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
  }

  button {
    background: #1e40af;
    color: white;
    border: none;
    padding: 14px 28px;
    border-radius: 10px;
    font-weight: 600;
  }
`;

const FaqItem = styled.div`
  background: #f8fafc;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  border-left: 5px solid #3b82f6;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: #64748b;
  font-size: 1.1rem;
`;

const RepliedBadge = styled.span`
  background: #10b981;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`;

const DeleteButton = styled.button`
  background: #ef4444;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
`;

const ReplyButton = styled.button`
  background: #1e40af;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
`;









const Status = styled.span`
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
  color: white;
`;




// const RepliedBadge = styled.span`
//   background: #f59e0b;
//   color: white;
//   padding: 4px 12px;
//   border-radius: 20px;
//   font-size: 0.8rem;
//   font-weight: 600;
// `;

// const TicketHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   cursor: pointer;
// `;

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

const AdminHelpCenter = () => {
  const [tickets, setTickets] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [activeTab, setActiveTab] = useState('tickets');

  const [expandedTicket, setExpandedTicket] = useState(null);
  const [replies, setReplies] = useState({});

  const [newFaq, setNewFaq] = useState({ question: '', answer: '', target_role: 'all' });
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  useEffect(() => {
    fetchTickets();
    fetchFaqs();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await api.get('/api/help/tickets');
      setTickets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFaqs = async () => {
    try {
      const res = await api.get('/api/help/faqs');
      setFaqs(res.data);
    } catch (err) {
      console.error(err);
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
      if (!replies[ticketId]) fetchReplies(ticketId);
    }
  };

  const sendReply = async (ticketId) => {
    if (!replyMessage.trim()) return;
    try {
      await api.post(`/api/help/tickets/${ticketId}/reply`, { message: replyMessage });
      setReplyMessage('');
      setReplyingTo(null);
      fetchReplies(ticketId);
      fetchTickets();
    } catch (err) {
      alert("Failed to send reply");
    }
  };

  const deleteTicket = async (ticketId) => {
    if (!window.confirm("Delete this ticket permanently?")) return;
    try {
      await api.delete(`/api/help/tickets/${ticketId}`);
      setTickets(prev => prev.filter(t => t.id !== ticketId));
    } catch (err) {
      alert("Failed to delete ticket");
    }
  };

  const addFaq = async () => {
    if (!newFaq.question || !newFaq.answer) return;
    try {
      await api.post('/api/help/faqs', newFaq);
      setNewFaq({ question: '', answer: '', target_role: 'all' });
      fetchFaqs();
    } catch (err) {
      alert("Failed to add FAQ");
    }
  };

  return (
    <Container>
      <Header>
        <h1>Admin Help Center</h1>
        <p>Manage all user complaints and FAQs</p>
      </Header>

      <TabContainer>
        <Tab active={activeTab === 'tickets'} onClick={() => setActiveTab('tickets')}>
          <FaTicketAlt /> All Complaints
        </Tab>
        <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
          <FaQuestionCircle /> Manage FAQs
        </Tab>
      </TabContainer>

      {activeTab === 'tickets' && (
        <TicketsContainer>
          {tickets.length === 0 ? (
            <EmptyState>No complaints received yet.</EmptyState>
          ) : (
            tickets.map(ticket => (
              <TicketCard key={ticket.id}>
                <TicketHeader onClick={() => toggleTicket(ticket.id)}>
                  <div>
                    <TicketSubject>{ticket.subject}</TicketSubject>
                    <TicketUser>
                      {ticket.first_name} {ticket.last_name} • {ticket.role}
                    </TicketUser>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {replies[ticket.id]?.length > 0 && <RepliedBadge>Replied</RepliedBadge>}
                    <StatusBadge status={ticket.status}>{ticket.status}</StatusBadge>
                    {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </TicketHeader>

                <TicketMessage>{ticket.message}</TicketMessage>

                {/* Admin Reply Section */}
                {expandedTicket === ticket.id && (
                  <ReplySection>
                    <h4><FaReply /> Admin Reply</h4>
                    {replies[ticket.id] && replies[ticket.id].length > 0 ? (
                      replies[ticket.id].map(reply => (
                        <ReplyItem key={reply.id}>
                          <strong>{reply.first_name} {reply.last_name}</strong>
                          <p>{reply.message}</p>
                          <small>{new Date(reply.created_at).toLocaleString()}</small>
                        </ReplyItem>
                      ))
                    ) : (
                      <NoReply>No reply yet.</NoReply>
                    )}

                    <textarea
                      placeholder="Write reply..."
                      value={replyingTo === ticket.id ? replyMessage : ''}
                      onChange={(e) => {
                        setReplyingTo(ticket.id);
                        setReplyMessage(e.target.value);
                      }}
                    />
                    <ActionButtons>
                      <ReplyButton onClick={() => sendReply(ticket.id)}>Send Reply</ReplyButton>
                      <DeleteButton onClick={() => deleteTicket(ticket.id)}>
                        <FaTrash /> Delete
                      </DeleteButton>
                    </ActionButtons>
                  </ReplySection>
                )}
              </TicketCard>
            ))
          )}
        </TicketsContainer>
      )}

      {/* FAQ Tab (unchanged) */}
      {activeTab === 'faq' && (
              <FaqContainer>
          <FaqFormCard>
            <h2>Add New FAQ</h2>
            <input
              placeholder="Question"
              value={newFaq.question}
              onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
            />
            <textarea
              placeholder="Answer"
              rows="4"
              value={newFaq.answer}
              onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
            />
            <select 
              value={newFaq.target_role} 
              onChange={(e) => setNewFaq({ ...newFaq, target_role: e.target.value })}
            >
              <option value="all">All Users</option>
              <option value="teacher">Teachers Only</option>
              <option value="parent">Parents Only</option>
            </select>
            <button onClick={addFaq}>Add FAQ</button>
          </FaqFormCard>

          <h2>Existing FAQs ({faqs.length})</h2>
          {faqs.map(faq => (
            <FaqItem key={faq.id}>
              <strong>Q: {faq.question}</strong>
              <p><strong>A:</strong> {faq.answer}</p>
              <small>Visible to: {faq.target_role === 'all' ? 'Everyone' : faq.target_role}</small>
            </FaqItem>
          ))}
        </FaqContainer>
      )}
    </Container>
  );
};

export default AdminHelpCenter;