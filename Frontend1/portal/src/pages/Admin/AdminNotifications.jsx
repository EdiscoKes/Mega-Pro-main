// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import api from '../../api/api'; // your axios instance

// // Icons
// import { FaPlus, FaEdit, FaTrash, FaBell, FaUsers, FaChalkboardTeacher, FaExclamationTriangle } from 'react-icons/fa';

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const PageContainer = styled.div`
//   padding: 24px;
//   max-width: 1100px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 32px;
//   flex-wrap: wrap;
//   gap: 16px;
// `;

// const Title = styled.h1`
//   font-size: 2rem;
//   color: #1a3c34;
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const CreateButton = styled.button`
//   background: #2e7d32;
//   color: white;
//   border: none;
//   padding: 12px 24px;
//   border-radius: 50px;
//   font-weight: 600;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   transition: all 0.2s;

//   &:hover {
//     background: #1b5e20;
//     transform: translateY(-2px);
//   }
// `;

// const FormSection = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 28px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.08);
//   margin-bottom: 40px;
// `;

// const FormGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 20px;

//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   font-size: 1rem;
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   min-height: 120px;
//   font-size: 1rem;
//   resize: vertical;
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   font-size: 1rem;
//   background: white;
// `;

// const SubmitButton = styled.button`
//   grid-column: 1 / -1;
//   background: #1976d2;
//   color: white;
//   border: none;
//   padding: 14px;
//   border-radius: 8px;
//   font-size: 1.1rem;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.2s;

//   &:hover {
//     background: #1565c0;
//   }

//   &:disabled {
//     background: #ccc;
//     cursor: not-allowed;
//   }
// `;

// const ListSection = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 28px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.08);
// `;

// const NotificationItem = styled.div`
//   padding: 20px;
//   border-bottom: 1px solid #eee;
//   display: flex;
//   flex-direction: column;
//   gap: 12px;

//   &:last-child {
//     border-bottom: none;
//   }

//   .header {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     flex-wrap: wrap;
//     gap: 12px;
//   }

//   .title {
//     font-size: 1.3rem;
//     font-weight: 600;
//     color: #1a3c34;
//   }

//   .meta {
//     color: #666;
//     font-size: 0.9rem;
//     display: flex;
//     gap: 16px;
//     flex-wrap: wrap;
//   }

//   .actions {
//     display: flex;
//     gap: 12px;
//   }

//   .edit-btn {
//     color: #1976d2;
//     background: none;
//     border: none;
//     cursor: pointer;
//     font-size: 1.1rem;
//   }

//   .delete-btn {
//     color: #d32f2f;
//     background: none;
//     border: none;
//     cursor: pointer;
//     font-size: 1.1rem;
//   }
// `;

// // ────────────────────────────────────────────────
// // Main Component: Admin Notifications / Announcements
// // ────────────────────────────────────────────────

// const AdminNotifications = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState({
//     title: '',
//     message: '',
//     type: 'announcement',
//     target_role: 'all',
//     target_user_id: '',
//     priority: 'normal'
//   });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch all notifications
//   useEffect(() => {
//     const fetchNotifications = async () => {
//       try {
//         const res = await api.get('/api/notifications'); // your admin endpoint
//         setNotifications(res.data.notifications || []);
//       } catch (err) {
//         console.error("Failed to load notifications:", err);
//         setError("Could not load notifications");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNotifications();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError(null);

//     try {
//       const res = await api.post('/api/notifications', formData);
//       setNotifications(prev => [res.data.notification, ...prev]);
//       setFormData({
//         title: '',
//         message: '',
//         type: 'announcement',
//         target_role: 'all',
//         target_user_id: '',
//         priority: 'normal'
//       });
//       alert("Announcement created successfully!");
//     } catch (err) {
//       console.error("Create failed:", err);
//       setError(err.response?.data?.message || "Failed to create announcement");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this announcement?")) return;

//     try {
//       await api.delete(`/api/notifications/${id}`);
//       setNotifications(prev => prev.filter(n => n.id !== id));
//       alert("Announcement deleted");
//     } catch (err) {
//       alert("Failed to delete");
//     }
//   };

//   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading announcements...</div>;

//   return (
//     <PageContainer>
//       <Header>
//         <Title>
//           <FaBell /> Manage Announcements & Notifications
//         </Title>
//       </Header>

//       {/* Create Form */}
//       <FormSection>
//         <h2>Create New Announcement</h2>
//         {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}

//         <form onSubmit={handleSubmit}>
//           <FormGrid>
//             <div>
//               <label>Title</label>
//               <Input
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="e.g., School Closure Notice"
//                 required
//               />
//             </div>

//             <div>
//               <label>Target</label>
//               <Select
//                 name="target_role"
//                 value={formData.target_role}
//                 onChange={handleInputChange}
//               >
//                 <option value="all">All Users</option>
//                 <option value="parent">Parents Only</option>
//                 <option value="teacher">Teachers Only</option>
//                 <option value="admin">Admins Only</option>
//               </Select>
//             </div>

