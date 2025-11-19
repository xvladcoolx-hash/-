import { useEffect, useState } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { Plus, Play, Pause } from 'lucide-react'

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [accounts, setAccounts] = useState([])
  const [templates, setTemplates] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    account_id: '',
    message_template_id: '',
    target_usernames: '',
    delay_between_messages: 5,
    delay_between_users: 15
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [campaignsRes, accountsRes, templatesRes] = await Promise.all([
        api.get('/api/campaigns'),
        api.get('/api/accounts'),
        api.get('/api/templates')
      ])
      setCampaigns(campaignsRes.data)
      setAccounts(accountsRes.data)
      setTemplates(templatesRes.data)
    } catch (error) {
      toast.error('Ошибка загрузки данных')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const usernames = formData.target_usernames.split('\n').filter(u => u.trim())
      await api.post('/api/campaigns', {
        ...formData,
        account_id: parseInt(formData.account_id),
        message_template_id: parseInt(formData.message_template_id),
        target_usernames: usernames
      })
      toast.success('Кампания создана')
      setShowModal(false)
      setFormData({
        name: '',
        account_id: '',
        message_template_id: '',
        target_usernames: '',
        delay_between_messages: 5,
        delay_between_users: 15
      })
      loadData()
    } catch (error) {
      toast.error('Ошибка создания кампании')
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Рассылки</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Создать рассылку
        </button>
      </div>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={thStyle}>Название</th>
              <th style={thStyle}>Статус</th>
              <th style={thStyle}>Отправлено</th>
              <th style={thStyle}>Ошибок</th>
              <th style={thStyle}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map(campaign => (
              <tr key={campaign.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={tdStyle}>{campaign.name}</td>
                <td style={tdStyle}>
                  <span style={getStatusStyle(campaign.status)}>{campaign.status}</span>
                </td>
                <td style={tdStyle}>{campaign.messages_sent}</td>
                <td style={tdStyle}>{campaign.messages_failed}</td>
                <td style={tdStyle}>
                  <button className="btn btn-primary" style={{ padding: '5px 10px', marginRight: '5px' }}>
                    <Play size={16} />
                  </button>
                  <button className="btn btn-danger" style={{ padding: '5px 10px' }}>
                    <Pause size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2 style={{ marginBottom: '20px' }}>Создать рассылку</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label>Название</label>
              <input
                className="input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Аккаунт</label>
              <select
                className="input"
                value={formData.account_id}
                onChange={(e) => setFormData({ ...formData, account_id: e.target.value })}
                required
              >
                <option value="">Выберите аккаунт</option>
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>{acc.phone}</option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Шаблон</label>
              <select
                className="input"
                value={formData.message_template_id}
                onChange={(e) => setFormData({ ...formData, message_template_id: e.target.value })}
                required
              >
                <option value="">Выберите шаблон</option>
                {templates.map(tpl => (
                  <option key={tpl.id} value={tpl.id}>{tpl.name}</option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Получатели (по одному на строку)</label>
              <textarea
                className="input"
                value={formData.target_usernames}
                onChange={(e) => setFormData({ ...formData, target_usernames: e.target.value })}
                rows={6}
                placeholder="@username1&#10;@username2&#10;@username3"
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
              <div>
                <label>Задержка между сообщениями (сек)</label>
                <input
                  type="number"
                  className="input"
                  value={formData.delay_between_messages}
                  onChange={(e) => setFormData({ ...formData, delay_between_messages: parseInt(e.target.value) })}
                  min="1"
                />
              </div>
              <div>
                <label>Задержка между пользователями (сек)</label>
                <input
                  type="number"
                  className="input"
                  value={formData.delay_between_users}
                  onChange={(e) => setFormData({ ...formData, delay_between_users: parseInt(e.target.value) })}
                  min="1"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Создать
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}

function Modal({ children, onClose }) {
  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div className="card" style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

const thStyle = { padding: '12px', textAlign: 'left' }
const tdStyle = { padding: '12px' }
const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000
}
const modalContentStyle = { width: '700px', maxWidth: '90%' }

function getStatusStyle(status) {
  const colors = {
    draft: '#6c757d',
    scheduled: '#ffc107',
    running: '#0088cc',
    paused: '#fd7e14',
    completed: '#28a745',
    failed: '#dc3545'
  }
  return {
    padding: '4px 8px',
    borderRadius: '4px',
    background: colors[status] || '#6c757d',
    color: 'white',
    fontSize: '12px'
  }
}
