import { Link } from 'react-router';
import "../auth.style.scss"
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router';

function Register() {
  const navigate =useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const {loading ,handleRegister} = useAuth();

const handlesubmit=async(e)=>{
e.preventDefault();
const succeeded = await handleRegister({username,email,password});
if (succeeded) navigate('/');
}

if (loading) {
  return (
    <main className="auth-page auth-page--loading">
      <div className="auth-spinner" />
      <p className="auth-loading-text">Loading...</p>
    </main>
  );
}

  return (
     <main className="auth-page">
      <div className="login-container">
       <form onSubmit={handlesubmit}> <h1>Register</h1>
       <div className="input-group">
          <label htmlFor="username">
            Username
            <input 
            onChange={(e)=>{
              setUsername(e.target.value);
            }}
            type="text" name="username" id="username" autoComplete="username" required />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="email">
            Email
            <input
            onChange={(e)=>{
              setEmail(e.target.value);
            }}
            type="email" name="email" id="email" autoComplete="email" required />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="password">
            Password
            <input 
            onChange={(e)=>{
              setPassword(e.target.value);
            }}
            type="password" name="password" id="password" autoComplete="new-password" required />
          </label>
        </div>
        
        <button type="submit">Register</button></form>
        <p>Already a user? <Link to='/login'>Login</Link></p>
      </div>
    </main>
  )
}

export default Register;