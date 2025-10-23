import api from ".";

export const getPosts = () => api.get("/blogs");
export const getPostById = (id) => api.get(`/blogs/${id}`);
export const createPost = (data, id) => api.post(`/blogs/${id}`, data);
