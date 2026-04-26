import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useAuth } from "../context/Auth";
import { toast } from "react-toastify";

const Header = () => {

    // eslint-disable-next-line
    const [user, setUser] = useAuth();
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleSignOutClick = () => {
        setShowLogoutModal(true);
    };

    const confirmLogoutAction = async () => {
        try{
            setShowLogoutModal(false);
            await auth.signOut();
            toast.success("Logout Successful");
            navigate("/login");
        }
        catch(error){
            setShowLogoutModal(false);
            toast.error("Something Went wrong");
        }
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg glass-nav sticky-top">
                <div className="container">
                    <Link to="/" className="navbar-brand d-flex align-items-center">
                    <img
                        src="https://clipground.com/images/logo-light-2.jpg"
                        alt="Logo"
                        draggable="false"
                        height="30"
                        className="mx-3 rounded-circle shadow-sm"
                    />
                    <span className="text-gradient">ToDo Site</span>
                    </Link>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                        <NavLink to="/" className="nav-link">Home</NavLink>
                        </li>
                        {
                            user ? 
                            <>
                            <li className="nav-item">
                            <NavLink to="/user/todo" className="nav-link mx-2">Todos</NavLink>
                            </li>
                            <li className="nav-item">
                            <NavLink to="/user/profile" className="nav-link mx-2">Profile</NavLink>
                            </li>
                            <li className="nav-item ms-3">
                            <button onClick={handleSignOutClick} className="btn btn-gradient-secondary btn-sm px-4">Logout</button>
                            </li>
                            </>
                            :
                            <>
                            <li className="nav-item ms-3">
                            <NavLink to="/register" className="btn btn-gradient btn-sm px-4 me-2">Register</NavLink>
                            </li>
                            <li className="nav-item ms-2">
                            <NavLink to="/login" className="btn btn-outline-dark btn-sm px-4" style={{ borderRadius: '50px', fontWeight: 600 }}>Login</NavLink>
                            </li>
                            </>
                        }
                    </ul>
                    </div>
                </div>
            </nav>

            {/* Custom Logout Confirmation Modal */}
            {showLogoutModal && (
                <>
                    <div className="modal-backdrop fade show" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}></div>
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-labelledby="logoutModalLabel" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content shadow-lg border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                                <div className="modal-header bg-danger text-white border-0">
                                    <h5 className="modal-title fw-bold" id="logoutModalLabel">
                                        <i className="bi bi-box-arrow-right me-2"></i>Confirm Logout
                                    </h5>
                                    <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={() => setShowLogoutModal(false)}></button>
                                </div>
                                <div className="modal-body text-center p-5">
                                    <h4 className="mb-3 text-dark fw-bold">Leaving so soon?</h4>
                                    <p className="mb-0 fs-5 text-muted">Are you sure you want to log out of your ToDo account?</p>
                                </div>
                                <div className="modal-footer border-0 d-flex justify-content-center pb-4">
                                    <button type="button" className="btn btn-light px-4 py-2 fw-bold text-secondary" onClick={() => setShowLogoutModal(false)} style={{ borderRadius: '8px' }}>
                                        Cancel
                                    </button>
                                    <button type="button" className="btn btn-danger px-4 py-2 fw-bold shadow-sm" onClick={confirmLogoutAction} style={{ borderRadius: '8px' }}>
                                        Yes, Logout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default Header;