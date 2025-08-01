// src/controllers/user.controller.js

// Esta función solo se ejecutará si el middleware 'protect' le da paso.
const getMyProfile = async (req, res) => {
  // Gracias al middleware, ya tenemos la info del usuario en 'req.user'.
  // Simplemente la devolvemos.
  res.status(200).json(req.user);
};

module.exports = { getMyProfile };