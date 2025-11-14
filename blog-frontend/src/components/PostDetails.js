import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './PostDetails.css';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await api.getPostById(id);
      setPost(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching post:', error);
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.deletePost(id);
        navigate('/');
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading post...</div>;
  }

  if (!post) {
    return <div className="error">Post not found</div>;
  }

  return (
    <div className="post-detail-container">
      <Link to="/" className="btn-back">← Back to Home</Link>
      
      <article className="post-detail">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>By {post.author}</span>
          <span>Published: {new Date(post.createdAt).toLocaleString()}</span>
          {post.updatedAt !== post.createdAt && (
            <span>Updated: {new Date(post.updatedAt).toLocaleString()}</span>
          )}
        </div>
        
        <div className="post-content">
          {post.content}
        </div>

        <div className="post-actions">
          <Link to={`/edit/${post.id}`} className="btn-edit">Edit Post</Link>
          <button onClick={handleDelete} className="btn-delete">Delete Post</button>
        </div>
      </article>
    </div>
  );
}

export default PostDetail;