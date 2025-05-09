import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Lobby() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleJoin = () => {
    if (name.trim()) {
      // Save to context/localStorage if needed
      navigate("/table");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-3xl font-bold">Enter Your Name</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 border rounded"
        placeholder="Your Name"
      />
      <button
        onClick={handleJoin}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Join Game
      </button>
    </div>
  );
}