//             <div style={{ gridColumn: '1 / -1' }}>
//               <label>Message</label>
//               <Textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleInputChange}
//                 placeholder="Write the full announcement here..."
//                 required
//               />
//             </div>

//             <div>
//               <label>Priority</label>
//               <Select name="priority" value={formData.priority} onChange={handleInputChange}>
//                 <option value="low">Low</option>
//                 <option value="normal">Normal</option>
//                 <option value="high">High</option>
//                 <option value="urgent">Urgent</option>
//               </Select>
//             </div>

//             <SubmitButton type="submit" disabled={submitting}>
//               {submitting ? 'Creating...' : 'Create Announcement'}
//             </SubmitButton>
//           </FormGrid>
//         </form>
//       </FormSection>

//       {/* List of Existing Notifications */}
//       <ListSection>
//         <h2>All Announcements & Notifications</h2>

//         {notifications.length === 0 ? (
//           <p style={{ textAlign: 'center', color: '#777', padding: '40px 0' }}>
//             No announcements yet.
//           </p>
//         ) : (
//           notifications.map((notif) => (
//             <NotificationItem key={notif.id}>
//               <div className="header">
//                 <div className="title">{notif.title}</div>
//                 <div className="actions">
//                   <button className="edit-btn" title="Edit">
//                     <FaEdit />
//                   </button>
//                   <button className="delete-btn" onClick={() => handleDelete(notif.id)} title="Delete">
//                     <FaTrash />
//                   </button>
//                 </div>
//               </div>

//               <p>{notif.message}</p>

//               <div className="meta">
//                 <span>Type: <strong>{notif.type}</strong></span>
//                 <span>Target: <strong>{notif.target_role || 'Personal'}</strong></span>
//                 <span>Priority: <strong>{notif.priority}</strong></span>
//                 <span>{new Date(notif.created_at).toLocaleString()}</span>
//               </div>
//             </NotificationItem>
//           ))
//         )}
//       </ListSection>
//     </PageContainer>
//   );
// };

// export default AdminNotifications;









// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import api from '../../api/api';

// // Icons
// import { FaPlus, FaEdit,FaBell } from 'react-icons/fa';

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const PageContainer = styled.div`
//   padding: 24px;
//   max-width: 1100px;
//   margin: 0 auto;
// `;

// const Header = styled.div`
//   margin-bottom: 32px;
// `;

// const Title = styled.h1`
//   font-size: 2rem;
//   color: #1a3c34;
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const FormSection = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 28px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.08);
//   margin-bottom: 40px;
// `;

// const FormGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 20px;

//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   font-size: 1rem;
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   min-height: 120px;
//   font-size: 1rem;
//   resize: vertical;
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 12px 16px;
//   border: 1px solid #ddd;
//   border-radius: 8px;
//   font-size: 1rem;
//   background: white;
// `;

// const SubmitButton = styled.button`
//   grid-column: 1 / -1;
//   background: #1976d2;
//   color: white;
//   border: none;
//   padding: 14px;
//   border-radius: 8px;
//   font-size: 1.1rem;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.2s;

//   &:hover {
//     background: #1565c0;
//   }

//   &:disabled {
//     background: #ccc;
//     cursor: not-allowed;
//   }
// `;

// const CancelButton = styled.button`
//   grid-column: 1 / -1;
//   background: #d32f2f;
//   color: white;
//   border: none;
//   padding: 14px;
//   border-radius: 8px;
//   font-size: 1.1rem;
//   font-weight: 600;
//   cursor: pointer;
//   margin-top: 12px;
// `;

// // ────────────────────────────────────────────────
// // Main Component (Create/Edit only)
// // ────────────────────────────────────────────────

// const AdminNotifications = () => {
//   const [formData, setFormData] = useState({
//     title: '',
//     message: '',
//     type: 'announcement',
//     target_role: 'all',
//     target_user_id: '',
//     priority: 'normal'
//   });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState(null);
//   const [editingId, setEditingId] = useState(null);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setError(null);

//     try {
//       let res;
//       if (editingId) {
//         res = await api.put(`/api/notifications/${editingId}`, formData);
//       } else {
//         res = await api.post('/api/notifications', formData);
//       }

//       alert(editingId ? "Announcement updated successfully!" : "Announcement created successfully!");
//       resetForm();
//     } catch (err) {
//       console.error("Save failed:", err);
//       setError(err.response?.data?.message || "Failed to save announcement");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       title: '',
//       message: '',
//       type: 'announcement',
//       target_role: 'all',
//       target_user_id: '',
//       priority: 'normal'
//     });
//     setEditingId(null);
//   };

//   return (
//     <PageContainer>
//       <Header>
//         <Title>
//           <FaBell /> Manage Announcements & Notifications
//         </Title>
//       </Header>

//       {/* Create / Edit Form Only */}
//       <FormSection>
//         <h2>{editingId ? 'Edit Announcement' : 'Create New Announcement'}</h2>
//         {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}

