// server.js
const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.end("<h1>Hello Node !!!!</h1>\n");
});

server.listen(3000, () => {
  console.log("Serveur en ligne : http://localhost:3000");
});
// file-io.js
const fs = require("fs");

// Créer le fichier welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("Fichier welcome.txt créé !");

  // Lire le fichier
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Contenu du fichier :", data);
  });
});