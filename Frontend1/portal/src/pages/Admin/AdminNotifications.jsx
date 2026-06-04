



// // src/pages/Admin/AdminNotifications.jsx
// import React, { useState, useEffect } from 'react';
// import styled, { keyframes, useTheme } from 'styled-components';
// import api from '../../api/api.js';
// import { useToast } from '../../components/Global/Toast.jsx';
// import {
//   FaBell, FaPlus, FaTimes, FaUser, FaUsers,
//   FaExclamationTriangle, FaPaperPlane,
// } from 'react-icons/fa';



// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(14px); }
//   to { opacity: 1; transform: translateY(0); }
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
//   const [userDropdownOpen, setUserDropdownOpen] = useState(false);

//   const theme = useTheme(); // ✅ ADD THIS LINE




//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (!e.target.closest('.dropdown-wrapper')) {
//         setUserDropdownOpen(false);
//       }
//     };

//     document.addEventListener('click', handleClickOutside);
//     return () => document.removeEventListener('click', handleClickOutside);
//   }, []);

//   const selectedUser = users.find(
//     (u) => String(u.id) === String(form.target_user_id)
//   );
//   // Fetch users safely
//   useEffect(() => {
//     const fetchUsers = async () => {
//       setLoadingUsers(true);
//       try {
//         const res = await api.get('/api/users');

//         // Handle different possible response formats
//         let userList = [];
//         if (Array.isArray(res.data)) {
//           userList = res.data;
//         } else if (res.data?.users && Array.isArray(res.data.users)) {
//           userList = res.data.users;
//         } else if (res.data?.data && Array.isArray(res.data.data)) {
//           userList = res.data.data;
//         }

//         setUsers(userList);
//       } catch (err) {
//         console.error(err);
//         addToast('Failed to load user list', 'error');
//         setUsers([]);
//       } finally {
//         setLoadingUsers(false);
//       }
//     };
//     fetchUsers();
//   }, [addToast]);

//   const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

//   const handleUserSelect = (e) => {
//     setForm(f => ({ ...f, target_user_id: e.target.value }));
//   };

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
//     } finally {
//       setSub(false);
//     }
//   };

//   const resetForm = () => {
//     setForm(empty);
//     setEditing(null);
//   };

//   const charCount = form.message.length;
//   const charWarning = charCount > 400;

//   return (
//     <Page>
//       <Wrapper>
//         <PageHeader>
//           <HeaderLeft>
//             <PageIcon><FaBell /></PageIcon>
//             <div>
//               <PageTitle>{editingId ? 'Edit Announcement' : 'New Announcement'}</PageTitle>
//               <PageSub>Broadcast notices to staff, parents, or all users</PageSub>
//             </div>
//           </HeaderLeft>
//         </PageHeader>

//         <FormCard>
//           <Form onSubmit={handleSubmit}>
//             <FieldGroup>
//               <Label>Title <Req>*</Req></Label>
//               <Input
//                 value={form.title} onChange={set('title')}
//                 placeholder="e.g. School Closure Notice"
//                 required
//               />
//             </FieldGroup>

//             <TwoCol>
//               <FieldGroup>
//                 <Label>Target Audience</Label>
//                 <SegmentGroup>
//                   {TARGET_OPTS.map(opt => (
//                     <SegBtn
//                       key={opt.value}
//                       type="button"
//                       $active={form.target_role === opt.value}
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
//                       $active={form.priority === opt.value}
//                       onClick={() => setForm(f => ({ ...f, priority: opt.value }))}
//                     >
//                       {opt.value === 'urgent' && <FaExclamationTriangle size={10} />}
//                       {opt.label}
//                     </PriorityBtn>
//                   ))}
//                 </PriorityGroup>
//               </FieldGroup>
//             </TwoCol>

//             <FieldGroup>
//               <LabelRow>
//                 <Label>Message <Req>*</Req></Label>
//                 {/* <CharCount warn={charWarning}>{charCount} / 500</CharCount> */}
//                 <CharCount $warn={charWarning}>
//                   {charCount} / 500
//                 </CharCount>
//               </LabelRow>
//               <Textarea
//                 value={form.message} onChange={set('message')}
//                 placeholder="Write the full announcement here…"
//                 maxLength={500}
//                 required
//               />
//             </FieldGroup>





//             <FieldGroup>
//               <Label>
//                 Send to Specific User
//                 <Optional> — optional, for personal notifications</Optional>
//               </Label>

