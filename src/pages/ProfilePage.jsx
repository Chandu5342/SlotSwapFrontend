import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useContext(AuthContext);

  if (!user) return <div className="text-center mt-5">No profile loaded.</div>;

  return (
    <div className="container mt-4">
      <h3>My Profile</h3>
      <div className="card mt-3 shadow-sm p-3">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>ID:</strong> {user._id}</p>
      </div>
    </div>
  );
}
