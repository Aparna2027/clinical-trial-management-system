import React, { useState } from "react";
import axios from "axios";

function TrialForm({ trial, onSuccess, onCancel }) {
    const [trialName, setTrialName] = useState(
        trial?.trialName || ""
    );

    const [description, setDescription] = useState(
        trial?.description || ""
    );

    const [startDate, setStartDate] = useState(
        trial?.startDate
            ? trial.startDate.substring(0, 10)
            : ""
    );

    const [endDate, setEndDate] = useState(
        trial?.endDate
            ? trial.endDate.substring(0, 10)
            : ""
    );

    const [status, setStatus] = useState(
        trial?.status || "Planned"
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        const trialData = {
            trialName,
            description,
            startDate,
            endDate,
            status
        };

        try {
            if (trial) {
                await axios.put(
                    `http://localhost:5000/api/trials/${trial._id}`,
                    trialData
                );
            } else {
                await axios.post(
                    "http://localhost:5000/api/trials",
                    trialData
                );
            }

            onSuccess();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to save trial"
            );
        }
    };

    return (
        <div>
            <h3>
                {trial ? "Edit Clinical Trial" : "Add Clinical Trial"}
            </h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Trial Name"
                    value={trialName}
                    onChange={(e) => setTrialName(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                    required
                />

                <br /><br />

                <label>Start Date: </label>
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                />

                <br /><br />

                <label>End Date: </label>
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                />

                <br /><br />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Planned">Planned</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                </select>

                <br /><br />

                <button type="submit">
                    {trial ? "Update Trial" : "Create Trial"}
                </button>

                {" "}

                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default TrialForm;