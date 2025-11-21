import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import SignUp from "./SignUp";
import MainPage from "./MainPage";
import Profile from "./Profile";





export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="" element={<Login />} />
        <Route path="/login" element={<SignUp />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/MainPage" element={<MainPage />} />
         <Route path="/Profile" element={<Profile />} />



      </Routes>
    </Router>
  );
}

