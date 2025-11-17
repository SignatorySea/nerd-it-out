import React from "react";
import {Link} from "react-router-dom"

function Navbar() {
  return (
    <nav>
        <h2>Nerd It Out</h2>
      <ul>
        <li>
          <Link to="/">Feed</Link>
        </li>
        <li>
          <Link to="/create">Post</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;