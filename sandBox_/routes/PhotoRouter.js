const express = require("express");
const router = express.Router();
const Photo = require("../db/photoModel");
const User = require("../db/userModel");

router.get("/photosOfUser/:id", async (req, res) => {
  const id = req.params.id;

  // Kiểm tra ID hợp lệ
  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).send({ message: "Invalid user ID" });
  }

  try {
    // Lấy tất cả ảnh thuộc user này
    const photos = await Photo.find({ user_id: id }).exec();

    const result = [];

    // Lặp qua từng ảnh
    for (const photo of photos) {
      const comments = [];

      // Lặp qua từng comment để gắn thông tin user
      for (const c of photo.comments) {
        const user = await User.findById(
          c.user_id,
          "_id first_name last_name"
        ).exec();

        comments.push({
          _id: c._id,
          comment: c.comment,
          date_time: c.date_time,
          user: user ? user : null
        });
      }

      // Tạo object trả về cho frontend
      result.push({
        _id: photo._id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        user_id: photo.user_id,
        comments: comments
      });
    }

    // Trả về kết quả đúng yêu cầu lab
    res.status(200).send(result);

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Server error" });
  }
});


module.exports = router;
