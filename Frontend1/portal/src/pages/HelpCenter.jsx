// // import React, { useState, useEffect } from 'react';
// // import styled from 'styled-components';
// // import api from '../api/api';
// // import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaCheckCircle } from 'react-icons/fa';


// // const Container = styled.div`
// //   padding: 30px;
// //   max-width: 1100px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   text-align: center;
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.4rem;
// //     color: #1e293b;
// //   }
// //   p {
// //     color: #64748b;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const TabContainer = styled.div`
// //   display: flex;
// //   gap: 10px;
// //   margin-bottom: 30px;
// //   border-bottom: 2px solid #e2e8f0;
// // `;

// // const Tab = styled.button`
// //   padding: 14px 24px;
// //   border: none;
// //   background: ${props => props.active ? '#3b82f6' : 'transparent'};
// //   color: ${props => props.active ? 'white' : '#64748b'};
// //   border-radius: 8px 8px 0 0;
// //   font-weight: 600;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   transition: all 0.3s;

// //   &:hover {
// //     background: ${props => props.active ? '#3b82f6' : '#f1f5f9'};
// //   }
// // `;

// // const Card = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
// // `;

// // const Form = styled.form`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 16px;

// //   input, textarea {
// //     padding: 14px;
// //     border: 1px solid #cbd5e1;
// //     border-radius: 10px;
// //     font-size: 1rem;
// //   }

// //   button {
// //     padding: 14px;
// //     background: #3b82f6;
// //     color: white;
// //     border: none;
// //     border-radius: 10px;
// //     font-size: 1.05rem;
// //     font-weight: 600;
// //     cursor: pointer;
// //   }
// // `;

// // const TicketCard = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// //   border-left: 5px solid #3b82f6;
// // `;

// // const TicketHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   margin-bottom: 10px;
// // `;

// // const Status = styled.span`
// //   padding: 6px 14px;
// //   border-radius: 20px;
// //   font-size: 0.85rem;
// //   font-weight: 600;
// //   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
// //   color: white;
// // `;

// // const FaqItem = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// // `;

// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 60px 20px;
// //   color: #64748b;
// //   font-style: italic;
// // `;

// // const HelpCenter = () => {
// //   const [tickets, setTickets] = useState([]);
// //   const [faqs, setFaqs] = useState([]);
// //   const [activeTab, setActiveTab] = useState('submit');
// //   const [loading, setLoading] = useState(true);

// //   const [subject, setSubject] = useState('');
// //   const [message, setMessage] = useState('');
// //   const [submitting, setSubmitting] = useState(false);

// //   useEffect(() => {
// //     fetchData();
// //   }, []);

// //   const fetchData = async () => {
// //     try {
// //       const [ticketsRes, faqsRes] = await Promise.all([
// //         api.get('/api/help/my-tickets'),
// //         api.get('/api/help/faqs')
// //       ]);
// //       setTickets(ticketsRes.data);
// //       setFaqs(faqsRes.data);
// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!subject || !message) return;

// //     setSubmitting(true);
// //     try {
// //       await api.post('/api/help/tickets', { subject, message });
// //       alert("✅ Complaint submitted successfully!");
// //       setSubject('');
// //       setMessage('');
// //       fetchData();
// //       setActiveTab('my-tickets');
// //     } catch (err) {
// //       alert("Failed to submit complaint.");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Header>
// //         <h1>Help Center</h1>
// //         <p>We're here to help you with any issues or questions</p>
// //       </Header>

// //       <TabContainer>
// //         <Tab active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
// //           <FaPlus /> New Complaint
// //         </Tab>
// //         <Tab active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
// //           <FaTicketAlt /> My Tickets
// //         </Tab>
// //         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
// //           <FaQuestionCircle /> FAQs
// //         </Tab>
// //       </TabContainer>

// //       {activeTab === 'submit' && (
// //         <Card>
// //           <h2>Submit a New Issue</h2>
// //           <Form onSubmit={handleSubmit}>
// //             <input
// //               type="text"
// //               placeholder="Subject (e.g. Grade Error, Payment Issue)"
// //               value={subject}
// //               onChange={(e) => setSubject(e.target.value)}
// //               required
// //             />
// //             <textarea
// //               placeholder="Please explain your issue in detail..."
// //               rows="7"
// //               value={message}
// //               onChange={(e) => setMessage(e.target.value)}
// //               required
// //             />
// //             <button type="submit" disabled={submitting}>
// //               {submitting ? "Submitting..." : "Submit Complaint"}
// //             </button>
// //           </Form>
// //         </Card>
// //       )}

