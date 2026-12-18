import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { supportServicesData } from '../data/mockData';

function Support() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Campus Support</h1>
          <p>
            Student support services available across academics, counselling,
            careers, technology, and welfare.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="card-grid">
          {supportServicesData.map((service) => (
            <Card
              key={service.id}
              title={service.title}
              description={service.description}
            >
              <p className="card-subtitle">
                Contact: <strong>{service.contact}</strong>
              </p>
            </Card>
          ))}
        </div>

        <div className="banner-box">
          <div>
            <h3>Want to share feedback privately?</h3>
            <p className="card-subtitle">
              Use our Anonymous Feedback form. Your name, USN, and email are never
              collected or displayed.
            </p>
          </div>
          <Link to="/feedback" className="btn btn-primary">
            Submit Anonymous Feedback
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Support;
