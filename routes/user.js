const express = require("express")

const router = express.Router();

router.get("/", (req, res) => {
  return res.send("Hello everyone");
});

router.get("/users", async (req, res) => {
  const alldbusers = await User.find({});

  const html = `
  <ul> 
    ${alldbusers.map((item) => `<li>${item.first_name}</li>`).join("")}
  </ul>
  `;
  res.send(html);
});

router.get("/api/users", async (req, res) => {
  const alldbusers = await User.find({});
  res.json(alldbusers);
});

router.post("/api/users", async (req, res) => {
  const body = req.body;
  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.phoneNo ||
    !body.gender
  ) {
    return res.status(400).json({
      msg: "all fields are required",
    });
  }

  const result = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    phoneNo: body.phoneNo,
    gender: body.gender,
  });

  return res.status(200).json({
    msg: "succes",
    data: result,
  });
});

router
  .route("/api/users/:id")
  .get(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: "user not found !" });
    return res.json(user);
  })
  .patch(async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { last_name: "ashina" });
    return res.json({
      msg: "success",
    });
  })
  .delete(async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ msg: "success" });
  });

  module.exports = router