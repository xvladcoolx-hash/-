import { useEffect, useState } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { Plus, Edit, Trash2 } from 'lucide-react'

export default function Templates() {
  const [templates, setTemplates] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    content: '',
    variables: ''
  })

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = async () => {
    try {
      const { data } = await api.get('/api/templates')
      setTemplates(data)
    } catch (error) {
      toast.error('Ошибка загрузки шаблонов')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/templates', formData)
      toast.success('Шаблон создан')
      setShowModal(false)
      setFormData({ name: '', content: '', variables: '' })
      loadTemplates()
    } catch (error) {
      toast.error('Ошибка создания шаблона')
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Шаблоны сообщений</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Создать шаблон
        </button>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {templates.map(template => (
          <div key={template.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h3>{template.name}</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn btn-primary" style={{ padding: '5px 10px' }}>
                  <Edit size={16} />
                </button>
                <button className="btn btn-danger" style={{ padding: '5px 10px' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p style={{ color: '#666', whiteSpace: 'pre-wrap' }}>{template.content}</p>
            {template.variables && (
              <p style={{ marginTop: '10px', fontSize: '12px', color: '#999' }}>
                Переменные: {template.variables}
              </p>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2 style={{ marginBottom: '20px' }}>Создать шаблон</h2>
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
              <label>Текст сообщения</label>
              <textarea
                className="input"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={6}
                required
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label>Переменные (через запятую)</label>
              <input
                className="input"
                value={formData.variables}
                onChange={(e) => setFormData({ ...formData, variables: e.target.value })}
                placeholder="username, name, id"
              />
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
const modalContentStyle = { width: '600px', maxWidth: '90%' }
