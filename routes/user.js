const express = require("express");
const {handleGetAllUsers , handleUpdateUserById , handleGetUserById, handleDeleteUsersById , handleCreateNewUser} = require("../controllers/user")
const router = express.Router();

// router.get("/", (req, res) => {
//   return res.send("Hello everyone");
// });

// router.get("/users", async (req, res) => {
//   const alldbusers = await User.find({});

//   const html = `
//   <ul>
//     ${alldbusers.map((item) => `<li>${item.first_name}</li>`).join("")}
//   </ul>
//   `;
//   res.send(html);
// });

router
  .route("/")
  .get(handleGetAllUsers)
  .post(handleCreateNewUser);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUsersById);

module.exports = router;
