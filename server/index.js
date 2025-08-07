const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const mysql = require("mysql2");
const io = require("socket.io")(server, { cors: { origin: "*" } });

const connection = mysql.createConnection({
  host:"34.89.120.40",
  user:"root",
  password:"mysql",
  database:"db_AGISIT"
})

connection.connect((err) => {
  if(err){
    console.error('ERROR connecting to MYSQL Database:',err);
    return;
  }
  console.log('Connected to MYSQL Database')
})

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("joinRoom", (roomCode) => {
    console.log(`A user joined the room ${roomCode}`);
    socket.join(roomCode);
  });

  socket.on("play", ({ id, roomCode }) => {
    console.log(`play at ${id} to ${roomCode}`);
    socket.broadcast.to(roomCode).emit("updateGame", id);
  });

  socket.on("win", ({ id, roomCode, scoreX, scoreO }) => {
    console.log(`play at ${id} to ${roomCode} resulted in ${scoreX} vs ${scoreO}`);

  });

  socket.on("database", ({ roomCode, scoreX, scoreO }) => {
    console.log("Adding Score to the database");
    // Insert the game result into the "galo" table
    const insertQuery = "INSERT INTO galo (roomCode, scoreX, scoreO) VALUES (?, ?, ?)";

    connection.query(insertQuery, [roomCode, scoreX, scoreO], (err) => {
      if (err) {
        console.error("Error inserting game result:", err);
      } else {
        console.log("Game result inserted into the table.");
      }
    });

  });

  socket.on('getData', () => {
    const query = 'SELECT * FROM galo'; 
    connection.query(query, (error, results) => {
      if (error) {
        console.error('Error retrieving data from MySQL:', error);
      } else {
      	console.log('START DATABASE:');
        console.log('', results);
        console.log('END DATABASE');
        socket.emit('dataResponse', results);
      }
    });
  });


  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

server.listen(5000, () =>
  console.log("server running => http://localhost:5000")
);
