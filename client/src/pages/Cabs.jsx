import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Cabs(){
  const [cabs, setCabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCabs = async () => {
      try {
        const res = await api.get('/cabs');
        setCabs(res.data);
      } catch (error) {
        console.error("Error fetching cabs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCabs();
  }, []);

  const handleBook = (cab) => {
    navigate('/bookcab', { state: { cab } });
  };

  if (loading) return <div className="container mt-5 text-center"><h5 className="text-muted">Fetching Premium Fleet...</h5></div>;

  return(
    <div className="container mt-4 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
         <h2 className="fw-bold mb-0">Our Premium Fleet</h2>
         <Link to="/" className="btn btn-outline-light rounded-pill px-4">Home</Link>
      </div>
      
      {cabs.length === 0 ? (
          <div className="alert alert-info bg-info bg-opacity-25 border-info border-opacity-50 text-white blur-sm">No cabs available right now. We are expanding!</div>
      ) : (
          <div className="row g-4">
            {cabs.map((cab, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 p-2 text-white">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                       <h4 className="card-title fw-bold mb-0">{cab.carname}</h4>
                       <span className={`badge ${cab.cartype === 'SUV' ? 'bg-primary' : cab.cartype === 'Sedan' ? 'bg-success' : 'bg-info text-dark'} px-3 py-2 rounded-pill`}>
                         {cab.cartype}
                       </span>
                    </div>
                    
                    <div className="mb-4">
                       <p className="card-text mb-2 text-muted">
                         <i className="bi bi-person-circle me-2"></i> Professional Driver: <span className="text-white fw-medium">{cab.drivername}</span>
                       </p>
                       <p className="card-text mb-2 text-muted">
                         <i className="bi bi-car-front-fill me-2"></i> Plate Number: <span className="text-white bg-dark bg-opacity-50 px-2 rounded border border-secondary border-opacity-50 font-monospace small">{cab.carno}</span>
                       </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top border-secondary border-opacity-25">
                       <div>
                          <p className="text-muted small mb-0 fw-bold">ESTIMATED FARE</p>
                          <h3 className="text-success mb-0 fw-bold">₹{cab.price}</h3>
                       </div>
                       <button className="btn btn-primary rounded-pill px-4" onClick={() => handleBook(cab)}>Book Ride</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
      )}
    </div>
  )
}

export default Cabs