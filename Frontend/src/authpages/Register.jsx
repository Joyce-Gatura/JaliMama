import { Link } from "react-router-dom";
import RegisterForm from "../authforms/RegisterForm";
import "../styles/register.css";

function Register() {
  return (
    <div className="register-page">

    

      <main className="register-content">
        
        <div className="register-mobile-brand">
          
        </div>

        <div className="register-form-container">
          <div className="register-heading">
              <h2>Jali Mama</h2>

          
          </div>

          <RegisterForm />

          <p className="register-login-prompt">
            Already have an account?{" "}
            <Link to="/login">Log in</Link>
          </p>

         
        </div>
      </main>
    </div>
  );
}

export default Register;