import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const [name, setName] = useState("John Doe");
  const [username, setUsername] = useState("john_doe");
  const [about, setAbout] = useState("I’m a passionate blogger who loves sharing ideas.");
  const [photo, setPhoto] = useState(null);
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };

  const handleSaveChanges = () => {
    alert("Profile updated successfully!");
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postText.trim()) return;
    const newPost = { id: Date.now(), text: postText };
    setPosts([newPost, ...posts]);
    setPostText("");
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const goHome = () => {
    navigate("/main");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-blue-600">
            
        <a href="MainPage">   Blog<span className="text-gray-800">Platform</span>
            </a> 

        </h1>
        <div className="space-x-6">
          <button
            onClick={goHome}
            className="text-gray-700 font-semibold hover:text-blue-600 transition"
          >
        
          </button>
          <button
            onClick={handleLogout}
            className="text-red-500 font-semibold hover:text-red-700 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Full-Width Container */}
      <div className="flex-1 bg-white rounded-t-2xl shadow-lg mt-6 mx-8 p-10">
        {/* Profile Information Section */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-3">
          Profile Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 mb-4">
              <img
                src={photo || "https://cdn-icons-png.flaticon.com/512/847/847969.png"}
                alt="Profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-blue-500"
              />
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition">
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                📷
              </label>
            </div>
            <p className="text-gray-600 text-sm">Click camera to change photo</p>
          </div>

          {/* Profile Info Form */}
          <div className="col-span-2 space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">About Me</label>
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 resize-none"
                rows="4"
              />
            </div>

            <button
              onClick={handleSaveChanges}
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>

        {/* My Posts Section */}
        <div className="border-t pt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">My Posts</h3>

          {/* Create Post */}
          <form onSubmit={handleCreatePost} className="mb-6">
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Share your thoughts about BlogPlatform..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
              rows="3"
            ></textarea>
            <button
              type="submit"
              className="mt-3 bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition"
            >
              Post
            </button>
          </form>

          {/* Posts List */}
          {posts.length === 0 ? (
            <p className="text-gray-500">You haven’t posted anything yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <p className="text-gray-800">{post.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} BlogPlatform. All rights reserved.
      </footer>
    </div>
  );
}
