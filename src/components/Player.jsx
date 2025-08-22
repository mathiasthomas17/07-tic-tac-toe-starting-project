import React from 'react'
import { useState } from 'react'
const Player = ({name,symbol}) => {
    const [isEditing,setIsEditing] = useState(false)

    function handleEditClick(){
        setIsEditing(!isEditing)
    }
    let playername = <span className="player-name">{name}</span>
    if(isEditing){
        playername = <input type="text" required />
    }
  return (
    <li>
          <span className="player">
            {playername}
          <span className="player-symbol">{symbol}</span>
          </span>
          <button onClick={handleEditClick}>Edit</button>
    </li>
  )
}

export default Player

// 76