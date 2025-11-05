import { useEffect, useState } from "react";
import {
  getIncomingSwaps,
  getOutgoingSwaps,
  acceptSwap,
  rejectSwap,
} from "../api/swapApi";

export default function SwapRequestsPage() {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load swaps (both incoming & outgoing)
  const loadData = async () => {
    try {
      const [inRes, outRes] = await Promise.all([
        getIncomingSwaps(),
        getOutgoingSwaps(),
      ]);
      setIncoming(inRes.data);
      setOutgoing(outRes.data);
    } catch (err) {
      console.error("Error loading swaps:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAccept = async (id) => {
    try {
      const res = await acceptSwap(id);
      alert(res.data.message || "Swap accepted!");
      // Re-fetch swaps and notify other pages to reload events
      await loadData();
      window.dispatchEvent(new Event("reloadEvents"));
    } catch (err) {
      console.error("Error accepting swap:", err);
      alert(err.response?.data?.message || "Error accepting swap");
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await rejectSwap(id);
      alert(res.data.message || "Swap rejected.");
      await loadData();
    } catch (err) {
      console.error("Error rejecting swap:", err);
      alert(err.response?.data?.message || "Error rejecting swap");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading swaps...</div>;

  return (
    <div className="container mt-4">
      {/* Incoming Swaps */}
      <h3>Incoming Swap Requests</h3>
      {incoming.length === 0 && <p>No incoming requests.</p>}
      {incoming.map((swap) => (
        <div className="card mb-3 shadow-sm" key={swap._id}>
          <div className="card-body">
            <p>
              <b>{swap.requester?.name}</b> wants to swap their{" "}
              <b>{swap.mySlot?.title}</b> with your{" "}
              <b>{swap.theirSlot?.title}</b>.
            </p>
            <p>Status: <b>{swap.status}</b></p>
            {swap.status === "PENDING" && (
              <div>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => handleAccept(swap._id)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleReject(swap._id)}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Outgoing Swaps */}
      <h3 className="mt-4">Outgoing Swap Requests</h3>
      {outgoing.length === 0 && <p>No outgoing requests.</p>}
      {outgoing.map((swap) => (
        <div className="card mb-3 shadow-sm" key={swap._id}>
          <div className="card-body">
            <p>
              You requested <b>{swap.receiver?.name}</b> to swap your{" "}
              <b>{swap.mySlot?.title}</b> with their{" "}
              <b>{swap.theirSlot?.title}</b>.
            </p>
            <p>Status: <b>{swap.status}</b></p>
          </div>
        </div>
      ))}
    </div>
  );
}
