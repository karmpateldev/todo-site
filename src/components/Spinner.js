import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Layout from "./Layout";

const Spinner = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [count, setCount] = useState(5);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prevValue) => --prevValue);
        }, 1000);
        if (count === 0) {
            navigate("/login", {
                state: location.pathname,
            });
        }
        return () => clearInterval(interval);
    }, [count, navigate, location]);

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 text-center">
                        <div className="glass-card p-5">
                            <div className="spinner-grow text-primary mb-4" role="status" style={{ width: '3rem', height: '3rem' }}>
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <h2 className="display-6 fw-bold text-gradient mb-3">Access Restricted</h2>
                            <p className="text-muted fs-5 mb-4">You need to be logged in to view this page.</p>
                            <div className="d-flex align-items-center justify-content-center">
                                <span className="me-2 text-dark fw-600">Redirecting to login in</span>
                                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '40px', height: '40px', fontSize: '18px', fontWeight: 'bold' }}>
                                    {count}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Spinner;