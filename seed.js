
const mongoose = require('mongoose');
const Blog = require('./models/Blog');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/aem_blog', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB Connected. Seeding data...');
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});

// Sample blog posts
const blogData = [
  {
    title: "Top 10 React Tips",
    content: "Optimize performance using hooks, memo, and code-splitting...",
    author: "John Doe",
    date: new Date("2024-01-01"),
    category: "React",
    tags: ["react", "performance"]
  },
  {
    title: "Understanding Node.js",
    content: "Node.js uses a non-blocking I/O model that makes it lightweight and efficient...",
    author: "Jane Smith",
    date: new Date("2024-02-15"),
    category: "Node.js",
    tags: ["node", "backend"]
  },
  {
    title: "Getting Started with MongoDB",
    content: "This article covers MongoDB basics: schema design, indexes, and aggregation...",
    author: "Alex Green",
    date: new Date("2024-03-10"),
    category: "MongoDB",
    tags: ["mongodb", "database"]
  },
  {
    title: "React vs Angular: A 2024 Comparison",
    content: "A head-to-head comparison of two major frontend frameworks...",
    author: "Lily Wang",
    date: new Date("2024-04-05"),
    category: "Frontend",
    tags: ["react", "angular", "comparison"]
  },
  {
    title: "Full Stack with MERN",
    content: "Learn how to build full-stack apps using MongoDB, Express, React, and Node.js...",
    author: "Mike Johnson",
    date: new Date("2024-05-20"),
    category: "Fullstack",
    tags: ["mern", "fullstack", "react"]
  }
];

// Insert blog posts
Blog.insertMany(blogData)
  .then(() => {
    console.log('✅ Seed data inserted successfully!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error inserting seed data:', err);
    mongoose.connection.close();
  });
