import { Link } from "react-router";
import "../auth.style.scss"

function Login() {
  const handlesubmit=(e)=>{
    e.preventDefault();
  }
  return (
    <main>
      <div className="login-container">
       <form onSubmit={handlesubmit}> <h1>Login</h1>
        <div className="input-group">
          <label htmlFor="email">
            Email
            <input type="email" name="email" id="email" autoComplete="email" required />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="password">
            Password
            <input type="password" name="password" id="password" autoComplete="current-password" required />
          </label>
        </div>
        <button type="submit">Login</button></form>
        <p>New user? <Link to='/register'>Register here</Link></p>
      </div>
    </main>
  );
}

export default Login;
