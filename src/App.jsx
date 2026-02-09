import React, { useState } from 'react'

export default function App() {

  const [dice , setDice] = useState("1");
  const [result , setResult] = useState(" ")

  function handleNum(){
    const diceNumber = Math.floor(Math.random()* 6 +1)
    setDice(diceNumber);

  if( diceNumber ===6){
    setResult("You Won !!");
  }
  else{
    setResult("You Loss");
  }
}

  return (
    <div>
      <h1>🎲 Dice Game</h1>
      <div className="hero">
      <h2>Dice Value: {dice} </h2>
      <button onClick={handleNum}>Roll Dice</button>
      <h2 className='result'>{result}</h2>
      </div>
    </div>
  )
}
