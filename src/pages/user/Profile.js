import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { toast } from "react-toastify";
import { auth, db, storage } from "../../firebase";

let unsubscribe = () => {}

const Profile = () => {

    const [state, setState] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phoneNumber: "",
        address: "",
        profileUrl: "",
        loading: false,
        updateFirstName: "",
        updateLastName: "",
        updatePhoneNumber: "",
        updateAddress: ""
    });

    const { email, firstName, lastName, phoneNumber, address, profileUrl, loading, updateFirstName, updateLastName, updatePhoneNumber, updateAddress } = state;

    useEffect(() => {
        handleProfileDetails();

        return (() => { unsubscribe(); });
        // eslint-disable-next-line
    }, []);

    const handleProfileDetails = async () => {
        const uid = auth.currentUser.uid;
        if (uid) {
            const userDocRef = await db.collection("Users").doc(uid);
            userDocRef.onSnapshot((doc) => {
                if (doc.exists) {
                    const userInfo = doc.data();
                    if (userInfo) {
                        setState(s => ({
                            ...s,
                            firstName: userInfo.firstName,
                            lastName: userInfo.lastName,
                            phoneNumber: userInfo.phoneNumber,
                            address: userInfo.address,
                            email: userInfo.email,
                            profileUrl: userInfo.profileUrl
                        }));
                    }
                }
            });
            setState(s => ({
                ...s,
                updateFirstName: firstName,
                updateLastName: lastName,
                updatePhoneNumber: phoneNumber,
                updateAddress: address
            }));
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setState(s => ({ ...s, loading: true }));

        try {
            const uid = auth.currentUser.uid;
            const userDocRef = db.collection("Users").doc(uid);
            await userDocRef.update({
                firstName: updateFirstName,
                lastName: updateLastName,
                phoneNumber: updatePhoneNumber,
                address: updateAddress
            });
            toast.success("Update Successful");
        }
        catch (error) {
            toast.error("Update Unsuccessful");
        } finally {
            setState(s => ({ ...s, loading: false }));
        }

    };

    const handlePhoto = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setState(s => ({ ...s, loading: true }));

        const uid = auth.currentUser.uid;
        const fileRef = storage.ref().child(`Users/${uid}/profile`);
        const uploadTask = fileRef.put(file);

        uploadTask.on('state_changed',
            (snapshot) => {
                // Progress tracking
            },
            (error) => {
                console.error("Upload Error:", error);
                toast.error(`Upload Failed: ${error.message}`);
                setState(s => ({ ...s, loading: false }));
            },
            async () => {
                try {
                    const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
                    const userDocRef = db.collection("Users").doc(uid);
                    await userDocRef.update({
                        profileUrl: downloadURL,
                    });
                    toast.success("Profile Image Updated");
                } catch (error) {
                    console.error(error);
                    toast.error("Failed to update profile image");
                } finally {
                    setState(s => ({ ...s, loading: false }));
                }
            }
        );
    };

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="glass-card p-4 p-md-5">
                            <div className="text-center mb-5">
                                <h2 className="display-6 fw-bold text-gradient mb-4">Profile Details</h2>
                                <div className="position-relative d-inline-block">
                                    <div className="p-2 bg-white rounded-circle shadow-lg">
                                        <img src={profileUrl} alt="Profile" className="rounded-circle shadow-sm" style={{ width: '180px', height: '180px', objectFit: 'cover' }} />
                                    </div>
                                    <button className="btn btn-primary rounded-circle position-absolute bottom-0 end-0 p-2 shadow" data-bs-toggle="modal" data-bs-target="#editProfile" style={{ width: '45px', height: '45px' }} disabled={loading}>
                                        {loading ? <span className="spinner-border spinner-border-sm"></span> : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-camera-fill" viewBox="0 0 16 16">
                                                <path d="M10.5 8.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                                                <path d="M2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4H2zm.5 2a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1zm9 2.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-borderless align-middle">
                                    <tbody>
                                        <tr className="border-bottom">
                                            <th className="py-3 text-muted fw-600" style={{ width: '30%' }}>Full Name</th>
                                            <td className="py-3 fw-bold text-dark">{firstName} {lastName}</td>
                                        </tr>
                                        <tr className="border-bottom">
                                            <th className="py-3 text-muted fw-600">Email Address</th>
                                            <td className="py-3 fw-bold text-dark">{email}</td>
                                        </tr>
                                        <tr className="border-bottom">
                                            <th className="py-3 text-muted fw-600">Phone Number</th>
                                            <td className="py-3 fw-bold text-dark">{phoneNumber}</td>
                                        </tr>
                                        <tr>
                                            <th className="py-3 text-muted fw-600">Residential Address</th>
                                            <td className="py-3 fw-bold text-dark">{address}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="text-center mt-5">
                                <button type="button" className="btn btn-gradient px-5 py-2 fw-bold" data-bs-toggle="modal" data-bs-target="#editProfile" onClick={handleProfileDetails}>
                                    Update Profile Settings
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            <div className="modal fade" id="editProfile" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '20px' }}>
                        <div className="modal-header border-0 pb-0">
                            <h5 className="modal-title fw-bold text-gradient">Edit Your Profile</h5>
                            <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body p-4">
                            <form onSubmit={handleUpdate}>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-muted mb-2">Profile Picture</label>
                                    <input type="file" className="form-control bg-light border-0 shadow-none py-2" name="profileImage" accept="image/*" onChange={handlePhoto} />
                                </div>
                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-muted mb-1">First Name</label>
                                        <input type="text" className="form-control bg-light border-0 shadow-none" placeholder="First Name" value={updateFirstName} onChange={(e) => setState(s => ({ ...s, updateFirstName: e.target.value }))} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-muted mb-1">Last Name</label>
                                        <input type="text" className="form-control bg-light border-0 shadow-none" placeholder="Last Name" value={updateLastName} onChange={(e) => setState(s => ({ ...s, updateLastName: e.target.value }))} />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted mb-1">Phone Number</label>
                                    <input type="number" className="form-control bg-light border-0 shadow-none" placeholder="Phone Number" value={updatePhoneNumber} onChange={(e) => setState(s => ({ ...s, updatePhoneNumber: e.target.value }))} />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-muted mb-1">Address</label>
                                    <input type="text" className="form-control bg-light border-0 shadow-none" placeholder="Residential Address" value={updateAddress} onChange={(e) => setState(s => ({ ...s, updateAddress: e.target.value }))} />
                                </div>
                                <div className="modal-footer border-0 px-0 pb-0 pt-3">
                                    <button type="button" className="btn btn-light px-4 py-2 fw-bold text-secondary" data-bs-dismiss="modal" style={{ borderRadius: '10px' }}>Cancel</button>
                                    <button type="submit" className="btn btn-gradient px-4 py-2 fw-bold" style={{ borderRadius: '10px' }} disabled={loading}>
                                        {loading ? (
                                            <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                                        ) : "Save Changes"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;