//         <form onSubmit={handleSubmit}>
//           <FormGrid>
//             <div>
//               <label>Title</label>
//               <Input
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="e.g., School Closure Notice"
//                 required
//               />
//             </div>

//             <div>
//               <label>Target Audience</label>
//               <Select
//                 name="target_role"
//                 value={formData.target_role}
//                 onChange={handleInputChange}
//               >
//                 <option value="all">All Users</option>
//                 <option value="parent">Parents Only</option>
//                 <option value="teacher">Teachers Only</option>
//                 <option value="admin">Admins Only</option>
//               </Select>
//             </div>

//             <div style={{ gridColumn: '1 / -1' }}>
//               <label>Message</label>
//               <Textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleInputChange}
//                 placeholder="Write the full announcement here..."
//                 required
//               />
//             </div>

//             <div>
//               <label>Priority</label>
//               <Select name="priority" value={formData.priority} onChange={handleInputChange}>
//                 <option value="low">Low</option>
//                 <option value="normal">Normal</option>
//                 <option value="high">High</option>
//                 <option value="urgent">Urgent</option>
//               </Select>
//             </div>

//             <div>
//               <label>Specific User ID (optional – for personal notifications)</label>
//               <Input
//                 name="target_user_id"
//                 value={formData.target_user_id}
//                 onChange={handleInputChange}
//                 placeholder="Enter UUID for specific user"
//               />
//             </div>

//             <SubmitButton type="submit" disabled={submitting}>
//               {submitting ? 'Saving...' : editingId ? 'Update Announcement' : 'Create Announcement'}
//             </SubmitButton>

//             {editingId && (
//               <CancelButton type="button" onClick={resetForm}>
//                 Cancel Edit
//               </CancelButton>
//             )}
//           </FormGrid>
//         </form>
//       </FormSection>
//     </PageContainer>
//   );
// };

// export default AdminNotifications;



// // src/pages/Admin/AdminNotifications.jsx
// import React, { useEffect, useState } from 'react';
// import styled, { keyframes } from 'styled-components';
// import api from '../../api/api';
// import { useToast } from '../../components/Global/Toast';
// import {
//   FaBell, FaPlus, FaTimes, FaUser, FaUsers,
//   FaExclamationTriangle, FaPaperPlane,
// } from 'react-icons/fa';

// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(14px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const PRIORITY_OPTS = [
//   { value: 'low', label: 'Low', color: '#10b981' },
//   { value: 'normal', label: 'Normal', color: '#3b82f6' },
//   { value: 'high', label: 'High', color: '#f59e0b' },
//   { value: 'urgent', label: 'Urgent', color: '#ef4444' },
// ];

// const TARGET_OPTS = [
//   { value: 'all', label: 'All Users', icon: <FaUsers size={13} /> },
//   { value: 'parent', label: 'Parents Only', icon: <FaUser size={13} /> },
//   { value: 'teacher', label: 'Teachers Only', icon: <FaUser size={13} /> },
//   { value: 'admin', label: 'Admins Only', icon: <FaUser size={13} /> },
// ];

// const empty = {
//   title: '', message: '', type: 'announcement',
//   target_role: 'all', target_user_id: '', priority: 'normal',
// };

// export default function AdminNotifications() {
//   const { addToast } = useToast();
//   const [form, setForm] = useState(empty);
//   const [submitting, setSub] = useState(false);
//   const [editingId, setEditing] = useState(null);


//   const [users, setUsers] = useState([]);
//   const [loadingUsers, setLoadingUsers] = useState(false);



//   const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.title.trim() || !form.message.trim()) {
//       addToast('Title and message are required', 'warning');
//       return;
//     }
//     setSub(true);
//     try {
//       if (editingId) {
//         await api.put(`/api/notifications/${editingId}`, form);
//         addToast('Announcement updated successfully!', 'success');
//       } else {
//         await api.post('/api/notifications', form);
//         addToast('Announcement sent successfully!', 'success');
//       }
//       resetForm();
//     } catch (err) {
//       addToast(err.response?.data?.message || 'Failed to save announcement', 'error');
//     } finally { setSub(false); }
//   };

//   const resetForm = () => { setForm(empty); setEditing(null); };

//   const charCount = form.message.length;
//   const charWarning = charCount > 400;



//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     setLoadingUsers(true);

//     try {
//       const res = await api.get('/api/users');

//       setUsers(res.data.users || []);
//     } catch (err) {
//       addToast('Failed to load users', 'error');
//     } finally {
//       setLoadingUsers(false);
//     }
//   };
//   console.log(users)


//   return (
//     <Page>
//       <Wrapper>

//         {/* Header */}
//         <PageHeader>
//           <HeaderLeft>
//             <PageIcon><FaBell /></PageIcon>
//             <div>
//               <PageTitle>{editingId ? 'Edit Announcement' : 'New Announcement'}</PageTitle>
//               <PageSub>Broadcast notices to staff, parents, or all users</PageSub>
//             </div>
//           </HeaderLeft>
//         </PageHeader>

