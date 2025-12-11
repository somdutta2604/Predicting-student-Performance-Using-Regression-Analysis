import { useState } from 'react';

const defaultFormData = {
  age: 17, Medu: 2, Fedu: 2, traveltime: 1, studytime: 2, failures: 0,
  famrel: 4, freetime: 3, goout: 3, Dalc: 1, Walc: 1, health: 3,
  absences: 0, G1: 10, G2: 10, school: 'GP', sex: 'F', address: 'U',
  famsize: 'GT3', Pstatus: 'T', Mjob: 'other', Fjob: 'other', reason: 'course',
  guardian: 'mother', schoolsup: 'no', famsup: 'yes', paid: 'no',
  activities: 'no', nursery: 'yes', higher: 'yes', internet: 'yes', romantic: 'no',
};

const academicFields = [
  { name: 'G1', label: 'First Period Grade', min: 0, max: 20 },
  { name: 'G2', label: 'Second Period Grade', min: 0, max: 20 },
  { name: 'studytime', label: 'Weekly Study Hours', min: 1, max: 4 },
  { name: 'failures', label: 'Past Failures', min: 0, max: 4 },
  { name: 'absences', label: 'Absences', min: 0, max: 93 },
];

const personalFields = [
  { name: 'age', label: 'Age', min: 15, max: 22 },
  { name: 'Medu', label: "Mother's Education", min: 0, max: 4 },
  { name: 'Fedu', label: "Father's Education", min: 0, max: 4 },
  { name: 'traveltime', label: 'Travel Time', min: 1, max: 4 },
];

const lifestyleFields = [
  { name: 'famrel', label: 'Family Relationship', min: 1, max: 5 },
  { name: 'freetime', label: 'Free Time', min: 1, max: 5 },
  { name: 'goout', label: 'Going Out', min: 1, max: 5 },
  { name: 'health', label: 'Health Status', min: 1, max: 5 },
  { name: 'Dalc', label: 'Daily Alcohol', min: 1, max: 5 },
  { name: 'Walc', label: 'Weekend Alcohol', min: 1, max: 5 },
];

const categoricalFields = [
  { name: 'school', label: 'School' },
  { name: 'sex', label: 'Gender' },
  { name: 'address', label: 'Address Type' },
  { name: 'famsize', label: 'Family Size' },
  { name: 'Pstatus', label: 'Parent Status' },
  { name: 'Mjob', label: "Mother's Job" },
  { name: 'Fjob', label: "Father's Job" },
  { name: 'guardian', label: 'Guardian' },
  { name: 'reason', label: 'School Choice Reason' },
  { name: 'schoolsup', label: 'School Support' },
  { name: 'famsup', label: 'Family Support' },
  { name: 'paid', label: 'Paid Classes' },
  { name: 'activities', label: 'Extra Activities' },
  { name: 'nursery', label: 'Attended Nursery' },
  { name: 'higher', label: 'Wants Higher Ed' },
  { name: 'internet', label: 'Internet Access' },
  { name: 'romantic', label: 'In Relationship' },
];

function PredictionForm({ onSubmit, loading, featureOptions }) {
  const [formData, setFormData] = useState(defaultFormData);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value, 10) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const getOptions = (fieldName) => {
    if (featureOptions && featureOptions[fieldName]) {
      return featureOptions[fieldName];
    }
    return [];
  };

  const renderNumericField = (field) => (
    <div className="form-group" key={field.name}>
      <label>{field.label}</label>
      <input
        type="number"
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        min={field.min}
        max={field.max}
      />
    </div>
  );

  const renderSelectField = (field) => (
    <div className="form-group" key={field.name}>
      <label>{field.label}</label>
      <select name={field.name} value={formData[field.name]} onChange={handleChange}>
        {getOptions(field.name).map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-section-title">📚 Academic Information</div>
      <div className="form-grid">
        {academicFields.map(renderNumericField)}
      </div>

      <div className="form-section-title">👤 Personal Details</div>
      <div className="form-grid">
        {personalFields.map(renderNumericField)}
        {categoricalFields.slice(0, 9).map(renderSelectField)}
      </div>

      <div className="form-section-title">🎯 Lifestyle & Support</div>
      <div className="form-grid">
        {lifestyleFields.map(renderNumericField)}
        {categoricalFields.slice(9).map(renderSelectField)}
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? '⏳ Analyzing...' : '🚀 Predict Grade'}
        </button>
      </div>
    </form>
  );
}

export default PredictionForm;

