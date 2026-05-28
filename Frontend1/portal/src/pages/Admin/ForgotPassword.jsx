import React, { useState } from "react";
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
const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await api.post("/api/auth/forgot-password", {
        email,
      });

      setMessage(
        "If this email exists, a reset link has been sent."
      );

      console.log("Reset link (dev only):", res.data.resetLink);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <h2>Forgot Password</h2>
        <p>Enter your email to receive a reset link</p>

        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>

        {message && <Success>{message}</Success>}
        {error && <Error>{error}</Error>}
      </Card>
    </Container>
  );
};

export default ForgotPassword;