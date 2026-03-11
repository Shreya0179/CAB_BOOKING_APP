import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Register(){
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await register(formData.name, formData.email, formData.password);
    if (res.success) {
      navigate('/login');
    } else {
      setError(res.message);
    }
  };

  return(
    <div className="container mt-5 pt-3 animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-md-5">
          
          <div className="text-center mb-4">
             <Link to="/" className="text-decoration-none"><h1 className="display-5 fw-bold text-white mb-2">✨ UCab</h1></Link>
             <p className="text-muted">Join us today for a premium ride experience.</p>
          </div>

          {error && <div className="alert alert-danger bg-danger bg-opacity-25 text-white border-danger border-opacity-50 blur-sm">{error}</div>}
          
          <div className="glass-panel p-5">
            <h3 className="fw-bold mb-4 text-center">Create Account</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">FULL NAME</label>
                <input 
                  type="text"
                  name="name"
                  className="form-control form-control-lg bg-dark bg-opacity-25" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">EMAIL ADDRESS</label>
                <input 
                  type="email"
                  name="email"
                  className="form-control form-control-lg bg-dark bg-opacity-25" 
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-5">
                <label className="form-label text-muted small fw-bold">PASSWORD (Min 6 chars)</label>
                <input 
                  type="password"
                  name="password"
                  className="form-control form-control-lg bg-dark bg-opacity-25" 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                />
              </div>
              <button type="submit" className="btn btn-success btn-lg w-100 rounded-pill shadow mb-4 fw-bold">Sign Up</button>
              <p className="mt-3 text-center text-muted">
                Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-bold">Sign In here</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register