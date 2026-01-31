import axios from "axios";

// Base URL for your API
const API_BASE_URL = "http://localhost:3001/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Token expired or invalid
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

// Authentication APIs
export const authAPI = {
  login: async (username, password) => {
    const response = await api.post("/auth/login", { username, password });
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  verifyToken: async () => {
    const response = await api.post("/auth/verify");
    return response.data;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

// AI APIs
export const aiAPI = {
  generateTitles: async (topic) => {
    const response = await api.post("/ai/generate-titles", { topic });
    return response.data;
  },

  generateArticle: async (title) => {
    const response = await api.post("/ai/generate-article", { title });
    return response.data;
  },

  generateImage: async (title) => {
    const response = await api.post("/ai/generate-image", { title });
    return response.data;
  },
};

// Blog APIs
export const blogAPI = {
  getAllBlogs: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/blogs?${params}`);
    return response.data;
  },

  getBlogById: async (id) => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  },

  createBlog: async (blogData) => {
    const response = await api.post("/blogs", blogData);
    return response.data;
  },

  updateBlog: async (id, blogData) => {
    const response = await api.put(`/blogs/${id}`, blogData);
    return response.data;
  },

  publishBlog: async (id) => {
    const response = await api.patch(`/blogs/${id}/publish`);
    return response.data;
  },

  unpublishBlog: async (id) => {
    const response = await api.patch(`/blogs/${id}/unpublish`);
    return response.data;
  },

  deleteBlog: async (id) => {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
  },

  addInternalLink: async (id, linkData) => {
    const response = await api.post(`/blogs/${id}/internal-links`, linkData);
    return response.data;
  },
};
// Add at the end of the file

// Public APIs (no authentication required)
export const publicAPI = {
  getAllBlogs: async (page = 1, limit = 9, search = "", tag = "") => {
    const params = new URLSearchParams({ page, limit });
    if (search) params.append("search", search);
    if (tag) params.append("tag", tag);

    const response = await axios.get(
      `http://localhost:5000/api/public/blogs?${params}`,
    );
    return response.data;
  },

  getBlogBySlug: async (slug) => {
    const response = await axios.get(
      `http://localhost:5000/api/public/blogs/${slug}`,
    );
    return response.data;
  },

  addComment: async (slug, commentData) => {
    const response = await axios.post(
      `http://localhost:5000/api/public/blogs/${slug}/comments`,
      commentData,
    );
    return response.data;
  },

  getComments: async (slug) => {
    const response = await axios.get(
      `http://localhost:5000/api/public/blogs/${slug}/comments`,
    );
    return response.data;
  },

  getTags: async () => {
    const response = await axios.get("http://localhost:5000/api/public/tags");
    return response.data;
  },

  searchBlogs: async (query) => {
    const response = await axios.get(
      `http://localhost:5000/api/public/search?q=${encodeURIComponent(query)}`,
    );
    return response.data;
  },
};
export default api;
