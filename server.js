const jsonServer = require('json-server');
const auth = require('json-server-auth');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.db = router.db;
server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(auth);
server.use(router);

const port = process.env.PORT || 5000;
server.listen(port, () => {
  console.log('✅ Auth Server running on port ${port}');
});