//         {/* Form Card */}
//         <FormCard>
//           <Form onSubmit={handleSubmit}>

//             {/* Title */}
//             <FieldGroup>
//               <Label>Title <Req>*</Req></Label>
//               <Input
//                 value={form.title} onChange={set('title')}
//                 placeholder="e.g. School Closure Notice"
//                 required
//               />
//             </FieldGroup>

//             {/* Target + Priority row */}
//             <TwoCol>
//               <FieldGroup>
//                 <Label>Target Audience</Label>
//                 <SegmentGroup>
//                   {TARGET_OPTS.map(opt => (
//                     <SegBtn
//                       key={opt.value}
//                       type="button"
//                       active={form.target_role === opt.value}
//                       onClick={() => setForm(f => ({ ...f, target_role: opt.value }))}
//                     >
//                       {opt.icon} {opt.label}
//                     </SegBtn>
//                   ))}
//                 </SegmentGroup>
//               </FieldGroup>

//               <FieldGroup>
//                 <Label>Priority</Label>
//                 <PriorityGroup>
//                   {PRIORITY_OPTS.map(opt => (
//                     <PriorityBtn
//                       key={opt.value}
//                       type="button"
//                       color={opt.color}
//                       active={form.priority === opt.value}
//                       onClick={() => setForm(f => ({ ...f, priority: opt.value }))}
//                     >
//                       {opt.value === 'urgent' && <FaExclamationTriangle size={10} />}
//                       {opt.label}
//                     </PriorityBtn>
//                   ))}
//                 </PriorityGroup>
//               </FieldGroup>
//             </TwoCol>

//             {/* Message */}
//             <FieldGroup>
//               <LabelRow>
//                 <Label>Message <Req>*</Req></Label>
//                 <CharCount warn={charWarning}>{charCount} / 500</CharCount>
//               </LabelRow>
//               <Textarea
//                 value={form.message} onChange={set('message')}
//                 placeholder="Write the full announcement here…"
//                 maxLength={500}
//                 required
//               />
//             </FieldGroup>

//             {/* Optional: specific user */}
//             {/* <FieldGroup>
//               <Label>
//                 Specific User ID
//                 <Optional> — optional, for personal notifications only</Optional>
//               </Label>
//               <Input
//                 value={form.target_user_id} onChange={set('target_user_id')}
//                 placeholder="Leave blank for group announcements"
//               />
//             </FieldGroup> */}

//             <FieldGroup>
//               <Label>
//                 Specific User
//                 <Optional>
//                   {" "}— optional, choose a specific user for personal notifications
//                 </Optional>
//               </Label>

//               <Select
//                 value={form.target_user_id}
//                 onChange={set('target_user_id')}
//               >
//                 <option value="">
//                   {loadingUsers
//                     ? 'Loading users...'
//                     : 'Select a user (optional)'}
//                 </option>

//                 {users.map((user) => (
//                   <option
//                     key={user.id}
//                     value={user.id}
//                   >
//                     {user.full_name || user.name_last}
//                   </option>
//                 ))}
//               </Select>
//             </FieldGroup>



//             {/* Footer buttons */}
//             <FormFooter>
//               {editingId && (
//                 <CancelBtn type="button" onClick={resetForm}>
//                   <FaTimes /> Cancel Edit
//                 </CancelBtn>
//               )}
//               <SendBtn type="submit" disabled={submitting}>
//                 {submitting
//                   ? 'Sending…'
//                   : editingId
//                     ? <><FaPaperPlane /> Update Announcement</>
//                     : <><FaPaperPlane /> Send Announcement</>
//                 }
//               </SendBtn>
//             </FormFooter>

//           </Form>
//         </FormCard>

//         {/* Preview */}
//         {(form.title || form.message) && (
//           <PreviewCard>
//             <PreviewLabel>Live Preview</PreviewLabel>
//             <PreviewInner priority={form.priority}>
//               <PreviewTitle>{form.title || 'Untitled'}</PreviewTitle>
//               {form.message && <PreviewBody>{form.message}</PreviewBody>}
//               <PreviewFooter>
//                 <span>To: <strong>
//                   {TARGET_OPTS.find(o => o.value === form.target_role)?.label}
//                 </strong></span>
//                 <PriorityDot color={PRIORITY_OPTS.find(o => o.value === form.priority)?.color}>
//                   {form.priority}
//                 </PriorityDot>
//               </PreviewFooter>
//             </PreviewInner>
//           </PreviewCard>
//         )}

//       </Wrapper>
//     </Page>
//   );
// }

// /* ══════════════════════════════════════════ STYLES */

// const Page = styled.div`
//   min-height: 100vh; padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// const Wrapper = styled.div`max-width: 800px; margin: 0 auto;`;

// const PageHeader = styled.div`display: flex; align-items: center; margin-bottom: 28px;`;
// const HeaderLeft = styled.div`display: flex; align-items: center; gap: 14px;`;

