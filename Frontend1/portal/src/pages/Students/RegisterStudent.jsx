// src/pages/students/RegisterStudent.jsx
import React, { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";

export default function RegisterStudent() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    admission_no: "",
    dob: "",
    gender: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { first_name, last_name, admission_no, dob, gender } = formData;

    if (!first_name || !last_name || !admission_no || !dob || !gender) {
      setError("All fields are required");
      return;
    }

    try {
      setBusy(true);
      const res = await api.post("/api/students", formData);
      setSuccess(`Student ${res.data.student.first_name} created successfully!`);
      setFormData({ first_name: "", last_name: "", admission_no: "", dob: "", gender: "" });
      setTimeout(() => navigate("/admin/students"), 2000); // redirect after 2s
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to create student");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Center>Verifying session...</Center>;
  if (!user || !["admin", "teacher"].includes(user.role))
    return <Center>Unauthorized Access</Center>;

  return (
    <Page>
      <FormContainer>
        <Title>Register New Student</Title>

        {error && <Alert type="error">{error}</Alert>}
        {success && <Alert type="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <Label>First Name</Label>
            <Input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="Enter first name"
            />
          </InputGroup>

          <InputGroup>
            <Label>Last Name</Label>
            <Input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Enter last name"
            />
          </InputGroup>

          <InputGroup>
            <Label>Admission Number</Label>
            <Input
              type="text"
              name="admission_no"
              value={formData.admission_no}
              onChange={handleChange}
              placeholder="Enter admission number"
            />
          </InputGroup>

          <InputGroup>
            <Label>Date of Birth</Label>
            <Input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </InputGroup>

          <InputGroup>
            <Label>Gender</Label>
            <Select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </InputGroup>

          <Button type="submit" disabled={busy}>
            {busy ? "Creating..." : "Register Student"}
          </Button>
        </Form>
      </FormContainer>
    </Page>
  );
}

/* ================= STYLES ================= */
const Page = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
`;

const FormContainer = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 2rem;
  border-radius: 16px;
  width: 100%;
  max-width: 500px;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};
`;

const Input = styled.input`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  outline: none;
  font-size: 1rem;

  &:focus {
    border-color: ${({ theme }) => theme.accent};
  }
`;

const Select = styled.select`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  outline: none;
  font-size: 1rem;

  &:focus {
    border-color: ${({ theme }) => theme.accent};
  }
`;

const Button = styled.button`
  padding: 0.9rem 1rem;
  margin-top: 1rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  background: ${({ theme }) => theme.accent};
  color: white;
  font-size: 1rem;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Alert = styled.div`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  font-weight: 500;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  color: ${({ type }) => (type === "error" ? "#b91c1c" : "#166534")};
  background: ${({ type }) => (type === "error" ? "#fee2e2" : "#dcfce7")};
`;

const Center = styled.div`
  min-height: 70vh;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  color: ${({ theme }) => theme.muted};
`;
