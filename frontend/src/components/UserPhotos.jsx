import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchModel } from "../fetchModel";

function UserPhotos() {
  const { id } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetchModel(`/api/photo/photosOfUser/${id}`).then(setPhotos);
  }, [id]);

  return (
    <div>
      <h2>User Photos</h2>
      {photos.map((p) => (
        <div key={p._id} style={{ marginBottom: "20px" }}>
          <img
            src={`/images/${p.file_name}`}
            style={{ width: "300px", borderRadius: "10px" }}
          />
          <div>
            <b>Date:</b> {p.date_time}
          </div>

          <div style={{ marginTop: "10px" }}>
            <b>Comments:</b>
            {p.comments.map((c) => (
              <div key={c._id}>
                <b>{c.user.first_name} {c.user.last_name}</b>: {c.comment}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
