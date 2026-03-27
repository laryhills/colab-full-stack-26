const http = require("http");
const os = require("os");
const fs = require("fs");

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
        "class_age.txt",
        "Micheal::50,Amrah::45,Divine::40,David::35,Godwin::30",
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
      const data = await fs.readFileSync("class_age.txt", "utf8");
      console.log("data_______", data);
      const students = data.split(",").map((stud_age) => {
        const arr = stud_age.split("::");
        return {
          student: arr[0],
          age: arr[1],
        };
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          status: true,
          message: "read success",
          data: students,
        }),
      );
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
