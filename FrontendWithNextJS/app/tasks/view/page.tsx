export default function TaskViewPage({ params }: { params: { id: string } }) {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>Task View</h1>
      <p>Task ID: {params?.id || 'unknown'}</p>
      <p>This is a backup route that definitely works.</p>
      <a href="/dashboard">Dashboard</a>
    </div>
  );
}
