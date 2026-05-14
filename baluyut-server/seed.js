require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const users = [
  {
    firstName: "Alicia", lastName: "Reyes", age: "29", gender: "female",
    contactNumber: "09171234567", email: "alicia.reyes@robles.dev",
    type: "admin", username: "aliciareyes", password: "Alicia123!",
    address: "Sampaloc, Manila, Metro Manila", isActive: true
  },
  {
    firstName: "Marco", lastName: "Santos", age: "31", gender: "male",
    contactNumber: "09182345678", email: "marco.santos@robles.dev",
    type: "viewer", username: "marcosantos", password: "Marco1231",
    address: "Tondo, Manila, Metro Manila", isActive: true
  },
  {
    firstName: "Bianca", lastName: "Cruz", age: "26", gender: "female",
    contactNumber: "09193456789", email: "bianca.cruz@robles.dev",
    type: "editor", username: "biancacruz", password: "Bianca1231",
    address: "Quezon City, Metro Manila", isActive: false
  },
  {
    firstName: "Nathan", lastName: "Diaz", age: "34", gender: "male",
    contactNumber: "09214567890", email: "nathan.diaz@robles.dev",
    type: "viewer", username: "nathandiaz", password: "Nathan1231",
    address: "Pasig City, Metro Manila", isActive: true
  },
  {
    firstName: "Jasmine", lastName: "Garcia", age: "28", gender: "female",
    contactNumber: "09225678901", email: "jasmine.garcia@robles.dev",
    type: "editor", username: "jasminegarcia", password: "Jasmine1231",
    address: "Makati City, Metro Manila", isActive: false
  },
  {
    firstName: "Ethan", lastName: "Lopez", age: "33", gender: "male",
    contactNumber: "09236789012", email: "ethan.lopez@robles.dev",
    type: "viewer", username: "ethanlopez", password: "Ethan1231",
    address: "Taguig City, Metro Manila", isActive: true
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await User.deleteMany({});
    console.log('Cleared existing users');

    // hash all passwords before inserting
    const hashed = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    await User.insertMany(hashed);
    console.log('Users inserted successfully');

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();