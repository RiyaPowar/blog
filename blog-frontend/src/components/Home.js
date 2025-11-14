import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await api.getAllPosts();
      setPosts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      try {
        const response = await api.searchPosts(searchTerm);
        setPosts(response.data);
      } catch (error) {
        console.error('Error searching posts:', error);
      }
    } else {
      fetchPosts();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.deletePost(id);
        setPosts(posts.filter(post => post.id !== id));
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <div className="home-container">
      <header className="header">
        <h1>My Blog</h1>
        <Link to="/create" className="btn-create">Create New Post</Link>
      </header>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="btn-search">Search</button>
        <button type="button" onClick={fetchPosts} className="btn-clear">Clear</button>
      </form>

      <div className="posts-grid">
        {posts.length === 0 ? (
          <p className="no-posts">No posts found. Create your first post!</p>
        ) : (
          posts.map(post => (
            <div key={post.id} className="post-card">
              <h2>{post.title}</h2>
              <p className="post-meta">By {post.author} • {new Date(post.createdAt).toLocaleDateString()}</p>
              <p className="post-preview">{post.content.substring(0, 150)}...</p>
              <div className="post-actions">
                <Link to={`/post/${post.id}`} className="btn-view">View</Link>
                <Link to={`/edit/${post.id}`} className="btn-edit">Edit</Link>
                <button onClick={() => handleDelete(post.id)} className="btn-delete">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;