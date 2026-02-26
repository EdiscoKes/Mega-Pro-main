import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import api from "../../api/api";

const PageWrapper = styled.div`
  max-width: 900px;
  margin: auto;
  padding: 40px 20px;
`;

const HeaderRow = styled.div`
  margin-bottom: 30px;
`;

const NotificationCard = styled.div`
  padding: 18px;
  border-radius: 14px;
  margin-bottom: 14px;
  cursor: pointer;
  position: relative;
  transition: 0.25s;

  background: ${({ unread }) =>
    unread
      ? "rgba(239,68,68,0.2)"
      : "rgba(234,179,8,0.25)"};

  &:hover{
    transform: translateY(-3px);
  }
`;

const SoftDeleteButton = styled.button`
  position: absolute;
  right: 14px;
  top: 14px;

  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: #ef4444;
  color: white;
  cursor: pointer;

  &:hover{
    background:#dc2626;
  }
`;

const TeacherNotificationCenter = () => {

  const navigate = useNavigate();
  const [notifications,setNotifications] = useState([]);

  const fetchNotifications = async()=>{
    try{
      const res = await api.get("/api/notifications");
      setNotifications(res.data.notifications || []);
    }catch(err){
      console.error(err);
    }
  };

  useEffect(()=>{
    fetchNotifications();
  },[]);

  const openNotification = async(notif)=>{
    try{
      await api.patch(`/api/notifications/${notif.id}/read`);

      navigate(`/teacher/announcement/${notif.id}`);

    }catch(err){
      console.error(err);
    }
  };

  const handleSoftDelete = async(e,id)=>{
    e.stopPropagation();

    if(!window.confirm("Hide this announcement?")) return;

    await api.delete(`/api/notifications/soft/${id}`);

    setNotifications(prev => prev.filter(n=>n.id!==id));
  };

  return(
    <PageWrapper>

      <HeaderRow>
        <h2>Teacher Announcements</h2>
      </HeaderRow>

      {notifications.map(notif=>(
        <NotificationCard
          key={notif.id}
          unread={!notif.is_read}
          onClick={()=>openNotification(notif)}
        >

          <h4>{notif.title}</h4>

          <small>
            📅 {new Date(notif.created_at).toLocaleString()}
          </small>

          <SoftDeleteButton
            onClick={(e)=>handleSoftDelete(e,notif.id)}
          >
            <FaTrash size={13}/>
          </SoftDeleteButton>

        </NotificationCard>
      ))}

    </PageWrapper>
  );
};

export default TeacherNotificationCenter;