// //       {activeTab === 'my-tickets' && (
// //         <Card>
// //           <h2>My Tickets ({tickets.length})</h2>
// //           {tickets.length === 0 ? (
// //             <EmptyState>No tickets submitted yet.</EmptyState>
// //           ) : (
// //             tickets.map(ticket => (
// //               <TicketCard key={ticket.id}>
// //                 <TicketHeader>
// //                   <strong>{ticket.subject}</strong>
// //                   <Status status={ticket.status}>{ticket.status}</Status>
// //                 </TicketHeader>
// //                 <p>{ticket.message}</p>
// //                 <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
// //               </TicketCard>
// //             ))
// //           )}
// //         </Card>
// //       )}

// //       {activeTab === 'faq' && (
// //         <Card>
// //           <h2>Frequently Asked Questions</h2>
// //           {faqs.map(faq => (
// //             <FaqItem key={faq.id}>
// //               <strong>Q: {faq.question}</strong>
// //               <p>A: {faq.answer}</p>
// //             </FaqItem>
// //           ))}
// //         </Card>
// //       )}
// //     </Container>
// //   );
// // };

// // export default HelpCenter;






// // import React, { useState, useEffect } from 'react';
// // import styled from 'styled-components';
// // import api from '../api/api';
// // import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaChevronDown, FaChevronUp, FaReply } from 'react-icons/fa';


// // const Container = styled.div`
// //   padding: 30px;
// //   max-width: 1100px;
// //   margin: 0 auto;
// // `;

// // const Header = styled.div`
// //   text-align: center;
// //   margin-bottom: 40px;
// //   h1 {
// //     font-size: 2.4rem;
// //     color: #1e293b;
// //   }
// //   p {
// //     color: #64748b;
// //     font-size: 1.1rem;
// //   }
// // `;

// // const TabContainer = styled.div`
// //   display: flex;
// //   gap: 10px;
// //   margin-bottom: 30px;
// //   border-bottom: 2px solid #e2e8f0;
// // `;

// // const Tab = styled.button`
// //   padding: 14px 24px;
// //   border: none;
// //   background: ${props => props.active ? '#3b82f6' : 'transparent'};
// //   color: ${props => props.active ? 'white' : '#64748b'};
// //   border-radius: 8px 8px 0 0;
// //   font-weight: 600;
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   gap: 8px;
// //   transition: all 0.3s;

// //   &:hover {
// //     background: ${props => props.active ? '#3b82f6' : '#f1f5f9'};
// //   }
// // `;

// // const Card = styled.div`
// //   background: white;
// //   border-radius: 16px;
// //   padding: 30px;
// //   box-shadow: 0 10px 30px rgba(0,0,0,0.08);
// // `;

// // const Form = styled.form`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 16px;

// //   input, textarea {
// //     padding: 14px;
// //     border: 1px solid #cbd5e1;
// //     border-radius: 10px;
// //     font-size: 1rem;
// //   }

// //   button {
// //     padding: 14px;
// //     background: #3b82f6;
// //     color: white;
// //     border: none;
// //     border-radius: 10px;
// //     font-size: 1.05rem;
// //     font-weight: 600;
// //     cursor: pointer;
// //   }
// // `;

// // const TicketCard = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// //   border-left: 5px solid #3b82f6;
// // `;

// // const TicketHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   margin-bottom: 10px;
// // `;

// // const Status = styled.span`
// //   padding: 6px 14px;
// //   border-radius: 20px;
// //   font-size: 0.85rem;
// //   font-weight: 600;
// //   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
// //   color: white;
// // `;

// // const FaqItem = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// // `;

// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 60px 20px;
// //   color: #64748b;
// //   font-style: italic;
// // `;


// // const TicketCard = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// //   border-left: 5px solid #3b82f6;
// //   cursor: pointer;
// //   transition: all 0.3s;

// //   &:hover {
// //     box-shadow: 0 8px 20px rgba(0,0,0,0.1);
// //   }
// // `;

// // const TicketHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: center;
// // `;

// // const Status = styled.span`
// //   padding: 6px 14px;
// //   border-radius: 20px;
// //   font-size: 0.85rem;
// //   font-weight: 600;
// //   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
// //   color: white;
// // `;

// // const RepliesSection = styled.div`
// //   margin-top: 20px;
// //   padding-top: 15px;
// //   border-top: 1px solid #e2e8f0;
// // `;

// // const ReplyItem = styled.div`
// //   background: white;
// //   padding: 15px;
// //   border-radius: 10px;
// //   margin-bottom: 12px;
// //   border-left: 4px solid #10b981;
// // `;

// // const NoReply = styled.p`
// //   color: #64748b;
// //   font-style: italic;
// //   text-align: center;
// //   padding: 20px;
// // `;

// // const EmptyState = styled.div`
// //   text-align: center;
// //   padding: 60px 20px;
// //   color: #64748b;
// //   font-style: italic;
// // `;

