import { Link } from "react-router-dom"
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Home(){
  const { user, logout } = useContext(AuthContext);

  return(
    <div className="animate-fade-in">
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
        <div className="container py-2">
          <Link className="navbar-brand fw-bold fs-3 text-white" to="/">✨ UCab</Link>
          <div className="d-flex align-items-center">
            {!user ? (
              <>
                <Link className="btn btn-outline-light me-3 px-4 rounded-pill" to="/login">Sign In</Link>
                <Link className="btn btn-primary px-4 rounded-pill shadow" to="/register">Get Started</Link>
              </>
            ) : (
               <>
                <span className="navbar-text text-white me-4 fw-medium border-end pe-4 border-secondary">
                  Welcome back, {user.name}
                </span>
                <Link className="btn btn-outline-light me-3 px-4 rounded-pill" to="/cabs">Book a Ride</Link>
                <Link className="btn btn-outline-light me-3 px-4 rounded-pill" to="/mybookings">History</Link>
                <button className="btn btn-danger px-4 rounded-pill" onClick={logout}>Sign Out</button>
               </>
            )}
          </div>
        </div>
      </nav>

      <div className="container mt-5 pt-5">
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6 text-start pe-lg-5">
            <span className="badge bg-primary bg-opacity-25 text-primary rounded-pill px-3 py-2 mb-4 border border-primary border-opacity-25">
               🌟 Premium Travel Experience
            </span>
            <h1 className="display-3 fw-bold mb-4 text-white">
              Seamless rides,<br/>
              <span className="text-primary" style={{ background: 'linear-gradient(to right, #6366f1, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                exceptional comfort.
              </span>
            </h1>
            <p className="lead text-muted mb-5 fs-4">
              Experience the evolution of cab booking. Fast, reliable, and beautifully designed for your daily commute or special journeys.
            </p>
            
            {!user ? (
                <div className="d-flex gap-3">
                   <Link className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold shadow-lg" to="/register">
                      Create an Account
                   </Link>
                   <Link className="btn btn-dark btn-lg px-5 py-3 rounded-pill fw-bold" to="/login">
                      Sign In
                   </Link>
                </div>
            ) : (
                <div>
                   <Link className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold shadow-lg" to="/cabs">
                      Explore Fleet & Book Now 🚕
                   </Link>
                </div>
            )}
          </div>
          
          <div className="col-lg-6 mt-5 mt-lg-0">
             <div className="glass-panel p-5 text-center position-relative overflow-hidden">
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.2) 0%, transparent 50%)' }}></div>
                <h3 className="fw-bold mb-4">Why Choose UCab?</h3>
                <div className="row g-4 text-start mt-2">
                   <div className="col-6">
                      <div className="p-3 bg-dark bg-opacity-25 rounded-3 border border-secondary border-opacity-25">
                         <h4 className="text-primary mb-2">⚡️ Fast</h4>
                         <p className="text-muted small mb-0">Instant matching algorithm gets you moving faster.</p>
                      </div>
                   </div>
                   <div className="col-6">
                      <div className="p-3 bg-dark bg-opacity-25 rounded-3 border border-secondary border-opacity-25">
                         <h4 className="text-success mb-2">🔒 Secure</h4>
                         <p className="text-muted small mb-0">End-to-end encryption for all your payments and data.</p>
                      </div>
                   </div>
                   <div className="col-6">
                      <div className="p-3 bg-dark bg-opacity-25 rounded-3 border border-secondary border-opacity-25">
                         <h4 className="text-info mb-2">💎 Luxury</h4>
                         <p className="text-muted small mb-0">Premium vehicles available at the tap of a button.</p>
                      </div>
                   </div>
                   <div className="col-6">
                      <div className="p-3 bg-dark bg-opacity-25 rounded-3 border border-secondary border-opacity-25">
                         <h4 className="text-warning mb-2">📅 Reliable</h4>
                         <p className="text-muted small mb-0">Count on us 24/7, rain or shine. We are always here.</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home