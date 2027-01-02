import Toast from './Toast'

function ToastContainer({ toasts, removeToast }) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 sm:top-4 sm:bottom-auto z-50 flex flex-col gap-2.5"
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

export default ToastContainer
