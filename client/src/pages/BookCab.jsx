import { useState, useContext } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

function BookCab(){
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const cab = location.state?.cab;

  const [formData, setFormData] = useState({
    selectedPickupCity: '',
    selectedDropCity: '',
    pickupdate: ''
  });
  const [error, setError] = useState('');

  if (!cab) {
      return (
        <div className="container mt-5 pt-5 text-center animate-fade-in glass-panel p-5 w-50 mx-auto">
            <h3 className="mb-4 text-warning">No cab selected!</h3>
            <button className="btn btn-primary rounded-pill px-5" onClick={()=> navigate('/cabs')}>Browse Fleet</button>
        </div>
      );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = {
        pickupLocation: formData.selectedPickupCity,
        dropLocation: formData.selectedDropCity,
        cabId: cab._id,
        price: cab.price,
        drivername: cab.drivername,
        carname: cab.carname,
        cartype: cab.cartype
      };

      await api.post('/bookings', payload);
      alert('Cab Booked Successfully! Confirmation details are in your history.');
      navigate('/mybookings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book cab');
    }
  };

  return(
    <div className="container mt-4 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
         <h2 className="fw-bold mb-0">Confirm Your Booking</h2>
         <Link to="/cabs" className="btn btn-outline-light rounded-pill px-4">Back to Fleet</Link>
      </div>
      
      <div className="row justify-content-center">
        <div className="col-lg-8">
          
          <div className="card border-0 mb-4 p-2 bg-primary bg-opacity-10 border border-primary border-opacity-25">
             <div className="card-body">
                <div className="row align-items-center">
                   <div className="col-md-8">
                      <p className="text-uppercase text-primary fw-bold small mb-1">SELECTED VEHICLE</p>
                      <h4 className="card-title fw-bold text-white mb-2">{cab.carname} <span className="badge bg-secondary ms-2 fw-normal">{cab.cartype}</span></h4>
                      <p className="mb-0 text-muted">Driven by <span className="text-white">{cab.drivername}</span> • Plate: <span className="font-monospace px-2 bg-dark bg-opacity-50 rounded ms-1">{cab.carno}</span></p>
                   </div>
                   <div className="col-md-4 text-md-end mt-3 mt-md-0 border-start border-secondary border-opacity-25">
                      <p className="text-uppercase text-muted fw-bold small mb-1">ESTIMATED FARE</p>
                      <h3 className="text-success fw-bold mb-0">₹{cab.price}</h3>
                   </div>
                </div>
             </div>
          </div>

          {error && <div className="alert alert-danger bg-danger bg-opacity-25 text-white border-danger border-opacity-50 blur-sm">{error}</div>}

          <div className="glass-panel p-4 p-md-5">
            <h4 className="fw-bold mb-4">Journey Details</h4>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <label className="form-label text-muted small fw-bold">PICKUP LOCATION</label>
                  <input 
                    type="text" 
                    name="selectedPickupCity"
                    className="form-control form-control-lg bg-dark bg-opacity-25" 
                    placeholder="Enter pickup address"
                    value={formData.selectedPickupCity}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="col-md-6 mb-4">
                  <label className="form-label text-muted small fw-bold">DROP-OFF LOCATION</label>
                  <input 
                    type="text" 
                    name="selectedDropCity"
                    className="form-control form-control-lg bg-dark bg-opacity-25" 
                    placeholder="Enter destination address"
                    value={formData.selectedDropCity}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="form-label text-muted small fw-bold">PICKUP DATE</label>
                <input 
                  type="date" 
                  name="pickupdate"
                  className="form-control form-control-lg bg-dark bg-opacity-25" 
                  value={formData.pickupdate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="d-flex gap-3">
                 <button type="submit" className="btn btn-success btn-lg flex-grow-1 rounded-pill fw-bold shadow">Confirm & Book Cab</button>
                 <button type="button" className="btn btn-dark btn-lg px-5 rounded-pill fw-bold" onClick={()=> navigate('/cabs')}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookCab