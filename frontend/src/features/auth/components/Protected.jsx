import { useAuth } from '../hooks/useAuth';
import { Navigate } from 'react-router';

function Protected({children}) {
  const {user,loading}=useAuth();    


if(loading){
  return(
    <main style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#0f0f0f",
      color: "#fff",
      gap: "20px"
    }}>
      {/* Spinner */}
      <div style={{
        width: "48px",
        height: "48px",
        border: "4px solid rgba(255, 255, 255, 0.15)",
        borderTop: "4px solid #3b82f6",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite"
      }} />

      <p style={{
        fontSize: "16px",
        fontWeight: 500,
        letterSpacing: "1px",
        opacity: 0.8
      }}>
        Loading...
      </p>

      {/* Keyframes (must be added once in your global CSS or <style> tag) */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
if(!user){
    return <Navigate to='/login' replace />
}
    return (
    children
  )
}

export default Protected;