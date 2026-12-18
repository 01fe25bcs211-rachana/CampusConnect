import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { studyGroupsData } from '../data/mockData';

const JOINED_GROUPS_KEY = 'campusconnect_joined_groups';

function StudyGroups() {
  const [joinedGroupIds, setJoinedGroupIds] = useState(() => {
    const saved = localStorage.getItem(JOINED_GROUPS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // Persist joined study groups in localStorage
  useEffect(() => {
    localStorage.setItem(JOINED_GROUPS_KEY, JSON.stringify(joinedGroupIds));
  }, [joinedGroupIds]);

  const handleToggleJoin = (groupId) => {
    setJoinedGroupIds((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId]
    );
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Study Groups</h1>
          <p>Collaborate with classmates on core subjects and exam preparation.</p>
        </div>
      </div>

      <div className="container">
        <div className="card-grid">
          {studyGroupsData.map((group) => {
            const isJoined = joinedGroupIds.includes(group.id);
            return (
              <Card
                key={group.id}
                title={group.subject}
                subtitle={group.schedule}
                description={group.description}
                buttonText={isJoined ? 'Joined' : 'Join'}
                isActive={isJoined}
                onButtonClick={() => handleToggleJoin(group.id)}
              />
            );
          })}
        </div>

        <div className="banner-box">
          <div>
            <h3>Looking for one-on-one study partners?</h3>
            <p className="card-subtitle">
              Browse student profiles and connect based on your subjects and interests.
            </p>
          </div>
          <Link to="/study-partners" className="btn btn-outline">
            Find Study Partners
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudyGroups;
