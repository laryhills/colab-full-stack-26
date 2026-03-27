const http = require("http");
const os = require("os");
const fs = require("fs");
const path = require("path");

const requestHandler = async (req, res) => {
  console.log("Received request:", req.method, req.url);

  switch (req.url) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Hello World!");
      break;
    case "/happy":
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "I'm happy." }));
      break;
    case "/os":
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          status: true,
          message: "Web Server OS: " + os.type(),
          platform: os.platform(),
          memory: os.totalmem() / (1024 * 1024 * 1024) + " GB",
        }),
      );
      break;
    case "/write":
      await fs.writeFileSync(
        "class_age.json",
        JSON.stringify([
          { student: "Micheal", age: "50" },
          { student: "Amrah", age: "45" },
          { student: "Divine", age: "40" },
          { student: "David", age: "35" },
          { student: "Godwin", age: "30" },
        ]),
      );
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          status: true,
          message: "write success",
        }),
      );
      break;
    case "/read":
      console.log("directory name", __dirname);
      const filepath = path.join(__dirname, "data/class_age.json");
      try {
        const data = await fs.readFileSync(filepath, "utf8");
        const students = JSON.parse(data);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: true,
            message: "read success",
            data: students,
          }),
        );
      } catch (error) {
        console.error(error?.message ?? "");
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: false,
            message: "read error" + error?.message ?? "",
            error,
          }),
        );
      }
      break;
    default:
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      break;
  }
};

const server = http.createServer(requestHandler);
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
