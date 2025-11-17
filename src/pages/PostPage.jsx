import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import supabase from '../client';
import Comment from '../components/Comment';

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [pv, setPv] = useState(0);

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [id]);

  async function load() {
    setLoading(true);
    const { data: p, error: perr } = await supabase.from('posts').select('*').eq('id', id).single();
    if (perr) {
      console.error(perr);
      setLoading(false);
      return;
    }
    setPost(p);

    const { data: c } = await supabase.from('comments').select('*').eq('post_id', id).order('created_at', { ascending: true });
    setComments(c || []);
    setLoading(false);
  }

  async function handleUpvote() {
    if (!post) return;
    // optimistic update in UI
    setPost(prev => ({ ...prev, upvotes: (prev?.upvotes || 0) + 1 }));

    // Perform update in DB
    const { error } = await supabase
      .from('posts')
      .update({ upvotes: (post.upvotes || 0) + 1 })
      .eq('id', id);

    if (error) {
      console.error(error);
      // on error, reload to revert
      load();
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const { data, error } = await supabase
      .from('comments')
      .insert([{ post_id: id, content: commentText.trim() }])
      .select()
      .single();

    if (error) {
      console.error(error);
      alert('Failed to add comment');
      return;
    }
    setCommentText('');
    setComments(prev => [...prev, data]);
  }

  async function handleDelete() {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) {
      console.error(error);
      alert('Failed to delete');
      return;
    }
    window.location = '/';
  }

  if (loading) return <div className="card small">Loading post...</div>;
  if (!post) return <div className="card small">Post not found</div>;

  const created = new Date(post.created_at).toLocaleString();

  return (
    <div>
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
        <Link to="/" className="btn btn-ghost">Back</Link>
        <Link to={`/edit/${post.id}`} className="btn">Edit</Link>
        <button className="btn" onClick={handleDelete}>Delete</button>
      </div>

      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap'}}>
          <div>
            <h2 style={{margin:0}}>{post.title}</h2>
            <div className="meta">Created: {created}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:20, fontWeight:700}}>{post.upvotes ?? 0}</div>
            <button className="btn btn-primary" onClick={handleUpvote} style={{marginTop:8}}>Upvote</button>
          </div>
        </div>

        {post.content ? <div style={{marginTop:12}}>{post.content}</div> : null}

        {post.image_url ? (
          <img src={post.image_url} alt="post" className="preview" style={{marginTop:12}} onError={(e)=>{e.target.style.display='none'}} />
        ) : null}
      </div>

      <div style={{marginTop:16}} className="card">
        <h3>Comments</h3>

        <form onSubmit={handleAddComment} style={{marginBottom:12}}>
          <textarea className="input" value={commentText} onChange={(e)=>setCommentText(e.target.value)} placeholder="Leave a comment..." />
          <div style={{display:'flex', gap:8, marginTop:8}}>
            <button className="btn btn-primary" type="submit">Add Comment</button>
            <button type="button" className="btn btn-ghost" onClick={()=>setCommentText('')}>Clear</button>
          </div>
        </form>

        <div>
          {comments.length === 0 && <div className="small">No comments yet.</div>}
          {comments.map(c => <Comment key={c.id} comment={c} />)}
        </div>
      </div>
    </div>
  );
}
