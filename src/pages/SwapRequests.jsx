import React, { useEffect, useState } from "react";
import { getIncomingSwaps, getOutgoingSwaps, acceptSwap, rejectSwap } from "../api/swapApi";

export default function SwapRequests() {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  const loadSwaps = async () => {
    const inData = await getIncomingSwaps();
    const outData = await getOutgoingSwaps();
    setIncoming(inData);
    setOutgoing(outData);
  };

  useEffect(() => {
    loadSwaps();
  }, []);

  const handleAccept = async (id) => {
    await acceptSwap(id);
    loadSwaps();
  };

  const handleReject = async (id) => {
    await rejectSwap(id);
    loadSwaps();
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">Swap Requests</h3>

      <div className="mb-4">
        <h5>Incoming Requests</h5>
        {incoming.length === 0 ? (
          <p>No incoming swaps.</p>
        ) : (
          incoming.map((s) => (
            <div key={s._id} className="card p-3 mb-2 shadow-sm">
              <strong>{s.requester.name}</strong> wants to swap{" "}
              <em>{s.theirSlot?.title}</em> with your <em>{s.mySlot?.title}</em>
              <div className="mt-2">
                <button className="btn btn-success btn-sm me-2" onClick={() => handleAccept(s._id)}>
                  Accept
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleReject(s._id)}>
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div>
        <h5>Outgoing Requests</h5>
        {outgoing.length === 0 ? (
          <p>No outgoing swaps.</p>
        ) : (
          outgoing.map((s) => (
            <div key={s._id} className="card p-3 mb-2 shadow-sm">
              You requested <strong>{s.receiver.name}</strong> to swap{" "}
              <em>{s.mySlot?.title}</em> with <em>{s.theirSlot?.title}</em> —{" "}
              <span className="badge bg-secondary">{s.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
