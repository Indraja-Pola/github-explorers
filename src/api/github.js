// src/api/github.js
import axios from "axios";

const BASE_URL = "https://api.github.com";

// Read token from environment variables (Vite)
const TOKEN = import.meta.env.VITE_GITHUB_TOKEN;

// Axios config with token if available
const config = TOKEN
  ? { headers: { Authorization: `token ${TOKEN}` } }
  : {};


async function fetchData(url) {
  try {
    const res = await axios.get(url, config);
    return res.data;
  } catch (error) {
    // Handle rate limit error
    if (
      error.response &&
      error.response.status === 403 &&
      error.response.data.message.includes("API rate limit exceeded")
    ) {
      throw new Error(
        "GitHub API rate limit exceeded. Try adding a personal access token in .env"
      );
    }

    // Other errors
    throw new Error(
      error.response?.data?.message || "Network or GitHub error occurred"
    );
  }
}

// Get user profile
export async function getUser(username) {
  return fetchData(`${BASE_URL}/users/${username}`);
}

// Get user repositories (up to 100)
export async function getRepos(username) {
  return fetchData(`${BASE_URL}/users/${username}/repos?per_page=100`);
}

// Get details of a single repo
export async function getRepoDetails(username, repoName) {
  return fetchData(`${BASE_URL}/repos/${username}/${repoName}`);
}
