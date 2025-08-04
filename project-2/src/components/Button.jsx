// Button.js
import React from 'react';

export default function Button(props) {
  return (
    <button className="contact-btn" onClick={props.onClick}>
      {props.icon}
      {props.text}
    </button>
  );
}
