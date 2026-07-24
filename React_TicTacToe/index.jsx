const { useState } = React;

export function Board() {
  
const [contents, setContent] = useState(Array(9).fill(null));
const [playerIsX, setPlayerIsX] = useState(true);

const handleSelect = (id) => {
  if (contents[id] || winner || isDraw) return;
 setContent(prev =>
    prev.map((item, index) => 
      index === id  
      ? playerIsX ? "X" : "O" 
      : item 
    )
 );
  setPlayerIsX(prev => !prev);
};

const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

const calculateWinner = () => {
  for (let i=0; i< lines.length; i++){
    const [a, b, c] = lines[i];

    if(contents[a] &&
    contents[a] === contents[b] && 
    contents[a] === contents[c]
    ){
      return contents[a];
    }
  }
return null;
}

const winner = calculateWinner();

const isDraw = contents.every(function(content){
  return content !== null;
}) && !winner;

const handleReset = (e) => {
  setContent(Array(9).fill(null));
  setPlayerIsX(true);
};


let message;

if (winner) {
  message = `Winner: ${winner}!`;
} else if (isDraw) {
  message = "It's a draw!";
} else {
  message = playerIsX ? "Player X's turn" : "Player O's turn";
}



  return(
    <div className="main-container">
      <h2>Tic-Tac-Toe</h2>
      <p className="message">
      {message}</p>
      <div className="game-container">
      {contents.map((content, index)=>{ 
      return (
        <button 
        key={index} 
        className="square" 
        onClick={() => handleSelect(index)}
      >
      {content}
      </button>
      )})}
      </div>
      <button id="reset" onClick={handleReset}>Reset Game</button>
    </div>
  );

};