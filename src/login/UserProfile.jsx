import { useUser, useClerk } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

const UserProfile = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  if (!isLoaded || !isSignedIn) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading user information...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          <img src={user.imageUrl} alt="Profile" />
        </div>
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h3>Successfully Logged In!</h3>
        </div>
      </div>

      <div className="profile-card">
        <h2>User Profile</h2>
        
        <div className="profile-info">
          <div className="info-group">
            <label>Full Name</label>
            <p>{user.fullName}</p>
          </div>
          
          <div className="info-group">
            <label>Email</label>
            <p>{user.primaryEmailAddress?.emailAddress}</p>
          </div>
          
          {user.username && (
            <div className="info-group">
              <label>Username</label>
              <p>{user.username}</p>
            </div>
          )}
          
          <div className="info-group">
            <label>User ID</label>
            <p className="user-id">{user.id}</p>
          </div>
        </div>

        <div className="profile-actions">
          <button className="sign-out-button" onClick={() => window.location.href = '/'}>
            Back to Home
          </button>
          <button 
            className="sign-out-button logout-button" 
            onClick={() => {
              signOut().then(() => {
                navigate('/');
              });
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;