const mongoose = require("mongoose");
const MissingPerson = require("./models/MissingPerson");
const SuccessStory = require("./models/SuccessStory");

const missingPersons = [
  {
    name: "Michael Johnson",
    age: 42,
    gender: "Male",
    lastLocation: "Miami, FL",
    lastSeen: new Date("2023-09-29T14:30:00.000Z"),
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    description:
      "Last seen wearing a blue t-shirt and jeans. Has a scar on his right arm.",
    contactPhone: "555-123-4567",
    contactEmail: "findjohnson@example.com",
    disasterType: "Hurricane",
    status: "active",
  },
  // ... other missing persons from your original data
];

const successStories = [
  {
    title: "The Martinez Family Reunited",
    description:
      "After being separated for 2 weeks following Hurricane Maria, the Martinez family was reunited thanks to our platform. The youngest child was found in a shelter 50 miles away from where the parents were staying.",
    image:
      "https://images.unsplash.com/photo-1596923222872-4efd21544d1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2970&q=80",
    date: new Date("2023-08-15"),
    location: "San Juan, Puerto Rico",
    disasterType: "Hurricane",
    featured: true,
  },
  // ... other success stories
];

async function seed() {
  try {
    await mongoose.connect("mongodb://localhost:27017/disaster-connect", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    await MissingPerson.deleteMany({});
    await SuccessStory.deleteMany({});

    await MissingPerson.insertMany(missingPersons);
    await SuccessStory.insertMany(successStories);

    console.log("Database seeded successfully");
    mongoose.connection.close();
  } catch (error) {
    console.error("Seeding error:", error);
  }
}

seed();
