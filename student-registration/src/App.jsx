import React, { useState } from "react";

export default function App() {
  const [data, setData] = useState({
    name: "",
    enrollment: "",
    email: "",
    semester: "",
    mobile: "",
  });

  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.name || !data.enrollment || !data.email || !data.semester || !data.mobile) {
      setError("All fields are required!");
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      setError("Invalid email");
    } else if (!/^\d{10}$/.test(data.mobile)) {
      setError("Mobile number must be 10 digits");
    } else {
      setError('');
      setSubmitted(data);
    }
  };

  const handleReset = () => {
    setData({ name: '', enrollment: '', email: '', semester: '', mobile: '' });
    setError('');
    setSubmitted(null);
  };

  return (
    <div>
      <h2>Student Registration Form</h2>
      
      <p>{error}</p>

      <form onSubmit={handleSubmit}>
        Name: <input name="name" value={data.name} onChange={handleChange} /> <br />
        Enrollment no: <input name="enrollment" value={data.enrollment} onChange={handleChange} /> <br />
        Email: <input name="email" value={data.email} onChange={handleChange} /> <br />
        Semester: <input name="semester" value={data.semester} onChange={handleChange} /> <br />
        Mobile: <input name="mobile" value={data.mobile} onChange={handleChange} /> <br />

        <button type="submit">Submit</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </form>

      {submitted && (
        <div>
          <h3>Details:</h3>
          <p>Name: {submitted.name}</p>
          <p>Enrollment: {submitted.enrollment}</p>
          <p>Email: {submitted.email}</p>
          <p>Semester: {submitted.semester}</p>
          <p>Mobile: {submitted.mobile}</p>
        </div>
      )}
    </div>
  );
}