//               <DropdownWrapper theme={theme}>
//                 {/* Trigger */}
//                 <DropdownTrigger theme={theme}
//                   onClick={() => setUserDropdownOpen((p) => !p)}
//                   $active={!!form.target_user_id}
//                   $open={userDropdownOpen}

//                 >
//                   <span>
//                     {selectedUser
//                       ? `${selectedUser.first_name} ${selectedUser.last_name}`
//                       : '— All users in selected group —'}
//                   </span>

//                   <span style={{ transition: '0.2s' }}>
//                     ▼
//                   </span>
//                 </DropdownTrigger>

//                 {/* Dropdown */}
//                 {userDropdownOpen && (
//                   <DropdownMenu theme={theme}>
//                     <DropdownSection theme={theme}>
//                       <DropdownSectionLabel theme={theme}>
//                         Users
//                       </DropdownSectionLabel>

//                       {/* ALL USERS OPTION */}
//                       <DropdownItem
//                         theme={theme}
//                         $active={!form.target_user_id}
//                         onClick={() => {
//                           handleUserSelect({ target: { value: '' } });
//                           setUserDropdownOpen(false);
//                         }}
//                       >
//                         — All users in selected group —
//                       </DropdownItem>

//                       {/* USERS LIST */}
//                       {loadingUsers ? (
//                         <div
//                           style={{
//                             padding: '10px',
//                             fontSize: '12px',
//                             color: theme.muted,
//                           }}
//                         >
//                           Loading users...
//                         </div>
//                       ) : (
//                         users.map((user) => (
//                           <DropdownItem
//                             key={user.id}
//                             theme={theme}
//                             $active={
//                               String(form.target_user_id) === String(user.id)
//                             }
//                             onClick={() => {
//                               handleUserSelect({
//                                 target: { value: user.id },
//                               });
//                               setUserDropdownOpen(false);
//                             }}
//                           >
//                             {user.first_name} {user.last_name}
//                             {user.role ? ` (${user.role})` : ''}
//                           </DropdownItem>
//                         ))
//                       )}
//                     </DropdownSection>
//                   </DropdownMenu>
//                 )}
//               </DropdownWrapper>
//             </FieldGroup>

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


//       </Wrapper>
//     </Page>
//   );
// }

// /* ==================== STYLES ==================== */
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
//   @media (max-width: 480px) { padding: 18px 16px; }
// `;

// const Form = styled.form`display: flex; flex-direction: column; gap: 20px;`;
// const TwoCol = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 20px; @media (max-width: 680px) { grid-template-columns: 1fr; }`;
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

// // const CharCount = styled.span`
// //   font-size: 11.5px; font-family: 'JetBrains Mono', monospace;
// //   color: ${({ warn }) => warn ? '#f59e0b' : ({ theme }) => theme.muted};
// // `;
// // const CharCount = styled.span`
// //   font-size: 11.5px; 
// //   font-family: 'JetBrains Mono', monospace;

// //   /* Use $warn instead of warn */
// //   color: ${({ $warn }) => $warn ? '#f59e0b' : ({ theme }) => theme.muted};
// // `;
// const CharCount = styled.span`
//   font-size: 11.5px;
//   font-family: 'JetBrains Mono', monospace;

//   color: ${({ $warn, theme }) =>
//     $warn ? '#f59e0b' : theme.muted};
// `;
// const inputBase = `
//   padding: 12px 14px; border-radius: 12px; border: 1px solid;
//   font-size: 14px; font-family: 'Sora', sans-serif;
//   outline: none; width: 100%; box-sizing: border-box; transition: border-color 0.2s;
// `;

// const Input = styled.input`${inputBase} border-color: ${({ theme }) => theme.border}; background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text}; &:focus { border-color: ${({ theme }) => theme.primary}; }`;

// // const Select = styled.select`${inputBase} border-color: ${({ theme }) => theme.border}; background: ${({ theme }) => theme.backgroundAlt}; color: ${({ theme }) => theme.text}; &:focus { border-color: ${({ theme }) => theme.primary}; }`;

// const Textarea = styled.textarea`
//   ${inputBase}
//   border-color: ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   min-height: 130px; resize: vertical; line-height: 1.65;
//   &:focus { border-color: ${({ theme }) => theme.primary}; }
// `;

