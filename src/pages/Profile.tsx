import React from 'react';

const Profile: React.FC = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p>Manage your account settings and password</p>
        </div>
      </div>
      
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card">
          <h3 className="mb-4">Profile Information</h3>
          <form>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" className="input-field" defaultValue="Admin User" />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" className="input-field" defaultValue="admin@hrcrm.com" />
            </div>
            <button type="button" className="btn btn-primary mt-4">Update Profile</button>
          </form>
        </div>
        
        <div className="card">
          <h3 className="mb-4">Change Password</h3>
          <form>
            <div className="input-group">
              <label>Current Password</label>
              <input type="password" className="input-field" />
            </div>
            <div className="input-group">
              <label>New Password</label>
              <input type="password" className="input-field" />
            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input type="password" className="input-field" />
            </div>
            <button type="button" className="btn btn-primary mt-4">Change Password</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
