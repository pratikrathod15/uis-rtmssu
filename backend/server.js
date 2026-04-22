const http = require("http");
const pool = require("./config/db");

const server = http.createServer((req, res) => {

  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    return res.end();
  }

  // TEST ROUTE
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    return res.end("Server Running");
  }

  // CONTACT API
  if (req.method === "POST" && req.url === "/api/contact") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      try {
        const { name, email, message } = JSON.parse(body);

        await pool.query(
          "INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)",
          [name, email, message]
        );

        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true }));
      } catch (error) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false }));
      }
    });

    return;
  }

  // 404
  res.writeHead(404);
  res.end("Not Found");
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});