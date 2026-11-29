import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dismissToast } from '../Redux/uiSlice.js'

function Toast({ toast }) {
  const dispatch = useDispatch()

  useEffect(() => {
    const t = window.setTimeout(() => dispatch(dismissToast(toast.id)), 3200)
    return () => window.clearTimeout(t)
  }, [toast.id, dispatch])

  return (
    <div className={`toast toast-${toast.variant}`} onClick={() => dispatch(dismissToast(toast.id))}>
      {toast.message}
    </div>
  )
}

export default function ToastHost() {
  const toasts = useSelector((state) => state.ui.toasts)

  if (!toasts.length) return null

  return (
    <div className="toast-stack">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  )
}
