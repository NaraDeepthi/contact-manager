import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import { v4 as uuid } from "uuid";

import "../App.css";

const AddContact = () => {
  const navigate = useNavigate();

  const { addContact } =
    useContacts();

  const [formData, setFormData] =
    useState<{
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      company: string;
      status: "Active" | "Inactive";
    }>({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      status: "Active",
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    addContact({
      id: uuid(),
      createdAt:
        new Date().toISOString(),
      ...formData,
    });

    navigate("/");
  };

  return (
    <div className="add-page">
      <div className="form-card">
        <h1 className="form-title">
          Add Contact
        </h1>

        <p className="form-subtitle">
          Create a new professional
          contact
        </p>

        <form
          onSubmit={handleSubmit}
          className="contact-form"
        >
          <div className="form-grid">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={
                formData.firstName
              }
              onChange={
                handleChange
              }
              className="form-input"
              required
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={
                formData.lastName
              }
              onChange={
                handleChange
              }
              className="form-input"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
            required
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            className="form-input"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="form-input"
          >
            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>

          <button
            type="submit"
            className="save-btn"
          >
            Save Contact
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddContact;