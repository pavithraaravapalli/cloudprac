const getUsers = (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Pavithra'
    },
    {
      id: 2,
      name: 'Alex'
    }
  ]);
};

module.exports = { getUsers };