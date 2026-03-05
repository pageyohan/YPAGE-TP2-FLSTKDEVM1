const users = require("../data/users");

let nextId = users.length + 1;

function getAll(role) {
  if (role) {
    return users.filter((u) => u.role === role);
  }
  return users;
}

function getById(id) {
  return users.find((u) => u.id === id) || null;
}

function create(data) {
  const newUser = {
    id: nextId++,
    name: data.name,
    email: data.email,
    role: data.role || "user",
    createdAt: new Date().toISOString().split("T")[0],
  };
  users.push(newUser);
  return newUser;
}

function update(id, data) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  const { id: _id, createdAt: _createdAt, ...allowed } = data;
  users[index] = { ...users[index], ...allowed };
  return users[index];
}

function remove(id) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

function emailExists(email, excludeId = null) {
  return users.some((u) => u.email === email && u.id !== excludeId);
}

module.exports = { getAll, getById, create, update, remove, emailExists };
