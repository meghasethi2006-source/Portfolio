const http = require("http");
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const port = process.env.PORT || 3000;
const rootFolder = __dirname;
const database = mysql.createPool({
  host: process.env.MYSQL_HOST || "127.0.0.1",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "portfolio_db",
});

const publicFiles = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "text/javascript; charset=utf-8"],
};

// Send a short redirect status after the contact form is submitted.
function showFormResult(response, status) {
  response.writeHead(303, { Location: "/?status=" + status + "#contact" });
  response.end();
}

// Save a contact form submission in the MySQL table.
async function saveContact(request, response) {
  let body = "";
  for await (const part of request) {
    body += part;
    if (Buffer.byteLength(body) > 10000) {
      response.writeHead(413, { "Content-Type": "text/plain" });
      response.end("Form is too large.");
      return;
    }
  }

  const form = new URLSearchParams(body);
  const name = (form.get("name") || "").trim();
  const email = (form.get("email") || "").trim();
  const message = (form.get("message") || "").trim();

  if (!name || !email.includes("@") || !email.includes(".") || !message) {
    showFormResult(response, "invalid");
    return;
  }

  try {
    await database.execute(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
      [name, email, message],
    );
    showFormResult(response, "sent");
  } catch (error) {
    console.error("Could not save contact message:", error.message);
    showFormResult(response, "database");
  }
}

// Serve the website files and handle the contact form route.
const server = http.createServer(async function (request, response) {
  const requestUrl = new URL(request.url, "http://localhost");

  if (request.method === "POST" && requestUrl.pathname === "/contact/") {
    await saveContact(request, response);
    return;
  }

  if (request.method !== "GET") {
    response.writeHead(405, { "Content-Type": "text/plain" });
    response.end("Method not allowed.");
    return;
  }

  const file = publicFiles[requestUrl.pathname];
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("Page not found.");
    return;
  }

  fs.readFile(path.join(rootFolder, file[0]), function (error, content) {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("File not found.");
      return;
    }
    response.writeHead(200, { "Content-Type": file[1] });
    response.end(content);
  });
});

server.listen(port, function () {
  console.log("Portfolio is running at http://localhost:" + port);
});
