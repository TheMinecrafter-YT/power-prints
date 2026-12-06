
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;

const types = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    (req.url || "/").split("?")[0]
  );

  const requested = pathname === "/"
    ? "index.html"
    : pathname.startsWith("/")
      ? pathname.slice(1)
      : pathname;

  const file = path.resolve(root, requested);

  if (!file.startsWith(root + path.sep)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }

    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] ||
        "application/octet-stream"
    });

    res.end(data);
  });

}).listen(process.env.PORT || 3000, "0.0.0.0");
