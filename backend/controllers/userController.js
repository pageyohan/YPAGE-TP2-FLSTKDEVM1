const UserModel = require("../models/userModel");

function getAllUsers(req, res) {
  const { role } = req.query;
  const data = UserModel.getAll(role);
  res.status(200).json({ success: true, count: data.length, data });
}

function getUserById(req, res) {
  const id = parseInt(req.params.id);
  const user = UserModel.getById(id);
  if (!user) {
    return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
  }
  res.status(200).json({ success: true, data: user });
}

function createUser(req, res) {
  const { name, email, role } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: "Les champs name et email sont requis" });
  }

  if (UserModel.emailExists(email)) {
    return res.status(409).json({ success: false, message: "Cet email est déjà utilisé" });
  }

  const user = UserModel.create({ name, email, role });
  res.status(201).json({ success: true, data: user });
}

function updateUser(req, res) {
  const id = parseInt(req.params.id);

  if (!UserModel.getById(id)) {
    return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
  }

  const { email } = req.body;
  if (email && UserModel.emailExists(email, id)) {
    return res.status(409).json({ success: false, message: "Cet email est déjà utilisé" });
  }

  const user = UserModel.update(id, req.body);
  res.status(200).json({ success: true, data: user });
}

function deleteUser(req, res) {
  const id = parseInt(req.params.id);
  const deleted = UserModel.remove(id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
  }
  res.status(204).send();
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
