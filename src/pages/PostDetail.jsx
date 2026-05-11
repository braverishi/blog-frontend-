import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext.jsx';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const load = async () => {
    try {
      const [p, c] = await Promise.all([
        api.get(`/posts/${id}`),
        api.get(`/comments/post/${id}`),
      ]);
      setPost(p.data.post);
      setComments(c.data.comments);
      setLikes(p.data.post.likes?.length || 0);
      if (user) setLiked((p.data.post.likes || []).some((u) => u === user._id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load post');
    }
  };

  useEffect(() => { load(); }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const { data } = await api.post(`/comments/post/${id}`, { text });
      setComments([data.comment, ...comments]);
      setText('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    }
  };

  const deleteComment = async (cid) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await api.delete(`/comments/${cid}`);
      setComments(comments.filter((c) => c._id !== cid));
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const deletePost = async () => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const toggleLike = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      const { data } = await api.post(`/posts/${id}/like`);
      setLikes(data.likes);
      setLiked(data.liked);
    } catch (err) {
      setError(err.response?.data?.message || 'Like failed');
    }
  };

  if (error && !post) return <div className="alert alert-error">{error}</div>;
  if (!post) return <p className="muted">Loading…</p>;

  const isOwner = user && post.author && user._id === post.author._id;

  return (
    <>
      <article className="card">
        <div className="row-between">
          <h1 style={{ margin: 0 }}>{post.title}</h1>
          {isOwner && (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to={`/posts/${post._id}/edit`} className="btn btn-secondary">Edit</Link>
              <button className="btn btn-danger" onClick={deletePost}>Delete</button>
            </div>
          )}
        </div>
        <div className="post-card-meta">
          by {post.author?.name} · {new Date(post.createdAt).toLocaleString()}
        </div>
        {post.tags?.length > 0 && (
          <div className="tags">
            {post.tags.map((t) => (<span className="tag" key={t}>#{t}</span>))}
          </div>
        )}
        <div className="post-content">{post.content}</div>
        <button className="btn btn-secondary" onClick={toggleLike}>
          {liked ? '♥' : '♡'} {likes} {likes === 1 ? 'like' : 'likes'}
        </button>
      </article>

      <section className="card">
        <h3>Comments ({comments.length})</h3>
        {user ? (
          <form onSubmit={addComment}>
            <div className="form-group">
              <textarea
                placeholder="Write a comment…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ minHeight: 80 }}
              />
            </div>
            <button className="btn" type="submit">Post comment</button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">Login</Link> to comment.</p>
        )}

        <div className="spacer" />
        {comments.length === 0 && <p className="muted">No comments yet.</p>}
        {comments.map((c) => (
          <div className="comment" key={c._id}>
            <div className="comment-meta">
              <strong>{c.author?.name}</strong> · {new Date(c.createdAt).toLocaleString()}
            </div>
            <div>{c.text}</div>
            {user && c.author?._id === user._id && (
              <button
                onClick={() => deleteComment(c._id)}
                className="btn btn-danger"
                style={{ marginTop: 6, padding: '4px 10px', fontSize: '0.8rem' }}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
