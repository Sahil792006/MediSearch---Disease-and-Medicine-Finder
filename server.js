const jsonServer = require('json-server');
const auth = require('json-server-auth');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const cors = require('cors');

// Enable CORS so your frontend can talk to this backend
server.use(cors());
server.db = router.db;
server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(auth);
server.use(router);

// --- CRITICAL FIX ---
// Use the port Render gives us (process.env.PORT), or 5000 if local
const port = process.env.PORT || 5000;
server.listen(port, () => {
  console.log(`✅ Auth Server running on port ${port}`);
});