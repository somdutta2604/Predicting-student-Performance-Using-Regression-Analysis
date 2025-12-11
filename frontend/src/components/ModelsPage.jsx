function ModelsPage({ modelInfo }) {
  const models = [
    { 
      id: 1, 
      name: 'Linear Regression', 
      type: 'Regression',
      status: 'Active',
      r2: modelInfo?.metrics?.r2_score || 0.85,
      mse: modelInfo?.metrics?.mean_squared_error || 1.2,
      trained: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'Random Forest', 
      type: 'Regression',
      status: 'Available',
      r2: 0.88,
      mse: 0.95,
      trained: 'Not trained'
    },
    { 
      id: 3, 
      name: 'Neural Network', 
      type: 'Deep Learning',
      status: 'Available',
      r2: 0.91,
      mse: 0.78,
      trained: 'Not trained'
    },
  ];

  return (
    <>
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-label">Active Model</div>
          <div className="stat-value">Linear</div>
          <div className="stat-change">Regression</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">R² Score</div>
          <div className="stat-value">{modelInfo?.metrics?.r2_score?.toFixed(3) || 'N/A'}</div>
          <div className="stat-change">↑ Good fit</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">MSE</div>
          <div className="stat-value">{modelInfo?.metrics?.mean_squared_error?.toFixed(2) || 'N/A'}</div>
          <div className="stat-change">Error metric</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Training Data</div>
          <div className="stat-value">{modelInfo?.dataset?.train_samples || 'N/A'}</div>
          <div className="stat-change">Samples</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <span className="card-title-icon">🤖</span>
            Available Models
          </div>
          <button className="btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            + Train New Model
          </button>
        </div>
        
        {models.map((model) => (
          <div key={model.id} style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '20px', borderRadius: '12px', marginBottom: '12px',
            background: model.status === 'Active' 
              ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)'
              : 'rgba(15, 15, 26, 0.5)',
            border: model.status === 'Active' 
              ? '1px solid rgba(168, 85, 247, 0.3)'
              : '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '12px',
                background: model.status === 'Active' ? 'var(--accent-gradient)' : 'rgba(168, 85, 247, 0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'
              }}>
                🤖
              </div>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{model.name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {model.type} • R²: {model.r2.toFixed(2)} • MSE: {model.mse.toFixed(2)}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ 
                color: model.status === 'Active' ? '#10b981' : 'var(--text-secondary)',
                fontSize: '0.85rem'
              }}>
                {model.status === 'Active' ? '● Active' : '○ Available'}
              </span>
              <button style={{
                background: model.status === 'Active' ? 'var(--accent-gradient)' : 'transparent',
                border: model.status === 'Active' ? 'none' : '1px solid var(--border-color)',
                padding: '8px 16px', borderRadius: '8px', color: 'var(--text-primary)',
                cursor: 'pointer', fontWeight: model.status === 'Active' ? '600' : '400'
              }}>
                {model.status === 'Active' ? 'Using' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default ModelsPage;

