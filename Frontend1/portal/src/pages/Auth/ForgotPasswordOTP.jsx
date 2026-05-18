// import React, { useState } from "react";
// import { sendOtp } from "../../api/authApi";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";

// const Container = styled.div`
//   height: 100vh;
//   display: grid;
//   place-items: center;
//   background: #f5f7fb;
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
//     margin-bottom: 15px;
//     border-radius: 10px;
//     border: 1px solid #ddd;
//   }

//   button {
//     width: 100%;
//     padding: 12px;
//     background: #3498db;
//     border: none;
//     color: white;
//     border-radius: 10px;
//     cursor: pointer;
//   }

//   small {
//     display: block;
//     margin-top: 10px;
//     color: green;
//   }
// `;

// const ForgotPasswordOTP = () => {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleSendOtp = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setMessage("");

//       await sendOtp(email);

//       setMessage("OTP sent to your email ✔");

//       // move to OTP page
//       setTimeout(() => {
//         navigate("/verify-otp", { state: { email } });
//       }, 1000);
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Failed to send OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Card>
//         <h2>Forgot Password</h2>
//         <p>Enter your email to receive a verification code</p>

//         <form onSubmit={handleSendOtp}>
//           <input
//             type="email"
//             placeholder="Email address"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <button disabled={loading}>
//             {loading ? "Sending..." : "Send OTP"}
//           </button>
//         </form>

//         {message && <small>{message}</small>}
//       </Card>
//     </Container>
//   );
// };

// export default ForgotPasswordOTP;






// import React, { useState } from "react";
// import { resetPasswordWithOtp } from "../../api/authApi";
// import { useNavigate } from "react-router-dom";
// import styled from "styled-components";
// import { useCountdown } from "./useCountdown";


import React, { useState } from "react";
import { requestPasswordOtp } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useCountdown } from "./useCountdown";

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

const ForgotPasswordOTP = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // ✅ TIMER HOOK ADDED HERE
  const { timeLeft, reset } = useCountdown(60);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setMessage("");

//       await resetPasswordWithOtp(email);

//       reset(); // start cooldown timer

//       navigate("/verify-otp-reset", { state: { email } });
//     } catch (err) {
//       setMessage(err?.response?.data?.message || "Error sending OTP");
//     } finally {
//       setLoading(false);
//     }
//   };


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setMessage("");

    await requestPasswordOtp(email);

    reset(); // start timer

    navigate("/reset-password", { state: { email } });
  } catch (err) {
    setMessage(err?.response?.data?.message || "Error sending OTP");
  } finally {
    setLoading(false);
  }
};


//   const handleResend = async () => {
//     if (timeLeft > 0) return;

//     try {
//       setLoading(true);

//       await resetPasswordWithOtp(email); 

//       reset(); // restart timer
//       setMessage("OTP resent successfully");
//     } catch (err) {
//       setMessage("Failed to resend OTP");
//     } finally {
//       setLoading(false);
//     }
//   };


const handleResend = async () => {
  if (timeLeft > 0) return;

  try {
    setLoading(true);

    await requestPasswordOtp(email); // FIXED

    reset();
    setMessage("OTP resent successfully");
  } catch (err) {
    setMessage("Failed to resend OTP");
  } finally {
    setLoading(false);
  }
};

  return (
    <Container>
      <Card>
        <h2>Forgot Password</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />

          {message && <p className="msg">{message}</p>}

          <button disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>

        {/* ✅ RESEND SECTION WITH TIMER */}
        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <button
            onClick={handleResend}
            disabled={timeLeft > 0 || loading}
          >
            {timeLeft > 0
              ? `Resend OTP in ${timeLeft}s`
              : "Resend OTP"}
          </button>
        </div>
      </Card>
    </Container>
  );
};

export default ForgotPasswordOTP;