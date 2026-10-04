import React from 'react';
import './Loading.css'; 

function Loading({message}) {
  return (
    <div className="emoji-loader-container">
      <span className="emoji-loader-emoji">🐮</span>
      <p className="emoji-loader-text">{message}</p>
    </div>
  );
}

export default Loading;