const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let users = [
  { id: 1, name: 'Madhu' },
  { id: 2, name: 'Sree' }
];

// GET all users
app.get('/', (req, res) => {
  res.send('Internship API is live ✅ — try /users');
});
  res.status(200).json(users)[
    {id: 1, name: "Madhu"},
    {id: 2, name: "Sree"}
  ]});
// GET a single user
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send('User not found');
  res.json(user);
});

// POST - create user
app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - update user
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send('User not found');
  user.name = req.body.name;
  res.json(user);
});

// DELETE - remove user
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`API is running at http://localhost:${port}`);

});
