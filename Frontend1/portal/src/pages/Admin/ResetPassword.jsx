import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import api from "../../api/api.js";



const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f4f6f8;
`;

const Card = styled.div`
  width: 400px;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);

  h2 {
    margin-bottom: 10px;
  }

  p {
    color: #777;
    font-size: 14px;
    margin-bottom: 20px;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    background: #aaa;
  }
`;

const Success = styled.p`
  color: green;
  margin-top: 10px;
`;

const Error = styled.p`
  color: red;
  margin-top: 10px;
`;


const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      await api.post("/api/auth/reset-password", {
        token,
        newPassword: password,
      });

      setMessage("Password reset successful!");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError("Reset failed or token expired");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <h2>Reset Password</h2>

        <form onSubmit={handleSubmit}>
          <Input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <Button disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>

        {message && <Success>{message}</Success>}
        {error && <Error>{error}</Error>}
      </Card>
    </Container>
  );
};

export default ResetPassword;