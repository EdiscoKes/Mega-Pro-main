// // // src/pages/Admin/AdminHelpCenter.jsx
// // import React, { useState, useEffect } from 'react';
// // import styled from 'styled-components';
// // import api from '../../api/api';
// // import { FaTicketAlt, FaQuestionCircle, FaReply, FaCheck } from 'react-icons/fa';


// // const Container = styled.div`
// //   padding: 30px;
// //   max-width: 1200px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   text-align: center;
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.5rem;
// //     color: #1e293b;
// //   }
// //   p {
// //     color: #64748b;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const TabContainer = styled.div`
// //   display: flex;
// //   gap: 12px;
// //   margin-bottom: 30px;
// //   border-bottom: 2px solid #e2e8f0;
// // `;

// // const Tab = styled.button`
// //   padding: 14px 28px;
// //   border: none;
// //   background: ${props => props.active ? '#1e40af' : '#f1f5f9'};
// //   color: ${props => props.active ? 'white' : '#475569'};
// //   border-radius: 10px 10px 0 0;
// //   font-weight: 600;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// // `;

// // const TicketsContainer = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 20px;
// // `;

// // const TicketCard = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 24px;
// //   box-shadow: 0 8px 25px rgba(0,0,0,0.08);
// //   border-left: 6px solid #3b82f6;
// // `;

// // const TicketHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   margin-bottom: 12px;
// // `;

// // const TicketSubject = styled.div`
// //   font-size: 1.2rem;
// //   font-weight: 700;
// //   color: #1e293b;
// // `;

// // const TicketUser = styled.div`
// //   color: #64748b;
// //   font-size: 0.95rem;
// // `;

// // const TicketMessage = styled.p`
// //   color: #334155;
// //   line-height: 1.6;
// //   margin: 15px 0;
// // `;

// // const StatusBadge = styled.span`
// //   padding: 6px 16px;
// //   border-radius: 30px;
// //   font-size: 0.85rem;
// //   font-weight: 600;
// //   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
// //   color: white;
// // `;

// // const ReplySection = styled.div`
// //   margin-top: 20px;
// //   textarea {
// //     width: 100%;
// //     padding: 14px;
// //     border: 1px solid #cbd5e1;
// //     border-radius: 10px;
// //     min-height: 100px;
// //     margin-bottom: 12px;
// //   }
// // `;

// // const ReplyButton = styled.button`
// //   background: #1e40af;
// //   color: white;
// //   border: none;
// //   padding: 12px 24px;
// //   border-radius: 10px;
// //   cursor: pointer;
// //   font-weight: 600;
// // `;

// // const FaqContainer = styled.div``;

// // const FaqFormCard = styled.div`
// //   background: white;
// //   padding: 30px;
// //   border-radius: 16px;
// //   box-shadow: 0 8px 25px rgba(0,0,0,0.08);
// //   margin-bottom: 40px;

// //   input, textarea, select {
// //     width: 100%;
// //     padding: 14px;
// //     margin-bottom: 16px;
// //     border: 1px solid #cbd5e1;
// //     border-radius: 10px;
// //   }

// //   button {
// //     background: #1e40af;
// //     color: white;
// //     border: none;
// //     padding: 14px 28px;
// //     border-radius: 10px;
// //     font-weight: 600;
// //   }
// // `;

// // const FaqItem = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// //   border-left: 5px solid #3b82f6;
// // `;

// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 80px 20px;
// //   color: #64748b;
// //   font-size: 1.1rem;
// // `;


// // const AdminHelpCenter = () => {
// //   const [tickets, setTickets] = useState([]);
// //   const [faqs, setFaqs] = useState([]);
// //   const [activeTab, setActiveTab] = useState('tickets');

// //   const [newFaq, setNewFaq] = useState({ question: '', answer: '', target_role: 'all' });
// //   const [replyingTo, setReplyingTo] = useState(null);
// //   const [replyMessage, setReplyMessage] = useState('');

// //   useEffect(() => {
// //     fetchTickets();
// //     fetchFaqs();
// //   }, []);

// //   const fetchTickets = async () => {
// //     try {
// //       const res = await api.get('/api/help/tickets');
// //       setTickets(res.data);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   const fetchFaqs = async () => {
// //     try {
// //       const res = await api.get('/api/help/faqs');
// //       setFaqs(res.data);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   const sendReply = async (ticketId) => {
// //     if (!replyMessage.trim()) return;

