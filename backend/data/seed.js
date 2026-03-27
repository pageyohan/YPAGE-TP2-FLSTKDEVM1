require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/userModel');

const seedUsers = [
  { name: 'Alice Martin', email: 'alice@example.com', role: 'admin', createdAt: new Date('2024-01-15') },
  { name: 'Bob Dupont', email: 'bob@example.com', role: 'user', createdAt: new Date('2024-02-10') },
  { name: 'Clara Bernard', email: 'clara@example.com', role: 'user', createdAt: new Date('2024-03-05') },
];

async function seed() {
  await connectDB();

  const count = await User.countDocuments();
  if (count > 0) {
    console.log(`Collection non vide (${count} utilisateurs). Aucune insertion.`);
  } else {
    await User.insertMany(seedUsers);
    console.log('3 utilisateurs insérés avec succès.');
  }

  await mongoose.connection.close();
}

seed();
