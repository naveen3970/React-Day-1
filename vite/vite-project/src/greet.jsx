// Greeting.js
import React from 'react';

const Greeting = ({ name }) => {
  return (
    <p>Hello, {name || 'Guest'}!</p>
  );
};

export default Greeting;




