// Data storage (in memory)
const users = [];

export const getUsers = (req, res) => {
  res.json(users);
};

export const createUser = (req, res) => {
  const user = req.body;
  users.push(user);
  res.status(201).json(user);
};
