import axios from "axios";

// Create a reusable Axios instance
const API = axios.create({
 baseURL: "http://localhost:8090/api" ,
  headers: { "Content-Type": "application/json" },
});

// ==========================================
// THE INTERCEPTOR (Handles Auth Automatically)
// ==========================================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Global 401 Error Handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      // Optional: window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ---------------------------
// Auth routes
// ---------------------------
export const signup = (data) => API.post("/signup", data);
export const login = (data) => API.post("/login", data);
export const forgotPassword = (data) => API.post("/forgot-password", data);
export const resetPassword = (data) => API.post("/reset-password", data);
export const logout = () => API.post("/logout");

// ---------------------------
// Dashboard & analytics
// ---------------------------
export const getDashboardStats = () => API.get("/dashboard/stats");
export const getAnalytics = (range) => API.get("/reports/analytics", { params: { range } });

// ---------------------------
// Residents Management
// ---------------------------
export const getResidents = (filters = {}) => API.get("/residents", { params: filters });
export const deleteResident = (id) => API.delete(`/residents/${id}`);
export const updateResident = (id, data) => API.put(`/residents/${id}`, data);

// ---------------------------
// System Users (Admin/Collectors)
// ---------------------------
export const getUsers = (filters = {}) => API.get("/users", { params: filters });
export const createUser = (data) => API.post("/users", data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const getUsersByRole = (role) => API.get(`/users/by-role/${role}`);

// ---------------------------
// Barangay Profile & Officials (FIXED)
// ---------------------------
export const getBarangayProfile = () => API.get("/barangay-profile");
export const updateBarangayProfile = (data) => API.put("/barangay-profile", data);

export const getOfficials = () => API.get("/officials");
export const createOfficial = (data) => API.post("/officials", data);
export const updateOfficial = (id, data) => API.put(`/officials/${id}`, data);
export const deleteOfficial = (id) => API.delete(`/officials/${id}`);

// ---------------------------
// Tracking & GPS (MonitorRoute Fix)
// ---------------------------
export const getMonitorData = () => API.get("/tracking/monitor"); 
export const updateLocation = (data) => API.post("/tracking/update", data);

// ---------------------------
// Announcements & Notifications
// ---------------------------
export const getAnnouncements = () => API.get("/announcements");
export const createAnnouncement = (data) => API.post("/announcements", data);
export const updateAnnouncement = (id, data) => API.put(`/announcements/${id}`, data);
export const deleteAnnouncement = (id) => API.delete(`/announcements/${id}`);

export const getNotifications = () => API.get("/notifications");
export const markAsRead = (id) => API.patch(`/notifications/${id}/read`);
export const markAllRead = () => API.post("/notifications/mark-all-read");
export const clearLogs = () => API.delete("/notifications/clear-all");
export const deleteNotification = (id) => API.delete(`/notifications/${id}`);


// ---------------------------
// Collection Schedules (Calendar)
// ---------------------------
export const getSchedulesByDate = (date) => API.get("/schedules", { params: { date } });
export const createSchedule = (data) => API.post("/schedules", data);
export const updateSchedule = (id, data) => API.put(`/schedules/${id}`, data);
export const deleteSchedule = (id) => API.delete(`/schedules/${id}`);

export const getSettingsByGroup = (group) => API.get(`/settings/${group}`);

// 2. Update settings by group
export const updateSettings = (group, data) => API.post(`/settings/${group}`, data);

// 3. Change Password (Internal Settings)
export const changePassword = (data) => API.post("/change-password", data);

// ---------------------------
// Reports Management (CRUD)
// ---------------------------
// Matches your ReportController index() method
export const getMyReports = () => API.get("/reports"); 

// Matches your ReportController store() method
export const uploadReport = (formData) => API.post("/reports", formData, {
    headers: { "Content-Type": "multipart/form-data" },
});

// Matches your ReportController update() method
export const updateReport = (id, formData) => API.post(`/reports/${id}/update`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
});

// For the delete functionality
export const deleteReport = (id) => API.delete(`/reports/${id}`);
// Add this to api.js
export const updateReportStatus = (id, status) => API.patch(`/reports/${id}/status`, { status });
// ---------------------------
// Collector Profile Management
// ---------------------------
// Hits CollectorController@index
export const getCollectors = () => API.get("/collectors");

// Hits CollectorController@update
// We use a POST with a query parameter to handle the image upload inside Laravel
export const updateCollectorProfile = (id, formData) => API.post(`/collectors/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
});
export const getCompletedSchedules = () => API.get("/schedules/completed");
export const updateResidentAdmin = (id, data) => API.put(`/admin/residents/${id}`, data);
export const updateProfile = (formData) => API.post("/user/update-profile", formData, {
    headers: { "Content-Type": "multipart/form-data" },
});
export const getUnreadNotifCount = () => API.get("/notifications/unread-count");
export default API;