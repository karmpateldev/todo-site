import React from "react";
import Layout from "../components/Layout";

const Contact = () => {
    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-11">
                        <div className="glass-card p-4 p-md-5">
                            <div className="row align-items-center gy-5">
                                <div className="col-lg-5">
                                    <div className="position-relative text-center">
                                        <div className="p-2 bg-white rounded-circle shadow-lg d-inline-block">
                                            <img className="img-fluid rounded-circle" loading="lazy" src="/profile.png" alt="Karm Patel" style={{ width: '250px', height: '250px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="mt-4">
                                            <h3 className="fw-bold mb-1">Karm Patel</h3>
                                            <p className="text-primary fw-600">Full Stack Developer</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 px-lg-5 text-center text-lg-start">
                                    <h6 className="text-primary fw-bold text-uppercase mb-3">Contact Me</h6>
                                    <h2 className="display-5 fw-bold mb-4">Let's <span className="text-gradient">Get In Touch</span></h2>
                                    <p className="lead text-muted mb-4 fs-5">
                                        Experience in Web Design and Development Knowledge, Producing Quality Work. 
                                        I am available for freelance projects and full-time opportunities.
                                    </p>
                                    <div className="row g-4 mt-2">
                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center justify-content-center justify-content-lg-start">
                                                <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-geo-alt-fill text-primary" viewBox="0 0 16 16">
                                                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                                                    </svg>
                                                </div>
                                                <div className="text-start">
                                                    <h6 className="fw-bold mb-0">Location</h6>
                                                    <p className="text-muted small mb-0">Gujarat, India</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center justify-content-center justify-content-lg-start">
                                                <div className="bg-danger bg-opacity-10 p-3 rounded-circle me-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-envelope-fill text-danger" viewBox="0 0 16 16">
                                                        <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555zM0 4.697v7.104l5.803-3.558L0 4.697zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757zm5.436-1.583L16 11.801V4.697l-3.803 3.546z"/>
                                                    </svg>
                                                </div>
                                                <div className="text-start">
                                                    <h6 className="fw-bold mb-0">Mail</h6>
                                                    <p className="text-muted small mb-0">contact.karmpatel@gmail.com</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-5">
                                        <button className="btn btn-gradient px-4">Download CV</button>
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

export default Contact;
