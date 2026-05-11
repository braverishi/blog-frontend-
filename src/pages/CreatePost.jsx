import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function CreatePost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const { data } = await api.post('/posts', { title, content, tags });
      navigate(`/posts/${data.post._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h2>Write a new post</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} maxLength={200} />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required minLength={10} />
        </div>
        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="javascript, mern, mongodb" />
        </div>
        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'Publishing…' : 'Publish post'}
        </button>
      </form>
    </div>
  );
}
