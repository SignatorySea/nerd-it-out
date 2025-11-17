import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import supabase from '../client';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [id]);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
    if (error || !data) {
      console.error(error);
      setLoading(false);
      return;
    }
    setTitle(data.title || '');
    setContent(data.content || '');
    setImageUrl(data.image_url || '');
    setLoading(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title is required');
    setSaving(true);
    const { error } = await supabase.from('posts').update({
      title: title.trim(),
      content: content.trim() || null,
      image_url: imageUrl || null
    }).eq('id', id);

    setSaving(false);
    if (error) {
      console.error(error);
      alert('Failed to save');
      return;
    }
    navigate(`/post/${id}`);
  }

  if (loading) return <div className="card small">Loading post...</div>;

  return (
    <div>
      <h2>Edit Post</h2>
      <div className="card">
        <form onSubmit={handleSave}>
          <div className="form-row">
            <input className="input" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} required />
          </div>
          <div className="form-row">
            <textarea className="input" placeholder="Content" value={content} onChange={(e)=>setContent(e.target.value)} />
          </div>
          <div className="form-row">
            <input className="input" placeholder="Image URL" value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} />
          </div>
          {imageUrl ? <img src={imageUrl} alt="preview" className="preview" onError={(e)=>{e.target.style.display='none'}} /> : null}
          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            <button className="btn btn-ghost" type="button" onClick={()=>navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
