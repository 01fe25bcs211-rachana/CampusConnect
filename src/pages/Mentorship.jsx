import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { mentorsData } from '../data/mockData';

const REQUESTED_MENTORS_KEY = 'campusconnect_requested_mentors';

function Mentorship() {
  const [requestedIds, setRequestedIds] = useState(() => {
    const saved = localStorage.getItem(REQUESTED_MENTORS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(REQUESTED_MENTORS_KEY, JSON.stringify(requestedIds));
  }, [requestedIds]);

  const handleToggleRequest = (mentorId) => {
    setRequestedIds((prev) =>
      prev.includes(mentorId)
        ? prev.filter((id) => id !== mentorId)
        : [...prev, mentorId]
    );
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Peer Mentorship</h1>
          <p>
            Connect with senior students for guidance on projects, exams, and
            internships.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="card-grid">
          {mentorsData.map((mentor) => {
            const isRequested = requestedIds.includes(mentor.id);
            return (
              <Card
                key={mentor.id}
                title={mentor.name}
                subtitle={mentor.department}
                tags={mentor.skills}
                buttonText={isRequested ? 'Mentorship Requested' : 'Request Mentorship'}
                isActive={isRequested}
                onButtonClick={() => handleToggleRequest(mentor.id)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Mentorship;
