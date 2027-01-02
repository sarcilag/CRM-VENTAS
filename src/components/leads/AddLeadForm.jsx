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
    `w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-night-canvas border ${
      hasError
        ? 'border-rose-500 dark:border-rose-400'
        : 'border-slate-200 dark:border-night-borderStrong'
    } rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/25 focus:border-cobalt-600 dark:focus:border-cobalt-400 transition-colors`

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-night-panel border border-slate-200 dark:border-night-borderStrong rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-night-border bg-slate-50/70 dark:bg-night-subtle/40">
          <div>
            <h2 id="modal-title" className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Registrar nuevo lead
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Completa los datos del contacto para incorporarlo al flujo de calificación.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 dark:text-slate-500 dark:hover:text-slate-200 dark:hover:bg-night-subtle transition-colors"
            aria-label="Cerrar formulario"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Nombre *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.firstName && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.firstName}</p>}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Apellido *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.lastName && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Empresa *
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.company && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.company}</p>}
            </div>

            <div>
              <label htmlFor="role" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Cargo
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              <label htmlFor="email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Teléfono *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.phone && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nationalId" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                ID nacional *
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.nationalId && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.nationalId}</p>}
            </div>

            <div>
              <label htmlFor="birthdate" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Fecha de nacimiento *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  id="birthdate"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleChange}
                  className={inputClass(errors.birthdate)}
                />
              </div>
              {errors.birthdate && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.birthdate}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="source" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Canal de origen
              </label>
              <select
                id="source"
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-night-canvas border border-slate-200 dark:border-night-borderStrong rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cobalt-500/25 focus:border-cobalt-600 dark:focus:border-cobalt-400 transition-colors"
              >
                {LEAD_SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dealValue" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Valor estimado (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
              {errors.dealValue && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.dealValue}</p>}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-night-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium rounded-xl border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-subtle text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl bg-cobalt-600 hover:bg-cobalt-700 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 text-white shadow-sm shadow-cobalt-600/20 transition-colors inline-flex items-center justify-center gap-2"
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
