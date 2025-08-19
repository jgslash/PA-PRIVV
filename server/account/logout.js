const logout = (req, res) => {
  req.session.user = null;

  req.session.destroy((err) => {
    console.error(err);
  });

  res.clearCookie("session_id");

  res.status(200).send("Successfully logged out!");
};

export default logout;