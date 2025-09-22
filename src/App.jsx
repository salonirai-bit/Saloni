import React from 'react'
import TicTacToe from './TicTacToe'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold text-amber-900 mb-4" style={{
              textShadow: '4px 4px 0px rgba(146, 64, 14, 0.3)',
              fontFamily: 'Georgia, serif'
            }}>
              Vintage Games Arcade
            </h1>
            <div className="w-48 h-2 bg-amber-700 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-amber-800 font-semibold">
              Step back in time and enjoy classic games with a nostalgic twist
            </p>
          </div>
          
          <div className="flex justify-center">
            <TicTacToe />
          </div>
          
          <div className="mt-12 text-center">
            <div className="bg-amber-100 border-4 border-amber-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-xl">
              <h2 className="text-2xl font-bold text-amber-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                How to Play
              </h2>
              <div className="text-amber-800 space-y-2">
                <p>• Players take turns placing X's and O's on the 3×3 grid</p>
                <p>• First player to get three in a row (horizontal, vertical, or diagonal) wins!</p>
                <p>• If all squares are filled without a winner, it's a draw</p>
                <p>• Click "New Game" to start fresh or "Reset All" to clear scores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