// const PageIcon = styled.div`
//   width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff; display: grid; place-items: center; font-size: 20px;
//   box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
// `;

// const PageTitle = styled.h1`
//   margin: 0; font-size: clamp(1.3rem, 4vw, 1.8rem); font-weight: 800;
//   font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const PageSub = styled.p`
//   margin: 2px 0 0; font-size: 13px; color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
// `;

// const FormCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 22px; padding: 28px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   animation: ${fadeUp} 0.4s ease both;
//   transition: background 0.35s, border-color 0.35s;
//   @media (max-width: 480px) { padding: 18px 16px; }
// `;

// const Form = styled.form`display: flex; flex-direction: column; gap: 20px;`;

// const TwoCol = styled.div`
//   display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
//   @media (max-width: 680px) { grid-template-columns: 1fr; }
// `;

// const FieldGroup = styled.div`display: flex; flex-direction: column; gap: 8px;`;

// const LabelRow = styled.div`display: flex; justify-content: space-between; align-items: baseline;`;

// const Label = styled.label`
//   font-size: 12px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase; letter-spacing: 0.06em; color: ${({ theme }) => theme.muted};
// `;

// const Req = styled.span`color: #ef4444; margin-left: 2px;`;

// const Optional = styled.span`
//   font-size: 11px; text-transform: none; letter-spacing: 0;
//   font-weight: 400; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
// `;

// const CharCount = styled.span`
//   font-size: 11.5px; font-family: 'JetBrains Mono', monospace;
//   color: ${({ warn }) => warn ? '#f59e0b' : ({ theme }) => theme.muted};
// `;

// const inputBase = `
//   padding: 12px 14px; border-radius: 12px; border: 1px solid;
//   font-size: 14px; font-family: 'Sora', sans-serif;
//   outline: none; width: 100%; box-sizing: border-box; transition: border-color 0.2s, background 0.35s;
// `;

// const Input = styled.input`
//   ${inputBase}
//   border-color: ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// const Textarea = styled.textarea`
//   ${inputBase}
//   border-color: ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   min-height: 130px; resize: vertical; line-height: 1.65;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }
// `;

// /* Segment controls */
// const SegmentGroup = styled.div`
//   display: flex; flex-wrap: wrap; gap: 6px;
// `;

// const SegBtn = styled.button`
//   display: flex; align-items: center; gap: 5px;
//   padding: 7px 12px; border-radius: 10px; cursor: pointer;
//   font-size: 12.5px; font-weight: 600; font-family: 'Sora', sans-serif;
//   border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
//   background: ${({ active, theme }) => active ? `${theme.primary}18` : theme.backgroundAlt};
//   color: ${({ active, theme }) => active ? theme.primary : theme.muted};
//   transition: all 0.2s;
//   &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
// `;

// const PriorityGroup = styled.div`display: flex; gap: 6px; flex-wrap: wrap;`;

// const PriorityBtn = styled.button`
//   display: flex; align-items: center; gap: 5px;
//   padding: 7px 12px; border-radius: 10px; cursor: pointer;
//   font-size: 12.5px; font-weight: 700; font-family: 'Sora', sans-serif;
//   border: 1px solid ${({ active, color }) => active ? color : 'transparent'};
//   background: ${({ active, color }) => active ? `${color}18` : ({ theme }) => theme.backgroundAlt};
//   color: ${({ active, color, theme }) => active ? color : theme.muted};
//   border: 1px solid ${({ active, color, theme }) => active ? color : theme.border};
//   transition: all 0.2s;
//   &:hover { border-color: ${({ color }) => color}; color: ${({ color }) => color}; }
// `;

// const FormFooter = styled.div`
//   display: flex; justify-content: flex-end; gap: 12px;
//   padding-top: 8px; border-top: 1px solid ${({ theme }) => theme.border};
//   @media (max-width: 480px) { flex-direction: column-reverse; }
// `;

// const CancelBtn = styled.button`
//   display: flex; align-items: center; gap: 7px;
//   padding: 12px 20px; border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: transparent; color: ${({ theme }) => theme.text};
//   font-size: 14px; font-weight: 600; font-family: 'Sora', sans-serif;
//   cursor: pointer; transition: background 0.2s;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
//   @media (max-width: 480px) { width: 100%; justify-content: center; }
// `;

// const SendBtn = styled.button`
//   display: flex; align-items: center; gap: 8px; justify-content: center;
//   padding: 12px 24px; border-radius: 12px; border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff; font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
//   cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.15);
//   transition: opacity 0.2s, transform 0.15s;
//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
//   @media (max-width: 480px) { width: 100%; }
// `;

// /* Live Preview */
// const PreviewCard = styled.div`
//   margin-top: 20px; animation: ${fadeUp} 0.3s ease both;
// `;

// const PreviewLabel = styled.div`
//   font-size: 11px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase; letter-spacing: 0.09em;
//   color: ${({ theme }) => theme.muted}; margin-bottom: 10px;
// `;

