import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function MyBookings(){
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/my');
        setBookings(res.data);
      } catch (err) {
        setError('Failed to load bookings. Please ensure you are logged in.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <div className="container mt-5 pt-5 text-center"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

  return(
    <div className="container mt-4 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-5">
         <h2 className="fw-bold mb-0">Your Ride History</h2>
         <Link to="/" className="btn btn-outline-light rounded-pill px-4">Home</Link>
      </div>

      {error && <div className="alert alert-danger bg-danger bg-opacity-25 text-white border-danger border-opacity-50 blur-sm">{error}</div>}
      
      {bookings.length === 0 && !error ? (
          <div className="glass-panel p-5 text-center w-50 mx-auto">
             <i className="bi bi-car-front display-1 text-muted mb-3 opacity-50"></i>
             <h4 className="fw-bold mb-3">No rides yet.</h4>
             <p className="text-muted mb-4">You haven't booked any rides with us.</p>
             <Link className="btn btn-primary rounded-pill px-5 shadow" to="/cabs">Book Your First Ride</Link>
          </div>
      ) : (
          <div className="row justify-content-center">
            <div className="col-lg-8">
                {bookings.map((booking, index) => (
                    <div key={index} className="card border-0 mb-4 bg-dark bg-opacity-50 border border-secondary border-opacity-25 shadow-lg position-relative overflow-hidden">
                        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.02) 50%, transparent 100%)' }}></div>
                        <div className="card-body p-4 position-relative z-1">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div>
                                    <h5 className="card-title text-primary fw-bold mb-0">{booking.carname} <small className="text-muted ms-1 fw-normal">({booking.cartype})</small></h5>
                                    <p className="text-muted small mt-1 mb-0"><i className="bi bi-calendar3 me-1"></i> {booking.bookeddate}</p>
                                </div>
                                <div className="text-end">
                                   <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-50 px-3 py-2 rounded-pill mb-1 d-inline-block shadow-sm">
                                      <i className="bi bi-check-circle-fill me-1"></i> {booking.status}
                                   </span>
                                </div>
                            </div>
                            
                            <div className="row mt-4 bg-dark bg-opacity-25 rounded p-3 border border-secondary border-opacity-10 mx-0">
                                <div className="col-6 border-end border-secondary border-opacity-25">
                                    <p className="mb-1 text-muted font-monospace small">PICKUP ROUTE</p>
                                    <p className="fw-bold text-white mb-0 text-truncate" title={booking.pickupLocation}><i className="bi bi-geo-alt-fill text-primary me-2"></i>{booking.pickupLocation}</p>
                                </div>
                                <div className="col-6 ps-4">
                                    <p className="mb-1 text-muted font-monospace small">DROP-OFF ROUTE</p>
                                    <p className="fw-bold text-white mb-0 text-truncate" title={booking.dropLocation}><i className="bi bi-geo-fill text-danger me-2"></i>{booking.dropLocation}</p>
                                </div>
                            </div>
                            
                            <hr className="border-secondary border-opacity-50 my-4"/>
                            
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                    <div className="bg-secondary bg-opacity-25 rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{width:'40px', height:'40px'}}>
                                        <i className="bi bi-person-fill text-muted flex-shrink-0"></i>
                                    </div>
                                    <div>
                                        <p className="mb-0 text-muted small text-uppercase">Chauffeur</p>
                                        <strong className="text-white">{booking.drivername}</strong>
                                    </div>
                                </div>
                                <div className="text-end">
                                    <p className="mb-0 text-muted small text-uppercase">Total Fare Paid</p>
                                    <h4 className="text-success mb-0 fw-bold">₹{booking.price}</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          </div>
      )}
    </div>
  )
}

export default MyBookings