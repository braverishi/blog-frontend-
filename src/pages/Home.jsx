import { useEffect, useState } from 'react';
import api from '../api/api';
import PostCard from '../components/PostCard.jsx';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const fetchPosts = async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/posts', { params: q ? { search: q } : {} });
      setPosts(data.posts);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search.trim());
  };

  return (
    <>
      <div className="hero">
        <h1>BlogSphere</h1>
        <p>A community of writers sharing ideas. Read, write, comment, connect.</p>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search posts by title, content or tag…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn" type="submit">Search</button>
        {search && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => { setSearch(''); fetchPosts(); }}
          >
            Clear
          </button>
        )}
      </form>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p className="muted">Loading posts…</p>
      ) : posts.length === 0 ? (
        <p className="muted">No posts yet. Be the first to write one!</p>
      ) : (
        posts.map((p) => <PostCard key={p._id} post={p} />)
      )}
    </>
  );
}
