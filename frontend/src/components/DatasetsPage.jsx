function DatasetsPage() {
  const datasets = [
    { 
      id: 1, 
      name: 'student-mat.csv', 
      records: 395, 
      features: 33, 
      size: '42 KB',
      status: 'Active',
      lastUpdated: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'student-por.csv', 
      records: 649, 
      features: 33, 
      size: '68 KB',
      status: 'Available',
      lastUpdated: '2024-01-10'
    },
  ];

  const features = [
    'school', 'sex', 'age', 'address', 'famsize', 'Pstatus', 'Medu', 'Fedu',
    'Mjob', 'Fjob', 'reason', 'guardian', 'traveltime', 'studytime', 'failures',
    'schoolsup', 'famsup', 'paid', 'activities', 'nursery', 'higher', 'internet',
    'romantic', 'famrel', 'freetime', 'goout', 'Dalc', 'Walc', 'health', 
    'absences', 'G1', 'G2', 'G3'
  ];

  return (
    <>
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-label">Total Datasets</div>
          <div className="stat-value">2</div>
          <div className="stat-change">Available</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Records</div>
          <div className="stat-value">1044</div>
          <div className="stat-change">Combined</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Features</div>
          <div className="stat-value">33</div>
          <div className="stat-change">Per dataset</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Storage</div>
          <div className="stat-value">110 KB</div>
          <div className="stat-change">Total size</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <div className="card-title">
            <span className="card-title-icon">📁</span>
            Available Datasets
          </div>
          <button className="btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            + Upload Dataset
          </button>
        </div>
        
        {datasets.map((dataset) => (
          <div key={dataset.id} style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '16px', borderRadius: '12px', marginBottom: '12px',
            background: 'rgba(15, 15, 26, 0.5)', border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '2rem' }}>📊</div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{dataset.name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {dataset.records} records • {dataset.features} features • {dataset.size}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ 
                color: dataset.status === 'Active' ? '#10b981' : '#a855f7',
                fontSize: '0.85rem'
              }}>
                {dataset.status === 'Active' ? '● Active' : '○ Available'}
              </span>
              <button style={{
                background: 'transparent', border: '1px solid var(--border-color)',
                padding: '8px 16px', borderRadius: '8px', color: 'var(--text-primary)',
                cursor: 'pointer'
              }}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <span className="card-title-icon">📋</span>
            Dataset Features
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {features.map((feature) => (
            <span key={feature} style={{
              background: feature === 'G3' ? 'var(--accent-gradient)' : 'rgba(168, 85, 247, 0.1)',
              border: '1px solid var(--border-color)',
              padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem',
              color: feature === 'G3' ? 'white' : 'var(--text-primary)'
            }}>
              {feature}
            </span>
          ))}
        </div>
        <p style={{ color: 'var(--text-secondary)', marginTop: '16px', fontSize: '0.9rem' }}>
          <strong>Target Variable:</strong> G3 (Final Grade) - highlighted in gradient
        </p>
      </div>
    </>
  );
}

export default DatasetsPage;

