// src/pages/UserProfile.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser, getRepos } from "../api/github";
import UserCard from "../components/UserCard";
import LanguageChart from "../components/LanguageChart";
import RepoCard from "../components/RepoCard";
import SkeletonCard from "../components/SkeletonCard";

export default function UserProfile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filter, setFilter] = useState("stars");
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  useEffect(() => {
    async function fetchData() {
      setError(null);
      setLoading(true);
      try {
        const userData = await getUser(username);
        setUser(userData);

        const repoData = await getRepos(username);
        setRepos(repoData);
      } catch (err) {
        // Show friendly message
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [username]);

  if (loading)
    return (
      <div className="container">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );

  if (error)
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        <h2>Error</h2>
        <p>{error}</p>
        <p>
          {error.includes("rate limit") && (
            <>
              To fix this, add a personal access token in <code>.env</code>{" "}
              file.{" "}
              <a
                href="https://docs.github.com/rest/overview/resources-in-the-rest-api#rate-limiting"
                target="_blank"
                rel="noreferrer"
              >
                Docs
              </a>
            </>
          )}
        </p>
      </div>
    );

  if (!user) return null;

  // Sorting
  const sortedRepos = [...repos].sort((a, b) => {
    if (filter === "stars") return b.stargazers_count - a.stargazers_count;
    if (filter === "updated")
      return new Date(b.updated_at) - new Date(a.updated_at);
    return a.name.localeCompare(b.name);
  });

  // Languages for filter
  const languages = [
    "All",
    ...new Set(repos.map((r) => r.language).filter(Boolean)),
  ];

  // Apply language filter
  const filteredRepos =
    selectedLanguage === "All"
      ? sortedRepos
      : sortedRepos.filter((repo) => repo.language === selectedLanguage);

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <div style={{ flex: 1, minWidth: "250px" }}>
          <UserCard user={user} />
        </div>
        <div style={{ flex: 2, minWidth: "300px"}}>
          <LanguageChart repos={repos} />
        </div>
      </div>

      {/* Sorting and Language Filter */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
          
        }}
      >
        <label>
          <span style={{ color: "#814243ff", fontWeight: "600" }}>
          Sort by:
          </span>{" "}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="stars">Stars</option>
            <option value="updated">Last Updated</option>
            <option value="name">Alphabetical</option>
          </select>
        </label>

        <label>
          <span style={{ color: "#814243ff", fontWeight: "600" }}>
          Language:
          </span>{" "}
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Repository List */}
      <div className="grid">
        {filteredRepos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} username={username} />
        ))}
      </div>
    </div>
  );
}
