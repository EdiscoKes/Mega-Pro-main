import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import api from "../../api/api";

const Wrapper = styled.div`
  max-width: 800px;
  margin: auto;
  padding: 40px;
`;

const HeadingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Card = styled.div`
  padding: 30px;
  border-radius: 18px;
  background: ${({ theme }) => theme.background};
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  margin-top: 25px;
`;

/* ───────────────────────────── */

const AnnouncementDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [notification, setNotification] = useState(null);

  const fetchNotification = async () => {
    try {
      const res = await api.get(`/api/notifications/${id}`);
      setNotification(res.data.notification);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotification();
  }, [id]);

  const handleSoftDelete = async () => {
    if (!window.confirm("Remove from your view?")) return;

    await api.delete(`/api/notifications/soft/${id}`);
    navigate("/notifications");
  };

  if (!notification) return <p>Loading...</p>;

  return (
    <Wrapper>
      <HeadingRow>
        <h2>{notification.title}</h2>

        {/* Only Soft Delete */}
        <button
          onClick={handleSoftDelete}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "none",
            background: "#ef4444",
            color: "white",
            cursor: "pointer"
          }}
        >
          <FaTrash /> Hide
        </button>
      </HeadingRow>

      <Card>
        <p style={{ lineHeight: "1.7" }}>
          {notification.message}
        </p>

        <p style={{ marginTop: "30px", color: "#888" }}>
          📅 {new Date(notification.created_at).toLocaleString()}
        </p>
      </Card>
    </Wrapper>
  );
};

export default AnnouncementDetails;