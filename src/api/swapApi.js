import api from "./api";

export const getSwappableSlots = () => api.get("/swaps/swappable-slots");
export const createSwapRequest = (data) => api.post("/swaps", data);
export const getIncomingSwaps = () => api.get("/swaps/incoming");
export const getOutgoingSwaps = () => api.get("/swaps/outgoing");
export const acceptSwap = (id) => api.put(`/swaps/${id}/accept`);
export const rejectSwap = (id) => api.put(`/swaps/${id}/reject`);
