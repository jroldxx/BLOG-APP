import { Link } from "react-router-dom";

export default function SignUp() {
  
  // Generate dynamic days (1–31)
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Generate years (1905–2025)
  const years = Array.from({ length: 2025 - 1905 + 1 }, (_, i) => 2025 - i);

  // List of months
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
   <div className="flex justify-center items-center min-h-screen bg-gray-50">
  <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-lg">
    {/* 🌟 Logo / Title Section */}
    <h1 className="text-5xl font-extrabold text-center mb-3 tracking-tight">
      <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-400 text-transparent bg-clip-text drop-shadow-sm">
        Blog
      </span>{" "}
      <span className="text-gray-800">Platform</span>
    </h1>


    {/* Rest of your form or content below */}

        <p className="text-center text-black font-bold text-lg mb-6">
  Create your account
</p>

        <form className="space-y-4">
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Birthday */}
          <div>
            <label className="block text-gray-700 mb-1">Birthday</label>
            <div className="flex space-x-2">
              <select
                name="month"
                className="w-1/3 p-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Month</option>
                {months.map((month, index) => (
                  <option key={index} value={month}>
                    {month}
                  </option>
                ))}
              </select>

              <select
                name="day"
                className="w-1/3 p-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Day</option>
                {days.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>

              <select
                name="year"
                className="w-1/3 p-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Year</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-700 mb-1">Gender</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input type="radio" name="gender" value="male" className="mr-2" /> Male
              </label>
              <label className="flex items-center">
                <input type="radio" name="gender" value="female" className="mr-2" /> Female
              </label>
              <label className="flex items-center">
                <input type="radio" name="gender" value="custom" className="mr-2" /> Custom
              </label>
            </div>
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-green-700 transition"
          >
            Create Account
          </button>
        </form>

        {/* Link to Login */}
                <p className="text-center text-sm text-gray-600 mt-4">
  Already have an account?{" "}
  <Link to="/" className="text-blue-600 hover:underline">
    Go to Login
  </Link>
</p>

      </div>
    </div>
  );
}