// const PRIORITY_COLORS = { urgent: '#ef4444', high: '#f59e0b', normal: '#3b82f6', low: '#10b981' };

// const PreviewInner = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ priority }) => PRIORITY_COLORS[priority] || '#3b82f6'}44;
//   border-left: 4px solid ${({ priority }) => PRIORITY_COLORS[priority] || '#3b82f6'};
//   border-radius: 14px; padding: 18px 20px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s;
// `;

// const PreviewTitle = styled.h4`
//   margin: 0 0 8px; font-size: 15px; font-weight: 700;
//   font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
// `;

// const PreviewBody = styled.p`
//   margin: 0 0 12px; font-size: 13.5px; line-height: 1.6;
//   color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
// `;

// const PreviewFooter = styled.div`
//   display: flex; align-items: center; justify-content: space-between;
//   font-size: 12px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
// `;

// const PriorityDot = styled.span`
//   padding: 2px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
//   font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
//   background: ${({ color }) => `${color}18`}; color: ${({ color }) => color};
//   border: 1px solid ${({ color }) => `${color}35`};
// `;


// const Select = styled.select`
//   ${inputBase}

//   border-color: ${({ theme }) => theme.border};

//   background: ${({ theme }) => theme.backgroundAlt};

//   color: ${({ theme }) => theme.text};

//   cursor: pointer;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     background: ${({ theme }) => theme.surface};
//   }

//   option {
//     background: ${({ theme }) => theme.surface};
//     color: ${({ theme }) => theme.text};
//   }
// `;


// src/pages/Admin/AdminNotifications.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import {
  FaBell, FaPlus, FaTimes, FaUser, FaUsers,
  FaExclamationTriangle, FaPaperPlane,
} from 'react-icons/fa';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`;

const PRIORITY_OPTS = [
  { value: 'low', label: 'Low', color: '#10b981' },
  { value: 'normal', label: 'Normal', color: '#3b82f6' },
  { value: 'high', label: 'High', color: '#f59e0b' },
  { value: 'urgent', label: 'Urgent', color: '#ef4444' },
];

const TARGET_OPTS = [
  { value: 'all', label: 'All Users', icon: <FaUsers size={13} /> },
  { value: 'parent', label: 'Parents Only', icon: <FaUser size={13} /> },
  { value: 'teacher', label: 'Teachers Only', icon: <FaUser size={13} /> },
  { value: 'admin', label: 'Admins Only', icon: <FaUser size={13} /> },
];

const empty = {
  title: '', message: '', type: 'announcement',
  target_role: 'all', target_user_id: '', priority: 'normal',
};

export default function AdminNotifications() {
  const { addToast } = useToast();
  const [form, setForm] = useState(empty);
  const [submitting, setSub] = useState(false);
  const [editingId, setEditing] = useState(null);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch users safely
  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const res = await api.get('/api/users');

        // Handle different possible response formats
        let userList = [];
        if (Array.isArray(res.data)) {
          userList = res.data;
        } else if (res.data?.users && Array.isArray(res.data.users)) {
          userList = res.data.users;
        } else if (res.data?.data && Array.isArray(res.data.data)) {
          userList = res.data.data;
        }

        setUsers(userList);
      } catch (err) {
        console.error(err);
        addToast('Failed to load user list', 'error');
        setUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, [addToast]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleUserSelect = (e) => {
    setForm(f => ({ ...f, target_user_id: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.message.trim()) {
      addToast('Title and message are required', 'warning');
      return;
    }
    setSub(true);
    try {
      if (editingId) {
        await api.put(`/api/notifications/${editingId}`, form);
        addToast('Announcement updated successfully!', 'success');
      } else {
        await api.post('/api/notifications', form);
        addToast('Announcement sent successfully!', 'success');
      }
      resetForm();
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to save announcement', 'error');
    } finally {
      setSub(false);
    }
  };

  const resetForm = () => {
    setForm(empty);
    setEditing(null);
  };

  const charCount = form.message.length;
  const charWarning = charCount > 400;

  return (
    <Page>
      <Wrapper>
        <PageHeader>
          <HeaderLeft>
            <PageIcon><FaBell /></PageIcon>
            <div>
              <PageTitle>{editingId ? 'Edit Announcement' : 'New Announcement'}</PageTitle>
              <PageSub>Broadcast notices to staff, parents, or all users</PageSub>
            </div>
          </HeaderLeft>
        </PageHeader>

        <FormCard>
          <Form onSubmit={handleSubmit}>
            <FieldGroup>
              <Label>Title <Req>*</Req></Label>
              <Input
                value={form.title} onChange={set('title')}
                placeholder="e.g. School Closure Notice"
                required
              />
            </FieldGroup>

            <TwoCol>
              <FieldGroup>
                <Label>Target Audience</Label>
                <SegmentGroup>
                  {TARGET_OPTS.map(opt => (
                    <SegBtn
                      key={opt.value}
                      type="button"
                      active={form.target_role === opt.value}
                      onClick={() => setForm(f => ({ ...f, target_role: opt.value }))}
                    >
                      {opt.icon} {opt.label}
                    </SegBtn>
                  ))}
                </SegmentGroup>
              </FieldGroup>

              <FieldGroup>
                <Label>Priority</Label>
                <PriorityGroup>
                  {PRIORITY_OPTS.map(opt => (
                    <PriorityBtn
                      key={opt.value}
                      type="button"
                      color={opt.color}
                      active={form.priority === opt.value}
                      onClick={() => setForm(f => ({ ...f, priority: opt.value }))}
                    >
                      {opt.value === 'urgent' && <FaExclamationTriangle size={10} />}
                      {opt.label}
                    </PriorityBtn>
                  ))}
                </PriorityGroup>
              </FieldGroup>
            </TwoCol>

            <FieldGroup>
              <LabelRow>
                <Label>Message <Req>*</Req></Label>
                <CharCount warn={charWarning}>{charCount} / 500</CharCount>
              </LabelRow>
              <Textarea
                value={form.message} onChange={set('message')}
                placeholder="Write the full announcement here…"
                maxLength={500}
                required
              />
            </FieldGroup>

            {/* Specific User Dropdown - FIXED */}
            <FieldGroup>
              <Label>
                Send to Specific User
                <Optional> — optional, for personal notifications</Optional>
              </Label>
              <Select
                value={form.target_user_id || ''}
                onChange={handleUserSelect}
                disabled={loadingUsers}
              >
                <option value="">— All users in selected group —</option>
                {Array.isArray(users) && users.length > 0 ? (
                  users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.first_name} {user.last_name}
                      {user.role ? ` (${user.role})` : ''}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>No users available</option>
                )}
              </Select>
              {loadingUsers && <SmallText>Loading users...</SmallText>}
            </FieldGroup>

            <FormFooter>
              {editingId && (
                <CancelBtn type="button" onClick={resetForm}>
                  <FaTimes /> Cancel Edit
                </CancelBtn>
              )}
              <SendBtn type="submit" disabled={submitting}>
                {submitting
                  ? 'Sending…'
                  : editingId
                    ? <><FaPaperPlane /> Update Announcement</>
                    : <><FaPaperPlane /> Send Announcement</>
                }
              </SendBtn>
            </FormFooter>
          </Form>
        </FormCard>

        {(form.title || form.message) && (
          <PreviewCard>
            <PreviewLabel>Live Preview</PreviewLabel>
            <PreviewInner priority={form.priority}>
              <PreviewTitle>{form.title || 'Untitled'}</PreviewTitle>
              {form.message && <PreviewBody>{form.message}</PreviewBody>}
              <PreviewFooter>
                <span>To: <strong>
                  {TARGET_OPTS.find(o => o.value === form.target_role)?.label}
                </strong></span>
                <PriorityDot color={PRIORITY_OPTS.find(o => o.value === form.priority)?.color}>
                  {form.priority}
                </PriorityDot>
              </PreviewFooter>
            </PreviewInner>
          </PreviewCard>
        )}
      </Wrapper>
    </Page>
  );
}

/* ==================== STYLES ==================== */
const Page = styled.div`
  min-height: 100vh; padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const Wrapper = styled.div`max-width: 800px; margin: 0 auto;`;
