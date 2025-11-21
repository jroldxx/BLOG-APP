import { Link } from "react-router-dom";

export default function Login () {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-100">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md text-center">
        
        <h1 className="text-5xl font-extrabold mb-2">
          <span className="text-blue-600">Blog</span>
          <span className="text-gray-800">Platform</span>
        </h1>
        

        {/* Login Form */}
        <h2 className="text-2xl font-bold mb-6 text-black text-center">
        Log in to your account
      </h2>





        <form className="flex flex-col space-y-4 text-left">
          <input
            type="email"
            placeholder="Email or username"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
          >
                     <a href="MainPage">Log in</a>

          </button>
        </form>

     

        <hr className="my-6 border-gray-300" />

        <button
          type="button"
          className="bg-green-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-green-700 transition"
        >
          <a href="SignUp"> Create New Account </a>
        </button>
      </div>
    </div>
  );
}
