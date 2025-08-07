import { useEffect, useState, useRef } from "react";
import Cell from "../Cell/Cell";
import "./Main.css";


const Main = ({ socket, roomCode }) => {
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [canPlay, setCanPlay] = useState(true);
  let [scoreX, setScoreX] = useState(0);
  let [scoreO, setScoreO] = useState(0);
  let x = useRef(null);
  let o = useRef(null);

  useEffect(() => {
    socket.on("updateGame", (id) => {
      console.log("use Effect", id);
      setBoard((data) => ({ ...data, [id]: "O" }));
      setCanPlay(true);
    });

    return () => socket.off("updateGame");
  });

  const reset = () => {
    setBoard(["", "", "", "", "", "", "", "", ""]);
  }

  const clear_score = () => {
  x.current.innerHTML = ' Score X =0';
  o.current.innerHTML = 'Score O =0' ;
  setScoreX(0);
  setScoreO(0);
  }


  const submit_score = () =>{
  socket.emit("database", { roomCode, scoreX, scoreO });
  socket.emit("getData");
  }

  socket.on('dataResponse', (receivedData) => {
    // Handle the data you received from the server
    console.log(receivedData);
  });

  const handleCellClick = (e) => {
    const id = e.currentTarget.id;
    if (canPlay && board[id] === "") {
      setBoard((data) => ({ ...data, [id]: "X" }));
      socket.emit("play", { id, roomCode });
      setCanPlay(false);
    }

    if ((board[0] === "X" && board[1] === "X" && board[2] === "X") ||
        (board[3] === "X" && board[4] === "X" && board[5] === "X") ||
        (board[6] === "X" && board[7] === "X" && board[8] === "X") ||
        (board[0] === "X" && board[3] === "X" && board[6] === "X") ||
        (board[1] === "X" && board[4] === "X" && board[7] === "X") ||
        (board[2] === "X" && board[5] === "X" && board[8] === "X") ||
        (board[0] === "X" && board[4] === "X" && board[8] === "X") ||
        (board[2] === "X" && board[4] === "X" && board[6] === "X")
    ) {
      setScoreX(++scoreX);
      x.current.innerHTML = ' Score X =' + scoreX ;
      socket.emit("win", { id, roomCode, scoreX, scoreO });
      setBoard(["", "", "", "", "", "", "", "", ""]);
    }

    if ((board[0] === "O" && board[1] === "O" && board[2] === "O") ||
        (board[3] === "O" && board[4] === "O" && board[5] === "O") ||
        (board[6] === "O" && board[7] === "O" && board[8] === "O") ||
        (board[0] === "O" && board[3] === "O" && board[6] === "O") ||
        (board[1] === "O" && board[4] === "O" && board[7] === "O") ||
        (board[2] === "O" && board[5] === "O" && board[8] === "O") ||
        (board[0] === "O" && board[4] === "O" && board[8] === "O") ||
        (board[2] === "O" && board[4] === "O" && board[6] === "O")
    ) {
      setScoreO(++scoreO);
      o.current.innerHTML = 'Score O =' + scoreO;
      socket.emit("win", { id, roomCode, scoreX, scoreO });
      setBoard(["", "", "", "", "", "", "", "", ""]);
    }

  };

  return (
    <main>
      <div className="scores">
          <h2 className= "sub" ref={x}> Score X =0 </h2>
          <h2 className= "sub"> &nbsp; vs &nbsp;</h2>
          <h2 className= "sub" ref={o}> Score O =0 </h2>
      </div>
      <button className="submit_score" onClick={()=>{submit_score()} }>Submit Score</button>
      <button className="clear_score" onClick={()=>{clear_score()} }>Clear Score</button>
      <section className="main-section">
        <Cell handleCellClick={handleCellClick} id={"0"} text={board[0]} />
        <Cell handleCellClick={handleCellClick} id={"1"} text={board[1]} />
        <Cell handleCellClick={handleCellClick} id={"2"} text={board[2]} />

        <Cell handleCellClick={handleCellClick} id={"3"} text={board[3]} />
        <Cell handleCellClick={handleCellClick} id={"4"} text={board[4]} />
        <Cell handleCellClick={handleCellClick} id={"5"} text={board[5]} />

        <Cell handleCellClick={handleCellClick} id={"6"} text={board[6]} />
        <Cell handleCellClick={handleCellClick} id={"7"} text={board[7]} />
        <Cell handleCellClick={handleCellClick} id={"8"} text={board[8]} />
      </section>
      <button className="reset" onClick={()=>{reset()} }>Reset</button>
    </main>
  );
};

export default Main;
