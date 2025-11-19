import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { LogOut, Home, Users, FileText, Send } from 'lucide-react'

export default function Layout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: '250px',
        background: '#2c3e50',
        color: 'white',
        padding: '20px'
      }}>
        <h2 style={{ marginBottom: '30px' }}>Telegram Spammer</h2>
        <nav>
          <Link to="/" style={linkStyle}>
            <Home size={20} />
            <span>Главная</span>
          </Link>
          <Link to="/accounts" style={linkStyle}>
            <Users size={20} />
            <span>Аккаунты</span>
          </Link>
          <Link to="/templates" style={linkStyle}>
            <FileText size={20} />
            <span>Шаблоны</span>
          </Link>
          <Link to="/campaigns" style={linkStyle}>
            <Send size={20} />
            <span>Рассылки</span>
          </Link>
        </nav>
        <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
          <p style={{ marginBottom: '10px' }}>{user?.username}</p>
          <button onClick={handleLogout} style={logoutBtnStyle}>
            <LogOut size={18} />
            <span>Выход</span>
          </button>
        </div>
      </aside>
      <main style={{ flex: 1, padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  )
}

const linkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '6px',
  marginBottom: '8px',
  transition: 'background 0.2s'
}

const logoutBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  background: 'transparent',
  border: '1px solid white',
  color: 'white',
  padding: '8px 16px',
  borderRadius: '6px',
  cursor: 'pointer'
}
