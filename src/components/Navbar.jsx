export default function Navbar({ user, onLogout }) {
  return (
    <div className="nav">
      <span>Hello {user}</span>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}
