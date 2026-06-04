



// import React, { createContext, useState, useEffect } from "react";
// import api from "../../api/api.js";
// import { useNavigate } from "react-router-dom";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();




//   // In AuthContext verifySession useEffect:
//   useEffect(() => {
//     const verifySession = async () => {
//       // 🔑 If user just logged out, don't even try to verify
//       if (sessionStorage.getItem("logged_out") === "true") {
//         setUser(null);
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await api.get("/api/auth/verify-session", {
//           withCredentials: true,
//         });
//         setUser(res.data.user);
//       } catch {
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     verifySession();
//   }, []);



//   useEffect(() => {
//     const blockBack = () => {
//       if (!user) {
//         window.history.pushState(null, "", "/login");
//       }
//     };

//     window.addEventListener("popstate", blockBack);

//     return () => window.removeEventListener("popstate", blockBack);
//   }, [user]);



//   const login = async (email, password_hash) => {
//     const res = await api.post(
//       "/api/users/login",
//       { email, password_hash },
//       { withCredentials: true }
//     );

//     sessionStorage.removeItem("logged_out"); // ✅ clear logout flag
//     setUser(res.data.user);
//     navigate(`/${res.data.user.role}/dashboard`, { replace: true });
//   };




//   const logout = async () => {
//     try {
//       await api.post("/api/users/logout", {}, { withCredentials: true });
//     } catch (err) {
//       console.warn(err);
//     } finally {
//       setUser(null);

//       // 🔥 HARD RESET (THIS IS THE KEY FIX)
//       window.location.href = "/login";
//     }
//   };


//   return (
//     <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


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
      if (sessionStorage.getItem("logged_out") === "true") {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await api.get("/api/auth/verify-session", {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  // Block back navigation when logged out
  useEffect(() => {
    const blockBack = () => {
      if (!user) {
        window.history.pushState(null, "", "/login");
      }
    };

    window.addEventListener("popstate", blockBack);
    return () => window.removeEventListener("popstate", blockBack);
  }, [user]);

  const login = async (email, password_hash) => {
    const res = await api.post(
      "/api/users/login",
      { email, password_hash },
      { withCredentials: true }
    );

    sessionStorage.removeItem("logged_out");
    setUser(res.data.user);
    navigate(`/${res.data.user.role}/dashboard`, { replace: true });
  };

  // ✅ ADDED: register function — was missing, causing silent failures
  const register = async (formData) => {
    const res = await api.post(
      "/api/users/register",
      formData,
      { withCredentials: true }
    );

    setUser(res.data.user);
    navigate(`/${res.data.user.role}/dashboard`, { replace: true });
  };

  const logout = async () => {
    try {
      await api.post("/api/users/logout", {}, { withCredentials: true });
    } catch (err) {
      console.warn(err);
    } finally {
      setUser(null);
      window.location.href = "/login";
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};