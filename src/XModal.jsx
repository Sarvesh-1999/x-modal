import React, { useState, useEffect } from "react";
import style from "./XModal.module.css"
function XModal() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        phone: "",
        dob: "",
    });

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleOutsideClick = (e) => {
        if (e.target.className === "modal") {
            closeModal();
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { username, email, phone, dob } = formData;

        if (!username.trim()) {
            alert("Please fill out this field.");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email. Please check your email address.");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            alert("Invalid phone number. Please enter a 10-digit phone number.");
            return;
        }

        if (new Date(dob) > new Date()) {
            alert("Invalid date of birth. Please enter a valid past date.");
            return;
        }

        // Reset form and close modal on successful submission
        setFormData({ username: "", email: "", phone: "", dob: "" });
        closeModal();
    };

    return (
        <div>
            <h2>User Details Modal</h2>
            <button onClick={openModal} className={style.openButton}>Open Form</button>

            {isModalOpen && (
                <div className={style.modal} onClick={handleOutsideClick}>
                    <div className={style.modalContent}>
                        <h3>Fill Details</h3>
                        <form onSubmit={handleSubmit}>
                            <label>Username:</label>
                            <input
                                type="text"
                                id="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                            <label>Email Address:</label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label>Phone Number:</label>
                            <input
                                type="text"
                                id="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                            <label>Date of Birth:</label>
                            <input
                                type="date"
                                id="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                required
                            />

                            <button type="submit" className={style.submitButton}>Submit</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default XModal;
