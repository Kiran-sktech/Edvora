// server/services/userService.js
const prisma = require('../db/prisma');

async function getAllUsers() {
  return await prisma.user.findMany();
}

module.exports = { getAllUsers };