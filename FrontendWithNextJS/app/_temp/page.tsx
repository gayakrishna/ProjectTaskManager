export default function Home() {
  return (
    <div>
      <h2 style={{color: 'green', fontSize: '20px'}}>Welcome to Your Project Manager!</h2>
      <p style={{margin: '10px 0'}}>This is your dashboard.</p>
      <button style={{
        backgroundColor: 'blue',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        marginTop: '10px'
      }}>
        Create New Project
      </button>
    </div>
  );
}