import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../../services/api";
import Input from "../common/Input";
import Button from "../common/Button";
import PaymentButton from "./PaymentButton";

const initialForm = {
  fullName: "",
  email: "",
  mobile: "",
  rollNumber: "",
  department: "",
  year: "",
};

const RegistrationForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const validate = () => {
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!/^[6-9]\d{9}$/.test(form.mobile)) errs.mobile = "Enter a valid 10-digit mobile number";
    if (!form.rollNumber.trim()) errs.rollNumber = "Roll number is required";
    if (!form.department.trim()) errs.department = "Department is required";
    if (!form.year) errs.year = "Select your year";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const { data } = await api.post("/registrations", form);
      setOrderData({ ...data, form });
      toast.success("Registration created — complete your payment to confirm.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderData) {
    return <PaymentButton orderData={orderData} />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-midnight-50 border border-white/10 rounded-3xl p-6 md:p-8 shadow-neon"
    >
      <p className="font-display text-xs tracking-[0.3em] text-neon-cyan mb-2">STEP 1 OF 2</p>
      <h2 className="font-display text-2xl font-bold mb-6">Register for the Night</h2>

      <div className="space-y-4">
        <Input
          label="Full Name"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
          placeholder="Rahul Patil"
        />
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@college.edu"
          />
          <Input
            label="Mobile Number"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            error={errors.mobile}
            placeholder="9876543210"
            maxLength={10}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Roll Number"
            name="rollNumber"
            value={form.rollNumber}
            onChange={handleChange}
            error={errors.rollNumber}
            placeholder="CS2026-045"
          />
          <Input
            label="Department"
            name="department"
            value={form.department}
            onChange={handleChange}
            error={errors.department}
            placeholder="Computer Science"
          />
        </div>
        <label className="block">
          <span className="block text-xs uppercase tracking-widest text-muted mb-2 font-medium">
            Year
          </span>
          <select
            name="year"
            value={form.year}
            onChange={handleChange}
            className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-ink outline-none focus:border-neon-cyan ${
              errors.year ? "border-red-400" : "border-white/10"
            }`}
          >
            <option value="" className="bg-midnight">Select year</option>
            <option value="FE" className="bg-midnight">First Year (FE)</option>
            <option value="SE" className="bg-midnight">Second Year (SE)</option>
            <option value="TE" className="bg-midnight">Third Year (TE)</option>
            <option value="BE" className="bg-midnight">Final Year (BE)</option>
          </select>
          {errors.year && <span className="text-red-400 text-xs mt-1 block">{errors.year}</span>}
        </label>
      </div>

      <Button type="submit" loading={loading} className="w-full mt-8">
        Continue to Payment — ₹300
      </Button>

      <p className="text-xs text-muted text-center mt-4">
        Your data is used only for entry verification and is never shown to volunteers at the gate.
      </p>
    </form>
  );
};

export default RegistrationForm;
