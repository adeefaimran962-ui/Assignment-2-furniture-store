import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Login successful! Welcome back to DECORA.');
    navigate('/');
  };

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="form-container">
          <div>
            <div>🔐</div>
            <h2>Welcome Back</h2>
            <p>Sign in to your DECORA account</p>
          </div>
          <form onSubmit={handleLogin}>
            <div>
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label>Password</label>
              <input type="password" placeholder="Enter your password" required />
            </div>
            <div>
              <label><input type="checkbox" /> Remember me</label>
              <a href="#">Forgot password?</a>
            </div>
            <button type="submit" className="lg-button">Sign In</button>
          </form>
          <p>Don't have an account? <Link to="/signup">Create Account</Link></p>
        </div>
      </main>

      <Footer />
    </>
  );
}
