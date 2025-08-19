function authenticateSession(req, res, next) {
  if (req.session.user) {
    req.userId = req.session.user.id;
    next();
  } else {
    return res.status(401).send("User session missing");
  }
}

export default authenticateSession;