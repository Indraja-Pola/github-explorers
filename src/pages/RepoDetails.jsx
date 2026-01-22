import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getRepoDetails } from "../api/github";

export default function RepoDetails() {
  const { username, repo } = useParams();
  const [repoData, setRepoData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepo() {
      try {
        const data = await getRepoDetails(username, repo);
        setRepoData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchRepo();
  }, [username, repo]);

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "20px" }}>Loading repo…</p>
    );
  if (!repoData)
    return (
      <p style={{ textAlign: "center", marginTop: "20px", color: "red" }}>
        Repository not found.
      </p>
    );

  return (
    <div className="container">
      <Link
        to={`/user/${username}`}
        style={{ display: "inline-block", marginBottom: "15px", color: "blue" }}
      >
        ← Back to profile
      </Link>

      <div className="card" style={{ backgroundColor: " #dcd6f1ff" }}>
        <h1 style={{ color: " #220d6bff", fontFamily: "cursive" }}>
          {repoData.name}
        </h1>
        <p style={{ color: " #5b3ec5" }}>
          {repoData.description || "No description available."}
        </p>

        <div
          className="flex flex-gap"
          style={{ marginTop: "10px", color: "red" }}
        >
          <p>⭐ Stars: {repoData.stargazers_count}</p>
          <p>🍴 Forks: {repoData.forks_count}</p>
          <p>👁 Watchers: {repoData.watchers_count}</p>
          <p>📝 Language: {repoData.language || "N/A"}</p>
        </div>

        <a
          href={repoData.html_url}
          target="_blank"
          style={{
            display: "inline-block",
            marginTop: "15px",
            padding: "10px 15px",
            background: "black",
            color: "white",
            borderRadius: "6px",
          }}
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
