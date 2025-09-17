import React from 'react';

const ColorBox = ({ color }) => (
  <div 
    style={{
      width: '100px',
      height: '100px',
      backgroundColor: color,
      border: '1px solid black',
      marginTop: '10px'
    }}
  ></div>
);

export default ColorBox;