// //     try {
// //       await api.post(`/api/help/tickets/${ticketId}/reply`, { message: replyMessage });
// //       setReplyMessage('');
// //       setReplyingTo(null);
// //       fetchTickets();
// //       alert("Reply sent successfully!");
// //     } catch (err) {
// //       alert("Failed to send reply");
// //     }
// //   };

// //   const addFaq = async () => {
// //     if (!newFaq.question || !newFaq.answer) return;

// //     try {
// //       await api.post('/api/help/faqs', newFaq);
// //       setNewFaq({ question: '', answer: '', target_role: 'all' });
// //       fetchFaqs();
// //       alert("FAQ added successfully!");
// //     } catch (err) {
// //       alert("Failed to add FAQ");
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Header>
// //         <h1>Admin Help Center</h1>
// //         <p>Manage complaints and FAQs</p>
// //       </Header>

// //       <TabContainer>
// //         <Tab active={activeTab === 'tickets'} onClick={() => setActiveTab('tickets')}>
// //           <FaTicketAlt /> All Complaints
// //         </Tab>
// //         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
// //           <FaQuestionCircle /> Manage FAQs
// //         </Tab>
// //       </TabContainer>

// //       {/* All Tickets Tab */}
// //       {activeTab === 'tickets' && (
// //         <TicketsContainer>
// //           {tickets.length === 0 ? (
// //             <EmptyState>No complaints received yet.</EmptyState>
// //           ) : (
// //             tickets.map(ticket => (
// //               <TicketCard key={ticket.id}>
// //                 <TicketHeader>
// //                   <div>
// //                     <TicketSubject>{ticket.subject}</TicketSubject>
// //                     <TicketUser>
// //                       {ticket.first_name} {ticket.last_name} • {ticket.role}
// //                     </TicketUser>
// //                   </div>
// //                   <StatusBadge status={ticket.status}>
// //                     {ticket.status}
// //                   </StatusBadge>
// //                 </TicketHeader>

// //                 <TicketMessage>{ticket.message}</TicketMessage>

// //                 <ReplySection>
// //                   <textarea
// //                     placeholder="Write your response to the user..."
// //                     value={replyingTo === ticket.id ? replyMessage : ''}
// //                     onChange={(e) => {
// //                       setReplyingTo(ticket.id);
// //                       setReplyMessage(e.target.value);
// //                     }}
// //                   />
// //                   <ReplyButton onClick={() => sendReply(ticket.id)}>
// //                     <FaReply /> Send Reply
// //                   </ReplyButton>
// //                 </ReplySection>
// //               </TicketCard>
// //             ))
// //           )}
// //         </TicketsContainer>
// //       )}

// //       {/* FAQ Management Tab */}
// //       {activeTab === 'faq' && (
//         // <FaqContainer>
//         //   <FaqFormCard>
//         //     <h2>Add New FAQ</h2>
//         //     <input
//         //       placeholder="Question"
//         //       value={newFaq.question}
//         //       onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
//         //     />
//         //     <textarea
//         //       placeholder="Answer"
//         //       rows="4"
//         //       value={newFaq.answer}
//         //       onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
//         //     />
//         //     <select 
//         //       value={newFaq.target_role} 
//         //       onChange={(e) => setNewFaq({ ...newFaq, target_role: e.target.value })}
//         //     >
//         //       <option value="all">All Users</option>
//         //       <option value="teacher">Teachers Only</option>
//         //       <option value="parent">Parents Only</option>
//         //     </select>
//         //     <button onClick={addFaq}>Add FAQ</button>
//         //   </FaqFormCard>

//         //   <h2>Existing FAQs ({faqs.length})</h2>
//         //   {faqs.map(faq => (
//         //     <FaqItem key={faq.id}>
//         //       <strong>Q: {faq.question}</strong>
//         //       <p><strong>A:</strong> {faq.answer}</p>
//         //       <small>Visible to: {faq.target_role === 'all' ? 'Everyone' : faq.target_role}</small>
//         //     </FaqItem>
//         //   ))}
//         // </FaqContainer>
// //       )}
// //     </Container>
// //   );
// // };

// // export default AdminHelpCenter;













// // src/pages/Admin/AdminHelpCenter.jsx
// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import api from '../../api/api';
// import { FaTicketAlt, FaQuestionCircle, FaReply, FaTrash, FaEdit, FaChevronDown, FaChevronUp } from 'react-icons/fa';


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

// // const ReplyButton = styled.button`
// //   background: #1e40af;
// //   color: white;
// //   border: none;
// //   padding: 12px 24px;
// //   border-radius: 10px;
// //   cursor: pointer;
// //   font-weight: 600;
// // `;

// const NoReply = styled.p`
//   color: #64748b;
//   font-style: italic;
//   text-align: center;
//   padding: 20px;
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

