import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchModel } from "../fetchModel";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/api/user/${id}`).then((data) => setUser(data));
  }, [id]);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2>{user.first_name} {user.last_name}</h2>
      <p><b>Location:</b> {user.location}</p>
      <p><b>Occupation:</b> {user.occupation}</p>
      <p><b>Description:</b> {user.description}</p>

      <Link to={`/photos/${id}`}>
        <button>View Photos</button>
      </Link>
    </div>
  );
}

export default UserDetail;
