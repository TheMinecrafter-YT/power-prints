
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    (req.url || "/").split("?")[0]
  );

  const relativePath = pathname === "/"
    ? "index.html"
    : pathname.replace(/^\/+/, "");

  const filePath = path.resolve(root, relativePath);

  if (
    !filePath.startsWith(root + path.sep) &&
    filePath !== path.join(root, "index.html")
  ) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      return res.end("Not found");
    }

    res.writeHead(200, {
      "Content-Type":
        contentTypes[path.extname(filePath)] ||
        "application/octet-stream"
    });

    res.end(data);
  });

}).listen(process.env.PORT || 3000, "0.0.0.0");
