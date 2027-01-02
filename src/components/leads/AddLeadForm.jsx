import { useState } from 'react'
import { X, Save, User, Mail, Phone, Calendar, CreditCard, Building2, Briefcase, DollarSign } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { LEAD_SOURCES } from '../../data/mockData'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function AddLeadForm({ onClose }) {
  const { addLead } = useCRM()
  const { addToast } = useToastContext()

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    role: '',
    email: '',
    phone: '',
    nationalId: '',
    birthdate: '',
    source: 'Inbound',
    dealValue: '15000',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'El nombre es obligatorio'
    if (!formData.lastName.trim()) newErrors.lastName = 'El apellido es obligatorio'
    if (!formData.company.trim()) newErrors.company = 'La empresa es obligatoria'

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio'
    } else if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = 'Formato de email inválido'
    }

    if (!formData.phone.trim()) newErrors.phone = 'El teléfono es obligatorio'
    if (!formData.nationalId.trim()) newErrors.nationalId = 'El ID nacional es obligatorio'
    if (!formData.birthdate) newErrors.birthdate = 'La fecha de nacimiento es obligatoria'

    const numericDeal = Number(formData.dealValue)
    if (Number.isNaN(numericDeal) || numericDeal < 0) {
      newErrors.dealValue = 'Ingresa un monto válido en USD'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      const newLead = addLead({
        ...formData,
        dealValue: Number(formData.dealValue) || 0,
      })
      addToast(`Lead ${newLead.firstName} ${newLead.lastName} agregado al pipeline.`, 'success')
      onClose()
    } else {
      addToast('Revisa los campos marcados en el formulario.', 'error')
    }
  }

  const inputClass = (hasError) =>
    `w-full pl-9 pr-3 py-2 text-sm bg-paper-card dark:bg-obsidian border ${
      hasError
        ? 'border-signal-rose dark:border-signal-roseDark'
        : 'border-paper-border dark:border-obsidian-border'
    } rounded-md text-ink dark:text-ink-light placeholder-ink-muted/60 dark:placeholder-ink-lightMuted/60 focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:border-vermilion-dark transition-colors`

  return (
    <div
      className="fixed inset-0 bg-obsidian/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-paper-border dark:border-obsidian-border bg-paper-surface/60 dark:bg-obsidian-surface/60">
          <div>
            <h2 id="modal-title" className="font-serif text-2xl text-ink dark:text-ink-light leading-tight">
              Registrar nuevo lead
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
              Ingresa los datos del contacto para incorporarlo al flujo de calificación.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-paper-border/60 dark:text-ink-lightMuted dark:hover:text-ink-light dark:hover:bg-obsidian-border transition-colors"
            aria-label="Cerrar formulario"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Nombre *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClass(errors.firstName)}
                  placeholder="Elena"
                />
              </div>
              {errors.firstName && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.firstName}</p>}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Apellido *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClass(errors.lastName)}
                  placeholder="Morales"
                />
              </div>
              {errors.lastName && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Empresa *
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className={inputClass(errors.company)}
                  placeholder="Mercado Pago Ops"
                />
              </div>
              {errors.company && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.company}</p>}
            </div>

            <div>
              <label htmlFor="role" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Cargo
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={inputClass(false)}
                  placeholder="Directora Financiera"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass(errors.email)}
                  placeholder="elena.morales@empresa.co"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Teléfono *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass(errors.phone)}
                  placeholder="+57 312 456-7890"
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nationalId" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                ID nacional *
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="text"
                  id="nationalId"
                  name="nationalId"
                  value={formData.nationalId}
                  onChange={handleChange}
                  className={inputClass(errors.nationalId)}
                  placeholder="ID-L007"
                />
              </div>
              {errors.nationalId && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.nationalId}</p>}
            </div>

            <div>
              <label htmlFor="birthdate" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Fecha de nacimiento *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="date"
                  id="birthdate"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleChange}
                  className={inputClass(errors.birthdate)}
                />
              </div>
              {errors.birthdate && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.birthdate}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="source" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Canal de origen
              </label>
              <select
                id="source"
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-paper-card dark:bg-obsidian border border-paper-border dark:border-obsidian-border rounded-md text-ink dark:text-ink-light focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:border-vermilion-dark transition-colors"
              >
                {LEAD_SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dealValue" className="block text-xs font-medium text-ink dark:text-ink-light mb-1">
                Valor estimado (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted dark:text-ink-lightMuted" />
                <input
                  type="number"
                  min="0"
                  step="500"
                  id="dealValue"
                  name="dealValue"
                  value={formData.dealValue}
                  onChange={handleChange}
                  className={`${inputClass(errors.dealValue)} font-mono`}
                  placeholder="25000"
                />
              </div>
              {errors.dealValue && <p className="mt-1 text-xs text-signal-rose dark:text-signal-roseDark">{errors.dealValue}</p>}
            </div>
          </div>

          <div className="flex gap-3 pt-3 border-t border-paper-border dark:border-obsidian-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium rounded-md border border-paper-border dark:border-obsidian-border bg-paper-surface dark:bg-obsidian-surface text-ink dark:text-ink-light hover:bg-paper-border/60 dark:hover:bg-obsidian-border transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-medium rounded-md bg-vermilion hover:bg-vermilion-hover dark:bg-vermilion-dark dark:hover:bg-vermilion-darkHover text-white dark:text-obsidian transition-colors inline-flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Guardar lead
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddLeadForm
