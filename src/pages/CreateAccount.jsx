import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CreateAccount.css';

const CreateAccount = () => {
  return (
    <div className="create-account-container">
      <div className="create-account-header">
        <h1>Create your PopX account</h1>
      </div>
      
      <form className="create-account-form">
        <div className="form-group">
          <label>Full Name*</label>
          <input type="text" placeholder="Marry Doe" required />
        </div>
        
        <div className="form-group">
          <label>Phone number*</label>
          <input type="tel" placeholder="Marry Doe" required />
        </div>
        
        <div className="form-group">
          <label>Email address*</label>
          <input type="email" placeholder="Marry Doe" required />
        </div>
        
        <div className="form-group">
          <label>Password*</label>
          <input type="password" placeholder="Marry Doe" required />
        </div>
        
        <div className="form-group">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe" />
        </div>
        
        <div className="form-group">
          <label>Are you an Agency?*</label>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="agency" value="yes" defaultChecked />
              <span className="radio-text">Yes</span>
            </label>
            <label className="radio-label">
              <input type="radio" name="agency" value="no" />
              <span className="radio-text">No</span>
            </label>
          </div>
        </div>
        
        <button type="submit" className="create-account-button">Create Account</button>
      </form>
    </div>
  );
};

export default CreateAccount;