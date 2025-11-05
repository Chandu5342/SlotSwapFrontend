import { useEffect, useState } from "react";
import { getMySwapRequests, respondToSwapRequest } from "../api/swapApi";
import { toast } from "react-toastify";

function Requests() {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  const loadRequests = async () => {
    try {
      const data = await getMySwapRequests();
      setIncoming(data.incoming || []);
      setOutgoing(data.outgoing || []);
    } catch {
      toast.error("Failed to load requests");
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleResponse = async (id, accepted) => {
    await respondToSwapRequest(id, accepted);
    toast.success(accepted ? "Swap accepted!" : "Swap rejected!");
    loadRequests();
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-center">Swap Requests</h3>

      <h5>Incoming Requests</h5>
      {incoming.length === 0 ? (
        <p>No incoming requests.</p>
      ) : (
        <ul className="list-group mb-4">
          {incoming.map((req) => (
            <li
              key={req._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>
                {req.fromUserName} wants to swap their{" "}
                <strong>{req.offeredSlotTitle}</strong> for your{" "}
                <strong>{req.targetSlotTitle}</strong>
              </span>
              <div>
                <button
                  onClick={() => handleResponse(req._id, true)}
                  className="btn btn-success btn-sm me-2"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleResponse(req._id, false)}
                  className="btn btn-danger btn-sm"
                >
                  Reject
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h5>Outgoing Requests</h5>
      {outgoing.length === 0 ? (
        <p>No outgoing requests.</p>
      ) : (
        <ul className="list-group">
          {outgoing.map((req) => (
            <li key={req._id} className="list-group-item">
              Waiting for {req.toUserName} to respond...
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Requests;
