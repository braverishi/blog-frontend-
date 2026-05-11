import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const excerpt = post.content.length > 180 ? post.content.slice(0, 180) + '…' : post.content;
  return (
    <article className="card">
      <h3 className="post-card-title">
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h3>
      <div className="post-card-meta">
        by {post.author?.name || 'Unknown'} · {new Date(post.createdAt).toLocaleDateString()}
      </div>
      <p className="post-card-excerpt">{excerpt}</p>
      {post.tags?.length > 0 && (
        <div className="tags">
          {post.tags.map((t) => (
            <span className="tag" key={t}>#{t}</span>
          ))}
        </div>
      )}
    </article>
  );
}