// const SegmentGroup = styled.div`display: flex; flex-wrap: wrap; gap: 6px;`;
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
//   border: 1px solid ${({ active, color, theme }) => active ? color : theme.border};
//   background: ${({ active, color, theme }) => active ? `${color}18` : theme.backgroundAlt};
//   color: ${({ active, color, theme }) => active ? color : theme.muted};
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
//   cursor: pointer;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
//   @media (max-width: 480px) { width: 100%; justify-content: center; }
// `;

// const SendBtn = styled.button`
//   display: flex; align-items: center; gap: 8px; justify-content: center;
//   padding: 12px 24px; border-radius: 12px; border: none;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff; font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
//   cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.15);
//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; }
//   @media (max-width: 480px) { width: 100%; }
// `;

// const PreviewCard = styled.div`margin-top: 20px; animation: ${fadeUp} 0.3s ease both;`;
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

// const SmallText = styled.small`
//   color: ${({ theme }) => theme.muted};
//   margin-top: 4px;
//   display: block;
// `;




// const Select = styled.select`
//   ${inputBase}

//   width: 100%;
//   min-width: 0;


//   border-color: ${({ theme }) => theme.border};

//   background: ${({ theme }) => theme.backgroundAlt};

//   color: ${({ theme }) => theme.text};

//   cursor: pointer;

//   appearance: none;
//   -webkit-appearance: none;
//   -moz-appearance: none;

//   padding: 12px 42px 12px 14px;

//   // background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M5 7.5L10 12.5L15 7.5' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");

//   background-repeat: no-repeat;
//   background-position: right 14px center;
//   background-size: 14px;

//   transition:
//     border-color 0.2s,
//     background 0.35s,
//     color 0.35s;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     background-color: ${({ theme }) => theme.surface};
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }

//   option {
//     background: ${({ theme }) => theme.surface};
//     color: ${({ theme }) => theme.text};
//   }

//   @media (max-width: 768px) {
//     font-size: 13.5px;
//     padding: 11px 40px 11px 12px;
//     border-radius: 11px;
//   }

//   @media (max-width: 480px) {
//     font-size: 13px;
//     padding: 10px 38px 10px 12px;
//     border-radius: 10px;
//   }
// `;



// const DropdownWrapper = ({ children }) => (
//   <div className="dropdown-wrapper" style={{ position: 'relative', width: '100%' }}>
//     {children}
//   </div>
// );



// const DropdownTrigger = ({
//   children,
//   onClick,
//   $active,
//   $open,
//   theme,
// }) => (
//   <button
//     onClick={onClick}
//     type="button"
//     style={{
//       width: '100%',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//       gap: '8px',

//       padding: '12px 14px',

//       borderRadius: '12px',

//       border: $active
//         ? `1px solid ${theme.primary}`
//         : `1px solid ${theme.border}`,

//       background: $open
//         ? `${theme.primary}15`
//         : theme.surface,

//       color: theme.text,

//       cursor: 'pointer',

//       fontSize: '13px',
//       fontWeight: 500,

//       minHeight: '48px',

//       transition: '0.2s',

//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//       whiteSpace: 'nowrap',
//     }}
//   >
//     {children}
//   </button>
// );


// // const DropdownMenu = ({ children, theme }) => (
// //   <div
// //     style={{
// //       position: 'absolute',
// //       top: 'calc(100% + 8px)',
// //       left: 0,
// //       width: '100%',

// //       background: theme.surface,
// //       border: `1px solid ${theme.border}`,
// //       borderRadius: '14px',

// //       padding: '8px',
// //       zIndex: 2000,
// //       boxShadow: '0 10px 30px rgba(0,0,0,0.18)',

// //       // ❌ REMOVE THIS (it breaks scroll behavior)
// //       // overflow: 'hidden',

// //       display: 'flex',
// //       flexDirection: 'column',

// //       maxHeight: '60vh',   // important for mobile
// //     }}
// //   >
// //     {children}
// //   </div>
// // );


// const DropdownMenu = ({ children, theme }) => (
//   <div
//     style={{
//       position: 'absolute',
//       top: 'calc(100% + 8px)',
//       left: 0,
//       width: '100%',

//       background: theme.surface,
//       border: `1px solid ${theme.border}`,
//       borderRadius: '14px',

//       padding: '6px',
//       zIndex: 2000,
//       boxShadow: '0 10px 30px rgba(0,0,0,0.18)',

//       display: 'flex',
//       flexDirection: 'column',

//       // 🔥 KEY FIX: small, controlled dropdown
//       maxHeight: '300px',
//     }}
//   >
//     {children}
//   </div>
// );




// // const DropdownSection = ({ children }) => (
// //   <div
// //     style={{
// //       display: 'flex',
// //       flexDirection: 'column',

