import SearchBar from "../components/SearchBar";

export default function Home() {
  return (
    <div
      style={{
        backgroundImage: "url('/stock.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",

        minHeight: "100vh",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",

        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      <h1 className="title">GitHub Explorer</h1>

      <p style={{ textAlign: "center" }}>
        Search for any GitHub user and explore their repositories.
      </p>

      <SearchBar />

      <p
        className="examples"
        style={{ marginTop: "20px", textAlign: "center" }}
      >
        Try example usernames: <strong>octocat</strong>,{" "}
        <strong>torvalds</strong>, <strong>gaearon</strong>
      </p>
    </div>
  );
}
