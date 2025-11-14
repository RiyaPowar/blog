import axios from 'axios';

const API_URL = 'http://localhost:8080/api/posts';

const api = {
  // Get all posts
  getAllPosts: () => axios.get(API_URL),
  
  // Get post by ID
  getPostById: (id) => axios.get(`${API_URL}/${id}`),
  
  // Create new post
  createPost: (post) => axios.post(API_URL, post),
  
  // Update post
  updatePost: (id, post) => axios.put(`${API_URL}/${id}`, post),
  
  // Delete post
  deletePost: (id) => axios.delete(`${API_URL}/${id}`),
  
  // Search posts
  searchPosts: (keyword) => axios.get(`${API_URL}/search?keyword=${keyword}`),
  
  // Get posts by author
  getPostsByAuthor: (author) => axios.get(`${API_URL}/author/${author}`)
};

export default api;