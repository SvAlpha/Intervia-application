import { Link } from "react-router";
import "../auth.style.scss"
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useNavigate } from "react-router";

function Login(){
  const {handleLogin,loading} = useAuth();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState(''); 
  const navigate = useNavigate();

  const handlesubmit=async(e)=>{
    e.preventDefault();
    const succeeded = await handleLogin({email,password});
    if (succeeded) navigate('/')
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
       <form onSubmit={handlesubmit}> <h1>Login</h1>
        <div className="input-group">
          <label htmlFor="email">
            Email
            <input
            onChange={(e)=>{setEmail(e.target.value)}}
            type="email" name="email" id="email" autoComplete="email" required  />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="password">
            Password
            <input
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            type="password" name="password" id="password" autoComplete="current-password" required />
          </label>
        </div>
        <button type="submit">Login</button></form>
        <p>New user? <Link to='/register'>Register here</Link></p>
      </div>
    </main>
  );
}

export default Login;
