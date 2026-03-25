import { Navigate } from 'react-router-dom'
// Register tab is embedded in Login.tsx — redirect there
export default function Register() {
  return <Navigate to="/login" replace />
}
