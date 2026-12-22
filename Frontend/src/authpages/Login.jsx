import { Link } from "react-router-dom";
import LoginForm from "../authforms/LoginForm";
import "../styles/login.css";

function Login() {
  return (
    <div className="login-page">



      <div className="login-container">


        {/* Right Section */}
        <section className="login-form-section">
          <div className="login-form-wrapper">

            <div className="login-mobile-brand">

              <h2>JaliMama</h2>
              
              
            </div>

           

            <LoginForm />

            <div className="login-register">
              Don't have an account?
              <Link to="/register"> Create Account</Link>

              
            </div>
            <Link to="/dashboard" className="login-register">
              <p>Go to Dashboard</p>
            </Link>

           
          </div>
        </section>

      </div>
    </div>
  );
}

export default Login;