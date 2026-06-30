import { useState } from 'preact/hooks';
import type { JSX } from 'preact';

import { LocationProvider, Router, Route } from 'preact-iso';
import { About } from './About';
import { MetricsTracker } from './Tracker';

type ProjectStatus = 'Active' | 'In Progress' | 'Completed';

interface Project {
  id: number;
  name: string;
  status: ProjectStatus;
}

interface ProjectCardProps {
  name: string;
  status: ProjectStatus;
  onDelete: () => void;
}

function ProjectCard({ name, status, onDelete }: ProjectCardProps) {
  const statusColors: Record<ProjectStatus, string> = {
    'Active': '#22c55e',
    'In Progress': '#eab308',
    'Completed': '#3b82f6'
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{name}</h3>
      <div style={styles.badgeColumn}>
        <span style={{ 
          ...styles.badge, 
          backgroundColor: statusColors[status] || '#6b7280' 
        }}>
          {status}
        </span>
      </div>
      <button onClick={onDelete} style={styles.deleteBtn}>Delete</button>
    </div>
  );
}

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, name: 'Portfolio Website', status: 'Completed' },
    { id: 2, name: 'Preact Mobile App', status: 'In Progress' },
  ]);
  const [newProjectName, setNewProjectName] = useState<string>('');
  const [newProjectStatus, setNewProjectStatus] = useState<ProjectStatus>('In Progress');

  const handleAddProject = (e: JSX.TargetedEvent<HTMLFormElement, Event>) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const newProject: Project = { id: Date.now(), name: newProjectName, status: newProjectStatus };
    setProjects([...projects, newProject]);
    setNewProjectName('');
  };

  const handleDeleteProject = (id: number) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🚀 My Preact Dashboard</h1>
        <p>Manage your active development projects.</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          <a href="/about" style={{ color: '#673ab7', fontWeight: 'bold', textDecoration: 'none' }}>Go to About Page →</a>
          <a href="/tracker" style={{ color: '#673ab7', fontWeight: 'bold', textDecoration: 'none' }}>Go to Dedicated Tracker Page →</a>
        </nav>
      </header>

      {/* Added here so it runs live on the Home page too */}
      <MetricsTracker />

      <form onSubmit={handleAddProject} style={styles.form}>
        <input type="text" placeholder="Project name..." value={newProjectName} onInput={(e) => setNewProjectName(e.currentTarget.value)} style={styles.input} />
        <select value={newProjectStatus} onChange={(e) => setNewProjectStatus(e.currentTarget.value as ProjectStatus)} style={styles.select}>
          <option value="In Progress">In Progress</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
        <button type="submit" style={styles.submitBtn}>Add Project</button>
      </form>

      <div style={styles.list}>
        {projects.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280' }}>No projects yet. Add one above!</p>
        ) : (
          projects.map(project => (
            <ProjectCard key={project.id} name={project.name} status={project.status} onDelete={() => handleDeleteProject(project.id)} />
          ))
        )}
      </div>
    </div>
  );
}

export function App() {
  return (
    <LocationProvider>
      <Router>
        <Route path="/" component={Dashboard} />
        <Route path="/about" component={About} />
        <Route path="/tracker" component={MetricsTracker} />
      </Router>
    </LocationProvider>
  );
}

const styles: Record<string, JSX.CSSProperties> = {
  container: { maxWidth: '600px', margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' },
  header: { borderBottom: '2px solid #f3f4f6', paddingBottom: '10px', marginBottom: '20px' },
  form: { display: 'flex', gap: '10px', marginBottom: '30px' },
  input: { flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #4b5563', fontSize: '16px', backgroundColor: '#1f2937', color: '#fff' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #4b5563', backgroundColor: '#1f2937', color: '#fff' },
  submitBtn: { padding: '10px 16px', backgroundColor: '#673ab7', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  list: { display: 'flex', flexDirection: 'column', gap: '12px' },
  card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  cardTitle: { margin: 0, fontSize: '18px', flex: 2, textAlign: 'left' },
  badgeColumn: { flex: 1, display: 'flex', justifyContent: 'flex-start' },
  badge: { padding: '4px 8px', borderRadius: '4px', color: '#fff', fontSize: '12px', fontWeight: 'bold' },
  deleteBtn: { backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }
};