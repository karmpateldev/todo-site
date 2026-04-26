import React from "react";
import { useAuth } from "../context/Auth";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";

const HomePage = () => {

    // eslint-disable-next-line
    const [user, setUser] = useAuth();

    return (
        <Layout>
            <header className="masthead">
                <div className="container">
                    <div className="row justify-content-center text-center">
                        <div className="col-lg-10">
                            <h1 className="display-2 fw-800 text-uppercase mb-4" style={{ letterSpacing: '-1px' }}>
                                <span className="text-gradient">Organize your work</span> <br/> and life, finally.
                            </h1>
                            <p className="lead text-muted mb-5 px-lg-5 mx-lg-5 fs-4">
                                Experience the most beautiful and intuitive way to manage your daily tasks. 
                                Stay productive, stay focused, and achieve your goals.
                            </p>
                            <div className="d-flex flex-wrap justify-content-center gap-3">
                                {
                                    user ? (
                                        <Link to="/user/todo" className="btn btn-gradient btn-lg">
                                            My Dashboard
                                        </Link>
                                    ) : (
                                        <>
                                            <Link to="/register" className="btn btn-gradient btn-lg px-5">
                                                Get Started Free
                                            </Link>
                                            <Link to="/login" className="btn btn-outline-dark btn-lg px-5" style={{ borderRadius: '50px', fontWeight: 600 }}>
                                                Sign In
                                            </Link>
                                        </>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </Layout>
    )
};

export default HomePage;