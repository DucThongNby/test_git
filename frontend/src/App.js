import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";
import UserComments from "./components/UserComments";


function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", height: "100vh" }}>
        {/* LEFT SIDE = USER LIST */}
        <div
          style={{
            width: "250px",
            borderRight: "1px solid #ccc",
            padding: "10px",
          }}
        >
          <h3>User List</h3>
          <UserList />
        </div>

        {/* RIGHT SIDE = CONTENT */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/photos/:id" element={<UserPhotos />} />
            <Route path="/" element={<div>Select a user</div>} />
            <Route path="/comments/:id" element={<UserComments />} />

          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
