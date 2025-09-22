import React, { useState, useEffect } from 'react';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [gameCount, setGameCount] = useState(0);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  
  // User management
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Winning combinations
  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  // API functions
  const createUser = async (name) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error creating user:', error);
    }
    return null;
  };

  const saveGame = async (winner, isDraw) => {
    try {
      const response = await fetch('/api/games', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          player1_name: player1Name,
          player2_name: player2Name,
          winner_name: isDraw ? null : (winner === 'X' ? player1Name : player2Name),
          is_draw: isDraw,
        }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error saving game:', error);
    }
    return null;
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard');
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  // Load leaderboard on component mount
  useEffect(() => {
    fetchLeaderboard();
  }, []);

  // Check for winner
  const checkWinner = (squares) => {
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], winningCombination: combination };
      }
    }
    return null;
  };

  // Check for draw
  const isDraw = (squares) => {
    return squares.every(square => square !== null) && !checkWinner(squares);
  };

  // Handle square click
  const handleSquareClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
      setScores(prev => ({
        ...prev,
        [result.winner]: prev[result.winner] + 1
      }));
      // Save game to database
      if (gameStarted) {
        saveGame(result.winner, false);
        fetchLeaderboard(); // Refresh leaderboard
      }
    } else if (isDraw(newBoard)) {
      setWinner({ winner: 'Draw', winningCombination: [] });
      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));
      // Save draw to database
      if (gameStarted) {
        saveGame(null, true);
        fetchLeaderboard(); // Refresh leaderboard
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  // Reset game
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameCount(prev => prev + 1);
  };

  // Reset scores
  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    setGameCount(0);
    resetGame();
  };

  // Start game with player names
  const startGame = async () => {
    if (!player1Name.trim() || !player2Name.trim()) {
      alert('Please enter names for both players!');
      return;
    }

    if (player1Name.trim() === player2Name.trim()) {
      alert('Players must have different names!');
      return;
    }

    // Create users in database
    await createUser(player1Name.trim());
    await createUser(player2Name.trim());
    
    setGameStarted(true);
    resetGame();
    fetchLeaderboard();
  };

  // Return to setup
  const returnToSetup = () => {
    setGameStarted(false);
    setPlayer1Name('');
    setPlayer2Name('');
    resetScores();
  };

  const getSquareClass = (index) => {
    let baseClass = "w-20 h-20 border-4 border-amber-900 bg-amber-50 hover:bg-amber-100 transition-all duration-200 flex items-center justify-center text-4xl font-bold cursor-pointer shadow-inner vintage-square";
    
    if (winner && winner.winningCombination.includes(index)) {
      baseClass += " bg-amber-200 animate-pulse";
    }
    
    if (board[index]) {
      baseClass += " cursor-not-allowed";
    }
    
    return baseClass;
  };

  if (!gameStarted) {
    return (
      <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow-2xl vintage-border">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-amber-900 vintage-title mb-2">
            Tic-Tac-Toe
          </h1>
          <div className="w-32 h-1 bg-amber-700 mx-auto rounded-full"></div>
        </div>

        {/* Player Setup Form */}
        <div className="space-y-4 mb-6">
          <h2 className="text-2xl font-bold text-amber-900 text-center vintage-title">
            Enter Player Names
          </h2>
          
          <div>
            <label className="block text-amber-800 font-semibold mb-2">
              Player 1 (X):
            </label>
            <input
              type="text"
              value={player1Name}
              onChange={(e) => setPlayer1Name(e.target.value)}
              className="w-full p-3 border-4 border-amber-800 rounded-xl bg-amber-50 text-amber-900 font-semibold focus:outline-none focus:bg-amber-100"
              placeholder="Enter name for X"
              maxLength="20"
            />
          </div>

          <div>
            <label className="block text-amber-800 font-semibold mb-2">
              Player 2 (O):
            </label>
            <input
              type="text"
              value={player2Name}
              onChange={(e) => setPlayer2Name(e.target.value)}
              className="w-full p-3 border-4 border-amber-800 rounded-xl bg-amber-50 text-amber-900 font-semibold focus:outline-none focus:bg-amber-100"
              placeholder="Enter name for O"
              maxLength="20"
            />
          </div>
        </div>

        {/* Start Game Button */}
        <button
          onClick={startGame}
          className="w-full bg-amber-600 hover:bg-amber-700 text-amber-100 font-bold py-4 px-6 rounded-xl border-4 border-amber-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 mb-4"
        >
          Start Game
        </button>

        {/* View Leaderboard Button */}
        <button
          onClick={() => setShowLeaderboard(!showLeaderboard)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-blue-100 font-bold py-3 px-6 rounded-xl border-4 border-blue-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
        >
          {showLeaderboard ? 'Hide' : 'View'} Leaderboard
        </button>

        {/* Leaderboard */}
        {showLeaderboard && (
          <div className="mt-6 bg-amber-200 border-4 border-amber-800 rounded-xl p-4">
            <h3 className="text-xl font-bold text-amber-900 text-center mb-4">Leaderboard</h3>
            {leaderboard.length === 0 ? (
              <p className="text-amber-800 text-center">No games played yet!</p>
            ) : (
              <div className="space-y-2">
                {leaderboard.slice(0, 10).map((player, index) => (
                  <div key={player.name} className="flex justify-between items-center bg-amber-100 p-2 rounded-lg">
                    <div className="flex items-center">
                      <span className="font-bold text-amber-900 mr-2">#{index + 1}</span>
                      <span className="font-semibold text-amber-800">{player.name}</span>
                    </div>
                    <div className="text-sm text-amber-700">
                      {player.wins}W-{player.losses}L-{player.draws}D ({player.games_played} games)
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Styles */}
        <style jsx>{`
          .vintage-title {
            text-shadow: 3px 3px 0px rgba(146, 64, 14, 0.3);
            font-family: 'Georgia', serif;
          }
          
          .vintage-border {
            border: 4px solid #92400e;
            box-shadow: 
              0 0 0 2px #fef3c7,
              0 20px 40px rgba(146, 64, 14, 0.3);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow-2xl vintage-border">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-amber-900 vintage-title mb-2">
          Tic-Tac-Toe
        </h1>
        <div className="w-32 h-1 bg-amber-700 mx-auto rounded-full"></div>
      </div>

      {/* Score Board */}
      <div className="bg-amber-200 rounded-xl p-4 mb-6 border-4 border-amber-800 shadow-inner">
        <div className="flex justify-between items-center text-amber-900 font-semibold">
          <div className="text-center">
            <div className="text-2xl font-bold">{scores.X}</div>
            <div className="text-sm">{player1Name} (X)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{scores.draws}</div>
            <div className="text-sm">Draws</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{scores.O}</div>
            <div className="text-sm">{player2Name} (O)</div>
          </div>
        </div>
      </div>

      {/* Game Status */}
      <div className="text-center mb-6">
        {winner ? (
          <div className="bg-amber-300 border-4 border-amber-800 rounded-xl p-3">
            <div className="text-2xl font-bold text-amber-900">
              {winner.winner === 'Draw' ? "It's a Draw!" : `${winner.winner === 'X' ? player1Name : player2Name} Wins!`}
            </div>
          </div>
        ) : (
          <div className="bg-amber-200 border-4 border-amber-800 rounded-xl p-3">
            <div className="text-xl font-bold text-amber-900">
              Current Player: <span className="text-amber-700">{currentPlayer === 'X' ? player1Name : player2Name} ({currentPlayer})</span>
            </div>
          </div>
        )}
      </div>

      {/* Game Board */}
      <div className="grid grid-cols-3 gap-2 mb-6 p-4 bg-amber-800 rounded-2xl shadow-inner">
        {board.map((square, index) => (
          <button
            key={index}
            className={getSquareClass(index)}
            onClick={() => handleSquareClick(index)}
            disabled={square !== null || winner !== null}
          >
            <span className={square === 'X' ? 'text-red-700' : 'text-blue-700'}>
              {square}
            </span>
          </button>
        ))}
      </div>

      {/* Control Buttons */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-amber-100 font-bold py-3 px-4 rounded-xl border-4 border-amber-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
          >
            New Game
          </button>
          <button
            onClick={resetScores}
            className="flex-1 bg-red-600 hover:bg-red-700 text-red-100 font-bold py-3 px-4 rounded-xl border-4 border-red-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
          >
            Reset Scores
          </button>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={returnToSetup}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-blue-100 font-bold py-3 px-4 rounded-xl border-4 border-blue-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
          >
            Change Players
          </button>
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-green-100 font-bold py-3 px-4 rounded-xl border-4 border-green-800 shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
          >
            Leaderboard
          </button>
        </div>
      </div>

      {/* Game Counter */}
      <div className="text-center mt-4 text-amber-800 font-semibold">
        Games Played: {gameCount}
      </div>

      {/* Leaderboard */}
      {showLeaderboard && (
        <div className="mt-6 bg-amber-200 border-4 border-amber-800 rounded-xl p-4">
          <h3 className="text-xl font-bold text-amber-900 text-center mb-4">Leaderboard</h3>
          {leaderboard.length === 0 ? (
            <p className="text-amber-800 text-center">No games played yet!</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {leaderboard.map((player, index) => (
                <div key={player.name} className="flex justify-between items-center bg-amber-100 p-2 rounded-lg">
                  <div className="flex items-center">
                    <span className="font-bold text-amber-900 mr-2">#{index + 1}</span>
                    <span className={`font-semibold ${(player.name === player1Name || player.name === player2Name) ? 'text-amber-900' : 'text-amber-700'}`}>
                      {player.name}
                      {(player.name === player1Name || player.name === player2Name) && ' 🎯'}
                    </span>
                  </div>
                  <div className="text-sm text-amber-700">
                    {player.wins}W-{player.losses}L-{player.draws}D
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .vintage-title {
          text-shadow: 3px 3px 0px rgba(146, 64, 14, 0.3);
          font-family: 'Georgia', serif;
        }
        
        .vintage-border {
          border: 4px solid #92400e;
          box-shadow: 
            0 0 0 2px #fef3c7,
            0 20px 40px rgba(146, 64, 14, 0.3);
        }
        
        .vintage-square {
          border-radius: 8px;
          font-family: 'Georgia', serif;
          text-shadow: 2px 2px 0px rgba(146, 64, 14, 0.2);
        }
        
        .vintage-square:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(146, 64, 14, 0.3);
        }
        
        @keyframes vintage-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(245, 158, 11, 0.5); }
          50% { box-shadow: 0 0 30px rgba(245, 158, 11, 0.8); }
        }
      `}</style>
    </div>
  );
};

export default TicTacToe;
