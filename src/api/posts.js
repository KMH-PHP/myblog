import api from ".";

export const getPosts = () => api.get("/blogs");
export const getPostById = (user_id) => api.get(`/blogs/${user_id}`);

export const createPost = (data, id) => api.post(`/blogs/user/${id}`, data);

export const getBook = (title) => api.get(`/blogs/title/${title}`);
export const deletePost = (blog_id) => api.delete(`/blogs/${blog_id}`);
export const getUserPosts = () => api.get(`/users`);

export const editDetail = (blog_id, data) => api.put(`/blogs/${blog_id}`, data);