// const RepliedBadge = styled.span`
//   background: #10b981;
//   color: white;
//   padding: 5px 12px;
//   border-radius: 20px;
//   font-size: 0.8rem;
//   font-weight: 600;
// `;

// const ActionButtons = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-top: 10px;
// `;

// const DeleteButton = styled.button`
//   background: #ef4444;
//   color: white;
//   border: none;
//   padding: 10px 16px;
//   border-radius: 8px;
//   cursor: pointer;
// `;

// const ReplyButton = styled.button`
//   background: #1e40af;
//   color: white;
//   border: none;
//   padding: 10px 20px;
//   border-radius: 8px;
//   cursor: pointer;
//   font-weight: 600;
// `;









// const Status = styled.span`
//   padding: 6px 14px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;




// // const RepliedBadge = styled.span`
// //   background: #f59e0b;
// //   color: white;
// //   padding: 4px 12px;
// //   border-radius: 20px;
// //   font-size: 0.8rem;
// //   font-weight: 600;
// // `;

// // const TicketHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// //   cursor: pointer;
// // `;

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

// const AdminHelpCenter = () => {
//   const [tickets, setTickets] = useState([]);
//   const [faqs, setFaqs] = useState([]);
//   const [activeTab, setActiveTab] = useState('tickets');

//   const [expandedTicket, setExpandedTicket] = useState(null);
//   const [replies, setReplies] = useState({});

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
//       if (!replies[ticketId]) fetchReplies(ticketId);
//     }
//   };

//   const sendReply = async (ticketId) => {
//     if (!replyMessage.trim()) return;
//     try {
//       await api.post(`/api/help/tickets/${ticketId}/reply`, { message: replyMessage });
//       setReplyMessage('');
//       setReplyingTo(null);
//       fetchReplies(ticketId);
//       fetchTickets();
//     } catch (err) {
//       alert("Failed to send reply");
//     }
//   };

//   const deleteTicket = async (ticketId) => {
//     if (!window.confirm("Delete this ticket permanently?")) return;
//     try {
//       await api.delete(`/api/help/tickets/${ticketId}`);
//       setTickets(prev => prev.filter(t => t.id !== ticketId));
//     } catch (err) {
//       alert("Failed to delete ticket");
//     }
//   };

//   const addFaq = async () => {
//     if (!newFaq.question || !newFaq.answer) return;
//     try {
//       await api.post('/api/help/faqs', newFaq);
//       setNewFaq({ question: '', answer: '', target_role: 'all' });
//       fetchFaqs();
//     } catch (err) {
//       alert("Failed to add FAQ");
//     }
//   };

//   return (
//     <Container>
//       <Header>
//         <h1>Admin Help Center</h1>
//         <p>Manage all user complaints and FAQs</p>
//       </Header>

//       <TabContainer>
//         <Tab active={activeTab === 'tickets'} onClick={() => setActiveTab('tickets')}>
//           <FaTicketAlt /> All Complaints
//         </Tab>
//         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
//           <FaQuestionCircle /> Manage FAQs
//         </Tab>
//       </TabContainer>

//       {activeTab === 'tickets' && (
//         <TicketsContainer>
//           {tickets.length === 0 ? (
//             <EmptyState>No complaints received yet.</EmptyState>
//           ) : (
//             tickets.map(ticket => (
//               <TicketCard key={ticket.id}>
//                 <TicketHeader onClick={() => toggleTicket(ticket.id)}>
//                   <div>
//                     <TicketSubject>{ticket.subject}</TicketSubject>
//                     <TicketUser>
//                       {ticket.first_name} {ticket.last_name} • {ticket.role}
//                     </TicketUser>
//                   </div>

//                   <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                     {replies[ticket.id]?.length > 0 && <RepliedBadge>Replied</RepliedBadge>}
//                     <StatusBadge status={ticket.status}>{ticket.status}</StatusBadge>
//                     {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
//                   </div>
//                 </TicketHeader>

//                 <TicketMessage>{ticket.message}</TicketMessage>

//                 {/* Admin Reply Section */}
//                 {expandedTicket === ticket.id && (
//                   <ReplySection>
//                     <h4><FaReply /> Admin Reply</h4>
//                     {replies[ticket.id] && replies[ticket.id].length > 0 ? (
//                       replies[ticket.id].map(reply => (
//                         <ReplyItem key={reply.id}>
//                           <strong>{reply.first_name} {reply.last_name}</strong>
//                           <p>{reply.message}</p>
//                           <small>{new Date(reply.created_at).toLocaleString()}</small>
//                         </ReplyItem>
//                       ))
//                     ) : (
//                       <NoReply>No reply yet.</NoReply>
//                     )}

