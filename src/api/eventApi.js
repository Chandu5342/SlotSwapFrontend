import api from "./api";

export const createEvent = (data) => api.post("/events", data);
export const getMyEvents = () => api.get("/events/my");
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);
export const deleteEvent = (id) => api.delete(`/events/${id}`);
