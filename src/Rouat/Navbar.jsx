import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div>
      <Link to="/about">about</Link>
      <Link to="/users">users</Link>
      <Link to="/home">home</Link>
    </div>
  );
}

export default Navbar;
