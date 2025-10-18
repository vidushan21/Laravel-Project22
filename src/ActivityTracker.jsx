import React, { useState, useEffect, useRef } from "react";

const userData = { firstName: "Vidu" };

export default function ActivityTracker() {
  const [status, setStatus] = useState("Idle");
  const [time, setTime] = useState(new Date());
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);
  const didMountRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const now = new Date();
    setMessage(`${userData.firstName} is now ${status}`);
    setHistory(prev => [{ status, ts: now }, ...prev].slice(0, 3));
    const t = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(t);
  }, [status]);

  function toggleStatus() {
    setStatus(prev => (prev === "Idle" ? "Active" : "Idle"));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-6">
      <div className="w-full max-w-sm bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-100">
        <header className="flex items-center justify-center mb-6">
          <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-[#00C853] to-[#4CAF50] bg-clip-text text-transparent">
            {userData.firstName}’s Tracker
          </h1>
        </header>

        <section className="flex flex-col items-center text-center">
          <p className="text-gray-600 mb-1">Current Status</p>
          <p
            className={`font-semibold text-lg mb-4 ${
              status === "Active" ? "text-[#00C853]" : "text-gray-600"
            }`}
          >
            {status}
          </p>

          <button
            onClick={toggleStatus}
            className={`w-36 py-2 rounded-full font-medium transition-all duration-300 shadow-md ${
              status === "Active"
                ? "bg-[#37474F] text-white hover:bg-[#121212]"
                : "bg-gradient-to-r from-[#00C853] to-[#4CAF50] text-white hover:opacity-90"
            }`}
          >
            {status === "Active" ? "Set Idle" : "Activate"}
          </button>

          <div className="mt-6 h-12 flex items-center justify-center w-full">
            {message ? (
              <div className="text-sm bg-[#E8F5E9] border border-[#C8E6C9] text-[#2E7D32] py-2 px-4 rounded-xl animate-fadeIn">
                {message}
              </div>
            ) : (
              <div className="text-gray-400 text-sm">No recent message</div>
            )}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Recent Activity</h2>
          <div className="space-y-3">
            {history.length === 0 ? (
              <div className="text-sm text-gray-400 text-center py-4 border rounded-xl">
                No activity yet
              </div>
            ) : (
              history.map((h, i) => (
                <div
                  key={i}
                  className="p-4 border border-gray-100 rounded-xl bg-white/80 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="text-sm text-gray-700">
                    <strong>{userData.firstName}</strong> is now{" "}
                    <span
                      className={`font-medium ${
                        h.status === "Active" ? "text-[#00C853]" : "text-[#37474F]"
                      }`}
                    >
                      {h.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {h.ts.toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <footer className="mt-6 text-center text-xs text-gray-400">
          Local time: {time.toLocaleTimeString()}
        </footer>
      </div>
    </div>
  );
}
