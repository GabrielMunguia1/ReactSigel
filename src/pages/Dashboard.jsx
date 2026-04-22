import Sidebar from '../components/Sidebar';

function Dashboard() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />

      <div style={{ padding: '20px' }}>
        <h1>Dashboard</h1>
        <p>Bienvenido al sistema</p>
      </div>
    </div>
  );
}

export default Dashboard;