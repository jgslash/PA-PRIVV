import session from 'express-session';
import expressMysqlSession from 'express-mysql-session';
import mysql from 'mysql';

const MySQLStore = expressMysqlSession(session);

const options = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  checkExpirationInterval: 900000,
  expiration: 900000, //15 minutes
  schema: {
    tableName: 'sessions',
    columnNames: {
      session_id: 'session_id',
      expires: 'expires',
      data: 'data'
    }
  }
}

const connection = mysql.createConnection(options);
const sessionStore = new MySQLStore({}, connection);

const sessionMiddleware = session({
  key: "session_id",
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: { secure: process.env.NODE_ENV === "production", maxAge: 1800000 } //30 minutes
});

export { sessionMiddleware, sessionStore };