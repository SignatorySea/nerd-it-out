import React, { useEffect, useState } from 'react';
import PostCard from '../components/postCard';
import SortAndSearch from '../components/SortandSearch';
import { SupabaseClient } from '@supabase/supabase-js';
import supabase from '../client';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
    // optionally set up realtime listener if desired
  }, []);

  async function fetchPosts() {
    setLoading(true);
    let { data, error } = await supabase
      .from('posts')
      .select('*');

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }
    setPosts(data || []);
    setLoading(false);
  }

  function filteredAndSorted() {
    let arr = posts.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      arr = arr.filter((p) => (p.title || '').toLowerCase().includes(q));
    }

    switch (sort) {
      case 'newest':
        arr.sort((a,b)=> new Date(b.created_at) - new Date(a.created_at));
        break;
      case 'oldest':
        arr.sort((a,b)=> new Date(a.created_at) - new Date(b.created_at));
        break;
      case 'upvotes-desc':
        arr.sort((a,b)=> (b.upvotes||0) - (a.upvotes||0));
        break;
      case 'upvotes-asc':
        arr.sort((a,b)=> (a.upvotes||0) - (b.upvotes||0));
        break;
      default:
        break;
    }
    return arr;
  }

  return (
    <div>
      <h2 style={{marginTop:12}}>Home Feed</h2>
      <div className="card">
        <SortAndSearch search={search} setSearch={setSearch} sort={sort} setSort={setSort} />
        <div className="small">Showing {filteredAndSorted().length} posts</div>
      </div>

      {loading && <div className="card small">Loading posts...</div>}

      {!loading && filteredAndSorted().map(post => (
        <PostCard key={post.id} post={post} />
      ))}

      {!loading && filteredAndSorted().length === 0 && (
        <div className="card small">No posts yet. Create the first post!</div>
      )}
    </div>
  );
}
