const BASE = "https://jsonplaceholder.typicode.com";

async function request(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    throw new Error(`So'rovda xatolik: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getPosts: () => request("/posts"),
  getPost: (id) => request(`/posts/${id}`),
  getComments: (postId) => request(`/posts/${postId}/comments`),
  getUser: (id) => request(`/users/${id}`),
};
