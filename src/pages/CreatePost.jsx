import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import supabase from '../client';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title is required');

    setSubmitting(true);
    const { data, error } = await supabase
      .from('posts')
      .insert([{ title: title.trim(), content: content.trim() || null, image_url: imageUrl || null }])
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      console.error(error);
      alert('Error creating post');
      return;
    }

    // go to post page
    navigate(`/post/${data.id}`);
  }

  return (
    <div>
      <h2>Create Post</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input className="input" placeholder="Title (required)" value={title} onChange={(e)=>setTitle(e.target.value)} required />
          </div>
          <div className="form-row">
            <textarea className="input" placeholder="Additional content (optional)" value={content} onChange={(e)=>setContent(e.target.value)} />
          </div>
          <div className="form-row">
            <input className="input" placeholder="Image URL (optional)" value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} />
          </div>

          {imageUrl ? (
            <img src={imageUrl} alt="preview" className="preview" onError={(e)=>{e.target.style.display='none'}} />
          ) : null}

          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? 'Creating...' : 'Create Post'}</button>
            <button className="btn btn-ghost" type="button" onClick={()=>{ setTitle(''); setContent(''); setImageUrl(''); }}>Reset</button>
          </div>
        </form>
      </div>
    </div>
  );
}
