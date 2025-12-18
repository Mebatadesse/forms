import React, { useState, useEffect } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter'; // ADD THIS IMPORT
import './Form.css'; 

// Make sure onBack prop is properly destructured
const Form01 = ({ onBack, user, editMode, existingData, duplicateData, requestId, backendUrl }) => {
  const [formState, setFormState] = useState({
    instructionMarked: false, 
    newDoc: false,
    docChange: false,
    externalDoc: false,
    docTitle: '',
    docNo: '',
    issueNoIndicate: '',
    affectedProcesses: '',
    processOwner: '',
    justification: '',
    enclosure: '',
    requesterName: '',
    requesterDate: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Initialize form data
  useEffect(() => {
    if (editMode && existingData) {
      setFormState(existingData);
    } else if (duplicateData) {
      setFormState(duplicateData);
    } else if (user) {
      setFormState(prev => ({
        ...prev,
        requesterName: user.name || '',
        requesterDate: new Date().toISOString().split('T')[0]
      }));
    }
  }, [editMode, existingData, duplicateData, user]);

  // Universal change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Validation...
    if (!formState.requesterName || !formState.requesterDate) {
      setError('Please fill in your name and date before submitting.');
      setLoading(false);
      return;
    }

    if (!formState.newDoc && !formState.docChange && !formState.externalDoc) {
      setError('Please select at least one request type.');
      setLoading(false);
      return;
    }

    try {
      // Your submission logic here...
      // After successful submission:
      setSuccess(true);
      setTimeout(() => {
        console.log('Calling onBack after successful submission');
        if (onBack && typeof onBack === 'function') {
          onBack();
        }
      }, 2000);
    } catch (err) {
      setError('Network error. Please check your connection.');
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  // FIXED: Handle form cancellation - More robust version
  const handleCancel = () => {
    console.log('Cancel button clicked, onBack exists:', !!onBack, 'Type:', typeof onBack);
    
    if (window.confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      console.log('User confirmed cancellation');
      
      // Method 1: If onBack is provided, use it
      if (onBack && typeof onBack === 'function') {
        console.log('Calling onBack function');
        onBack();
        return;
      }
      
      // Method 2: Fallback - try to go back in history
      console.log('No onBack function provided, using history.back()');
      window.history.back();
      
      // Method 3: If still not working, reload the page to dashboard
      setTimeout(() => {
        console.log('Fallback: Redirecting to dashboard');
        window.location.href = '/dashboard'; // Adjust this to your dashboard route
      }, 1000);
    }
  };

  return (
    <div className="document-container">
      
      {/* ========================================================================= */}
      {/* 1. DOCUMENT HEADER                                                        */}
      {/* ========================================================================= */}
      <DocumentHeader 
        docTitle="DOCUMENT CREATION FORM" 
        docNo="OF/DG/001" 
        issueNo="1" 
        pageInfo="Page 1 of 1"
      />

      {/* ========================================================================= */}
      {/* 2. FORM BODY                                                              */}
      {/* ========================================================================= */}
      <div className="form-body-container">
          
       

        {/* Error and Success Messages */}
        {error && (
          <div className="form-error-message">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="form-success-message">
            ✅ {editMode ? 'Request updated successfully!' : 'Request submitted successfully!'} Redirecting...
          </div>
        )}

        {/* PART 1: REQUESTER SECTION */}
        <div className="part-section part-1">
          <div className="part-header">PART 1: TO BE COMPLETED BY THE REQUESTER</div>

          {/* ... Your existing form fields here ... */}
          {/* Request Type Checkboxes */}
          <div className="form-row-group">
              <p>
                Please identify the type of request by 
                <span className="instruction-checkbox-wrapper"> 
                    <input 
                        type="checkbox" 
                        className="checkbox-box instruction-marker" 
                        checked={formState.instructionMarked} 
                        onChange={handleChange} 
                        name="instructionMarked" 
                        disabled={loading}
                    />
                </span> Mark
              </p>
              <div className="checkbox-group">
                  <span className="checkbox-item">New document: 
                    <input type="checkbox" className="checkbox-box" checked={formState.newDoc} onChange={handleChange} name="newDoc" disabled={loading} />
                  </span>
                  <span className="checkbox-item">Document Change: 
                    <input type="checkbox" className="checkbox-box" checked={formState.docChange} onChange={handleChange} name="docChange" disabled={loading} />
                  </span>
                  <span className="checkbox-item">External document: 
                    <input type="checkbox" className="checkbox-box" checked={formState.externalDoc} onChange={handleChange} name="externalDoc" disabled={loading} />
                  </span>
              </div>
          </div>

          {/* Document Change fields using <table> */}
          <table className="form-section-boxed form-table">
            <tbody>
              <tr>
                <td className="multi-line-title" rowSpan="2">
                  For document <br/>
                  Change <br/>
                  Indicate:
                </td>
                <td className="field-label doc-title-label">
                  Doc. Title:
                </td>
                <td className="field-label doc-no-label">
                  Doc. No.:
                </td>
                <td className="field-label issue-no-label" style={{borderRight: 'none'}}> 
                  Issue No.:
                </td>
              </tr>
              <tr>
                <td className="field-input-cell">
                  <input type="text" className="field-input" value={formState.docTitle} onChange={handleChange} name="docTitle" disabled={loading} />
                </td>
                <td className="field-input-cell">
                  <input type="text" className="field-input" value={formState.docNo} onChange={handleChange} name="docNo" disabled={loading} />
                </td>
                <td className="field-input-cell" style={{borderRight: 'none'}}>
                  <input type="text" className="field-input" value={formState.issueNoIndicate} onChange={handleChange} name="issueNoIndicate" disabled={loading} />
                </td>
              </tr>
            </tbody>
          </table>
          
          {/* Numbered fields using <table> */}
          <table className="form-table numbered-fields-table">
            <tbody>
              <tr>
                <td className="numbered-label">1. Affected Process(es):</td>
                <td className="large-input-cell">
                  <input type="text" className="field-input large-input" value={formState.affectedProcesses} onChange={handleChange} name="affectedProcesses" disabled={loading} />
                </td>
              </tr>
              <tr>
                <td className="numbered-label">2. Process owner:</td>
                <td className="large-input-cell">
                  <input type="text" className="field-input large-input" value={formState.processOwner} onChange={handleChange} name="processOwner" disabled={loading} />
                </td>
              </tr>
              <tr>
                <td className="numbered-label justification-field-label" style={{verticalAlign: 'top', paddingTop: '15px'}}>3. Justification for the request:</td>
                <td className="large-input-cell justification-field-cell">
                  <textarea className="field-input large-input tall-input" value={formState.justification} onChange={handleChange} name="justification" disabled={loading} />
                </td>
              </tr>
              <tr>
                <td className="numbered-label">4. Enclosure (Title and No. of pages):</td>
                <td className="large-input-cell" style={{borderBottom: 'none'}}>
                  <input type="text" className="field-input large-input" value={formState.enclosure} onChange={handleChange} name="enclosure" disabled={loading} />
                </td>
              </tr>
              <tr className="signature-row">
                  <td colSpan="2">
                      <div className="signature-block">
                          <div className="signature-field">
                              <span className="field-label">Name:</span>
                              <input type="text" className="signature-line" value={formState.requesterName} onChange={handleChange} name="requesterName" disabled={loading} />
                          </div>
                          <div className="signature-field">
                              <span className="field-label">Date:</span>
                              <input type="date" className="signature-line" value={formState.requesterDate} onChange={handleChange} name="requesterDate" disabled={loading} />
                          </div>
                      </div>
                  </td>
              </tr>
            </tbody>
          </table>
        </div>

        <FormFooter 
          onCancel={handleCancel}
          onSubmit={handleSubmit}
          isSubmitting={loading}
          submitText={editMode ? "Update Request" : "Submit Form"}
        />
      </div>
    </div>
  );
};

export default Form01;