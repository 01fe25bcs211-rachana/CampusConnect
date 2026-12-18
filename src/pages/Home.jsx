import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/Card';

function Home() {
  const navigate = useNavigate();

  const featureCards = [
    {
      title: 'Communities',
      description:
        'Explore technical, cultural, and creative student clubs across campus and connect with like-minded peers.',
      path: '/communities',
      buttonText: 'View Clubs',
    },
    {
      title: 'Study Groups',
      description:
        'Join subject-focused peer study groups for Data Structures, DBMS, Web Technologies, Maths, and OS.',
      path: '/study-groups',
      buttonText: 'View Groups',
    },
    {
      title: 'Peer Mentorship',
      description:
        'Get guidance from experienced senior students on coursework, projects, and internship preparation.',
      path: '/mentorship',
      buttonText: 'Find Mentors',
    },
    {
      title: 'Campus Support',
      description:
        'Access academic help, student counselling, career guidance, tech support, and welfare resources.',
      path: '/support',
      buttonText: 'Get Support',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Find Your People. Learn Together.</h1>
          <p className="hero-description">
            Connect with students, discover communities, find study partners and
            make your campus experience better.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/communities')}
          >
            Explore Communities
          </button>
        </div>
      </section>

      {/* Four Feature Cards */}
      <section className="section">
        <div className="container">
          <h2 className="section-heading">Explore CampusConnect</h2>
          <p className="section-subtext">
            Everything you need to stay connected and supported throughout college.
          </p>

          <div className="card-grid">
            {featureCards.map((feature) => (
              <Card
                key={feature.title}
                title={feature.title}
                description={feature.description}
                buttonText={feature.buttonText}
                onButtonClick={() => navigate(feature.path)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Light Blue Quick Links Section */}
      <section className="section section-light-blue">
        <div className="container">
          <h2 className="section-heading">More Ways to Connect</h2>
          <p className="section-subtext">
            Find individual study partners or share anonymous campus feedback.
          </p>

          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">Find Study Partners</h3>
              <p className="card-description">
                Search student profiles by department or interests and connect for
                shared exam preparation.
              </p>
              <div className="card-actions">
                <Link to="/study-partners" className="btn btn-outline">
                  Browse Study Partners
                </Link>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Anonymous Feedback</h3>
              <p className="card-description">
                Share honest suggestions or concerns about campus facilities and
                academics without revealing your identity.
              </p>
              <div className="card-actions">
                <Link to="/feedback" className="btn btn-outline">
                  Submit Feedback
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