// //       flex: 1,
// //       minHeight: 0,

// //       overflowY: 'auto',

// //       // 👇 PUT IT HERE
// // maxHeight: 'min(300px, 30vh)',
// //       // maxHeight: '180px',


// //       gap: '4px',
// //       paddingRight: '4px',
// //     }}
// //   >
// //     {children}
// //   </div>
// // );

// const DropdownSection = ({ children }) => (
//   <div
//     style={{
//       display: 'flex',
//       flexDirection: 'column',

//       minHeight: 0,
//       flex: 1,

//       overflowY: 'auto',

//       // 🔥 remove dynamic weird sizing
//       maxHeight: '250px',
//       // maxHeight: 'min(300px, 30vh)',
//       gap: '4px',
//       paddingRight: '4px',

//       scrollbarWidth: 'thin',
//     }}
//   >
//     {children}
//   </div>
// );


// const DropdownSectionLabel = ({
//   children,
//   theme,
// }) => (
//   <div
//     style={{
//       fontSize: '11px',

//       textTransform: 'uppercase',

//       color: theme.muted,

//       padding: '6px 10px',

//       fontWeight: 700,

//       letterSpacing: '0.05em',
//     }}
//   >
//     {children}
//   </div>
// );

// const DropdownItem = ({
//   children,
//   onClick,
//   $active,
//   theme,
// }) => (
//   <div
//     onClick={onClick}
//     style={{
//       padding: '11px 12px',

//       borderRadius: '10px',

//       cursor: 'pointer',

//       background: $active
//         ? `${theme.primary}18`
//         : 'transparent',

//       color: $active
//         ? theme.primary
//         : theme.text,

//       fontSize: '13px',

//       fontWeight: $active ? 600 : 500,

//       transition: '0.2s',

//       whiteSpace: 'nowrap',
//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//     }}
//   >
//     {children}
//   </div>
// );

// const ClearBtn = ({
//   children,
//   onClick,
//   theme,
// }) => (
//   <button
//     onClick={onClick}
//     type="button"
//     style={{
//       width: '100%',

//       border: 'none',

//       borderRadius: '10px',

//       padding: '10px',

//       cursor: 'pointer',

//       background: theme.backgroundAlt,

//       color: theme.text,

//       fontSize: '12px',

//       fontWeight: 600,

//       transition: '0.2s',
//     }}
//   >
//     {children}
//   </button>
// );



// src/pages/Admin/AdminNotifications.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import api from '../../api/api.js';
import { useToast } from '../../components/Global/Toast.jsx';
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
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const theme = useTheme();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.dropdown-wrapper')) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const selectedUser = users.find(
    (u) => String(u.id) === String(form.target_user_id)
  );

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const res = await api.get('/api/users');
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
                      $active={form.target_role === opt.value}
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
                      $color={opt.color}
                      $active={form.priority === opt.value}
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
                <CharCount $warn={charWarning}>
                  {charCount} / 500
                </CharCount>
              </LabelRow>
              <Textarea
                value={form.message} onChange={set('message')}
                placeholder="Write the full announcement here…"
                maxLength={500}
                required
              />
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
const TwoCol = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
  @media (max-width: 680px) { grid-template-columns: 1fr; }
`;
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
  font-size: 11.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ $warn, theme }) => $warn ? '#f59e0b' : theme.muted};
`;

const inputBase = `
  padding: 12px 14px; border-radius: 12px; border: 1px solid;
  font-size: 14px; font-family: 'Sora', sans-serif;
  outline: none; width: 100%; box-sizing: border-box; transition: border-color 0.2s;
`;

const Input = styled.input`
  ${inputBase}
  border-color: ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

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
  border: 1px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active ? `${theme.primary}18` : theme.backgroundAlt};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.muted};
  transition: all 0.2s;
  &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
`;

const PriorityGroup = styled.div`display: flex; gap: 6px; flex-wrap: wrap;`;

