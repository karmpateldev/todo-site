import React, { useState, useRef, useEffect } from "react";
import Layout from "../../components/Layout";
import { auth, db } from "../../firebase";
import { toast } from "react-toastify";
import { encrypt, convertArray } from "../../helper/conversion";

let unsubscribe = () => {}

const Todo = () => {

    const ref = useRef(null);

    const [state, setState] = useState({
        taskTitle: '',
        taskText: '',
        taskImp: false,
        prevTasks: [],
        editTasks: false,
        loading: false,
        deletingId: null
    });

    const { taskTitle, taskText, taskImp, prevTasks, editTasks, loading, deletingId } = state;

    useEffect(() => {
        const uid = auth.currentUser.uid;
        const docRef = db.collection("Tasks").doc(uid);
        unsubscribe = docRef.onSnapshot((docSnap) => {
            if (docSnap.exists) {
                setState(s => ({ ...s, prevTasks: convertArray(docSnap.data().task) }));
            }
        });

        return (() => { unsubscribe(); });

    }, []);

    const addToDo = async (e) => {
        e.preventDefault();
        setState(s => ({ ...s, loading: true }));

        try {
            const liveTime = new Date().toLocaleString();
            const uid = auth.currentUser.uid;
            await db.collection("Tasks").doc(uid).set({
                task: [{
                    title: encrypt(taskTitle),
                    note: encrypt(taskText),
                    important: taskImp,
                    time: liveTime,
                }, ...prevTasks],
            });
            setState(s => ({
                ...s,
                taskTitle: '',
                taskText: '',
                taskImp: false,
                editTasks: false,
                loading: false
            }));
            toast.success("Task is added");
        } catch (error) {
            toast.error("Failed to add task");
            setState(s => ({ ...s, loading: false }));
        }
    };

    const deleteToDo = async (deleteIndex, isEditing = false) => {
        if (!isEditing) setState(s => ({ ...s, deletingId: deleteIndex }));
        
        try {
            const uid = auth.currentUser.uid;
            const docRef = db.collection("Tasks").doc(uid);
            const docSnap = await docRef.get();
            const result = docSnap.data().task.filter((todo, index) => index !== deleteIndex);
            await docRef.update({
                task: result,
            });

            if (isEditing) {
                toast.info("Task loaded for editing");
            } else {
                toast.success("Task is deleted");
            }
        } catch (error) {
            toast.error("Operation failed");
        } finally {
            setState(s => ({ ...s, deletingId: null }));
        }
    };

    const editToDo = (editTask, editIndex) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
        setState(s => ({
            ...s,
            taskTitle: editTask.title,
            taskText: editTask.note,
            taskImp: editTask.important,
            editTasks: true
        }));
        deleteToDo(editIndex, true);
    };

    return (
        <Layout>
            <div className="container py-5 mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-9">
                        <div className="glass-card p-4 mb-5">
                            <h2 className="fs-3 fw-bold mb-4 text-gradient" ref={ref}>Add A <span className="text-dark">New Note</span></h2>
                            <form onSubmit={addToDo}>
                                <div className="mb-4">
                                    <input className="form-control border-0 bg-light shadow-none py-2 px-3" type="text" name="taskTitle" maxLength="25" placeholder="Note title..." aria-label="Title" value={taskTitle} onChange={(e) => setState(s => ({ ...s, taskTitle: e.target.value }))} style={{ borderRadius: '10px', fontSize: '14px' }} required />
                                    <textarea className="form-control border-0 bg-light shadow-none mt-3 py-2 px-3" name="taskText" rows="3" placeholder="Write your thoughts..." value={taskText} onChange={(e) => setState(s => ({ ...s, taskText: e.target.value }))} style={{ borderRadius: '10px', fontSize: '14px' }} required></textarea>

                                    <div className="form-check form-switch mt-4 d-flex align-items-center gap-3 ps-0">
                                        <div className="ms-auto d-flex align-items-center">
                                            <label className="form-check-label fw-600 text-muted me-2" htmlFor="flexSwitchCheckChecked" style={{ fontSize: '13px' }}>Mark as Important</label>
                                            <input className="form-check-input ms-0 shadow-none" type="checkbox" name="taskImp" role="switch" id="flexSwitchCheckChecked" checked={taskImp} onChange={() => setState(s => ({ ...s, taskImp: !s.taskImp }))} style={{ width: '2em', height: '1em', cursor: 'pointer' }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <button type="submit" className="btn btn-gradient px-4 py-2 small fw-bold" style={{ borderRadius: '10px' }} disabled={loading}>
                                        {loading ? (
                                            <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
                                        ) : (
                                            editTasks ? "Update Note" : "Save Note"
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="d-flex align-items-center justify-content-between mb-4 mt-5">
                            <h2 className="fw-800 mb-0">Your <span className="text-gradient">Notes</span></h2>
                            <span className="badge bg-primary rounded-pill px-3 py-2">{prevTasks.length} Tasks</span>
                        </div>

                        <div className="row g-4" id="notes">
                            {
                                prevTasks.length > 0 ? (
                                    prevTasks.map((task, index) => (
                                        <div className="col-md-6 col-xl-4" key={index}>
                                            <div className="note-card h-100 p-4">
                                                <div className="d-flex justify-content-between align-items-start mb-3">
                                                    <span className="small text-muted fw-600">{task.time}</span>
                                                    {task.important && <span className="badge bg-danger rounded-pill px-2 py-1" style={{ fontSize: '10px' }}>Urgent</span>}
                                                </div>
                                                <h5 className="fw-bold mb-2 text-dark">{task.title}</h5>
                                                <p className="text-muted small mb-4 flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{task.note}</p>
                                                <div className="d-flex gap-2 mt-auto pt-3 border-top">
                                                    <button type="button" className="btn btn-light btn-sm flex-fill fw-bold" onClick={() => { editToDo(task, index); }} disabled={deletingId !== null}>Edit</button>
                                                    <button type="button" className="btn btn-outline-danger btn-sm flex-fill fw-bold" onClick={() => { deleteToDo(index); }} disabled={deletingId === index}>
                                                        {deletingId === index ? <span className="spinner-border spinner-border-sm"></span> : "Delete"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-12 text-center py-5">
                                        <div className="bg-light p-5 rounded-5 border-dashed border-2">
                                            <p className="text-muted mb-0 fs-5">No notes found. Start by adding one above!</p>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Todo;