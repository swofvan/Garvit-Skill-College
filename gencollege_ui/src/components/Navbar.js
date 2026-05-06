import { NavLink, Link } from "react-router-dom";
import '../App.css';


import AOS from 'aos';
import 'aos/dist/aos.css';

import genlogo from "../images/GEN_SKILL_COLLEGE_LOGO.png";


function Navbar() {

    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
                      <div className="container-fluid">

                        <Link className="navbar-brand" href="#">
                            <img
                                src={genlogo} alt="GEN SKILL COLLEGE LOGO" className="logo-img d-inline-block align-text-top" data-aos="fade-right"/>
                        </Link>
        
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
                          <span className="navbar-toggler-icon"></span>
                        </button>
        
                        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
        
                          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink
                                    to='/'
                                    className={({ isActive }) =>
                                    isActive ? "nav-link active-link" : "nav-link"
                                    }>
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to='/courses'
                                    className={({ isActive }) =>
                                    isActive ? "nav-link active-link" : "nav-link"
                                    }>
                                    Courses
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to='/aboutus'
                                    className={({ isActive }) =>
                                    isActive ? "nav-link active-link" : "nav-link"
                                    }>
                                    AboutUs
                                </NavLink>
                            </li>
                          </ul>
        
                        </div>
                      </div>
                    </nav>
    )
};

export default Navbar;