const PageHeader = styled.div`display: flex; align-items: center; margin-bottom: 28px;`;
const HeaderLeft = styled.div`display: flex; align-items: center; gap: 14px;`;

const PageIcon = styled.div`
  width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff; display: grid; place-items: center; font-size: 20px;
  box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
`;

const PageTitle = styled.h1`
  margin: 0; font-size: clamp(1.3rem, 4vw, 1.8rem); font-weight: 800;
  font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
`;

const PageSub = styled.p`
  margin: 2px 0 0; font-size: 13px; color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
`;

const FormCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px; padding: 28px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  animation: ${fadeUp} 0.4s ease both;
  @media (max-width: 480px) { padding: 18px 16px; }
`;

const Form = styled.form`display: flex; flex-direction: column; gap: 20px;`;
const TwoCol = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 20px; @media (max-width: 680px) { grid-template-columns: 1fr; }`;
const FieldGroup = styled.div`display: flex; flex-direction: column; gap: 8px;`;
const LabelRow = styled.div`display: flex; justify-content: space-between; align-items: baseline;`;

const Label = styled.label`
  font-size: 12px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.06em; color: ${({ theme }) => theme.muted};
`;

const Req = styled.span`color: #ef4444; margin-left: 2px;`;
const Optional = styled.span`
  font-size: 11px; text-transform: none; letter-spacing: 0;
  font-weight: 400; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const CharCount = styled.span`
  font-size: 11.5px; font-family: 'JetBrains Mono', monospace;
  color: ${({ warn }) => warn ? '#f59e0b' : ({ theme }) => theme.muted};
