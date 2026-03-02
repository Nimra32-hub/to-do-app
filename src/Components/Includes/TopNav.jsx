import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import "./TopNav.css";

const TopNav = (props) => {
  return (
    <Navbar collapseOnSelect expand="md"  className=" shadow-sm px-5">
      <Container fluid>
        <Navbar.Brand href="#home" className="fs-3 fw-bold logoName">
          {props.logoName}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav" className="justify-content-between">
          <nav className="me-auto"></nav>
          <Nav className="text-center text-md-start">
            <Nav.Link href="#home" className="fw-semibold fs-5 mx-md-2  items">
              Home
            </Nav.Link>
            <Nav.Link
              href="#services"
              className="fw-semibold fs-5 mx-md-2  items"
            >
              Services
            </Nav.Link>
            <Nav.Link href="#about" className="fw-semibold fs-5 mx-md-2  items">
              About
            </Nav.Link>
            <Nav.Link
              href="#contact"
              className="fw-semibold fs-5 mx-md-2 items"
            >
              Contact
            </Nav.Link>
          </Nav>
<div className="form-check form-switch ">
  <input className="form-check-input " type="checkbox" id="flexSwitchCheckDefault" style={{width:"3rem"}}/>

</div>

          
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default TopNav;
