import React, { useState, useEffect } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form02.css';

const DocumentApprovalForm = ({ onBack, user, editMode, existingData, duplicateData }) => {
  const [formState, setFormState] = useState({
    // Part 1: Requester Section
    assignmentDate: '',
    requesterName: '',
    requesterSignature: '',
    requesterDate: '',
    
    // Documents for Approval
    documents: [
      { title: '', number: '' },
      { title: '', number: '' },
      { title: '', number: '' }
    ],
    
    // Part 2: Authorization Section
    reviewNotes: '',
    approvalStatus: '',
    
    // Quality Representative Section
    distributionList: [
      { sn: 1, function: '', documentTitle: '', documentNumber: '', copies: '' },
      { sn: 2, function: '', documentTitle: '', documentNumber: '', copies: '' },
      { sn: 3, function: '', documentTitle: '', documentNumber: '', copies: '' }
    ]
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
    const { name, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle document changes
  const handleDocumentChange = (index, field, value) => {
    const updatedDocuments = [...formState.documents];
    updatedDocuments[index] = { ...updatedDocuments[index], [field]: value };
    setFormState(prev => ({
      ...prev,
      documents: updatedDocuments
    }));
  };

  // Handle distribution list changes
  const handleDistributionChange = (index, field, value) => {
    const updatedList = [...formState.distributionList];
    updatedList[index] = { ...updatedList[index], [field]: value };
    setFormState(prev => ({
      ...prev,
      distributionList: updatedList
    }));
  };

  // Add new document row
  const handleAddDocument = () => {
    const newDocs = [...formState.documents, { title: '', number: '' }];
    setFormState(prev => ({ ...prev, documents: newDocs }));
  };

  // Add new distribution row
  const handleAddDistribution = () => {
    const newSn = formState.distributionList.length + 1;
    const newDistribution = [
      ...formState.distributionList,
      { sn: newSn, function: '', documentTitle: '', documentNumber: '', copies: '' }
    ];
    setFormState(prev => ({ ...prev, distributionList: newDistribution }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Validation
    if (!formState.assignmentDate || !formState.requesterName || !formState.requesterDate) {
      setError('Please fill in required fields (Assignment Date, Name, Date).');
      setLoading(false);
      return;
    }

    // Check if at least one document has title and number
    const hasValidDocuments = formState.documents.some(doc => doc.title && doc.number);
    if (!hasValidDocuments) {
      setError('Please provide at least one document with both title and number.');
      setLoading(false);
      return;
    }

    try {
      // Your API call here
      console.log('Submitting approval request:', formState);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess(true);
      setTimeout(() => {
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

  // Handle form cancellation
  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      if (onBack && typeof onBack === 'function') {
        onBack();
      } else {
        window.history.back();
      }
    }
  };

  return (
    <div className="document-container">
      
      {/* ========================================================================= */}
      {/* 1. DOCUMENT HEADER                                                        */}
      {/* ========================================================================= */}
      <DocumentHeader 
        docTitle="DOCUMENT APPROVAL REQUEST FORM" 
        docNo="OF/DG/002" 
        issueNo="1" 
        pageInfo="Page 1 of 1"
      />

      {/* ========================================================================= */}
      {/* 2. FORM BODY                                                              */}
      {/* ========================================================================= */}
      <div className="form-body-container document-approval-form-container">
        
        {/* Verification Notice */}
        <div className="verification-notice">
          <p className="multilingual-notice">
            ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ። 
            <br />
            PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
          </p>
        </div>

        {/* Error and Success Messages */}
        {error && (
          <div className="form-error-message">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="form-success-message">
            ✅ {editMode ? 'Request updated successfully!' : 'Approval request submitted successfully!'} Redirecting...
          </div>
        )}

        {/* PART 1: REQUESTER SECTION */}
        <div className="part-section part-1-section">
          <div className="part-header">PART 1: TO BE COMPLETED BY THE REQUESTER</div>
          
          <div className="prose-text">
            <p>
              In accordance with the previous assignment dated 
              <input 
                type="date" 
                className="inline-date-input"
                name="assignmentDate"
                value={formState.assignmentDate}
                onChange={handleChange}
                disabled={loading}
                required
              />,
              I am submitting the following documents for your approval.
            </p>
          </div>

          {/* Documents Table */}
          <div className="table-section">
            <div className="table-header-row">
              <div className="table-header-cell">Document Title</div>
              <div className="table-header-cell">Document Number</div>
            </div>
            
            {formState.documents.map((doc, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">
                  <input 
                    type="text" 
                    className="table-input"
                    value={doc.title}
                    onChange={(e) => handleDocumentChange(index, 'title', e.target.value)}
                    placeholder="Enter document title"
                    disabled={loading}
                  />
                </div>
                <div className="table-cell">
                  <input 
                    type="text" 
                    className="table-input"
                    value={doc.number}
                    onChange={(e) => handleDocumentChange(index, 'number', e.target.value)}
                    placeholder="Enter document number"
                    disabled={loading}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Add Document Button */}
          <div className="add-row-container">
            <button 
              type="button" 
              className="add-row-btn"
              onClick={handleAddDocument}
              disabled={loading}
            >
              + Add Another Document
            </button>
          </div>

          {/* Requester Signature */}
          <div className="signature-section requester-signatures">
            <div className="signature-field">
              <span className="signature-label">Name:</span>
              <input 
                type="text" 
                className="signature-input"
                name="requesterName"
                value={formState.requesterName}
                onChange={handleChange}
                placeholder="Enter your name"
                disabled={loading}
                required
              />
            </div>
            
            <div className="signature-field">
              <span className="signature-label">Signature:</span>
              <input 
                type="text" 
                className="signature-input"
                name="requesterSignature"
                value={formState.requesterSignature}
                onChange={handleChange}
                placeholder="Enter signature"
                disabled={loading}
              />
            </div>
            
            <div className="signature-field">
              <span className="signature-label">Date:</span>
              <input 
                type="date" 
                className="signature-input"
                name="requesterDate"
                value={formState.requesterDate}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>
        </div>

        {/* QUALITY REPRESENTATIVE INSTRUCTIONS */}
        <div className="part-section quality-rep-section">
          <div className="prose-text">
            <p>
              <strong>To: The Quality Representative:</strong><br />
              Please register and issue the aforementioned documents to the following function(s) / person(s)
            </p>
          </div>

          {/* Distribution Table */}
          <div className="distribution-table-section">
            <div className="distribution-table">
              <div className="table-header-row">
                <div className="table-header-cell sn-header">S/N</div>
                <div className="table-header-cell">Function</div>
                <div className="table-header-cell">Document Title</div>
                <div className="table-header-cell">Document No.</div>
                <div className="table-header-cell">Number of Copies</div>
              </div>
              
              {formState.distributionList.map((item, index) => (
                <div key={item.sn} className="table-row">
                  <div className="table-cell sn-cell">
                    <span className="sn-value">{item.sn}</span>
                  </div>
                  <div className="table-cell">
                    <input 
                      type="text" 
                      className="table-input"
                      value={item.function}
                      onChange={(e) => handleDistributionChange(index, 'function', e.target.value)}
                      placeholder="Enter function/person"
                      disabled={loading}
                    />
                  </div>
                  <div className="table-cell">
                    <input 
                      type="text" 
                      className="table-input"
                      value={item.documentTitle}
                      onChange={(e) => handleDistributionChange(index, 'documentTitle', e.target.value)}
                      placeholder="Enter document title"
                      disabled={loading}
                    />
                  </div>
                  <div className="table-cell">
                    <input 
                      type="text" 
                      className="table-input"
                      value={item.documentNumber}
                      onChange={(e) => handleDistributionChange(index, 'documentNumber', e.target.value)}
                      placeholder="Enter document number"
                      disabled={loading}
                    />
                  </div>
                  <div className="table-cell">
                    <input 
                      type="number" 
                      className="table-input"
                      value={item.copies}
                      onChange={(e) => handleDistributionChange(index, 'copies', e.target.value)}
                      placeholder="No. of copies"
                      min="1"
                      disabled={loading}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Distribution Button */}
          <div className="add-row-container">
            <button 
              type="button" 
              className="add-row-btn"
              onClick={handleAddDistribution}
              disabled={loading}
            >
              + Add Another Distribution Entry
            </button>
          </div>
        </div>

        {/* Form Footer */}
        <FormFooter 
          onCancel={handleCancel}
          onSubmit={handleSubmit}
          isSubmitting={loading}
          submitText={editMode ? "Update Approval Request" : "Submit Approval Request"}
        />
      </div>
    </div>
  );
};

export default DocumentApprovalForm;