import pool from '../config/db.config.js';
import bcrypt from 'bcrypt';
import { unameConf, pwordConf } from "../../src/game/config/account-config.js";

const signIn = (req, res) => {
  const { username, password } = req.body;

  const unameSyntaxErr = "Username syntax is wrong.";
  const pwordSyntaxErr = "Password syntax is wrong.";

  if (username) {
    let unameLengthRe = new RegExp(`^.{${unameConf.minLength},${unameConf.maxLength}}$`);
    let unameCharRe = /^[a-zA-Z0-9_-]+$/;

    if (!unameLengthRe.test(username)) {
      return res.status(422).send(unameSyntaxErr);
    } else if (!unameCharRe.test(username)) {
      return res.status(422).send(unameSyntaxErr);
    }
  } else {

    return res.status(422).send(unameSyntaxErr);
  }
  if (password) {
    let pwordRe = new RegExp(`^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{${pwordConf.minLength},${pwordConf.maxLength}}$`);

    if (!pwordRe.test(password)) {
      return res.status(422).send(pwordSyntaxErr);
    }
  } else {
    return res.status(422).send(pwordSyntaxErr);
  }

  pool.query(
    `SELECT * FROM accounts WHERE username=?;`,
    [username],
    async (err, results) => {
      if (err) throw err;

      if (!results || results.length != 1) {
        return res.status(404).send("Username doesn't exist.");
      }

      const match = bcrypt.compareSync(password, results[0].password);

      if (!match) {
        return res.status(422).send("Error signing in.");
      }

      const uid = results[0].id;

      req.session.user = { id: uid, name: username };

      return res.status(200).send("Signed in");
    });
};

export default signIn;