//                     <textarea
//                       placeholder="Write reply..."
//                       value={replyingTo === ticket.id ? replyMessage : ''}
//                       onChange={(e) => {
//                         setReplyingTo(ticket.id);
//                         setReplyMessage(e.target.value);
//                       }}
//                     />
//                     <ActionButtons>
//                       <ReplyButton onClick={() => sendReply(ticket.id)}>Send Reply</ReplyButton>
//                       <DeleteButton onClick={() => deleteTicket(ticket.id)}>
//                         <FaTrash /> Delete
//                       </DeleteButton>
//                     </ActionButtons>
//                   </ReplySection>
//                 )}
//               </TicketCard>
//             ))
//           )}
//         </TicketsContainer>
//       )}

//       {/* FAQ Tab (unchanged) */}
//       {activeTab === 'faq' && (
//               <FaqContainer>
//           <FaqFormCard>
//             <h2>Add New FAQ</h2>
//             <input
//               placeholder="Question"
//               value={newFaq.question}
//               onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
//             />
//             <textarea
//               placeholder="Answer"
//               rows="4"
//               value={newFaq.answer}
//               onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
//             />
//             <select 
//               value={newFaq.target_role} 
//               onChange={(e) => setNewFaq({ ...newFaq, target_role: e.target.value })}
//             >
//               <option value="all">All Users</option>
//               <option value="teacher">Teachers Only</option>
//               <option value="parent">Parents Only</option>
//             </select>
//             <button onClick={addFaq}>Add FAQ</button>
//           </FaqFormCard>

//           <h2>Existing FAQs ({faqs.length})</h2>
//           {faqs.map(faq => (
//             <FaqItem key={faq.id}>
//               <strong>Q: {faq.question}</strong>
//               <p><strong>A:</strong> {faq.answer}</p>
//               <small>Visible to: {faq.target_role === 'all' ? 'Everyone' : faq.target_role}</small>
//             </FaqItem>
//           ))}
//         </FaqContainer>
//       )}
//     </Container>
//   );
// };

// export default AdminHelpCenter;

// src/pages/Admin/AdminHelpCenter.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import {
  FaTicketAlt, FaQuestionCircle, FaReply, FaTrash,
  FaChevronDown, FaPlus, FaPaperPlane, FaInbox,
  FaLightbulb, FaUser, FaClock, FaCheckCircle,
} from 'react-icons/fa';

/* ══════════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════════ */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* ══════════════════════════════════════════════
   LAYOUT
══════════════════════════════════════════════ */
const Page = styled.div`
  padding: 28px 32px;
  min-height: 100vh;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px; }
  @media (max-width: 480px) { padding: 16px 14px; }
`;

const Header = styled.div`
  margin-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ${fadeUp} 0.4s ease both;

  h1 {
    margin: 0;
    font-size: clamp(1.4rem, 4vw, 1.85rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    transition: color 0.35s;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    font-size: 0.88rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }

  @media (max-width: 480px) {
    margin-bottom: 22px;
    h1 { font-size: 1.25rem; gap: 8px; }
  }
`;

const HeaderIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px ${({ theme }) => theme.primary}40;
  flex-shrink: 0;
`;

/* ══════════════════════════════════════════════
   STATS STRIP
══════════════════════════════════════════════ */
const StatsStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 28px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 10px;

    & > *:last-child {
      grid-column: 1 / -1;
    }
  }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  transition: background 0.35s, border-color 0.35s;
  animation: ${fadeUp} 0.45s ease both;
  animation-delay: ${({ $delay }) => $delay || '0s'};

  .icon {
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: ${({ $color }) => $color || '#3b82f6'}18;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .num {
    font-size: 1.4rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    line-height: 1;
    transition: color 0.35s;
  }

  .lbl {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-top: 3px;
    transition: color 0.35s;
  }
`;

/* ══════════════════════════════════════════════
   TABS
══════════════════════════════════════════════ */
const TabRow = styled.div`
  display: flex;
  gap: 6px;
  padding: 5px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 16px;
  margin-bottom: 24px;
  border: 1px solid ${({ theme }) => theme.border};
  width: fit-content;
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) { width: 100%; }
`;

