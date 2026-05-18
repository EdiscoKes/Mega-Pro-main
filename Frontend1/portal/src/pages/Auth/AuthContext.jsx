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









// // src/context/AuthContext.jsx
// import React, { createContext, useState, useEffect } from "react";
// import api from "../../api/api.js";
// import { useNavigate } from "react-router-dom";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // Verify session on mount
//   useEffect(() => {
//     const verifySession = async () => {
//       try {
//         const res = await api.get("/api/auth/verify-session", { withCredentials: true });
//         setUser(res.data.user);
//       } catch (err) {
//         console.warn("Session invalid:", err?.response?.data || err);
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     verifySession();
//   }, []);


//   ///clears back prop
//   useEffect(() => {
//   const handlePopState = () => {
//     if (!user) {
//       window.history.pushState(null, "", "/login");
//     }
//   };

//   window.addEventListener("popstate", handlePopState);

//   return () => window.removeEventListener("popstate", handlePopState);
// }, [user]);

// const login = async (email, password_hash) => {
//   try {
//     const res = await api.post("/api/users/login", { email, password_hash }, { withCredentials: true });

//     const user = res.data.user;
//     setUser(user);

//     navigate(`/${user.role}/dashboard`, { replace: true });

//   } catch (err) {
//     throw err;
//   }
// };



//   const logout = async () => {
//     try {
//       await api.post("/api/users/logout", {}, { withCredentials: true }); // backend clears cookie
//     } catch (err) {
//       console.warn("Logout failed:", err);
//     } finally {
//       setUser(null);
//       navigate("/login", { replace: true });
//     }
//   };

//   const register = async ({
//   first_name,
//   last_name,
//   email,
//   password_hash,
//   role,
//   profile_picture_url,
//   phone,
// }) => {
//   try {
//     const res = await api.post(
//       "/api/users/register",
//       {
//         first_name,
//         last_name,
//         email,
//         password_hash,
//         role,
//         profile_picture_url,
//         phone,
//       },
//       { withCredentials: true }
//     );

//     const user = res.data.user;
//     setUser(user);

//     navigate(`/${user.role}/dashboard`, { replace: true });

//   } catch (err) {
//     throw err;
//   }
// };

//   return (
//     <AuthContext.Provider value={{ user, setUser, login, logout, register , loading }}>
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

  // useEffect(() => {
  //   const verifySession = async () => {
  //     try {
  //       const res = await api.get("/api/auth/verify-session", {
  //         withCredentials: true,
  //       });

  //       setUser(res.data.user);
  //     } catch {
  //       setUser(null);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   verifySession();
  // }, []);


// In AuthContext verifySession useEffect:
useEffect(() => {
  const verifySession = async () => {
    // 🔑 If user just logged out, don't even try to verify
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



useEffect(() => {
  const blockBack = () => {
    if (!user) {
      window.history.pushState(null, "", "/login");
    }
  };

  window.addEventListener("popstate", blockBack);

  return () => window.removeEventListener("popstate", blockBack);
}, [user]);


  // const login = async (email, password_hash) => {
  //   const res = await api.post(
  //     "/api/users/login",
  //     { email, password_hash },
  //     { withCredentials: true }
  //   );

  //   setUser(res.data.user);
  //   navigate(`/${res.data.user.role}/dashboard`, { replace: true });
  // };

  // In Login — clear the flag when user successfully logs in:
// const login = async (email, password_hash) => {
//   const res = await api.post(
//     "/api/users/login",
//     { email, password_hash },
//     { withCredentials: true }
//   );

//   sessionStorage.removeItem("logged_out"); // 🔑 clear flag on new login
//   setUser(res.data.user);
//   navigate(`/${res.data.user.role}/dashboard`, { replace: true });
// };

const login = async (email, password_hash) => {
  const res = await api.post(
    "/api/users/login",
    { email, password_hash },
    { withCredentials: true }
  );

  sessionStorage.removeItem("logged_out"); // ✅ clear logout flag
  setUser(res.data.user);
  navigate(`/${res.data.user.role}/dashboard`, { replace: true });
};

  // const logout = async () => {
  //   try {
  //     await api.post("/api/users/logout", {}, { withCredentials: true });
  //   } finally {
  //     setUser(null);

  //     // 🔥 THIS IS IMPORTANT
  //     navigate("/login", { replace: true });

  //     // force route reset
  //     window.history.pushState(null, "", "/login");
  //   }
  // };

//   const logout = async () => {
//   try {
//     await api.post("/api/users/logout", {}, { withCredentials: true });
//   } catch {}

//   setUser(null);

//   // 🔥 HARD RESET ROUTE STACK
//   window.location.replace("/login");
// };

// In AuthContext logout:
// const logout = async () => {
//   try {
//     await api.post("/api/users/logout", {}, { withCredentials: true });
//   } catch {}

//   setUser(null);
//   sessionStorage.setItem("logged_out", "true"); // 🔑 set flag
//   window.location.replace("/login");
// };
// const logout = async () => {
//   try {
//     await api.post("/api/users/logout", {}, { withCredentials: true });
//   } catch (err) {
//     console.warn("Logout failed:", err);
//   } finally {
//     setUser(null);

//     // HARD RESET navigation history
//     window.location.replace("/login");
//   }
// };



const logout = async () => {
  try {
    await api.post("/api/users/logout", {}, { withCredentials: true });
  } catch (err) {
    console.warn(err);
  } finally {
    setUser(null);

    // 🔥 HARD RESET (THIS IS THE KEY FIX)
    window.location.href = "/login";
  }
};


  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};