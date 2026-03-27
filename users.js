const http = require("http");
const os = require("os");
const fs = require("fs");
const path = require("path");

const FILE_PATH = path.join(__dirname, "data/users.json");

let users = [];

const requestHandler = async (req, res) => {
  switch (req.url) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Welcome to Users Server");
      break;
    case "/new":
      // creates a user
      try {
        const name = "godwin";
        const new_user = {
          name: name,
          email: `${name}@colab.com`,
          fav_number: name.length,
        };

        if (fs.existsSync(FILE_PATH)) {
          const data = await fs.readFileSync(FILE_PATH, "utf8");
          users = data == "" ? [] : JSON.parse(data);
        } else {
          users = [];
        }
        users.push(new_user);

        await fs.writeFileSync(FILE_PATH, JSON.stringify(users));
        // const students = JSON.parse(data);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: true,
            message: "create success",
            data: users,
          }),
        );
      } catch (error) {
        console.error(error?.message ?? "");
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            status: false,
            message: "create error" + error?.message ?? "",
            error,
          }),
        );
      }
      break;
    /* 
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
      break; */
    default:
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found on users server");
      break;
  }
};

const server = http.createServer(requestHandler);
const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