const TabBtn = styled.button`
  padding: 10px 22px;
  border-radius: 12px;
  border: none;
  background: ${({ $active, theme }) => $active
    ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
    : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.primaryText : theme.muted};
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  transition: background 0.25s, color 0.25s, transform 0.15s;
  box-shadow: ${({ $active }) => $active ? '0 4px 12px rgba(0,0,0,0.18)' : 'none'};

  &:hover:not(:disabled) {
    background: ${({ $active, theme }) => !$active && theme.hoverBg};
    color: ${({ $active, theme }) => !$active && theme.text};
    transform: translateY(-1px);
  }

  @media (max-width: 480px) {
    flex: 1;
    padding: 10px 10px;
    font-size: 12px;
  }
`;

/* ══════════════════════════════════════════════
   CARD
══════════════════════════════════════════════ */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
  animation: ${fadeUp} 0.4s ease both;

  @media (max-width: 480px) { padding: 16px; border-radius: 16px; }
`;

const CardTitle = styled.h2`
  margin: 0 0 20px;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color 0.35s;
`;

/* ══════════════════════════════════════════════
   TICKET ITEMS
══════════════════════════════════════════════ */
const TicketList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TicketItem = styled.div`
  border: 1.5px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  overflow: hidden;
  background: ${({ theme }) => theme.backgroundAlt};
  transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;
  animation: ${fadeUp} 0.35s ease both;
  animation-delay: ${({ $index }) => `${($index || 0) * 0.05}s`};

  &:hover { box-shadow: ${({ theme }) => theme.shadow}; }
`;

const TicketHead = styled.div`
  padding: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 13px;

  @media (max-width: 600px) {
    flex-wrap: wrap;
    gap: 10px;
  }
`;

const TicketDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $status }) => $status === 'resolved' ? '#10b981' : '#f59e0b'};
  box-shadow: 0 0 0 3px ${({ $status }) => $status === 'resolved' ? '#10b98120' : '#f59e0b20'};
`;

const TicketInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const TicketSubjectText = styled.div`
  font-weight: 700;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.35s;
`;

const TicketMeta = styled.div`
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  margin-top: 3px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  transition: color 0.35s;
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;

  @media (max-width: 600px) { width: 100%; justify-content: flex-end; }
`;

const Badge = styled.span`
  padding: 4px 11px;
  border-radius: 50px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b98120' :
      $type === 'pending' ? '#f59e0b20' :
        $type === 'replied' ? theme.primary + '22' :
          theme.backgroundAlt};
  color: ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b981' :
      $type === 'pending' ? '#f59e0b' :
        $type === 'replied' ? theme.primary :
          theme.muted};
  border: 1px solid ${({ $type, theme }) =>
    $type === 'resolved' ? '#10b98130' :
      $type === 'pending' ? '#f59e0b30' :
        $type === 'replied' ? theme.primary + '44' :
          theme.border};
`;

const ChevronWrap = styled.div`
  color: ${({ theme }) => theme.muted};
  transition: transform 0.25s;
  transform: ${({ $open }) => $open ? 'rotate(180deg)' : 'rotate(0)'};
`;

const TicketBody = styled.div`
  padding: 0 16px 16px;
  animation: ${fadeUp} 0.3s ease both;
`;

const MessageBox = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 14px;
  font-size: 13.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text};
  margin-bottom: 16px;
  transition: background 0.35s, border-color 0.35s, color 0.35s;
`;

const DividerLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 12px;

  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.border};
  }
`;

const ReplyCard = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-left: 3px solid #10b981;
  border-radius: 12px;
  padding: 13px 14px;
  margin-bottom: 8px;
  transition: background 0.35s, border-color 0.35s;

  .name { font-size: 12px; font-weight: 700; font-family: 'Sora', sans-serif; color: #10b981; margin-bottom: 4px; }
  .msg  { font-size: 13.5px; color: ${({ theme }) => theme.text}; line-height: 1.6; transition: color 0.35s; }
  .time { font-size: 10.5px; color: ${({ theme }) => theme.muted}; font-family: 'JetBrains Mono', monospace; margin-top: 6px; }
`;

const NoReply = styled.div`
  text-align: center;
  padding: 20px;
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  font-style: italic;
  transition: color 0.35s;
`;

const ReplyBox = styled.div`
  margin-top: 14px;
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 13px 15px;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  resize: vertical;
  min-height: 90px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  margin-bottom: 10px;

  &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 480px) { flex-direction: column; }
`;

const ReplyBtn = styled.button`
  flex: 1;
  padding: 12px 16px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px ${({ theme }) => theme.primary}35;

  &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.55; cursor: not-allowed; }
