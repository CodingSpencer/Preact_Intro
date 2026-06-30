import { useState, useEffect } from 'preact/hooks';

export function MetricsTracker() {
  const [cpu, setCpu] = useState(32);
  const [ram, setRam] = useState(54);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 60) + 20); 
      setRam(prev => Math.min(100, Math.max(10, prev + Math.floor(Math.random() * 7) - 3))); 
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const getProgressColor = (value: number) => {
    if (value > 75) return '#ef4444'; 
    if (value > 50) return '#eab308'; 
    return '#22c55e';                 
  };

  return (
    <div style={trackerStyles.panel}>
      <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#9ca3af' }}>📊 Live Build Server Metrics</h3>
      
      {/* CPU Progress Bar */}
      <div style={{ marginBottom: '12px' }}>
        <div style={trackerStyles.labels}>
          <span>CPU Usage</span>
          <span>{cpu}%</span>
        </div>
        <div style={trackerStyles.track}>
          <div style={{ ...trackerStyles.bar, width: `${cpu}%`, backgroundColor: getProgressColor(cpu) }} />
        </div>
      </div>

      {/* RAM Progress Bar */}
      <div style={{ marginBottom: '20px' }}>
        <div style={trackerStyles.labels}>
          <span>RAM Utilization</span>
          <span>{ram}%</span>
        </div>
        <div style={trackerStyles.track}>
          <div style={{ ...trackerStyles.bar, width: `${ram}%`, backgroundColor: getProgressColor(ram) }} />
        </div>
      </div>

      {/* Navigation Link Back Home */}
      <div style={{ borderTop: '1px solid #374151', paddingTop: '15px', marginTop: '15px' }}>
        <a href="/" style={{ color: '#673ab7', fontWeight: 'bold', textDecoration: 'none', fontSize: '14px' }}>
          ← Back to Dashboard
        </a>
      </div>
    </div>
  );
}

const trackerStyles = {
  panel: { backgroundColor: '#111827', padding: '20px', borderRadius: '8px', border: '1px solid #374151', marginBottom: '20px', fontFamily: 'system-ui, sans-serif' },
  labels: { display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '14px', marginBottom: '6px' },
  track: { width: '100%', height: '8px', backgroundColor: '#374151', borderRadius: '4px', overflow: 'hidden' },
  bar: { height: '100%', transition: 'width 0.5s ease-in-out, background-color 0.5s ease' }
};