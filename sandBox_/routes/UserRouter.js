const express = require("express");
const router = express.Router();
const User = require("../db/userModel");

// GET /user/list
router.get("/list", async (req, res) => {
  try {
    const users = await User.find({}, "_id first_name last_name").exec();
    res.status(200).send(users);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Internal server error" });
  }
});


// GET /user/:id
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  // Kiểm tra xem id có phải MongoID hợp lệ không
  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).send({ message: "Invalid user ID" });
  }

  try {
    // Chỉ lấy những trường cần thiết
    const user = await User.findById(
      id,
      "_id first_name last_name location description occupation"
    ).exec();

    if (!user) {
      return res.status(400).send({ message: "User not found" });
    }

    res.status(200).send(user);
  } catch (err) {
    res.status(500).send({ message: "Internal server error" });
  }
});



module.exports = router;
