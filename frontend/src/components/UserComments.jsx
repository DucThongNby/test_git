import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchModel } from "../fetchModel";

function UserComments() {
  const { id } = useParams();
  const [photos, setPhotos] = useState([]);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    async function load() {
      const all = await fetchModel(`/api/photo/photosOfUser/${id}`);

      const flat = [];

      all.forEach(photo => {
        photo.comments.forEach(c => {
          flat.push({
            photo_file: photo.file_name,
            photo_id: photo._id,
            comment: c.comment,
            date: c.date_time
          });
        });
      });

      setPhotos(all);
      setComments(flat);
    }

    load();
  }, [id]);

  return (
    <div>
      <h2>All Comments by This User</h2>

      {comments.map((c, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          
          {/* Thumbnail ảnh */}
          <Link to={`/photos/${id}`}>
            <img
              src={`/images/${c.photo_file}`}
              style={{ width: "150px", borderRadius: "8px" }}
            />
          </Link>

          <div>
            <b>{c.date}:</b> {c.comment}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserComments;
