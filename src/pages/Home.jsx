import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate(); // Optional, only if using React Router

  const handleStartChat = (e) => {
    e.preventDefault();
    if (username.trim() === "") return;

    // You can replace this with routing logic or context
    console.log(`Starting chat for: ${username}`);
    // navigate('/chat'); // If using routing
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Welcome to AI Chatbot
        </h1>
        <form
          onSubmit={handleStartChat}
          className="w-full max-w-md flex flex-col sm:flex-row items-center gap-4"
        >
          <input
            type="text"
            placeholder="Enter your name to start..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 border-white border-1"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
          >
            Start Chat
          </button>
        </form>
      </div>
    </>
  );
}

export default Home;
