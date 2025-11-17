import React from 'react';

export default function Comment({ comment }) {
  const created = new Date(comment.created_at).toLocaleString();
  return (
    <div className="comment">
      <div className="meta">{created}</div>
      <div>{comment.content}</div>
    </div>
  );
}