const PriorityBtn = styled.button`
  display: flex; align-items: center; gap: 5px;
  padding: 7px 12px; border-radius: 10px; cursor: pointer;
  font-size: 12.5px; font-weight: 700; font-family: 'Sora', sans-serif;
  border: 1px solid ${({ $active, $color, theme }) => $active ? $color : theme.border};
  background: ${({ $active, $color, theme }) => $active ? `${$color}18` : theme.backgroundAlt};
  color: ${({ $active, $color, theme }) => $active ? $color : theme.muted};
  transition: all 0.2s;
  &:hover { border-color: ${({ $color }) => $color}; color: ${({ $color }) => $color}; }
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

/* ── Dropdown (plain divs / functions, no styled-components needed) ── */

const DropdownWrapper = ({ children }) => (
  <div className="dropdown-wrapper" style={{ position: 'relative', width: '100%' }}>
    {children}
  </div>
);

const DropdownTrigger = ({ children, onClick, $active, $open, theme }) => (
  <button
    onClick={onClick}
    type="button"
    style={{
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '8px',
      padding: '12px 14px',
      borderRadius: '12px',
      border: $active
        ? `1px solid ${theme.primary}`
        : `1px solid ${theme.border}`,
      background: $open ? `${theme.primary}15` : theme.surface,
      color: theme.text,
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: 500,
      minHeight: '48px',
      transition: '0.2s',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </button>
);

const DropdownMenu = ({ children, theme }) => (
  <div
    style={{
      position: 'absolute',
      top: 'calc(100% + 8px)',
      left: 0,
      width: '100%',
      background: theme.surface,
      border: `1px solid ${theme.border}`,
      borderRadius: '14px',
      padding: '6px',
      zIndex: 2000,
      boxShadow: '0 10px 30px rgba(0,0,0,0.18)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '300px',
    }}
  >
    {children}
  </div>
);

const DropdownSection = ({ children }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      flex: 1,
      overflowY: 'auto',
      maxHeight: '250px',
      gap: '4px',
      paddingRight: '4px',
      scrollbarWidth: 'thin',
    }}
  >
    {children}
  </div>
);

const DropdownSectionLabel = ({ children, theme }) => (
  <div
    style={{
      fontSize: '11px',
      textTransform: 'uppercase',
      color: theme.muted,
      padding: '6px 10px',
      fontWeight: 700,
      letterSpacing: '0.05em',
    }}
  >
    {children}
  </div>
);

const DropdownItem = ({ children, onClick, $active, theme }) => (
  <div
    onClick={onClick}
    style={{
      padding: '11px 12px',
      borderRadius: '10px',
      cursor: 'pointer',
      background: $active ? `${theme.primary}18` : 'transparent',
      color: $active ? theme.primary : theme.text,
      fontSize: '13px',
      fontWeight: $active ? 600 : 500,
      transition: '0.2s',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    }}
  >
    {children}
  </div>
);









//  <FieldGroup>
//               {/* <Label>
//                 Send to Specific User
//                 <Optional> — optional, for personal notifications</Optional>
//               </Label> */}

//               <DropdownWrapper>
//                 <DropdownTrigger
//                   theme={theme}
//                   onClick={() => setUserDropdownOpen((p) => !p)}
//                   $active={!!form.target_user_id}
//                   $open={userDropdownOpen}
//                 >
//                   <span>
//                     {selectedUser
//                       ? `${selectedUser.first_name} ${selectedUser.last_name}`
//                       : '— All users in selected group —'}
//                   </span>
//                   <span style={{ transition: '0.2s' }}>▼</span>
//                 </DropdownTrigger>

//                 {userDropdownOpen && (
//                   <DropdownMenu theme={theme}>
//                     <DropdownSection>
//                       <DropdownSectionLabel theme={theme}>
//                         Users
//                       </DropdownSectionLabel>

//                       <DropdownItem
//                         theme={theme}
//                         $active={!form.target_user_id}
//                         onClick={() => {
//                           setForm(f => ({ ...f, target_user_id: '' }));
//                           setUserDropdownOpen(false);
//                         }}
//                       >
//                         — All users in selected group —
//                       </DropdownItem>

//                       {loadingUsers ? (
//                         <div style={{ padding: '10px', fontSize: '12px', color: theme.muted }}>
//                           Loading users...
//                         </div>
//                       ) : (
//                         users.map((user) => (
//                           <DropdownItem
//                             key={user.id}
//                             theme={theme}
//                             $active={String(form.target_user_id) === String(user.id)}
//                             onClick={() => {
//                               setForm(f => ({ ...f, target_user_id: String(user.id) }));
//                               setUserDropdownOpen(false);
//                             }}
//                           >
//                             {user.first_name} {user.last_name}
//                             {user.role ? ` (${user.role})` : ''}
//                           </DropdownItem>
//                         ))
//                       )}
//                     </DropdownSection>
//                   </DropdownMenu>
//                 )}
//               </DropdownWrapper>
//             </FieldGroup>
