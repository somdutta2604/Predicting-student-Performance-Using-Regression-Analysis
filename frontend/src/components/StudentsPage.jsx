function StudentsPage() {
  const sampleStudents = [
    { id: 1, name: 'Alex Johnson', age: 17, grade: 'A', school: 'GP', status: 'Active' },
    { id: 2, name: 'Maria Silva', age: 16, grade: 'B+', school: 'MS', status: 'Active' },
    { id: 3, name: 'James Chen', age: 18, grade: 'A-', school: 'GP', status: 'Active' },
    { id: 4, name: 'Emma Wilson', age: 17, grade: 'B', school: 'MS', status: 'Inactive' },
    { id: 5, name: 'Lucas Brown', age: 16, grade: 'A', school: 'GP', status: 'Active' },
  ];

  return (
    <>
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">395</div>
          <div className="stat-change">From dataset</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">GP School</div>
          <div className="stat-value">349</div>
          <div className="stat-change">Gabriel Pereira</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">MS School</div>
          <div className="stat-value">46</div>
          <div className="stat-change">Mousinho da Silveira</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Grade</div>
          <div className="stat-value">10.4</div>
          <div className="stat-change">Out of 20</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <span className="card-title-icon">👥</span>
            Student Directory
          </div>
          <button className="btn" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            + Add Student
          </button>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>Student</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>Age</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>School</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>Grade</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleStudents.map((student) => (
                <tr key={student.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '36px', height: '36px', borderRadius: '50%', 
                      background: 'var(--accent-gradient)', display: 'flex', 
                      alignItems: 'center', justifyContent: 'center', fontWeight: '600' 
                    }}>
                      {student.name.charAt(0)}
                    </div>
                    {student.name}
                  </td>
                  <td style={{ padding: '12px' }}>{student.age}</td>
                  <td style={{ padding: '12px' }}>{student.school}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      background: 'var(--accent-gradient)', padding: '4px 12px', 
                      borderRadius: '20px', fontWeight: '600' 
                    }}>
                      {student.grade}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      color: student.status === 'Active' ? '#10b981' : '#ef4444'
                    }}>
                      {student.status === 'Active' ? '● Active' : '○ Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default StudentsPage;

