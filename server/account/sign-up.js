import pool from '../config/db.config.js';
import bcrypt from 'bcrypt';
import { unameConf, emailConf, pwordConf } from '../../src/game/config/account-config.js';

const signUp = async (req, res) => {
  const { username, email, password, captcha } = req.body;

  if (username) {
    let unameRe = new RegExp(`^[a-zA-Z0-9_-]{${unameConf.minLength},${unameConf.maxLength}}$`);

    if (!unameRe.test(username)) {
      return res.sendStatus(422);
    }
  } else {
    return res.sendStatus(422);
  }
  if (email) {
    let emailRe = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$/;
    let emailParts = email.split("@");

    if (!emailRe.test(email)) {
      res.sendStatus(422);
      return;
    } else if (!(emailParts[0].length <= emailConf.maxLength)) {
      return res.sendStatus(422);
    } else if (!emailConf.whitelist.includes(emailParts[1])) {
      return res.sendStatus(422);
    }
  } else {
    return res.sendStatus(422);
  }
  if (password) {
    let pwordRe = new RegExp(`^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{${pwordConf.minLength},${pwordConf.maxLength}}$`);

    if (!pwordRe.test(password)) {
      return res.sendStatus(422);
    }
  } else {
    return res.sendStatus(422);
  }

  pool.query(
    `SELECT * FROM accounts WHERE username=?;`,
    [username],
    (err, results) => {
      if (err) throw err;

      if (results.length != 0) {
        return res.status(409).send("Username already exists.");
      }

      const saltedPassword = bcrypt.hashSync(password, 10);

      pool.query(`INSERT INTO accounts (username, email, password) VALUES (?, ?, ?);`,
        [username, email, saltedPassword],
        async (err, results) => {
          if (err) throw err;

          const uid = results.insertId;

          req.session.user = {id: uid, name: username};

          return res.status(200).send("Signed up");
        },
      );
    },
  );
};

export default signUp;