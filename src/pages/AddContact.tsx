import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import { v4 as uuid } from "uuid";

const AddContact = () => {
  const navigate = useNavigate();

  const { addContact } =
    useContacts();

  const [formData, setFormData] =
    useState({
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
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-10 w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-slate-800">
          Add Contact
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Create a new professional contact
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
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
              className="border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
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
              className="border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
            required
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
          >
            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>

          <button className="w-full bg-black hover:bg-slate-800 transition text-white py-4 rounded-2xl text-lg font-semibold">
            Save Contact
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddContact;