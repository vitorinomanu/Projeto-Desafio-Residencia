import api from "./api";

export interface Event {
  id: number;
  title: string;
  location: string;
  date: string;
  imageBase64?: string;
}

/* ================= GET ================= */
export const getEvents = async (): Promise<Event[]> => {
  const response = await api.get("/events");
  return response.data;
};

/* ================= CREATE ================= */
export const createEvent = async (
  data: Omit<Event, "id">
): Promise<Event> => {
  const response = await api.post("/events", data);
  return response.data;
};

/* ================= UPDATE ================= */
export const updateEvent = async (
  id: number,
  data: Partial<Event>
): Promise<Event> => {
  const response = await api.put(`/events/${id}`, data);
  return response.data;
};

/* ================= DELETE ================= */
export const deleteEvent = async (id: number): Promise<void> => {
  await api.delete(`/events/${id}`);
};