// // const FaqItem = styled.div`
// //   background: #f8fafc;
// //   padding: 20px;
// //   border-radius: 12px;
// //   margin-bottom: 16px;
// // `;
// // const HelpCenter = () => {
// //   const [tickets, setTickets] = useState([]);
// //   const [faqs, setFaqs] = useState([]);
// //   const [activeTab, setActiveTab] = useState('submit');
// //   const [expandedTicket, setExpandedTicket] = useState(null);
// //   const [replies, setReplies] = useState({});
// //   const [loading, setLoading] = useState(true);

// //   const [subject, setSubject] = useState('');
// //   const [message, setMessage] = useState('');
// //   const [submitting, setSubmitting] = useState(false);

// //   useEffect(() => {
// //     fetchData();
// //   }, []);

// //   const fetchData = async () => {
// //     try {
// //       const [ticketsRes, faqsRes] = await Promise.all([
// //         api.get('/api/help/my-tickets'),
// //         api.get('/api/help/faqs')
// //       ]);
// //       setTickets(ticketsRes.data);
// //       setFaqs(faqsRes.data);
// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchReplies = async (ticketId) => {
// //     try {
// //       const res = await api.get(`/api/help/tickets/${ticketId}/replies`);
// //       setReplies(prev => ({ ...prev, [ticketId]: res.data }));
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   const toggleTicket = (ticketId) => {
// //     if (expandedTicket === ticketId) {
// //       setExpandedTicket(null);
// //     } else {
// //       setExpandedTicket(ticketId);
// //       if (!replies[ticketId]) {
// //         fetchReplies(ticketId);
// //       }
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!subject || !message) return;

// //     setSubmitting(true);
// //     try {
// //       await api.post('/api/help/tickets', { subject, message });
// //       alert("✅ Complaint submitted successfully!");
// //       setSubject('');
// //       setMessage('');
// //       fetchData();
// //       setActiveTab('my-tickets');
// //     } catch (err) {
// //       alert("Failed to submit complaint.");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Header>
// //         <h1>Help Center</h1>
// //         <p>We're here to help you with any issues or questions</p>
// //       </Header>

// //       <TabContainer>
// //         <Tab active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
// //           <FaPlus /> New Complaint
// //         </Tab>
// //         <Tab active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
// //           <FaTicketAlt /> My Tickets
// //         </Tab>
// //         <Tab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
// //           <FaQuestionCircle /> FAQs
// //         </Tab>
// //       </TabContainer>

// //       {/* Submit New Ticket */}
// //       {activeTab === 'submit' && (
// //         <Card>
// //           <h2>Submit a New Issue</h2>
// //           <Form onSubmit={handleSubmit}>
// //             <input
// //               type="text"
// //               placeholder="Subject (e.g. Grade Error, Payment Issue)"
// //               value={subject}
// //               onChange={(e) => setSubject(e.target.value)}
// //               required
// //             />
// //             <textarea
// //               placeholder="Please explain your issue in detail..."
// //               rows="7"
// //               value={message}
// //               onChange={(e) => setMessage(e.target.value)}
// //               required
// //             />
// //             <button type="submit" disabled={submitting}>
// //               {submitting ? "Submitting..." : "Submit Complaint"}
// //             </button>
// //           </Form>
// //         </Card>
// //       )}

// //       {/* My Tickets - Now Expandable */}
// //       {activeTab === 'my-tickets' && (
// //         <Card>
// //           <h2>My Tickets ({tickets.length})</h2>
// //           {tickets.length === 0 ? (
// //             <EmptyState>No tickets submitted yet.</EmptyState>
// //           ) : (
// //             tickets.map(ticket => (
// //               <TicketCard key={ticket.id}>
// //                 <TicketHeader onClick={() => toggleTicket(ticket.id)}>
// //                   <div>
// //                     <strong>{ticket.subject}</strong>
// //                     <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
// //                   </div>
// //                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
// //                     <Status status={ticket.status}>{ticket.status}</Status>
// //                     {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
// //                   </div>
// //                 </TicketHeader>

// //                 <p>{ticket.message}</p>

// //                 {/* Admin Replies Section */}
// //                 {expandedTicket === ticket.id && (
// //                   <RepliesSection>
// //                     <h4><FaReply /> Admin Replies</h4>
// //                     {replies[ticket.id] && replies[ticket.id].length > 0 ? (
// //                       replies[ticket.id].map(reply => (
// //                         <ReplyItem key={reply.id}>
// //                           <strong>{reply.first_name} {reply.last_name} ({reply.role})</strong>
// //                           <p>{reply.message}</p>
// //                           <small>{new Date(reply.created_at).toLocaleString()}</small>
// //                         </ReplyItem>
// //                       ))
// //                     ) : (
// //                       <NoReply>No reply from admin yet.</NoReply>
// //                     )}
// //                   </RepliesSection>
// //                 )}
// //               </TicketCard>
// //             ))
// //           )}
// //         </Card>
// //       )}

