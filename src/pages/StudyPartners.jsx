import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { studyPartnersData } from '../data/mockData';

const CONNECTED_PARTNERS_KEY = 'campusconnect_connected_partners';

function StudyPartners() {
  const [searchTerm, setSearchTerm] = useState('');
  const [connectedIds, setConnectedIds] = useState(() => {
    const saved = localStorage.getItem(CONNECTED_PARTNERS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(CONNECTED_PARTNERS_KEY, JSON.stringify(connectedIds));
  }, [connectedIds]);

  const handleToggleConnect = (partnerId) => {
    setConnectedIds((prev) =>
      prev.includes(partnerId)
        ? prev.filter((id) => id !== partnerId)
        : [...prev, partnerId]
    );
  };

  // Search by student name, department, or interests
  const filteredPartners = studyPartnersData.filter((partner) => {
    const query = searchTerm.toLowerCase();
    const matchesName = partner.name.toLowerCase().includes(query);
    const matchesDepartment = partner.department.toLowerCase().includes(query);
    const matchesInterests = partner.interests.some((interest) =>
      interest.toLowerCase().includes(query)
    );
    return matchesName || matchesDepartment || matchesInterests;
  });

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Study Partners</h1>
          <p>Connect with fellow students who share your courses and learning goals.</p>
        </div>
      </div>

      <div className="container">
        <div className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, department, or interest..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p className="card-subtitle">
            Connected: <strong>{connectedIds.length}</strong>
          </p>
        </div>

        {filteredPartners.length === 0 ? (
          <div className="info-box">
            No study partners found matching "{searchTerm}".
          </div>
        ) : (
          <div className="card-grid">
            {filteredPartners.map((partner) => {
              const isConnected = connectedIds.includes(partner.id);
              return (
                <Card
                  key={partner.id}
                  title={partner.name}
                  subtitle={partner.department}
                  badge={`Sem ${partner.semester}`}
                  tags={partner.interests}
                  buttonText={isConnected ? 'Connected' : 'Connect'}
                  isActive={isConnected}
                  onButtonClick={() => handleToggleConnect(partner.id)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudyPartners;
