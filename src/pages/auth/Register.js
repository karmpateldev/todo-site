import React, { useState } from "react";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { toast } from "react-toastify";

const Register = () => {

    const [state, setState] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        loading: false
    });

    const { email, password, confirmPassword, loading } = state;
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setState(s => ({ ...s, loading: true }));

        try {
            if (password === confirmPassword) {
                const result = await auth.createUserWithEmailAndPassword(email, password);
                await result.user.updateProfile({
                    displayName: "User"
                });
                await db.collection("Users").doc(result.user.uid).set({
                    uid: result.user.uid,
                    firstName: "",
                    lastName: "",
                    phoneNumber: 0,
                    address: "",
                    email: email,
                    profileUrl: "/profile.png"
                });
                toast.success("Register Successful");
                navigate("/user/todo");
            }
            else {
                toast.error("Password not matched");
            }
        }
        catch (error) {
            toast.error("Enter Valid Details or User Already Exists");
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
                            <h2 className="display-6 fw-bold text-gradient mb-4 text-center">Create Account</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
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
                                <div className="mb-3">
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
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-muted">Confirm Password</label>
                                    <input
                                        type="password"
                                        className="form-control bg-light border-0 py-2 shadow-none"
                                        value={confirmPassword}
                                        onChange={(e) => setState(s => ({ ...s, confirmPassword: e.target.value }))}
                                        placeholder="Confirm your password"
                                        style={{ borderRadius: '10px' }}
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-gradient w-100 py-2 fw-bold mt-2"
                                    disabled={!email || !password || !confirmPassword || loading}
                                >
                                    {loading ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Registering...</>
                                    ) : "Register"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Register;