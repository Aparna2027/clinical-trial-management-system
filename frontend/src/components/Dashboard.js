import React, { useEffect, useState } from "react";
import axios from "axios";
import TrialForm from "./TrialForm";

function Dashboard({ user, onLogout }) {
    const [trials, setTrials] = useState([]);
    const [editingTrial, setEditingTrial] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState("");

    const fetchTrials = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/trials"
            );

            setTrials(response.data);
        } catch (error) {
            setMessage("Failed to load trials");
        }
    };

    useEffect(() => {
        fetchTrials();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `http://localhost:5000/api/trials/${id}`
            );

            setMessage("Trial deleted successfully");
            fetchTrials();
        } catch (error) {
            setMessage("Failed to delete trial");
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                "http://localhost:5000/api/auth/logout",
                {},
                { withCredentials: true }
            );

            onLogout();
        } catch (error) {
            setMessage("Logout failed");
        }
    };

    const handleFormSuccess = () => {
        setShowForm(false);
        setEditingTrial(null);
        fetchTrials();
    };

    return (
        <div>
            <h1>Clinical Trial Management System</h1>

            <p>Welcome, {user.name}</p>

            <button onClick={handleLogout}>
                Logout
            </button>

            <hr />

            <button
                onClick={() => {
                    setEditingTrial(null);
                    setShowForm(true);
                }}
            >
                Add New Trial
            </button>

            {showForm && (
                <TrialForm
                    trial={editingTrial}
                    onSuccess={handleFormSuccess}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingTrial(null);
                    }}
                />
            )}

            <h2>Clinical Trials</h2>

            <p>{message}</p>

            {trials.length === 0 ? (
                <p>No clinical trials found.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Trial Name</th>
                            <th>Description</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {trials.map((trial) => (
                            <tr key={trial._id}>
                                <td>{trial.trialName}</td>
                                <td>{trial.description}</td>
                                <td>
                                    {new Date(
                                        trial.startDate
                                    ).toLocaleDateString()}
                                </td>
                                <td>
                                    {new Date(
                                        trial.endDate
                                    ).toLocaleDateString()}
                                </td>
                                <td>{trial.status}</td>

                                <td>
                                    <button
                                        onClick={() => {
                                            setEditingTrial(trial);
                                            setShowForm(true);
                                        }}
                                    >
                                        Edit
                                    </button>

                                    {" "}

                                    <button
                                        onClick={() =>
                                            handleDelete(trial._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Dashboard;