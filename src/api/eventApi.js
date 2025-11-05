import api from "./api.js";

// Fetch all user's events
export const getMyEvents = async () => {
  const res = await api.get("/events");
  return res.data;
};

// Create new event
export const createEvent = async (formData) => {
  const res = await api.post("/events", formData);
  return res.data;
};

// Update event
export const updateEvent = async (id, updates) => {
  const res = await api.put(`/events/${id}`, updates);
  return res.data;
};

// Delete event
export const deleteEvent = async (id) => {
  const res = await api.delete(`/events/${id}`);
  return res.data;
};
