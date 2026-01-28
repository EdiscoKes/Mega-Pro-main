// src/pages/students/EditStudent.jsx
import React, { useContext, useEffect, useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import api from "../../api/api";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../Auth/AuthContext";

const lightTheme = { /* same as above */ bg:"#f5f7fb", card:"#fff", text:"#0f172a", accent:"#3b82f6", muted:"#64748b", shadow:"0 6px 18px rgba(15,23,42,0.06)"};
const darkTheme = { /* same as above */ bg:"#0b1220", card:"#0f1724", text:"#e6eef8", accent:"#60a5fa", muted:"#94a3b8", shadow:"0 6px 18px rgba(2,6,23,0.6)"};

export default function EditStudent(){
  const { user, loading } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [theme] = useState("light");

  useEffect(()=> {
    const load = async()=> {
      try {
        const res = await api.get(`/api/students/${id}`);
        setForm(res.data);
      } catch(err) {
        console.error(err);
      }
    };
    load();
  }, [id]);

  if (loading) return <Center>Verifying session...</Center>;
  if (!user || (user.role !== "admin" && user.role !== "teacher")) return <Center>Unauthorized</Center>;
  if (!form) return <Center>Loading student...</Center>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put(`/api/students/${id}`, {
        first_name: form.first_name,
        last_name: form.last_name,
        dob: form.dob,
        gender: form.gender
      });
      navigate("/admin/students");
    } catch(err) {
      console.error("Update failed:", err?.response?.data || err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ThemeProvider theme={theme==="light"? lightTheme: darkTheme}>
      <Page>
        <Card>
          <H1>Edit Student</H1>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Input value={form.first_name} onChange={e=>setForm({...form, first_name: e.target.value})} required />
              <Input value={form.last_name} onChange={e=>setForm({...form, last_name: e.target.value})} required />
            </Row>
            <Row>
              <Input value={form.admission_no} disabled />
              <Input type="date" value={form.dob||""} onChange={e=>setForm({...form, dob: e.target.value})} />
            </Row>
            <Row>
              <Select value={form.gender} onChange={e=>setForm({...form, gender: e.target.value})}>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Select>
            </Row>

            <Submit disabled={saving}>{saving? "Saving...": "Save"}</Submit>
          </Form>
        </Card>
      </Page>
    </ThemeProvider>
  );
}

/* Reuse styled from Add Student (copy for simplicity) */

const Page = styled.div` min-height:100vh; padding:28px; background:${({theme})=>theme.bg}; `;
const Card = styled.div` max-width:860px; margin:0 auto; background:${({theme})=>theme.card}; color:${({theme})=>theme.text}; padding:26px; border-radius:14px; box-shadow:${({theme})=>theme.shadow}; `;
const H1 = styled.h2` margin:0 0 18px 0; `;
const Form = styled.form` display:flex; flex-direction:column; gap:12px; `;
const Row = styled.div` display:flex; gap:12px; `;
const Input = styled.input` padding:12px 14px; flex:1; border-radius:10px; border:1px solid #e6eef8; background:transparent; color:${({theme})=>theme.text}; `;
const Select = styled.select` padding:12px 14px; border-radius:10px; border:1px solid #e6eef8; background:transparent; color:${({theme})=>theme.text}; `;
const Submit = styled.button` margin-top:6px; padding:12px 16px; border-radius:10px; border:none; cursor:pointer; background:${({theme})=>theme.accent}; color:#fff; font-weight:700; `;
const Center = styled.div` min-height:60vh; display:grid; place-items:center; color:${({theme})=>theme.muted}; `;
