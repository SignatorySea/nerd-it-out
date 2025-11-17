import React from 'react';
import { useNavigate } from 'react-router';

function PostCard({ post }) {
  const navigate = useNavigate();
  const created = new Date(post.created_at).toLocaleString();

  return (
    <div className="card" onClick={() => navigate(`/post/${post.id}`)} style={{cursor:'pointer'}}>
      <div className="post-title">{post.title}</div>
      <div className="meta">Created: {created} • Upvotes: {post.upvotes ?? 0}</div>
    </div>
  );
}

export default PostCard;