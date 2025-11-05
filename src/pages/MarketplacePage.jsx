import { useEffect, useState } from "react";
import { getSwappableSlots, createSwapRequest } from "../api/swapApi";
import { getMyEvents } from "../api/eventApi";

export default function MarketplacePage() {
  const [swappableEvents, setSwappableEvents] = useState([]);
  const [mySwappableEvents, setMySwappableEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // For modal dialog
  const [showModal, setShowModal] = useState(false);
  const [selectedTheirSlot, setSelectedTheirSlot] = useState(null);
  const [selectedMySlot, setSelectedMySlot] = useState("");

  useEffect(() => {
    Promise.all([getSwappableSlots(), getMyEvents()])
      .then(([swapsRes, myRes]) => {
        setSwappableEvents(swapsRes.data);
        const mine = myRes.data.filter((e) => e.status === "SWAPPABLE");
        setMySwappableEvents(mine);
      })
      .finally(() => setLoading(false));
  }, []);

  const openModal = (theirSlotId) => {
    if (mySwappableEvents.length === 0) {
      alert("You have no SWAPPABLE slots to offer!");
      return;
    }
    setSelectedTheirSlot(theirSlotId);
    setShowModal(true);
  };

  const handleConfirmSwap = () => {
    if (!selectedMySlot) return alert("Please select one of your events");

    createSwapRequest({ mySlot: selectedMySlot, theirSlot: selectedTheirSlot })
      .then(() => {
        alert("Swap request sent!");
        setShowModal(false);
        setSelectedMySlot("");
        setSelectedTheirSlot(null);
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error while sending swap request")
      );
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedMySlot("");
    setSelectedTheirSlot(null);
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>Swappable Slots Marketplace</h3>
      {swappableEvents.length === 0 && <p>No available slots yet.</p>}
      <div className="row">
        {swappableEvents.map((slot) => (
          <div className="col-md-4 mb-3" key={slot._id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5>{slot.title}</h5>
                <p>
                  {new Date(slot.startTime).toLocaleString()} -{" "}
                  {new Date(slot.endTime).toLocaleString()}
                </p>
                <p>
                  <strong>Posted by:</strong> {slot.user?.name} (
                  {slot.user?.email})
                </p>
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => openModal(slot._id)}
                >
                  Request Swap
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for selecting user's own swappable event */}
      {showModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Select one of your swappable events</h5>
              <select
                className="form-select my-3"
                value={selectedMySlot}
                onChange={(e) => setSelectedMySlot(e.target.value)}
              >
                <option value="">-- Choose your event --</option>
                {mySwappableEvents.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.title} ({new Date(e.startTime).toLocaleString()} -{" "}
                    {new Date(e.endTime).toLocaleString()})
                  </option>
                ))}
              </select>
              <div className="d-flex justify-content-end gap-2">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleConfirmSwap}>
                  Confirm Swap
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
