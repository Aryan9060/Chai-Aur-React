import { useState } from "react";
import Button from "./components/Button";

export default function Game() {
    const [team, setTeam] = useState('x');
    const [winner, setWinner] = useState('');
    const [board, setBoard] = useState(Array(9).fill(null));

    const checkWinner = (currentBoard: any[]) => {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
                return { team: currentBoard[a], a, b, c };
            }
        }
        return null;
    };

    const hendalClick = (i:number) => {
        if (board[i] || checkWinner(board)) return;
        const newBoard = [...board];
        newBoard[i] = team === 'x' ? "X" : "O";
        setBoard(newBoard);

        const win = checkWinner(newBoard);
        let result ='';
        if (win) {
            result = win.team;
            console.log(`Winner is ${win.team}`);
            
        } else if (newBoard.every(box => box !== null)) {
            result = 'draw';
            console.log("It's a Draw!");
        }
        
        setWinner(result)
        setTeam(team === "x" ? "o" : "x");
    };

    return (
        <div className=" h-screen w-screen flex flex-col justify-center items-center">
            <h1 className="font-bold text-2xl text-center mb-5">Tic Tac Toe</h1>
            <div className="mb-5"><Button name={`Tern of ${team == 'x' ? "X" : "O"}`} disabled={true} /></div>
            <div className="grid grid-cols-3 gap-2 mb-5">
                {
                    board.map((cell, i) => {
                        return (
                            <Button
                                key={i}
                                name={cell}
                                onClick={() => hendalClick(i)}
                                className={`bg-amber-600 h-20 w-20 rounded-2xl ${cell=== 'X'? 'bg-green-500': cell=== 'O'? 'bg-blue-500':''} text-white cursor-pointer hover:bg-amber-500 text-2xl font-bold `}
                            />
                        )
                    })
                }

            </div>
            <Button name="Reset" onClick={() => {
                setTeam('x');
                setWinner('');
                setBoard(Array(9).fill(null));
            }}
            className="hover:bg-amber-500"
             />
            <h2 className= {`font-bold text-2xl ${winner ===""? 'hidden': "text-center"}`}>{winner == 'draw' ? "It's draw": `Winner is ${winner}`}</h2>
        </div>
    )
}
