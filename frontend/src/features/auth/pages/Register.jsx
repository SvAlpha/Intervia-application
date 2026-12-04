import { Link } from 'react-router';
import "../auth.style.scss"

function Register() {
const handlesubmit=(e)=>{
e.preventDefault();
}

  return (
     <main>
      <div className="login-container">
       <form onSubmit={handlesubmit}> <h1>Register</h1>
       <div className="input-group">
          <label htmlFor="username">
            Username
            <input type="text" name="username" id="username" autoComplete="username" required />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="email">
            Email
            <input type="email" name="email" id="email" autoComplete="email" required />
          </label>
        </div>
        <div className="input-group">
          <label htmlFor="password">
            Password
            <input type="password" name="password" id="password" autoComplete="new-password" required />
          </label>
        </div>
        
        <button type="submit">Register</button></form>
        <p>Already a user? <Link to='/login'>Login</Link></p>
      </div>
    </main>
  )
}

export default Register;