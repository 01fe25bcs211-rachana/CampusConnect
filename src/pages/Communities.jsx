import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { clubsData } from '../data/mockData';

const JOINED_CLUBS_KEY = 'campusconnect_joined_clubs';

function Communities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [joinedClubIds, setJoinedClubIds] = useState(() => {
    const saved = localStorage.getItem(JOINED_CLUBS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // Persist joined clubs in localStorage
  // Future integration: sync membership with Express REST API (/api/communities/join)
  useEffect(() => {
    localStorage.setItem(JOINED_CLUBS_KEY, JSON.stringify(joinedClubIds));
  }, [joinedClubIds]);

  const handleToggleJoin = (clubId) => {
    setJoinedClubIds((prev) =>
      prev.includes(clubId)
        ? prev.filter((id) => id !== clubId)
        : [...prev, clubId]
    );
  };

  // Filter clubs based on search input
  const filteredClubs = clubsData.filter(
    (club) =>
      club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Campus Communities</h1>
          <p>Discover student clubs, meet peers with shared passions, and join activities.</p>
        </div>
      </div>

      <div className="container">
        <div className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search clubs by name or topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p className="card-subtitle">
            Joined Clubs: <strong>{joinedClubIds.length}</strong>
          </p>
        </div>

        {filteredClubs.length === 0 ? (
          <div className="info-box">No clubs matched "{searchTerm}".</div>
        ) : (
          <div className="card-grid">
            {filteredClubs.map((club) => {
              const isJoined = joinedClubIds.includes(club.id);
              return (
                <Card
                  key={club.id}
                  title={club.name}
                  badge={club.category}
                  description={club.description}
                  buttonText={isJoined ? 'Joined' : 'Join'}
                  isActive={isJoined}
                  onButtonClick={() => handleToggleJoin(club.id)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Communities;
