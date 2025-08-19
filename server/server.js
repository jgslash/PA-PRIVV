import './config/env.config.js';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { Server } from 'socket.io';
import socketServer from './socket/socket-server.js';
import signUp from './account/sign-up.js';
import signIn from './account/sign-in.js';
import logout from './account/logout.js';
import me from './account/me.js';
import auth from './account/auth.js';
import checkSession from './account/check-session.js';
import { sessionMiddleware } from './config/session.config.js';
import pool from './config/db.config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const CHUNKS_DIR = path.resolve(__dirname, '../chunks');
const FLAGS_DIR = path.resolve(__dirname, './flags');

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      // Allow same-origin and common dev origins
      const allowed = [
        undefined, // same-origin
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:' + (process.env.PORT || 3000),
      ];
      if (!origin || allowed.includes(origin)) return callback(null, true);
      return callback(null, true); // permissive in dev
    },
    credentials: true,
  },
});

//Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "default-src": "'none'",
        "script-src": "'self'",
        // Allow socket from backend and proxy dev server
        "connect-src": ["'self'", "ws:", "http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
        "img-src": ["'self'", "data:"],
        "style-src": "'self' 'unsafe-inline'",
        "base-uri": "'self'",
        "form-action": "'self'",
      },
    },
  }),
);

// Startup diagnostics
console.log('[startup] NODE_ENV =', process.env.NODE_ENV || 'undefined');
console.log('[startup] DIST_DIR =', DIST_DIR);
console.log('[startup] CHUNKS_DIR =', CHUNKS_DIR);
console.log('[startup] FLAGS_DIR =', FLAGS_DIR);
// Probe DB connectivity at boot and log any errors
pool.query('SELECT 1', (err) => {
  if (err) {
    console.error('[startup] DB connectivity error:', err.message || err);
  } else {
    console.log('[startup] DB connectivity OK');
  }
});

//Session
if (process.env.NODE_ENV === "production") {
  app.set('trust proxy', 1);
}

app.use(sessionMiddleware)
/**io.use(function(socket, next) {
    sessionMiddleware(socket.request, socket.request.res || {}, next);
});**/
/**io.use(sharedSession(sessionMiddleware, {
    autoSave:true
}));**/
io.use(function (socket, next) {
  sessionMiddleware(socket.request, {}, next);
});

//Json middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Cookie parser
app.use(cookieParser());

//Deploy
app.use("/", express.static(DIST_DIR));

//Functions
export function notFound(res, path, type) {
  res.status(404).end(`${type} "${path}" Not found`);
}

//Headers
function headers(req, res, next) {
  res.header("Cache-Control", "private, no-cache, no-store, must-revalidate");
  res.header("Expires", "-1");
  res.header("Pragma", "no-cache");
  next();
}

app.use(headers);

//Flags
app.use("/flags", express.static(FLAGS_DIR));

//Chunk server
app.use("/chunks", express.static(CHUNKS_DIR));

// Health check + DB connectivity probe
app.get('/api/health', (req, res) => {
  pool.query('SELECT 1', (err) => {
    if (err) {
      if (process.env.NODE_ENV === 'development') {
        console.error('[health] DB connectivity error', err);
      }
      return res.status(500).json({ ok: false, db: false });
    }
    return res.status(200).json({ ok: true, db: true });
  });
});

//Socket
io.on('connection', socketServer);

//Account system
app.post("/api/user/signup", signUp);
app.post("/api/user/signin", signIn);
app.post("/api/user/logout", logout);

//API
app.get("/api/user/me", auth, me);
app.get("/api/user/session-status", checkSession);

//TOS
app.use("/tos", (req, res) => {
  res.sendFile(path.join("tos.html"), { root: path.join(__dirname, "/pages") });
});

app.get("/cookie", (req, res) => {
  //Shows all the cookies
  res.send(req.cookies);
});

//Not found
app.use((req, res) => {
  notFound(res, req.path, "Content");
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log('[startup] Resolved static directories:');
  console.log(`  DIST_DIR: ${DIST_DIR}`);
  console.log(`  CHUNKS_DIR: ${CHUNKS_DIR}`);
  console.log(`  FLAGS_DIR: ${FLAGS_DIR}`);
  console.log(`[startup] Environment: ${process.env.NODE_ENV || 'undefined'}`);
  pool.query('SELECT 1', (err) => {
    if (err) {
      console.error('[startup] DB connectivity error:', err.message || err);
    } else {
      console.log('[startup] DB connectivity OK');
    }
  });
});