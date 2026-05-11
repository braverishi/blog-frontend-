import { useEffect, useState } from 'react';
import api from '../api/api';
import PostCard from '../components/PostCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function MyPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/posts', { params: { author: user._id, limit: 50 } });
        setPosts(data.posts);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load your posts');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  return (
    <>
      <h2>My posts</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p className="muted">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="muted">You haven't written any posts yet.</p>
      ) : (
        posts.map((p) => <PostCard key={p._id} post={p} />)
      )}
    </>
  );
}
