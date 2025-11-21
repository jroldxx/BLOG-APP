import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [postText, setPostText] = useState("");
  const [postImage, setPostImage] = useState(null);

  // Load saved posts
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("blogPosts")) || [];
    setPosts(savedPosts);
  }, []);

  // Save posts to localStorage
  useEffect(() => {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  }, [posts]);

  // Convert uploaded file to Base64 for local preview & storage
  const convertToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  // ➕ Create Post
  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!postText.trim() && !postImage) return;

    let imageData = null;
    if (postImage) {
      imageData = await convertToBase64(postImage);
    }

    const newPost = {
      id: Date.now(),
      text: postText,
      image: imageData,
      comments: [],
      createdAt: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setPostText("");
    setPostImage(null);
  };

  // ❌ Delete post
  const handleDeletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  // 💬 Add comment
  const handleAddComment = (postId, commentText) => {
    if (!commentText.trim()) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, { id: Date.now(), text: commentText }],
            }
          : post
      )
    );
  };

  // 🔒 Logout
  const handleLogout = () => {
    navigate("/login");
  };

  // 👤 Go to profile
  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex flex-col">
      {/* 🧭 Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-blue-600">
          Blog<span className="text-gray-800">Platform</span>
        </h1>

        <div className="space-x-6">
          <button
            onClick={goToProfile}
            className="text-gray-700 font-semibold hover:text-blue-600 transition"
          >
            Profile
          </button>
          <button
            onClick={handleLogout}
            className="text-red-500 font-semibold hover:text-red-700 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* 🏠 Main Container */}
      <div className="flex-1 bg-white rounded-t-2xl shadow-lg mt-6 mx-8 p-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-3">
          Home Feed
        </h2>

        {/* ✏️ Create Post Section */}
        <form onSubmit={handleCreatePost} className="mb-6">
          <textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
            rows="3"
          ></textarea>

          {/* 📸 Upload Image */}
          <div className="mt-3">
            <label className="text-gray-700 font-medium">Attach Image:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPostImage(e.target.files[0])}
              className="block mt-2"
            />
          </div>

          {postImage && (
            <div className="mt-3">
              <p className="text-sm text-gray-600">Preview:</p>
              <img
                src={URL.createObjectURL(postImage)}
                alt="preview"
                className="mt-2 w-40 h-40 object-cover rounded-lg shadow-md"
              />
            </div>
          )}

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition"
          >
            Post
          </button>
        </form>

        {/* 🧾 Display Posts */}
        {posts.length === 0 ? (
          <p className="text-gray-500 text-center">No posts yet. Create one above!</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-gray-50 border border-gray-200 rounded-lg p-5 shadow-sm"
              >
                {/* 📝 Post Header */}
                <div className="flex justify-between items-center mb-3">
                  <p className="font-semibold text-gray-800">{post.text}</p>
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="text-red-500 text-sm font-semibold hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>

                {/* 🖼️ Show Image if Exists */}
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="rounded-lg w-full max-h-96 object-cover mb-3"
                  />
                )}

                <p className="text-xs text-gray-500 mb-3">
                  Posted on {post.createdAt}
                </p>

                {/* 💬 Comment Section */}
                <CommentSection post={post} addComment={handleAddComment} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🦶 Footer */}
      <footer className="text-center py-4 text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} BlogPlatform. All rights reserved.
      </footer>
    </div>
  );
}

// 💬 Comment Section Component
function CommentSection({ post, addComment }) {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addComment(post.id, commentText);
    setCommentText("");
  };

  return (
    <div className="mt-4 border-t pt-3">
      <form onSubmit={handleSubmit} className="flex space-x-2 mb-3">
        <input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 rounded-md hover:bg-blue-600 transition"
        >
          Send
        </button>
      </form>

      {/* Display Comments */}
      {post.comments.length > 0 && (
        <div className="space-y-2">
          {post.comments.map((c) => (
            <p
              key={c.id}
              className="text-sm text-gray-700 bg-gray-100 p-2 rounded-md"
            >
              {c.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
