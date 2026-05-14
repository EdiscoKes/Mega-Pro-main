// // src/context/AuthContext.jsx
// import React, { createContext, useState, useEffect } from "react";
// import api from "../../api/api.js";
// import { useNavigate } from "react-router-dom";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(() => {
//     try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
//   });
//   const [token, setToken] = useState(() => localStorage.getItem("token"));
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const verify = async () => {
//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await api.get("/auths/verify", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         setUser(res.data.user);
//         localStorage.setItem("user", JSON.stringify(res.data.user));

//       } catch (err) {
//         console.warn("Session invalid:", err?.response?.data || err);
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         setToken(null);
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     verify();
//   }, [token]);

//   const login = (token, user) => {
//     localStorage.setItem("token", token);
//     localStorage.setItem("user", JSON.stringify(user));
//     setUser(user);
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login", { replace: true });
//   };

//   return (
//     <AuthContext.Provider value={{ token,user, setUser, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };









// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from "react";
import api from "../../api/api.js";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Verify session on mount
  useEffect(() => {
    const verifySession = async () => {
      try {
        const res = await api.get("/api/auth/verify-session", { withCredentials: true });
        setUser(res.data.user);
      } catch (err) {
        console.warn("Session invalid:", err?.response?.data || err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

const login = async (email, password_hash) => {
  try {
    const res = await api.post("/api/users/login", { email, password_hash }, { withCredentials: true });

    const user = res.data.user;
    setUser(user);

    navigate(`/${user.role}/dashboard`, { replace: true });

  } catch (err) {
    throw err;
  }
};



  const logout = async () => {
    try {
      await api.post("/api/users/logout", {}, { withCredentials: true }); // backend clears cookie
    } catch (err) {
      console.warn("Logout failed:", err);
    } finally {
      setUser(null);
      navigate("/login", { replace: true });
    }
  };

  const register = async ({
  first_name,
  last_name,
  email,
  password_hash,
  role,
  profile_picture_url,
  phone,
}) => {
  try {
    const res = await api.post(
      "/api/users/register",
      {
        first_name,
        last_name,
        email,
        password_hash,
        role,
        profile_picture_url,
        phone,
      },
      { withCredentials: true }
    );

    const user = res.data.user;
    setUser(user);

    navigate(`/${user.role}/dashboard`, { replace: true });

  } catch (err) {
    throw err;
  }
};

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, register , loading }}>
      {children}
    </AuthContext.Provider>
  );
};

