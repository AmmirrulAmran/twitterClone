import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Post from "./pages/Post";

function App() {
  return (
    <div className="App">
      <Router>
        <Link to="/createpost">Create A Post</Link>
        <Link to="/">Home Page</Link>

        <Routes>
          {/* If URL is "/" → show Home component
          If URL is "/createpost" → show CreatePost component */}
          <Route path="/" element={<Home />} />
          <Route path="/createpost" element={<CreatePost />} />
          {/* We need to pass an id to go to this page */}
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;