const SERVER_URL = "http://localhost:3000";

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`);
    if (!response.ok) throw new Error("Failed to fetch posts");
    return await response.json();
  } catch (err) {
    console.error("getAllPosts error:", err);
    return [];
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`${SERVER_URL}/posts/${postId}`),
      fetch(`${SERVER_URL}/posts/${postId}/comments`),
    ]);
    if (!postRes.ok) throw new Error("Failed to fetch post");
    if (!commentsRes.ok) throw new Error("Failed to fetch comments");
    const post = await postRes.json();
    const comments = await commentsRes.json();
    return { post, comments };
  } catch (err) {
    console.error("getPostDetails error:", err);
    return { post: null, comments: [] };
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });
    if (!response.ok) throw new Error("Failed to create post");
    return await response.json();
  } catch (err) {
    console.error("createNewPost error:", err);
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });
    if (!response.ok) throw new Error("Failed to create comment");
    return await response.json();
  } catch (err) {
    console.error("createNewComment error:", err);
  }
};
