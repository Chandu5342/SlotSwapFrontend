import { updateEvent } from "../api/eventApi";

export default function EventCard({ event, onDelete, onEdit, onStatusChange }) {
  const toggleSwappable = () => {
    const newStatus = event.status === "SWAPPABLE" ? "BUSY" : "SWAPPABLE";
    updateEvent(event._id, { status: newStatus })
      .then(() => onStatusChange(event._id, newStatus))
      .catch(() => alert("Failed to update event status"));
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5>{event.title}</h5>
        <p>
          {new Date(event.startTime).toLocaleString()} -{" "}
          {new Date(event.endTime).toLocaleString()}
        </p>
        <p>
          Status: <b>{event.status}</b>
        </p>
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(event)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(event._id)}
          >
            Delete
          </button>
          <button
            className={`btn btn-sm ${
              event.status === "SWAPPABLE" ? "btn-secondary" : "btn-success"
            }`}
            onClick={toggleSwappable}
          >
            {event.status === "SWAPPABLE" ? "Mark Busy" : "Make Swappable"}
          </button>
        </div>
      </div>
    </div>
  );
}
