import { useEffect, useState } from 'react'
import api from '../api/axios'
import { Users, FileText, Send, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    accounts: 0,
    templates: 0,
    campaigns: 0,
    messagesSent: 0
  })

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const [accounts, templates, campaigns] = await Promise.all([
        api.get('/api/accounts'),
        api.get('/api/templates'),
        api.get('/api/campaigns')
      ])

      const messagesSent = campaigns.data.reduce((sum, c) => sum + c.messages_sent, 0)

      setStats({
        accounts: accounts.data.length,
        templates: templates.data.length,
        campaigns: campaigns.data.length,
        messagesSent
      })
    } catch (error) {
      console.error('Ошибка загрузки статистики:', error)
    }
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>Панель управления</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <StatCard
          icon={<Users size={32} color="#0088cc" />}
          title="Аккаунты"
          value={stats.accounts}
        />
        <StatCard
          icon={<FileText size={32} color="#28a745" />}
          title="Шаблоны"
          value={stats.templates}
        />
        <StatCard
          icon={<Send size={32} color="#ffc107" />}
          title="Кампании"
          value={stats.campaigns}
        />
        <StatCard
          icon={<TrendingUp size={32} color="#dc3545" />}
          title="Отправлено"
          value={stats.messagesSent}
        />
      </div>
    </div>
  )
}

function StatCard({ icon, title, value }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ marginBottom: '15px' }}>{icon}</div>
      <h3 style={{ marginBottom: '10px', color: '#666' }}>{title}</h3>
      <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{value}</p>
    </div>
  )
}
