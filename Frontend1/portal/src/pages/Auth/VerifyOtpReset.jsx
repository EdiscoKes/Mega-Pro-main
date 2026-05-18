// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { resetPasswordWithOtp } from "../../api/authApi";
// import styled from "styled-components";



// const Container = styled.div`
//   height: 100vh;
//   display: grid;
//   place-items: center;
//   background: #eef2f7;
// `;

// const Card = styled.div`
//   width: 380px;
//   background: white;
//   padding: 30px;
//   border-radius: 16px;
//   box-shadow: 0 10px 30px rgba(0,0,0,0.08);

//   h2 {
//     margin-bottom: 5px;
//   }

//   p {
//     color: #666;
//     margin-bottom: 20px;
//   }

//   input {
//     width: 100%;
//     padding: 12px;
//     margin-bottom: 12px;
//     border-radius: 10px;
//     border: 1px solid #ddd;
//   }

//   button {
//     width: 100%;
//     padding: 12px;
//     background: #2ecc71;
//     border: none;
//     color: white;
//     border-radius: 10px;
//     cursor: pointer;
//   }

//   small {
//     display: block;
//     margin-top: 10px;
//     color: #2c3e50;
//   }
// `;
// const VerifyOtpReset = () => {
//   const { state } = useLocation();
//   const email = state?.email;

//   const navigate = useNavigate();

//   const [otp, setOtp] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleReset = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       await resetPasswordWithOtp({
//         email,
//         otp,
//         newPassword,
//       });

//       setMessage("Password reset successful ✔");

//       setTimeout(() => {
//         navigate("/login");
//       }, 1500);
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Invalid OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Card>
//         <h2>Verify OTP</h2>
//         <p>Enter the code sent to your email</p>

//         <form onSubmit={handleReset}>
//           <input
//             type="text"
//             placeholder="6-digit OTP"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="New password"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//           />

//           <button disabled={loading}>
//             {loading ? "Resetting..." : "Reset Password"}
//           </button>
//         </form>

//         {message && <small>{message}</small>}
//       </Card>
//     </Container>
//   );
// };

// export default VerifyOtpReset;




import React, { useState } from "react";
import { sendOtp } from "../../api/authApi";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";


const Container = styled.div`
  height: 100vh;
  display: grid;
  place-items: center;
  background: #f5f6fa;
`;

const Card = styled.div`
  width: 100%;
  max-width: 400px;
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);

  h2 {
    margin-bottom: 1rem;
  }

  input {
    width: 100%;
    padding: 12px;
    margin-bottom: 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }

  button {
    width: 100%;
    padding: 12px;
    background: #3498db;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }

  .error {
    color: red;
    font-size: 14px;
    margin-bottom: 10px;
  }
`;


const VerifyOtpReset = () => {
  const { state } = useLocation();
  const email = state?.email;

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      return setMessage("Passwords do not match");
    }

    try {
      setLoading(true);

      await sendOtp({
        email,
        otp,
        newPassword: password,
      });

      navigate("/login");
    } catch (err) {
      setMessage(err?.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <h2>Verify OTP</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
          />

          <input
            type="password"
            placeholder="New password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm password"
            onChange={(e) => setConfirm(e.target.value)}
          />

          {message && <p>{message}</p>}

          <button disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </Card>
    </Container>
  );
};

export default VerifyOtpReset;