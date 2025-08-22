import Player from "./components/Player"
function App() {
  

  return <main>
    <div id="game-container">
      <ol id="players">
      <Player name={'Player 1'} symbol={'A'} />
       <Player name={'Player 2'} symbol={'B'} />
      </ol>

      GAME BOARD
    </div>
    LOG
  </main>
}

export default App
