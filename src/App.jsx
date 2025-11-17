import React from 'react';
import { Routes, Route, Link } from 'react-router';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostPage from './pages/PostPage';
import EditPost from './pages/EditPost';

function Navbar() {
  return (
    <div className="navbar container">
      <Link to="/" style={{fontSize:18, fontWeight:700}}>Nerd It Out</Link>
      <div style={{display:'flex', gap:8}}>
        <Link to="/create" className="btn btn-primary" style={{textDecoration:'none', display:'inline-flex', alignItems:'center'}}>Create Post</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container" style={{marginTop:20}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>
      </div>
    </>
  );
}

