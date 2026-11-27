
import React from 'react';
// import { Link } from 'react-router-dom';

function Navbar(props) {
  return (
    <>
      <nav className="navbar navbar-inverse">
        <div className="container-fluid">

          <div className="navbar-header">
            <a className="navbar-brand" href="/">
              {props.webSiteName}
            </a>
          </div>

          <ul className="nav navbar-nav">
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <a href="/about">{props.firstNav}</a>
            </li>

            <li>
              <a href="/contact">{props.secondNav}</a>
            </li>
          </ul>

        </div>
      </nav>
    </>
  );
}

export default Navbar;
