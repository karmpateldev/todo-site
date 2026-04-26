import React from "react";
import Layout from "../components/Layout";

const Policy = () => {
    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-9">
                        <div className="glass-card p-4 p-md-5">
                            <h1 className="display-5 fw-bold mb-4 text-gradient">Privacy Policy</h1>
                            <div className="text-muted" style={{ lineHeight: '1.8' }}>
                                <p className="fs-5 mb-4">
                                    This privacy policy ("<strong>Policy</strong>") informs you of our practices when handling your Information through the Services. 
                                    In this Policy, "<strong>we</strong>," "<strong>our</strong>" or "<strong>us</strong>" refers to ToDo Inc.
                                </p>
                                
                                <h4 className="fw-bold text-dark mt-5 mb-3">1. Data Collection</h4>
                                <p className="fs-6 mb-4">
                                    When you are using ToDo Services as a member of an organization that is a customer of ToDo Site, 
                                    we are a data processor under the applicable privacy laws, and that organization is the data controller. 
                                    In those circumstances, your organization's privacy policy applies.
                                </p>

                                <h4 className="fw-bold text-dark mt-5 mb-3">2. How We Use Your Information</h4>
                                <p className="fs-6 mb-4">
                                    For the purpose of this Policy "<strong>Information</strong>" means any information relating to an identified or identifiable individual. 
                                    This includes information you provide or generated when you use our apps.
                                </p>
                                
                                <div className="bg-light p-4 rounded-4 mt-5">
                                    <p className="mb-0 fw-600">
                                        <strong>Important:</strong> If you do not agree with this Policy, you must not use any of the Services. 
                                        If you change your mind in the future, you must stop using the Services.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
};

export default Policy;