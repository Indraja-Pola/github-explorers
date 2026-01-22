import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) navigate(`/user/${username.trim()}`);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        placeholder="Search GitHub username…"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button className="search-button">Search</button>
    </form>
  );
}
