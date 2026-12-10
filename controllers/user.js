const User = require("../models/users");

async function handleGetAllUsers(req, res) {
  const alldbusers = await User.find({});
  res.json(alldbusers);
}

async function handleUpdateUserById(req, res) {
  await User.findByIdAndUpdate(req.params.id, { last_name: "ashina" });
  return res.json({
    msg: "success",
  });
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ msg: "user not found !" });
  return res.json(user);
}

async function handleDeleteUsersById(req, res) {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ msg: "success" });
}

async function handleCreateNewUser(req, res) {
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
}

module.exports = {
  handleGetAllUsers,
  handleUpdateUserById,
  handleGetUserById,
  handleDeleteUsersById,
  handleCreateNewUser,
};
