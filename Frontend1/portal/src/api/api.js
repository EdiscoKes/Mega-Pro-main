// // import axios from 'axios'; 
// // // import { getAuthToken } from '../utils/auth';
// // const api = axios.create({
// //     baseURL : 'http://localhost:3000',
// //     headers: {
// //         'Content-Type': 'application/json',
// //     },
// // })


// // // add token automatically
// // api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token");
// //   if (token) config.headers.Authorization = `Bearer ${token}`;
// //   return config;
// // });

// //  export default api;


// // //api.js

// // import axios from 'axios';
// // const api = axios.create({
// //   baseURL: 'https://school-backend-sxlx.onrender.com',
// //   // ...http://localhost:3000
// //   withCredentials: true, // important! sends cookies automatically
// //   headers: {
// //     'Content-Type': 'application/json',
// //   },
// // });

// // export default api;



// // import axios from 'axios';
// // const api = axios.create({
// // baseURL: import.meta.env.VITE_API_URL,
// //   withCredentials: true,
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// // });


// // export default api;




// import axios from "axios";

// const api = axios.create({
//   // baseURL: "https://school-backend-sxlx.onrender.com",
//   baseURL: import.meta.env.VITE_API_URL,
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Automatically attach token
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;



// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // baseURL: "http://localhost:5000",
  withCredentials: true, // ✅ sends cookies automatically
  headers: {
    "Content-Type": "application/json",
  },
});

// REMOVE THIS — you're using cookie auth, not localStorage tokens
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default api;