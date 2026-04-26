import React, { useState } from "react";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { toast } from "react-toastify";

const Login = () => {

    const [state, setState] = useState({
        email: "",
        password: "",
        loading: false
    });

    const { email, password, loading } = state;
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setState(s => ({ ...s, loading: true }));

        try {
            await auth.signInWithEmailAndPassword(email, password);
            toast.success("Login Successful");
            navigate("/user/todo");
        }
        catch (error) {
            toast.error("Enter Valid Details");
        }
        finally {
            setState(s => ({ ...s, loading: false }));
        }
    };

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="glass-card p-4 p-md-5">
                            <h2 className="display-6 fw-bold text-gradient mb-4 text-center">Welcome Back</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-muted">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control bg-light border-0 py-2 shadow-none"
                                        value={email}
                                        onChange={(e) => setState(s => ({ ...s, email: e.target.value }))}
                                        placeholder="Enter your email"
                                        style={{ borderRadius: '10px' }}
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-muted">Password</label>
                                    <input
                                        type="password"
                                        className="form-control bg-light border-0 py-2 shadow-none"
                                        value={password}
                                        onChange={(e) => setState(s => ({ ...s, password: e.target.value }))}
                                        placeholder="Enter your password"
                                        style={{ borderRadius: '10px' }}
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-gradient w-100 py-2 fw-bold mt-2"
                                    disabled={!email || !password || loading}
                                >
                                    {loading ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Logging in...</>
                                    ) : "Login"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Login;