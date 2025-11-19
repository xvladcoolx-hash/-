import { useEffect, useState } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { Plus, Trash2 } from 'lucide-react'

export default function Accounts() {
  const [accounts, setAccounts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    phone: '',
    api_id: '',
    api_hash: ''
  })

  useEffect(() => {
    loadAccounts()
  }, [])

  const loadAccounts = async () => {
    try {
      const { data } = await api.get('/api/accounts')
      setAccounts(data)
    } catch (error) {
      toast.error('Ошибка загрузки аккаунтов')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/accounts', {
        ...formData,
        api_id: parseInt(formData.api_id)
      })
      toast.success('Аккаунт добавлен')
      setShowModal(false)
      setFormData({ phone: '', api_id: '', api_hash: '' })
      loadAccounts()
    } catch (error) {
      toast.error('Ошибка добавления аккаунта')
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Telegram аккаунты</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Добавить аккаунт
        </button>
      </div>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={thStyle}>Телефон</th>
              <th style={thStyle}>Статус</th>
              <th style={thStyle}>Отправлено сегодня</th>
              <th style={thStyle}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map(account => (
              <tr key={account.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={tdStyle}>{account.phone}</td>
                <td style={tdStyle}>
                  <span style={getStatusStyle(account.status)}>{account.status}</span>
                </td>
                <td style={tdStyle}>{account.messages_sent_today}</td>
                <td style={tdStyle}>
                  <button className="btn btn-danger" style={{ padding: '5px 10px' }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2 style={{ marginBottom: '20px' }}>Добавить аккаунт</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label>Телефон</label>
              <input
                className="input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+79991234567"
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>API ID</label>
              <input
                className="input"
                value={formData.api_id}
                onChange={(e) => setFormData({ ...formData, api_id: e.target.value })}
                required
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label>API Hash</label>
              <input
                className="input"
                value={formData.api_hash}
                onChange={(e) => setFormData({ ...formData, api_hash: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Добавить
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
const modalContentStyle = { width: '500px', maxWidth: '90%' }

function getStatusStyle(status) {
  const colors = {
    active: '#28a745',
    flood_wait: '#ffc107',
    peer_flood: '#dc3545',
    banned: '#6c757d'
  }
  return {
    padding: '4px 8px',
    borderRadius: '4px',
    background: colors[status] || '#6c757d',
    color: 'white',
    fontSize: '12px'
  }
}
