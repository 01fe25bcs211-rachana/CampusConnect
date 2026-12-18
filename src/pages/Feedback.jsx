import { useState, useEffect } from 'react';
import { feedbackCategories } from '../data/mockData';

const FEEDBACK_STORAGE_KEY = 'campusconnect_anonymous_feedback';

function Feedback() {
  const [category, setCategory] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  // Store only anonymous feedback entries (no user identity fields)
  const [submittedList, setSubmittedList] = useState(() => {
    const saved = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(submittedList));
  }, [submittedList]);

  // Basic form validation
  const validateForm = () => {
    const newErrors = {};

    if (!category) {
      newErrors.category = 'Please select a feedback category.';
    }

    if (!subject.trim()) {
      newErrors.subject = 'Subject is required.';
    } else if (subject.trim().length < 4) {
      newErrors.subject = 'Subject must be at least 4 characters.';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required.';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Please enter at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    // Future integration: send to Express API POST /api/feedback without user ID
    const anonymousEntry = {
      id: Date.now(),
      category,
      subject: subject.trim(),
      description: description.trim(),
      submittedAt: new Date().toLocaleDateString(),
    };

    setSubmittedList((prev) => [anonymousEntry, ...prev]);
    setCategory('');
    setSubject('');
    setDescription('');
    setErrors({});
    setSuccessMessage(
      'Thank you! Your feedback has been submitted anonymously.'
    );
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Anonymous Feedback</h1>
          <p>
            Share suggestions or report concerns safely. Your identity is never
            recorded or shown.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="form-wrapper">
          <div className="info-box">
            <strong>Privacy Notice:</strong> This form does not collect or
            display your name, USN, or email.
          </div>

          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="category">Feedback Category</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                {feedbackCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.category && <p className="error-text">{errors.category}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                placeholder="Brief summary of your feedback"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              {errors.subject && <p className="error-text">{errors.subject}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows="4"
                placeholder="Describe your feedback or suggestion..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {errors.description && (
                <p className="error-text">{errors.description}</p>
              )}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
