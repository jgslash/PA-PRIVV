import pool from "../config/db.config.js";

const me = (req, res) => {
  if (!req.userId) {
    return res.status(401).send("User session missing");
  }

  pool.query(
    `SELECT *, DATE_FORMAT(date_joined, '%D %M, %Y') AS formatted_date FROM accounts WHERE id=?;`,
    [req.userId],
    (err, results) => {
      if (err) {
        console.error('[me] query error', err);
        return res.status(500).send('Internal error');
      }

      if (!results || results.length === 0) {
        return res.status(404).send('User not found');
      }

      const row = results[0];
      const username = row.username;
      const dateJoined = row.formatted_date;
      const pixelPlaced = row.pixel_placed;

      return res.status(200).json({ username, dateJoined, pixelPlaced });
    },
  );
}

export default me;