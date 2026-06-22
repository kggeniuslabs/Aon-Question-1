import React, { useRef, useState, useEffect } from "react";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  const openBtnRef = useRef(null);
  const firstInputRef = useRef(null);

  const defaultImage = "https://randomuser.me/api/portraits/men/75.jpg";

  const [personalInfo, setPersonalInfo] = useState({
    name: "John Doe",
    role: "Frontend Developer",
    email: "john@example.com",
    phone: "9876543210",
    location: "Chennai, India",
    bio: "Passionate developer who enjoys building clean and user-friendly web experiences.",
  });

  const [errors, setErrors] = useState({});

// Write your JavaScript Logic here
  const handleSubmit = (e) => {
    
  };

  return (
    <div className="app-shell">
      <div className="topbar">
        <button
          ref={openBtnRef}
          className="primary-btn"
        >
          Edit Profile
        </button>
      </div>

      <main className="profile-wrapper">
        <section className="profile-card">
          <div className="profile-banner"></div>

          <div className="profile-content">
            <img
              src={defaultImage}
              alt="Profile"
              className="profile-pic"
            />

            <h1 className="profile-name">{personalInfo.name}</h1>
            <p className="profile-role">{personalInfo.role}</p>

            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Email</span>
                <span>{personalInfo.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone</span>
                <span>{personalInfo.phone}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <div className="bio-box">
              <span className="info-label">Bio</span>
              <p>{personalInfo.bio}</p>
            </div>
          </div>
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay" >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 id="modal-title">Edit Profile</h2>
              <button className="icon-btn" >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  ref={firstInputRef}
                  type="text"
                  name="name"
                  defaultValue={personalInfo.name}
                />
                {errors.name && <small className="error">{errors.name}</small>}
              </div>

              <div className="form-group">
                <label>Role</label>
                <input
                  type="text"
                  name="role"
                  defaultValue={personalInfo.role}
                />
                {errors.role && <small className="error">{errors.role}</small>}
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  defaultValue={personalInfo.email}
                />
                {errors.email && <small className="error">{errors.email}</small>}
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  defaultValue={personalInfo.phone}
                />
                {errors.phone && <small className="error">{errors.phone}</small>}
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  defaultValue={personalInfo.location}
                />
                {errors.location && (
                  <small className="error">{errors.location}</small>
                )}
              </div>

              <div className="form-group full-width">
                <label>Bio</label>
                <textarea
                  name="bio"
                  rows="3"
                  defaultValue={personalInfo.bio}
                ></textarea>
                {errors.bio && <small className="error">{errors.bio}</small>}
              </div>

              <div className="form-actions">
                <button type="button" className="secondary-btn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;