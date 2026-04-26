import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-dark text-white py-4 mt-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        <h5 className="text-gradient fw-bold mb-2">ToDo Site</h5>
                        <p className="text-white-50 small mb-0">Organize your work and life, beautifully. <br/>All Rights Reserved &copy; {new Date().getFullYear()}</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <ul className="nav justify-content-center justify-content-md-end">
                            <li className="nav-item"><Link to="/" className="nav-link footer-link px-3">Home</Link></li>
                            <li className="nav-item"><Link to="/about" className="nav-link footer-link px-3">About</Link></li>
                            <li className="nav-item"><Link to="/contact" className="nav-link footer-link px-3">Contact</Link></li>
                            <li className="nav-item"><Link to="/policy" className="nav-link footer-link px-3">Policy</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;