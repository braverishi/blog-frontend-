import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">BlogSphere</Link>
      <nav>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/new">Write</Link>
            <Link to="/my-posts">My Posts</Link>
            <span className="muted" style={{ color: '#cbd5e1' }}>Hi, {user.name}</span>
            <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
