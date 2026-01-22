import { Link } from "react-router-dom";

export default function RepoCard({ repo, username }) {
  return (
    <Link to={`/user/${username}/${repo.name}`}>
      <div className="card" style={{ backgroundColor: "#dedbe8ff" ,borderRadius: "14px",
            padding: "16px",
            boxShadow: "0 4px 10px rgba(51, 4, 190, 0.15)"}}>
        <h3
          style={{
            color: "#4a2faeff",
            fontFamily:"cursive",
            fontSize:"25px"
            
            
          }}
        >
          {repo.name}
        </h3>
        <p style={{ color: "#ae2fa8ff" }}>
          {repo.description || "No description"}
        </p>
        <div className="flex flex-gap" style={{ marginTop: "5px" }}>
          <p style={{ color: "#4a2faeff" }}>⭐ {repo.stargazers_count}</p>
          <p style={{ color: "#4a2faeff" }}>🍴 {repo.forks_count}</p>
          <p style={{ color: "#4a2faeff" }}>{repo.language}</p>
        </div>
      </div>
    </Link>
  );
}
