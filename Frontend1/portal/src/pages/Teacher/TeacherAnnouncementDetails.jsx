import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import api from "../../api/api";

const Wrapper = styled.div`
  max-width:800px;
  margin:auto;
  padding:40px 20px;
`;

const Card = styled.div`
  padding:30px;
  border-radius:16px;
  background:white;
  box-shadow:0 8px 30px rgba(0,0,0,0.08);
`;

const TeacherAnnouncementDetails = () => {

  const { id } = useParams();
  const [notification,setNotification] = useState(null);

  const fetchDetail = async()=>{
    try{
      const res = await api.get(`/api/notifications/${id}`);
      setNotification(res.data.notification);
    }catch(err){
      console.error(err);
    }
  };

  useEffect(()=>{
    fetchDetail();
  },[id]);

  if(!notification){
    return <p style={{textAlign:"center",marginTop:"100px"}}>Loading...</p>;
  }

  return(
    <Wrapper>
      <Card>

        <h2>{notification.title}</h2>

        <p style={{marginTop:"20px", lineHeight:"1.7"}}>
          {notification.message}
        </p>

        <small style={{display:"block", marginTop:"20px", color:"#666"}}>
          📅 {new Date(notification.created_at).toLocaleString()}
        </small>

      </Card>
    </Wrapper>
  );
};

export default TeacherAnnouncementDetails;