// //       {/* FAQs */}
// //       {activeTab === 'faq' && (
// //         <Card>
// //           <h2>Frequently Asked Questions</h2>
// //           {faqs.map(faq => (
// //             <FaqItem key={faq.id}>
// //               <strong>Q: {faq.question}</strong>
// //               <p>A: {faq.answer}</p>
// //             </FaqItem>
// //           ))}
// //         </Card>
// //       )}
// //     </Container>
// //   );
// // };

// // export default HelpCenter;



// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/api';
// import { FaPlus, FaTicketAlt, FaQuestionCircle, FaClock, FaChevronDown, FaChevronUp, FaReply, FaArrowLeft } from 'react-icons/fa';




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


// const Status = styled.span`
//   padding: 6px 14px;
//   border-radius: 20px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   background: ${props => props.status === 'resolved' ? '#10b981' : '#f59e0b'};
//   color: white;
// `;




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


// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: #f1f5f9;
//   color: #475569;
//   border: none;
//   padding: 10px 18px;
//   border-radius: 10px;
//   font-size: 1rem;
//   font-weight: 500;
//   cursor: pointer;
//   margin-bottom: 25px;
//   transition: all 0.3s;

//   &:hover {
//     background: #e2e8f0;
//     transform: translateX(-4px);
//   }
// `;




// const HelpCenter = () => {
//   const navigate = useNavigate();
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

//   const hasReply = (ticketId) => {
//     return replies[ticketId] && replies[ticketId].length > 0;
//   };

//   return (
//     <Container>
//       {/* Back Button */}
//       <BackButton onClick={() => navigate(-1)}>
//         <FaArrowLeft /> Back to Dashboard
//       </BackButton>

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

//       {/* My Tickets */}
//       {activeTab === 'my-tickets' && (
//         <Card>
//           <h2>My Tickets ({tickets.length})</h2>
//           {tickets.length === 0 ? (
//             <EmptyState>No tickets submitted yet.</EmptyState>
//           ) : (
//             tickets.map(ticket => (
//               <TicketCard key={ticket.id}>
//                 <TicketHeader onClick={() => toggleTicket(ticket.id)}>
//                   <div style={{ flex: 1 }}>
//                     <strong>{ticket.subject}</strong>
//                     <small><FaClock /> {new Date(ticket.created_at).toLocaleDateString()}</small>
//                   </div>

//                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     {hasReply(ticket.id) && <RepliedBadge>Replied</RepliedBadge>}
//                     <Status status={ticket.status}>{ticket.status}</Status>
//                     {expandedTicket === ticket.id ? <FaChevronUp /> : <FaChevronDown />}
//                   </div>
//                 </TicketHeader>

//                 <p>{ticket.message}</p>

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


// // src/pages/HelpCenter.jsx
// import React, { useState, useEffect } from 'react';
// import styled, { keyframes, useTheme } from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/api';
// import { useToast } from '../components/Global/Toast';
// import {
//   FaPlus, FaTicketAlt, FaQuestionCircle, FaClock,
//   FaChevronDown, FaChevronUp, FaReply, FaArrowLeft,
//   FaInbox, FaLightbulb, FaCircle, FaPaperPlane,
// } from 'react-icons/fa';

// /* ══════════════════════════════════════════════
//    ANIMATIONS
// ══════════════════════════════════════════════ */
// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(18px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const shimmer = keyframes`
//   0%   { background-position: -400px 0; }
//   100% { background-position:  400px 0; }
// `;

// const pulse = keyframes`
//   0%, 100% { box-shadow: 0 0 0 0 rgba(59,130,246,0.35); }
//   50%       { box-shadow: 0 0 0 8px rgba(59,130,246,0); }
// `;

// const spin = keyframes`
//   to { transform: rotate(360deg); }
// `;

// /* ══════════════════════════════════════════════
//    LAYOUT
// ══════════════════════════════════════════════ */
// const Page = styled.div`
//  position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   padding: 24px 20px 60px;


//   @media (max-width: 480px) { padding: 16px 14px 48px; }
// `;

// const Inner = styled.div`
//   max-width: 860px;
//   margin: 0 auto;
// `;

// const BackBtn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   padding: 9px 18px;
//   border-radius: 50px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.muted};
//   font-size: 13px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   margin-bottom: 28px;
//   transition: background 0.2s, color 0.2s, transform 0.2s;

