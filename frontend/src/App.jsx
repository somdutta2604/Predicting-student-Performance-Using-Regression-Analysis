import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import PredictionForm from './components/PredictionForm';
import ResultDisplay from './components/ResultDisplay';
import ModelInfo from './components/ModelInfo';
import HomePage from './components/HomePage';
import HistoryPage from './components/HistoryPage';
import StudentsPage from './components/StudentsPage';
import DatasetsPage from './components/DatasetsPage';
import ModelsPage from './components/ModelsPage';
import SettingsPage from './components/SettingsPage';
import { predictGrade, getModelInfo, getFeatureOptions, getPredictionHistory } from './api';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);
  const [featureOptions, setFeatureOptions] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [model, options] = await Promise.all([
          getModelInfo(),
          getFeatureOptions()
        ]);
        setModelInfo(model);
        setFeatureOptions(options);
      } catch (err) {
        console.error('Failed to fetch initial data:', err);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (activeTab === 'history') {
      getPredictionHistory().then(setPredictions).catch(console.error);
    }
  }, [activeTab]);

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await predictGrade(formData);
      setPrediction(result);
      setActiveTab('analytics');
    } catch (err) {
      setError(err.response?.data?.error || 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPageTitle = () => {
    const titles = {
      home: 'Home',
      predict: 'Predict Grade',
      analytics: 'Analytics Dashboard',
      history: 'Prediction History',
      students: 'Students',
      datasets: 'Datasets',
      models: 'ML Models',
      settings: 'Settings'
    };
    return titles[activeTab] || 'Dashboard';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage setActiveTab={setActiveTab} modelInfo={modelInfo} />;

      case 'predict':
        return (
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <span className="card-title-icon">🎯</span>
                Enter Student Information
              </div>
            </div>
            {error && <div className="error">⚠️ {error}</div>}
            <PredictionForm
              onSubmit={handlePredict}
              loading={loading}
              featureOptions={featureOptions}
            />
          </div>
        );

      case 'analytics':
        return (
          <>
            {modelInfo && <ModelInfo info={modelInfo} />}
            {prediction && <ResultDisplay prediction={prediction} />}
            {!prediction && (
              <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📊</div>
                <h3 style={{ marginBottom: '8px' }}>No Predictions Yet</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Go to "Predict Grade" to make your first prediction
                </p>
                <button className="btn" style={{ marginTop: '24px' }} onClick={() => setActiveTab('predict')}>
                  🎯 Make Prediction
                </button>
              </div>
            )}
          </>
        );

      case 'history':
        return <HistoryPage predictions={predictions} />;

      case 'students':
        return <StudentsPage />;

      case 'datasets':
        return <DatasetsPage />;

      case 'models':
        return <ModelsPage modelInfo={modelInfo} />;

      case 'settings':
        return <SettingsPage />;

      default:
        return <HomePage setActiveTab={setActiveTab} modelInfo={modelInfo} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>{getPageTitle()}</h1>
            <p>Student Performance Prediction System</p>
          </div>
          <div className="header-right">
            <div className="search-box">
              <span>🔍</span>
              <input type="text" placeholder="Search..." />
            </div>
            <div className="user-profile">
              <div className="user-avatar">👤</div>
              <div className="user-info">
                <div className="user-name">Student</div>
                <div className="user-email">user@example.com</div>
              </div>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;

