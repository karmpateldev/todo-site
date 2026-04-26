import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const PageNotFound = () => {
    return (
        <Layout title={'Page Not Found'}>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-7 text-center">
                        <div className="glass-card p-5 shadow-lg">
                            <h1 className="display-1 fw-bold text-gradient mb-0" style={{ fontSize: '120px' }}>404</h1>
                            <h2 className="display-6 fw-bold text-dark mb-4">Oops! Page Not Found</h2>
                            <p className="text-muted fs-5 mb-5">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                            <Link to="/" className="btn btn-gradient btn-lg px-5 py-3 fw-bold shadow-sm" style={{ borderRadius: '15px' }}>
                                Back to Homepage
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default PageNotFound;