//   &:hover {
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.text};
//     transform: translateX(-3px);
//   }
// `;

// const HeroSection = styled.div`
//   text-align: center;
//   margin-bottom: 36px;
//   animation: ${fadeUp} 0.5s ease both;
// `;

// const HeroIcon = styled.div`
//   width: 64px;
//   height: 64px;
//   border-radius: 20px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 16px;
//   box-shadow: 0 8px 24px ${({ theme }) => theme.primary}40;
//   animation: ${pulse} 2.5s infinite;
// `;

// const HeroTitle = styled.h1`
//   margin: 0 0 8px;
//   font-size: clamp(1.5rem, 5vw, 2rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const HeroSub = styled.p`
//   margin: 0;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;
//   font-family: 'JetBrains Mono', monospace;
//   letter-spacing: 0.04em;
//   transition: color 0.35s;
// `;

// /* ══════════════════════════════════════════════
//    TABS
// ══════════════════════════════════════════════ */
// const TabRow = styled.div`
//   display: flex;
//   gap: 6px;
//   padding: 5px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border-radius: 16px;
//   margin-bottom: 28px;
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.35s, border-color 0.35s;

//   @media (max-width: 480px) { gap: 4px; }
// `;

// const TabBtn = styled.button`
//   flex: 1;
//   padding: 11px 10px;
//   border-radius: 12px;
//   border: none;
//   background: ${({ $active, theme }) => $active
//     ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
//     : 'transparent'};
//   color: ${({ $active, theme }) => $active ? theme.primaryText : theme.muted};
//   font-size: 12.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 7px;
//   transition: background 0.25s, color 0.25s, transform 0.15s;
//   box-shadow: ${({ $active }) => $active ? '0 4px 12px rgba(0,0,0,0.18)' : 'none'};
//   white-space: nowrap;

//   &:hover:not(:disabled) {
//     background: ${({ $active, theme }) => !$active && theme.hoverBg};
//     color: ${({ $active, theme }) => !$active && theme.text};
//     transform: translateY(-1px);
//   }

//   @media (max-width: 380px) {
//     font-size: 11px;
//     gap: 4px;
//     padding: 10px 6px;
//   }
// `;

// /* ══════════════════════════════════════════════
//    CARD
// ══════════════════════════════════════════════ */
// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 24px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
//   animation: ${fadeUp} 0.4s ease both;

//   @media (max-width: 480px) { padding: 18px 16px; border-radius: 16px; }
// `;

// const SectionTitle = styled.h2`
//   margin: 0 0 20px;
//   font-size: 1rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   transition: color 0.35s;
// `;

// /* ══════════════════════════════════════════════
//    FORM
// ══════════════════════════════════════════════ */
// const FormGroup = styled.div`
//   margin-bottom: 14px;

//   label {
//     display: block;
//     font-size: 11px;
//     font-weight: 700;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.07em;
//     color: ${({ theme }) => theme.muted};
//     margin-bottom: 7px;
//   }
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 13px 15px;
//   border-radius: 12px;
//   border: 1.5px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 13px 15px;
//   border-radius: 12px;
//   border: 1.5px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   outline: none;
//   resize: vertical;
//   min-height: 130px;
//   box-sizing: border-box;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
// `;

// const SubmitBtn = styled.button`
//   width: 100%;
//   padding: 14px;
//   border-radius: 14px;
//   border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: ${({ theme }) => theme.primaryText};
//   font-size: 14px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 9px;
//   margin-top: 6px;
//   transition: opacity 0.2s, transform 0.15s;
//   box-shadow: 0 6px 18px ${({ theme }) => theme.primary}40;

//   &:hover:not(:disabled) { opacity: 0.88; transform: translateY(-2px); }
//   &:active { transform: scale(0.97); }
//   &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
// `;

// /* ══════════════════════════════════════════════
//    TICKET ITEMS
// ══════════════════════════════════════════════ */
// const TicketList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const TicketItem = styled.div`
//   border: 1.5px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
//   overflow: hidden;
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

//   &:hover { box-shadow: ${({ theme }) => theme.shadow}; }
// `;

// const TicketHead = styled.div`
//   padding: 16px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 12px;

//   @media (max-width: 480px) { gap: 10px; }
// `;

// const TicketDot = styled.div`
//   width: 10px;
//   height: 10px;
//   border-radius: 50%;
//   flex-shrink: 0;
//   background: ${({ $status }) => $status === 'resolved' ? '#10b981' : '#f59e0b'};
//   box-shadow: 0 0 0 3px ${({ $status }) => $status === 'resolved' ? '#10b98120' : '#f59e0b20'};
// `;

// const TicketInfo = styled.div`
//   flex: 1;
//   min-width: 0;
// `;

