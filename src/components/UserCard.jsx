export default function UserCard({ user }) {
  return (
    <div className="card flex flex-gap" style={{color:"black"}}>
      <img
        src={user.avatar_url}
        alt="avatar"
        style={{ width: "100px", height: "100px", borderRadius: "50%" }}
      />
      <div>
        <h2>{user.name}</h2>
        <p>@{user.login}</p>
        <p>{user.bio}</p>
        <div className="flex flex-gap" style={{ marginTop: "10px" }}>
          <p>Followers: {user.followers}</p>
          <p>Following: {user.following}</p>
        </div>
      </div>
    </div>
  );
}
