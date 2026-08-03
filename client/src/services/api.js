// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "/api",
//   withCredentials: true, // send the HTTP-only auth cookie on every request
//   headers: { "Content-Type": "application/json" },
// });

// // Surface API error messages consistently to callers.
// api.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     const message =
//       err.response?.data?.message || err.message || "Something went wrong";
//     return Promise.reject({ ...err, message });
//   }
// );

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://fresher-party-management-system.onrender.com/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong";

    return Promise.reject({
      ...error,
      message,
    });
  },
);

export default api;