// const TicketSubject = styled.div`
//   font-weight: 700;
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
// `;

// const TicketMeta = styled.div`
//   font-size: 11.5px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
//   margin-top: 3px;
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   transition: color 0.35s;
// `;

// const BadgeRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   flex-shrink: 0;
// `;

// const Badge = styled.span`
//   padding: 4px 11px;
//   border-radius: 50px;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   background: ${({ $type, theme }) =>
//     $type === 'resolved' ? '#10b98120' :
//       $type === 'pending' ? '#f59e0b20' :
//         $type === 'replied' ? theme.primary + '22' :
//           theme.backgroundAlt};
//   color: ${({ $type, theme }) =>
//     $type === 'resolved' ? '#10b981' :
//       $type === 'pending' ? '#f59e0b' :
//         $type === 'replied' ? theme.primary :
//           theme.muted};
//   border: 1px solid ${({ $type, theme }) =>
//     $type === 'resolved' ? '#10b98130' :
//       $type === 'pending' ? '#f59e0b30' :
//         $type === 'replied' ? theme.primary + '44' :
//           theme.border};
// `;

// const ChevronBtn = styled.div`
//   color: ${({ theme }) => theme.muted};
//   transition: transform 0.25s, color 0.2s;
//   transform: ${({ $open }) => $open ? 'rotate(180deg)' : 'rotate(0)'};
// `;

// const TicketBody = styled.div`
//   padding: 0 16px 16px;
//   animation: ${fadeUp} 0.3s ease both;
// `;

// const MessageBox = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 12px;
//   padding: 14px;
//   font-size: 13.5px;
//   line-height: 1.65;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, border-color 0.35s, color 0.35s;
//   margin-bottom: 14px;
// `;

// const DividerLabel = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 12px;

//   &::before, &::after {
//     content: '';
//     flex: 1;
//     height: 1px;
//     background: ${({ theme }) => theme.border};
//   }
// `;

// const ReplyCard = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-left: 3px solid #10b981;
//   border-radius: 12px;
//   padding: 13px 14px;
//   margin-bottom: 8px;
//   transition: background 0.35s, border-color 0.35s;

//   .name {
//     font-size: 12px;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: #10b981;
//     margin-bottom: 4px;
//   }
//   .msg {
//     font-size: 13.5px;
//     color: ${({ theme }) => theme.text};
//     line-height: 1.6;
//     transition: color 0.35s;
//   }
//   .time {
//     font-size: 10.5px;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     margin-top: 6px;
//   }
// `;

// const NoReply = styled.div`
//   text-align: center;
//   padding: 24px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 13px;
//   font-style: italic;
//   transition: color 0.35s;
// `;

// /* ══════════════════════════════════════════════
//    FAQ
// ══════════════════════════════════════════════ */
// const FaqList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `;

// const FaqItem = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1.5px solid ${({ theme }) => theme.border};
//   border-radius: 14px;
//   overflow: hidden;
//   transition: background 0.35s, border-color 0.35s;
// `;

// const FaqQuestion = styled.div`
//   padding: 16px;
//   font-weight: 700;
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   cursor: pointer;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 12px;
//   transition: color 0.35s;

//   &:hover { color: ${({ theme }) => theme.primary}; }
// `;

// const FaqAnswer = styled.div`
//   padding: 0 16px 16px;
//   font-size: 13.5px;
//   line-height: 1.7;
//   color: ${({ theme }) => theme.muted};
//   animation: ${fadeUp} 0.25s ease both;
//   transition: color 0.35s;
// `;

// /* ══════════════════════════════════════════════
//    EMPTY + SPINNER
// ══════════════════════════════════════════════ */
// const EmptyState = styled.div`
//   text-align: center;
//   padding: 52px 20px;
//   color: ${({ theme }) => theme.muted};
//   transition: color 0.35s;

//   svg { opacity: 0.2; margin-bottom: 14px; }
//   p { margin: 0; font-weight: 600; font-size: 14px; font-family: 'Sora', sans-serif; }
//   small { font-size: 12px; }
// `;

// const Spinner = styled.div`
//   width: 16px;
//   height: 16px;
//   border-radius: 50%;
//   border: 2px solid currentColor;
//   border-top-color: transparent;
//   animation: ${spin} 0.7s linear infinite;
//   display: inline-block;
// `;

// /* ══════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════ */
// const HelpCenter = () => {
//   const navigate = useNavigate();
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [tickets, setTickets] = useState([]);
//   const [faqs, setFaqs] = useState([]);
//   const [activeTab, setActiveTab] = useState('submit');
//   const [expandedTicket, setExpandedTicket] = useState(null);
//   const [expandedFaq, setExpandedFaq] = useState(null);
//   const [replies, setReplies] = useState({});
//   const [loadingData, setLoadingData] = useState(true);

