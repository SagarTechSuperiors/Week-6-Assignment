const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json()); 

const DATA_FILE = "./users.json";

const PORT = 5000;

const readUsersFromFile = () => {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

const writeUsersToFile = (users) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

app.get("/users", (req, res) => {
  const users = readUsersFromFile();
  res.json(users);
});

app.get("/users/search", (req, res) => {
  const users = readUsersFromFile();
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ message: "City query is required" });
  }

  const filteredUsers = users.filter(
    u => u.city.toLowerCase() === city.toLowerCase()
  );

  res.json(filteredUsers);
});

app.get("/users/:id", (req, res) => {
  const users = readUsersFromFile();
  const userId = parseInt(req.params.id);

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});


app.post("/users", (req, res) => {
  const users = readUsersFromFile();
  const { name, city, age, gender } = req.body;

  if (!name || !city || !age || !gender) {
    return res.status(400).json({
      message: "Name, city, age and gender are required"
    });
  }

  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    city,
    age,
    gender
  };

  users.push(newUser);
  writeUsersToFile(users);

  res.status(201).json({
    message: "User added successfully",
    user: newUser
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

