import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login(){
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(formData.email, formData.password);
    if (res.success) {
      navigate('/cabs');
    } else {
      setError(res.message);
    }
  };

  return(
    <div className="container mt-5 pt-5 animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-md-5">
          
          <div className="text-center mb-5">
             <Link to="/" className="text-decoration-none"><h1 className="display-5 fw-bold text-white mb-3">✨ UCab</h1></Link>
             <p className="text-muted">Welcome back! Please enter your details.</p>
          </div>

          {error && <div className="alert alert-danger bg-danger bg-opacity-25 text-white border-danger border-opacity-50 blur-sm">{error}</div>}
          
          <div className="glass-panel p-5">
            <h3 className="fw-bold mb-4 text-center">Sign In</h3>
            <form onSubmit={handleSubmit}>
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
                <label className="form-label text-muted small fw-bold">PASSWORD</label>
                <input 
                  type="password"
                  name="password"
                  className="form-control form-control-lg bg-dark bg-opacity-25" 
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill shadow mb-4 fw-bold">Sign In</button>
              <p className="mt-3 text-center text-muted">
                Don't have an account? <Link to="/register" className="text-primary text-decoration-none fw-bold">Sign up here</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login