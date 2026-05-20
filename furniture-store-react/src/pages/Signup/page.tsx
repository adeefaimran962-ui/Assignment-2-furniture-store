import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Account created! Welcome to DECORA.');
    navigate('/login');
  };

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="form-container">
          <div>
            <div>✨</div>
            <h2>Create Account</h2>
            <p>Join DECORA and discover premium living</p>
          </div>
          <form onSubmit={handleSignup}>
            <div>
              <div>
                <label>First Name</label>
                <input type="text" placeholder="John" required />
              </div>
              <div>
                <label>Last Name</label>
                <input type="text" placeholder="Doe" required />
              </div>
            </div>
            <div>
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label>Password</label>
              <input type="password" placeholder="Create a strong password" required />
            </div>
            <div>
              <label>Confirm Password</label>
              <input type="password" placeholder="Repeat your password" required />
            </div>
            <button type="submit" className="lg-button">Create Account</button>
          </form>
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </main>

      <Footer />
    </>
  );
}
