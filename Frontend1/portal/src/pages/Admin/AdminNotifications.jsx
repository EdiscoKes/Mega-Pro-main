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









import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import api from '../../api/api';

// Icons
import { FaPlus, FaEdit,FaBell } from 'react-icons/fa';

// ────────────────────────────────────────────────
// Styled Components
// ────────────────────────────────────────────────

const PageContainer = styled.div`
  padding: 24px;
  max-width: 1100px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: #1a3c34;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const FormSection = styled.div`
  background: white;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
  margin-bottom: 40px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  min-height: 120px;
  font-size: 1rem;
  resize: vertical;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
`;

const SubmitButton = styled.button`
  grid-column: 1 / -1;
  background: #1976d2;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #1565c0;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const CancelButton = styled.button`
  grid-column: 1 / -1;
  background: #d32f2f;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 12px;
`;

// ────────────────────────────────────────────────
// Main Component (Create/Edit only)
// ────────────────────────────────────────────────

const AdminNotifications = () => {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'announcement',
    target_role: 'all',
    target_user_id: '',
    priority: 'normal'
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      let res;
      if (editingId) {
        res = await api.put(`/api/notifications/${editingId}`, formData);
      } else {
        res = await api.post('/api/notifications', formData);
      }

      alert(editingId ? "Announcement updated successfully!" : "Announcement created successfully!");
      resetForm();
    } catch (err) {
      console.error("Save failed:", err);
      setError(err.response?.data?.message || "Failed to save announcement");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      message: '',
      type: 'announcement',
      target_role: 'all',
      target_user_id: '',
      priority: 'normal'
    });
    setEditingId(null);
  };

  return (
    <PageContainer>
      <Header>
        <Title>
          <FaBell /> Manage Announcements & Notifications
        </Title>
      </Header>

      {/* Create / Edit Form Only */}
      <FormSection>
        <h2>{editingId ? 'Edit Announcement' : 'Create New Announcement'}</h2>
        {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <FormGrid>
            <div>
              <label>Title</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., School Closure Notice"
                required
              />
            </div>

            <div>
              <label>Target Audience</label>
              <Select
                name="target_role"
                value={formData.target_role}
                onChange={handleInputChange}
              >
                <option value="all">All Users</option>
                <option value="parent">Parents Only</option>
                <option value="teacher">Teachers Only</option>
                <option value="admin">Admins Only</option>
              </Select>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Message</label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Write the full announcement here..."
                required
              />
            </div>

            <div>
              <label>Priority</label>
              <Select name="priority" value={formData.priority} onChange={handleInputChange}>
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </Select>
            </div>

            <div>
              <label>Specific User ID (optional – for personal notifications)</label>
              <Input
                name="target_user_id"
                value={formData.target_user_id}
                onChange={handleInputChange}
                placeholder="Enter UUID for specific user"
              />
            </div>

            <SubmitButton type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : editingId ? 'Update Announcement' : 'Create Announcement'}
            </SubmitButton>

            {editingId && (
              <CancelButton type="button" onClick={resetForm}>
                Cancel Edit
              </CancelButton>
            )}
          </FormGrid>
        </form>
      </FormSection>
    </PageContainer>
  );
};

export default AdminNotifications;