//   const [subject, setSubject] = useState('');
//   const [message, setMessage] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => { fetchData(); }, []);

//   const fetchData = async () => {
//     try {
//       setLoadingData(true);
//       const [ticketsRes, faqsRes] = await Promise.all([
//         api.get('/api/help/my-tickets'),
//         api.get('/api/help/faqs'),
//       ]);
//       setTickets(ticketsRes.data || []);
//       setFaqs(faqsRes.data || []);
//     } catch (err) {
//       addToast('Failed to load help center data', 'error');
//     } finally {
//       setLoadingData(false);
//     }
//   };

//   const fetchReplies = async (ticketId) => {
//     try {
//       const res = await api.get(`/api/help/tickets/${ticketId}/replies`);
//       setReplies(prev => ({ ...prev, [ticketId]: res.data }));
//     } catch {
//       /* silent — will show "no reply" */
//     }
//   };

//   const toggleTicket = (id) => {
//     if (expandedTicket === id) { setExpandedTicket(null); return; }
//     setExpandedTicket(id);
//     if (!replies[id]) fetchReplies(id);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!subject.trim() || !message.trim()) {
//       addToast('Please fill in both subject and message', 'warning');
//       return;
//     }
//     setSubmitting(true);
//     try {
//       await api.post('/api/help/tickets', { subject: subject.trim(), message: message.trim() });
//       addToast('Complaint submitted successfully!', 'success');
//       setSubject('');
//       setMessage('');
//       fetchData();
//       setActiveTab('my-tickets');
//     } catch (err) {
//       const msg = err.response?.data?.error || 'Failed to submit complaint';
//       addToast(msg, 'error');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Page>
//       <Inner>
//         <BackBtn onClick={() => navigate(-1)}>
//           <FaArrowLeft size={12} /> Back to Dashboard
//         </BackBtn>

//         <HeroSection>
//           <HeroIcon>
//             <FaQuestionCircle size={28} color="#fff" />
//           </HeroIcon>
//           <HeroTitle>Help Center</HeroTitle>
//           <HeroSub>We're here to help — anytime, any issue</HeroSub>
//         </HeroSection>

//         <TabRow>
//           <TabBtn $active={activeTab === 'submit'} onClick={() => setActiveTab('submit')}>
//             <FaPlus size={11} /> New Ticket
//           </TabBtn>
//           <TabBtn $active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
//             <FaTicketAlt size={11} /> My Tickets
//             {tickets.length > 0 && (
//               <span style={{
//                 background: 'rgba(255,255,255,0.25)',
//                 borderRadius: '50px',
//                 padding: '1px 7px',
//                 fontSize: '10px',
//               }}>{tickets.length}</span>
//             )}
//           </TabBtn>
//           <TabBtn $active={activeTab === 'faq'} onClick={() => setActiveTab('faq')}>
//             <FaLightbulb size={11} /> FAQs
//           </TabBtn>
//         </TabRow>

//         {/* ── Submit Tab ── */}
//         {activeTab === 'submit' && (
//           <Card>
//             <SectionTitle>
//               <FaPaperPlane size={15} color={theme.primary} />
//               Submit a New Issue
//             </SectionTitle>
//             <form onSubmit={handleSubmit}>
//               <FormGroup>
//                 <label>Subject</label>
//                 <Input
//                   value={subject}
//                   onChange={e => setSubject(e.target.value)}
//                   placeholder="e.g. Grade Error, Payment Issue, Login Problem"
//                   disabled={submitting}
//                 />
//               </FormGroup>
//               <FormGroup>
//                 <label>Your Message</label>
//                 <Textarea
//                   value={message}
//                   onChange={e => setMessage(e.target.value)}
//                   placeholder="Please describe your issue in detail..."
//                   disabled={submitting}
//                 />
//               </FormGroup>
//               <SubmitBtn type="submit" disabled={submitting || !subject.trim() || !message.trim()}>
//                 {submitting ? <><Spinner /> Submitting…</> : <><FaPaperPlane size={13} /> Submit Complaint</>}
//               </SubmitBtn>
//             </form>
//           </Card>
//         )}

//         {/* ── My Tickets Tab ── */}
//         {activeTab === 'my-tickets' && (
//           <Card>
//             <SectionTitle>
//               <FaInbox size={15} color={theme.primary} />
//               My Tickets ({tickets.length})
//             </SectionTitle>

