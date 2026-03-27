const mongoose = require('mongoose');
const User = require('../models/userModel');

async function getAllUsers(req, res) {
  try {
    const { role, search, page, limit } = req.query;
    const filter = {};

    if (role) filter.role = role;
    if (search) filter.name = new RegExp(search, 'i');

    // Bonus A — Pagination
    if (page || limit) {
      const p = parseInt(page) || 1;
      const l = parseInt(limit) || 10;
      const totalCount = await User.countDocuments(filter);
      const data = await User.find(filter).skip((p - 1) * l).limit(l);
      return res.status(200).json({
        success: true,
        page: p,
        limit: l,
        totalCount,
        totalPages: Math.ceil(totalCount / l),
        data,
      });
    }

    const data = await User.find(filter);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getUserById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'ID invalide' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function createUser(req, res) {
  try {
    const { name, email, role } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Les champs name et email sont requis' });
    }

    const user = await User.create({ name, email, role });
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'Cet email est déjà utilisé' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
}

async function updateUser(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'ID invalide' });
    }

    const { _id, createdAt, ...allowed } = req.body;

    const user = await User.findByIdAndUpdate(id, allowed, { new: true, runValidators: true });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'Cet email est déjà utilisé' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'ID invalide' });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
