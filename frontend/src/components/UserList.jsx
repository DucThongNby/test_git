import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchModel } from "../fetchModel";

function UserList() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    async function load() {
      const userList = await fetchModel("/api/user/list");

      const map = {};

      // Lấy số ảnh + số comment cho từng user
      for (const u of userList) {
        const photos = await fetchModel(`/api/photo/photosOfUser/${u._id}`);

        const photoCount = photos.length;
        let commentCount = 0;

        photos.forEach((p) => {
          commentCount += p.comments.length;
        });

        map[u._id] = {
          photos: photoCount,
          comments: commentCount
        };
      }

      setUsers(userList);
      setStats(map);
    }

    load();
  }, []);

  return (
    <div>
      {users.map((u) => (
        <div key={u._id} style={{ marginBottom: "15px" }}>
          <Link to={`/users/${u._id}`} style={{ fontSize: "16px" }}>
            {u.first_name} {u.last_name}
          </Link>

          {/* bubble xanh – số ảnh */}
          <span
            style={{
              marginLeft: "10px",
              padding: "2px 8px",
              backgroundColor: "lightblue",
              borderRadius: "12px",
            }}
          >
            {stats[u._id]?.photos ?? 0}
          </span>

          {/* bubble đỏ – số comment */}
          <span
            style={{
              marginLeft: "6px",
              padding: "2px 8px",
              backgroundColor: "salmon",
              borderRadius: "12px",
              color: "white",
            }}
          >
            {stats[u._id]?.comments ?? 0}
          </span>
        </div>
      ))}
    </div>
  );
}

export default UserList;