//             {loadingData ? (
//               <EmptyState><Spinner /><p style={{ marginTop: 14 }}>Loading…</p></EmptyState>
//             ) : tickets.length === 0 ? (
//               <EmptyState>
//                 <FaTicketAlt size={36} />
//                 <p>No tickets yet</p>
//                 <small>Submit your first complaint from the New Ticket tab</small>
//               </EmptyState>
//             ) : (
//               <TicketList>
//                 {tickets.map(ticket => (
//                   <TicketItem key={ticket.id}>
//                     <TicketHead onClick={() => toggleTicket(ticket.id)}>
//                       <TicketDot $status={ticket.status} />
//                       <TicketInfo>
//                         <TicketSubject>{ticket.subject}</TicketSubject>
//                         <TicketMeta>
//                           <FaClock size={9} />
//                           {new Date(ticket.created_at).toLocaleDateString('en-GB', {
//                             day: 'numeric', month: 'short', year: 'numeric',
//                           })}
//                         </TicketMeta>
//                       </TicketInfo>
//                       <BadgeRow>
//                         {replies[ticket.id]?.length > 0 && (
//                           <Badge $type="replied">Replied</Badge>
//                         )}
//                         <Badge $type={ticket.status}>{ticket.status}</Badge>
//                         <ChevronBtn $open={expandedTicket === ticket.id}>
//                           <FaChevronDown size={12} />
//                         </ChevronBtn>
//                       </BadgeRow>
//                     </TicketHead>

//                     {expandedTicket === ticket.id && (
//                       <TicketBody>
//                         <MessageBox>{ticket.message}</MessageBox>
//                         <DividerLabel><FaReply size={10} />Admin Replies</DividerLabel>

//                         {!replies[ticket.id] ? (
//                           <NoReply><Spinner /></NoReply>
//                         ) : replies[ticket.id].length === 0 ? (
//                           <NoReply>No admin reply yet. We'll get back to you soon.</NoReply>
//                         ) : (
//                           replies[ticket.id].map(reply => (
//                             <ReplyCard key={reply.id}>
//                               <div className="name">
//                                 {reply.first_name} {reply.last_name} · {reply.role}
//                               </div>
//                               <div className="msg">{reply.message}</div>
//                               <div className="time">
//                                 {new Date(reply.created_at).toLocaleString()}
//                               </div>
//                             </ReplyCard>
//                           ))
//                         )}
//                       </TicketBody>
//                     )}
//                   </TicketItem>
//                 ))}
//               </TicketList>
//             )}
//           </Card>
//         )}

//         {/* ── FAQ Tab ── */}
//         {activeTab === 'faq' && (
//           <Card>
//             <SectionTitle>
//               <FaLightbulb size={15} color={theme.primary} />
//               Frequently Asked Questions
//             </SectionTitle>
//             {loadingData ? (
//               <EmptyState><Spinner /></EmptyState>
//             ) : faqs.length === 0 ? (
//               <EmptyState>
//                 <FaQuestionCircle size={36} />
//                 <p>No FAQs yet</p>
//                 <small>Check back soon for helpful answers</small>
//               </EmptyState>
//             ) : (
//               <FaqList>
//                 {faqs.map(faq => (
//                   <FaqItem key={faq.id}>
//                     <FaqQuestion onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}>
//                       <span>{faq.question}</span>
//                       <ChevronBtn $open={expandedFaq === faq.id} style={{ flexShrink: 0 }}>
//                         <FaChevronDown size={12} />
//                       </ChevronBtn>
//                     </FaqQuestion>
//                     {expandedFaq === faq.id && (
//                       <FaqAnswer>{faq.answer}</FaqAnswer>
//                     )}
//                   </FaqItem>
//                 ))}
//               </FaqList>
//             )}
//           </Card>
//         )}
//       </Inner>
//     </Page>
//   );
// };

// export default HelpCenter;


// src/pages/HelpCenter.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useToast } from '../components/Global/Toast';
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
            <FaPlus size={13} /> New Ticket
          </TabBtn>
          <TabBtn $active={activeTab === 'my-tickets'} onClick={() => setActiveTab('my-tickets')}>
            <FaTicketAlt size={13} /> My Tickets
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
              Submit a New Ticket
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
                {submitting ? <><Spinner /> Submitting...</> : <><FaPaperPlane /> Submit Ticket</>}
              </SubmitBtn>
            </form>
          </Card>
        )}

        {/* My Tickets Tab */}
        {activeTab === 'my-tickets' && (
          <Card>
            <SectionTitle>
              <FaInbox size={18} color={theme.primary} />
              My Tickets ({tickets.length})
            </SectionTitle>

            {loadingData ? (
              <EmptyState><Spinner /><p>Loading your tickets...</p></EmptyState>
            ) : tickets.length === 0 ? (
              <EmptyState>
                <FaTicketAlt size={48} />
                <p>No tickets yet</p>
                <small>Submit your first request from the New Ticket tab</small>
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