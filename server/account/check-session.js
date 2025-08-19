const checkSession = (req, res) => {
  if (req.session.user) {
    return res.status(200).send("Valid")
  } else {
    return res.status(401).send("Invalid")
  }
}

export default checkSession;