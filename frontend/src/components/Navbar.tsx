import React from "react";

const Navbar: React.FC<{ username: string }> = ({ username }) => {
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="bg-indigo-600 p-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <img src="/logo-sisdent.png" alt="SISDENT" className="w-10 h-10" />
        <span className="text-white font-bold text-lg">SISDENT</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-white">{username}</span>
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