`;

const DeleteBtn = styled.button`
  padding: 12px 16px;
  border-radius: 12px;
  border: none;
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.2s, transform 0.15s;
  white-space: nowrap;

  &:hover:not(:disabled) { background: rgba(239, 68, 68, 0.18); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

/* ══════════════════════════════════════════════
   FAQ SECTION
══════════════════════════════════════════════ */
const FaqGrid = styled.div`
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const FormGroup = styled.div`
  margin-bottom: 14px;

  label {
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 6px;
    transition: color 0.35s;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  cursor: pointer;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  appearance: none;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const AddFaqBtn = styled.button`
  width: 100%;
  padding: 13px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 5px 16px ${({ theme }) => theme.primary}35;
  margin-top: 4px;

  &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.55; cursor: not-allowed; }
`;

const FaqList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FaqItem = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1.5px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;
  transition: background 0.35s, border-color 0.35s;
  animation: ${fadeUp} 0.35s ease both;

  .q { font-weight: 700; font-size: 13.5px; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; margin-bottom: 8px; transition: color 0.35s; }
  .a { font-size: 13px; color: ${({ theme }) => theme.muted}; line-height: 1.65; transition: color 0.35s; }
  .meta { font-size: 10.5px; font-family: 'JetBrains Mono', monospace; color: ${({ theme }) => theme.muted}; margin-top: 8px; opacity: 0.7; }
`;

/* ══════════════════════════════════════════════
   EMPTY + SPINNER
══════════════════════════════════════════════ */
const EmptyState = styled.div`
  text-align: center;
  padding: 52px 20px;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;

  svg { opacity: 0.2; margin-bottom: 14px; }
  p { margin: 0; font-weight: 600; font-size: 14px; font-family: 'Sora', sans-serif; }
  small { font-size: 12px; }
`;

const Spinner = styled.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: ${spin} 0.7s linear infinite;
  display: inline-block;
`;

/* ══════════════════════════════════════════════
   CONFIRM DIALOG
══════════════════════════════════════════════ */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 16px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 380px;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  animation: ${fadeUp} 0.3s ease both;
  transition: background 0.35s, border-color 0.35s;

  h3 {
    margin: 0 0 10px;
    font-size: 1.05rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }
  p {
    margin: 0 0 22px;
    font-size: 13.5px;
    color: ${({ theme }) => theme.muted};
    font-family: 'Sora', sans-serif;
    line-height: 1.6;
    transition: color 0.35s;
  }
`;

const ModalBtns = styled.div`
  display: flex;
  gap: 10px;
  @media (max-width: 400px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ConfirmDeleteBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s, transform 0.15s;

  &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

/* ══════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════ */
const AdminHelpCenter = () => {
  const { addToast } = useToast();
  const theme = useTheme();

  const [tickets, setTickets] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [activeTab, setActiveTab] = useState('tickets');
  const [expandedTicket, setExpandedTicket] = useState(null);
  const [replies, setReplies] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [sendingReply, setSendingReply] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [loading, setLoading] = useState(true);

  const [newFaq, setNewFaq] = useState({ question: '', answer: '', target_role: 'all' });
  const [addingFaq, setAddingFaq] = useState(false);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [tRes, fRes] = await Promise.all([
        api.get('/api/help/tickets'),
        api.get('/api/help/faqs'),
      ]);
      setTickets(tRes.data || []);
      setFaqs(fRes.data || []);
    } catch {
      addToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchReplies = async (id) => {
    try {
      const res = await api.get(`/api/help/tickets/${id}/replies`);
      setReplies(prev => ({ ...prev, [id]: res.data }));
    } catch { /* silent */ }
  };

  const toggleTicket = (id) => {
    if (expandedTicket === id) { setExpandedTicket(null); return; }
    setExpandedTicket(id);
    if (!replies[id]) fetchReplies(id);
  };

  const sendReply = async (ticketId) => {
    if (!replyMessage.trim()) { addToast('Reply message is empty', 'warning'); return; }
    setSendingReply(ticketId);
    try {
      await api.post(`/api/help/tickets/${ticketId}/reply`, { message: replyMessage.trim() });
      addToast('Reply sent successfully!', 'success');
      setReplyMessage('');
      setReplyingTo(null);
      fetchReplies(ticketId);
      fetchAll();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to send reply', 'error');
    } finally {
      setSendingReply(null);
    }
  };

  const handleDeleteTicket = (id) => setConfirmDelete(id);

  const confirmDeleteTicket = async () => {
    const id = confirmDelete;
    setDeleting(id);
    try {
      await api.delete(`/api/help/tickets/${id}`);
      addToast('Ticket deleted successfully', 'success');
      setTickets(prev => prev.filter(t => t.id !== id));
      setConfirmDelete(null);
      if (expandedTicket === id) setExpandedTicket(null);
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to delete ticket', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const addFaq = async () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) {
      addToast('Please fill in both question and answer', 'warning');
      return;
    }
    setAddingFaq(true);
    try {
      await api.post('/api/help/faqs', {
        question: newFaq.question.trim(),
        answer: newFaq.answer.trim(),
        target_role: newFaq.target_role,
      });
      addToast('FAQ added successfully!', 'success');
      setNewFaq({ question: '', answer: '', target_role: 'all' });
      fetchAll();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to add FAQ', 'error');
    } finally {
      setAddingFaq(false);
    }
  };

  const pending = tickets.filter(t => t.status !== 'resolved').length;
  const resolved = tickets.filter(t => t.status === 'resolved').length;

  return (
    <Page>
      <Header>
        <h1>
          <HeaderIcon>
            <FaTicketAlt size={18} color="#fff" />
          </HeaderIcon>
          Admin Help Center
        </h1>
        <p>Manage all user complaints, tickets, and FAQs</p>
      </Header>

      {/* Stats */}
      <StatsStrip>
        <StatCard $color="#3b82f6" $delay="0s">
          <div className="icon"><FaInbox size={16} color="#3b82f6" /></div>
          <div><div className="num">{tickets.length}</div><div className="lbl">Total Tickets</div></div>
        </StatCard>
        <StatCard $color="#f59e0b" $delay="0.05s">
          <div className="icon"><FaClock size={16} color="#f59e0b" /></div>
          <div><div className="num">{pending}</div><div className="lbl">Pending</div></div>
        </StatCard>
        <StatCard $color="#10b981" $delay="0.1s">
          <div className="icon"><FaCheckCircle size={16} color="#10b981" /></div>
          <div><div className="num">{resolved}</div><div className="lbl">Resolved</div></div>
        </StatCard>
      </StatsStrip>

      {/* Tabs */}
      <TabRow>
        <TabBtn $active={activeTab === 'tickets'} onClick={() => setActiveTab('tickets')}>
          <FaTicketAlt size={12} /> Complaints
        </TabBtn>
        <TabBtn $active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
          <FaLightbulb size={12} /> Manage FAQs
        </TabBtn>
      </TabRow>

      {/* ── Tickets Tab ── */}
      {activeTab === 'tickets' && (
        <Card>
          <CardTitle>
            <FaInbox size={16} color={theme.primary} />
            All Complaints ({tickets.length})
          </CardTitle>

          {loading ? (
            <EmptyState><Spinner /><p style={{ marginTop: 14 }}>Loading tickets…</p></EmptyState>
          ) : tickets.length === 0 ? (
            <EmptyState>
              <FaTicketAlt size={36} />
              <p>No complaints received yet</p>
              <small>User tickets will appear here</small>
            </EmptyState>
          ) : (
            <TicketList>
              {tickets.map((ticket, i) => (
                <TicketItem key={ticket.id} $index={i}>
                  <TicketHead onClick={() => toggleTicket(ticket.id)}>
                    <TicketDot $status={ticket.status} />
                    <TicketInfo>
                      <TicketSubjectText>{ticket.subject}</TicketSubjectText>
                      <TicketMeta>
                        <FaUser size={9} />
                        {ticket.first_name} {ticket.last_name} · {ticket.role}
                      </TicketMeta>
                    </TicketInfo>
                    <BadgeRow>
                      {replies[ticket.id]?.length > 0 && (
                        <Badge $type="replied">Replied</Badge>
                      )}
                      <Badge $type={ticket.status}>{ticket.status}</Badge>
                      <ChevronWrap $open={expandedTicket === ticket.id}>
                        <FaChevronDown size={12} />
                      </ChevronWrap>
                    </BadgeRow>
                  </TicketHead>

                  {expandedTicket === ticket.id && (
                    <TicketBody>
                      <MessageBox>{ticket.message}</MessageBox>

                      <DividerLabel><FaReply size={9} /> Replies</DividerLabel>

                      {!replies[ticket.id] ? (
                        <NoReply><Spinner /></NoReply>
                      ) : replies[ticket.id].length === 0 ? (
                        <NoReply>No replies yet for this ticket.</NoReply>
                      ) : (
                        replies[ticket.id].map(reply => (
                          <ReplyCard key={reply.id}>
                            <div className="name">{reply.first_name} {reply.last_name}</div>
                            <div className="msg">{reply.message}</div>
                            <div className="time">{new Date(reply.created_at).toLocaleString()}</div>
                          </ReplyCard>
                        ))
                      )}

                      <ReplyBox>
                        <Textarea
                          placeholder="Write a reply to this ticket…"
                          value={replyingTo === ticket.id ? replyMessage : ''}
                          onChange={e => {
                            setReplyingTo(ticket.id);
                            setReplyMessage(e.target.value);
                          }}
                          disabled={sendingReply === ticket.id}
                        />
                        <ActionRow>
                          <ReplyBtn
                            onClick={() => sendReply(ticket.id)}
                            disabled={sendingReply === ticket.id || (replyingTo !== ticket.id && !replyMessage.trim())}
                          >
                            {sendingReply === ticket.id
                              ? <><Spinner /> Sending…</>
                              : <><FaPaperPlane size={12} /> Send Reply</>}
                          </ReplyBtn>
                          <DeleteBtn
                            onClick={() => handleDeleteTicket(ticket.id)}
                            disabled={deleting === ticket.id}
                          >
                            {deleting === ticket.id
                              ? <Spinner />
                              : <><FaTrash size={11} /> Delete</>}
                          </DeleteBtn>
                        </ActionRow>
                      </ReplyBox>
                    </TicketBody>
                  )}
                </TicketItem>
              ))}
            </TicketList>
          )}
        </Card>
      )}

      {/* ── FAQ Tab ── */}
      {activeTab === 'faq' && (
        <FaqGrid>
          {/* Add FAQ Form */}
          <Card>
            <CardTitle>
              <FaPlus size={14} color={theme.primary} /> Add New FAQ
            </CardTitle>
            <FormGroup>
              <label>Question</label>
              <Input
                placeholder="e.g. How do I reset my password?"
                value={newFaq.question}
                onChange={e => setNewFaq({ ...newFaq, question: e.target.value })}
                disabled={addingFaq}
              />
            </FormGroup>
            <FormGroup>
              <label>Answer</label>
              <Textarea
                placeholder="Provide a clear, helpful answer…"
                value={newFaq.answer}
                onChange={e => setNewFaq({ ...newFaq, answer: e.target.value })}
                disabled={addingFaq}
              />
            </FormGroup>
            <FormGroup>
              <label>Visible To</label>
              <Select
                value={newFaq.target_role}
                onChange={e => setNewFaq({ ...newFaq, target_role: e.target.value })}
                disabled={addingFaq}
              >
                <option value="all">All Users</option>
                <option value="teacher">Teachers Only</option>
                <option value="parent">Parents Only</option>
              </Select>
            </FormGroup>
            <AddFaqBtn
              onClick={addFaq}
              disabled={addingFaq || !newFaq.question.trim() || !newFaq.answer.trim()}
            >
              {addingFaq ? <><Spinner /> Adding…</> : <><FaPlus size={12} /> Add FAQ</>}
            </AddFaqBtn>
          </Card>

          {/* FAQ List */}
          <Card>
            <CardTitle>
              <FaQuestionCircle size={15} color={theme.primary} />
              Existing FAQs ({faqs.length})
            </CardTitle>
            {faqs.length === 0 ? (
              <EmptyState>
                <FaLightbulb size={36} />
                <p>No FAQs yet</p>
                <small>Add your first FAQ using the form</small>
              </EmptyState>
            ) : (
              <FaqList>
                {faqs.map(faq => (
                  <FaqItem key={faq.id}>
                    <div className="q">Q: {faq.question}</div>
                    <div className="a">A: {faq.answer}</div>
                    <div className="meta">
                      Visible to: {faq.target_role === 'all' ? 'Everyone' : faq.target_role}
                    </div>
                  </FaqItem>
                ))}
              </FaqList>
            )}
          </Card>
        </FaqGrid>
      )}

      {/* Delete Confirm Modal */}
      {confirmDelete !== null && (
        <Overlay onClick={() => setConfirmDelete(null)}>
          <Modal onClick={e => e.stopPropagation()}>
            <h3>Delete Ticket?</h3>
            <p>
              This will permanently delete the ticket and all its replies.
              This action cannot be undone.
            </p>
            <ModalBtns>
              <CancelBtn onClick={() => setConfirmDelete(null)}>Cancel</CancelBtn>
              <ConfirmDeleteBtn
                onClick={confirmDeleteTicket}
                disabled={deleting === confirmDelete}
              >
                {deleting === confirmDelete
                  ? <><Spinner /> Deleting…</>
                  : <><FaTrash size={11} /> Delete</>}
              </ConfirmDeleteBtn>
            </ModalBtns>
          </Modal>
        </Overlay>
      )}
    </Page>
  );
};

export default AdminHelpCenter;