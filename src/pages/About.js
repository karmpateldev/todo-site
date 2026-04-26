import React from "react";
import Layout from "../components/Layout";

const About = () => {
    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-11">
                        <div className="glass-card p-4 p-md-5">
                            <div className="row align-items-center gy-5">
                                <div className="col-lg-5">
                                    <div className="position-relative">
                                        <img className="img-fluid rounded-4 shadow-lg" loading="lazy" src="https://www.struggletovictory.com/wp-content/uploads/2013/03/3-19-13-Things-to-do.jpg" alt="About ToDo" style={{ transition: 'transform 0.5s ease' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'}/>
                                        <div className="position-absolute bottom-0 end-0 bg-white p-3 rounded-4 shadow m-3 d-none d-md-block">
                                            <h5 className="fw-bold text-gradient mb-0">10k+ Users</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 px-lg-5">
                                    <h6 className="text-primary fw-bold text-uppercase mb-3">About Us</h6>
                                    <h2 className="display-5 fw-bold mb-4">What we <span className="text-gradient">actually do?</span></h2>
                                    <p className="lead text-muted mb-4 fs-5">
                                        We provide you a sophisticated platform to organize your work and life, finally. 
                                        Our mission is to empower individuals with tools that simplify complexity and foster productivity.
                                    </p>
                                    <div className="row g-4 mt-2">
                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-geo-alt-fill text-primary" viewBox="0 0 16 16">
                                                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                                                    </svg>
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0">Location</h6>
                                                    <p className="text-muted small mb-0">Gujarat, India</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-danger bg-opacity-10 p-3 rounded-circle me-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-envelope-fill text-danger" viewBox="0 0 16 16">
                                                        <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555zM0 4.697v7.104l5.803-3.558L0 4.697zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757zm5.436-1.583L16 11.801V4.697l-3.803 3.546z"/>
                                                    </svg>
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0">Mail</h6>
                                                    <p className="text-muted small mb-0">contact.karmpatel@gmail.com</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
};

export default About;