`;

const inputBase = `
  padding: 12px 14px; border-radius: 12px; border: 1px solid;
  font-size: 14px; font-family: 'Sora', sans-serif;
  outline: none; width: 100%; box-sizing: border-box; transition: border-color 0.2s;
`;

const Input = styled.input`${inputBase} border-color: ${({ theme }) => theme.border}; background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text}; &:focus { border-color: ${({ theme }) => theme.primary}; }`;

// const Select = styled.select`${inputBase} border-color: ${({ theme }) => theme.border}; background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text}; &:focus { border-color: ${({ theme }) => theme.primary}; }`;

const Textarea = styled.textarea`
  ${inputBase}
  border-color: ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  min-height: 130px; resize: vertical; line-height: 1.65;
  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const SegmentGroup = styled.div`display: flex; flex-wrap: wrap; gap: 6px;`;
const SegBtn = styled.button`
  display: flex; align-items: center; gap: 5px;
  padding: 7px 12px; border-radius: 10px; cursor: pointer;
  font-size: 12.5px; font-weight: 600; font-family: 'Sora', sans-serif;
  border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
  background: ${({ active, theme }) => active ? `${theme.primary}18` : theme.backgroundAlt};
  color: ${({ active, theme }) => active ? theme.primary : theme.muted};
  transition: all 0.2s;
  &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
`;

const PriorityGroup = styled.div`display: flex; gap: 6px; flex-wrap: wrap;`;
const PriorityBtn = styled.button`
  display: flex; align-items: center; gap: 5px;
  padding: 7px 12px; border-radius: 10px; cursor: pointer;
  font-size: 12.5px; font-weight: 700; font-family: 'Sora', sans-serif;
  border: 1px solid ${({ active, color, theme }) => active ? color : theme.border};
  background: ${({ active, color, theme }) => active ? `${color}18` : theme.backgroundAlt};
  color: ${({ active, color, theme }) => active ? color : theme.muted};
  transition: all 0.2s;
  &:hover { border-color: ${({ color }) => color}; color: ${({ color }) => color}; }
`;

const FormFooter = styled.div`
  display: flex; justify-content: flex-end; gap: 12px;
  padding-top: 8px; border-top: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 480px) { flex-direction: column-reverse; }
`;

const CancelBtn = styled.button`
  display: flex; align-items: center; gap: 7px;
  padding: 12px 20px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent; color: ${({ theme }) => theme.text};
  font-size: 14px; font-weight: 600; font-family: 'Sora', sans-serif;
  cursor: pointer;
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
  @media (max-width: 480px) { width: 100%; justify-content: center; }
`;

const SendBtn = styled.button`
  display: flex; align-items: center; gap: 8px; justify-content: center;
  padding: 12px 24px; border-radius: 12px; border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff; font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
  @media (max-width: 480px) { width: 100%; }
`;

const PreviewCard = styled.div`margin-top: 20px; animation: ${fadeUp} 0.3s ease both;`;
const PreviewLabel = styled.div`
  font-size: 11px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase; letter-spacing: 0.09em;
  color: ${({ theme }) => theme.muted}; margin-bottom: 10px;
`;

const PRIORITY_COLORS = { urgent: '#ef4444', high: '#f59e0b', normal: '#3b82f6', low: '#10b981' };

const PreviewInner = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ priority }) => PRIORITY_COLORS[priority] || '#3b82f6'}44;
  border-left: 4px solid ${({ priority }) => PRIORITY_COLORS[priority] || '#3b82f6'};
  border-radius: 14px; padding: 18px 20px;
  box-shadow: ${({ theme }) => theme.shadowCard};
`;

const PreviewTitle = styled.h4`
  margin: 0 0 8px; font-size: 15px; font-weight: 700;
  font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
`;

const PreviewBody = styled.p`
  margin: 0 0 12px; font-size: 13.5px; line-height: 1.6;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const PreviewFooter = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const PriorityDot = styled.span`
  padding: 2px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
  background: ${({ color }) => `${color}18`}; color: ${({ color }) => color};
  border: 1px solid ${({ color }) => `${color}35`};
`;

const SmallText = styled.small`
  color: ${({ theme }) => theme.muted};
  margin-top: 4px;
  display: block;
`;




const Select = styled.select`
  ${inputBase}

  width: 100%;
  min-width: 0;
  

  border-color: ${({ theme }) => theme.border};

  background: ${({ theme }) => theme.backgroundAlt};

  color: ${({ theme }) => theme.text};

  cursor: pointer;

  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  padding: 12px 42px 12px 14px;

  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M5 7.5L10 12.5L15 7.5' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");

  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 14px;

  transition:
    border-color 0.2s,
    background 0.35s,
    color 0.35s;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background-color: ${({ theme }) => theme.surface};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  option {
    background: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.text};
  }

  @media (max-width: 768px) {
    font-size: 13.5px;
    padding: 11px 40px 11px 12px;
    border-radius: 11px;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 10px 38px 10px 12px;
    border-radius: 10px;
  }
`;