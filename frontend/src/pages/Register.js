import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/register", { name, email, password });
      alert("Registered Successfully");
      navigate("/");
    } catch {
      alert("Error registering");
    }
  };

  return (
  <div className="container">
    <div className="card">
      <h2 className="text-center mb-4">📝 Create Account</h2>

      <form onSubmit={handleRegister}>
        <input className="form-control mb-3" placeholder="Full Name"
          onChange={(e) => setName(e.target.value)} />

        <input className="form-control mb-3" type="email" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input className="form-control mb-3" type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button className="btn btn-success w-100">Register</button>
      </form>

      <p className="text-center mt-3">
        Already have account? <Link to="/">Login</Link>
      </p>
    </div>
  </div>
);
}

export default Register;