import { useEffect, useState } from "react";
import {
  getMyEvents,
  createEvent,
  deleteEvent,
  updateEvent,
} from "../api/eventApi";
import EventCard from "../components/EventCard";

export default function DashboardPage() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: "", startTime: "", endTime: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchEvents = () => {
    getMyEvents().then((res) => setEvents(res.data));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateEvent(editingId, form).then(() => {
        setForm({ title: "", startTime: "", endTime: "" });
        setEditingId(null);
        fetchEvents();
      });
    } else {
      createEvent(form).then(() => {
        setForm({ title: "", startTime: "", endTime: "" });
        fetchEvents();
      });
    }
  };

  const handleDelete = (id) => {
    deleteEvent(id).then(fetchEvents);
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title,
      startTime: event.startTime.slice(0, 16),
      endTime: event.endTime.slice(0, 16),
    });
    setEditingId(event._id);
  };

  const handleCancelEdit = () => {
    setForm({ title: "", startTime: "", endTime: "" });
    setEditingId(null);
  };

  const handleStatusChange = (id, newStatus) => {
    setEvents((prev) =>
      prev.map((ev) => (ev._id === id ? { ...ev, status: newStatus } : ev))
    );
  };

  return (
    <div className="container mt-4">
      <h3>{editingId ? "Edit Event" : "My Events"}</h3>

      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="datetime-local"
            className="form-control"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="datetime-local"
            className="form-control"
            value={form.endTime}
            onChange={(e) => setForm({ ...form, endTime: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3 d-flex">
          <button className="btn btn-primary w-100 me-2" type="submit">
            {editingId ? "Update Event" : "Create Event"}
          </button>
          {editingId && (
            <button
              className="btn btn-secondary w-100"
              type="button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {events.length === 0 && <p>No events yet. Create one above!</p>}

      {events.map((e) => (
        <EventCard
          key={e._id}
          event={e}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  );
}
