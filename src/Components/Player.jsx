import { useState } from 'react';

export default function Player({initialName, symbol, isActive, onChangeName}){
const [playerName , setPlayerName] = useState (initialName);
const [isEditing , setIsEditing] = useState(false);

function savePlayer() {
setIsEditing((editing) => !editing);

if(isEditing){
onChangeName(symbol,playerName);
}


}

function updateName (event){
    setPlayerName(event.target.value);
}

     
    return (  
    <li className={isActive ? 'active': undefined}>
      <span className="player">
    {!isEditing ? (
      <span className="player-name">{playerName}</span> ) :
       // two way binding
      ( <input type="text" value={playerName} onChange={updateName}/>)}
      <span className="Player-symbol">{symbol}</span>
      </span>
      <button onClick={savePlayer}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
    )
}