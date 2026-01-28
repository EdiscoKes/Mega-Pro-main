// src/pages/parents/ParentsPage.jsx
import React, { useState, useEffect, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import { FaUserFriends, FaChild, FaSearch, FaPhone, FaEnvelope, FaUsers } from "react-icons/fa";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  animation: ${fadeIn} 0.5s ease-out;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  background: linear-gradient(90deg, #ec4899, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const SearchInput = styled.input`
  padding: 0.9rem 1.2rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  width: 320px;
  &:focus {
    outline: none;
    border-color: #ec4899;
    box-shadow: 0 0 0 3px #ec489933;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 2rem;
`;

const ParentCard = styled.div`
  background: ${({ theme }) => theme.card || "#ffffff"};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadow || "0 6px 20px rgba(0,0,0,0.1)"};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  font-weight: bold;
`;

const ParentInfo = styled.div``;

const ParentName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.muted};
  margin: 0.4rem 0;
`;

const SectionTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 1.5rem 0 0.8rem;
  color: ${({ theme }) => theme.accent};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ListItem = styled.li`
  padding: 0.8rem 0;
  font-size: 0.98rem;
  border-bottom: 1px solid ${({ theme }) => theme.border}33;
  &:last-child { border-bottom: none; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${({ theme }) => theme.muted};
  grid-column: 1 / -1;
`;

export default function ParentsPage() {
  const { user, loading } = useContext(AuthContext);
  const [parents, setParents] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchParents();
    }
  }, [user]);

  const fetchParents = async () => {
    setBusy(true);
    try {
      const res = await api.get("/api/parents");
      setParents(res.data || []);
    } catch (err) {
      console.error("Failed to load parents", err);
    } finally {
      setBusy(false);
    }
  };

  const filteredParents = parents.filter(p =>
    `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
    (p.email || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading || busy) return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Loading parents...</div></Page>;
  if (user?.role !== "admin") return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Access Denied</div></Page>;

  return (
    <Page>
      <Header>
        <div>
          <Title>Parents Management</Title>
          <p style={{ color: "var(--muted)", margin: "0.5rem 0 0" }}>
            View all parents and their linked wards
          </p>
        </div>
        <SearchInput
          type="text"
          placeholder="Search parents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Header>

      {filteredParents.length === 0 ? (
        <EmptyState>
          <FaUserFriends style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }} />
          <h3>No parents found</h3>
          <p>Try adjusting your search</p>
        </EmptyState>
      ) : (
        <Grid>
          {filteredParents.map(parent => (
            <ParentCard key={parent.id}>
              <ProfileHeader>
                <Avatar>
                  {(parent.first_name?.[0] || "P")}{(parent.last_name?.[0] || "")}
                </Avatar>
                <ParentInfo>
                  <ParentName>{parent.first_name} {parent.last_name}</ParentName>
                  <ContactItem><FaEnvelope /> {parent.email || "—"}</ContactItem>
                  {parent.phone && <ContactItem><FaPhone /> {parent.phone}</ContactItem>}
                </ParentInfo>
              </ProfileHeader>

              <div>
                <SectionTitle><FaChild /> Wards (Children)</SectionTitle>
                {parent.wards && parent.wards.length > 0 ? (
                  <List>
                    {parent.wards.map(ward => (
                      <ListItem key={ward.id}>
                        <strong>{ward.first_name} {ward.last_name}</strong> ({ward.admission_no})<br />
                        <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                          <FaUsers /> {ward.class_name} ({ward.class_code})
                        </span>
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No wards linked</p>
                )}
              </div>
            </ParentCard>
          ))}
        </Grid>
      )}
    </Page>
  );
}