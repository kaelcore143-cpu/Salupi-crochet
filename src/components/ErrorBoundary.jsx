import { Component } from 'react'
import ErrorState from './ErrorState'

// Estado de "algo falla": captura errores de render y muestra una UI amable.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary capturó un error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-4 py-16">
          <ErrorState
            title="Algo salió mal"
            message="Ocurrió un error inesperado. Intenta recargar la página."
            onRetry={() => {
              this.setState({ hasError: false, error: null })
              window.location.reload()
            }}
          />
        </div>
      )
    }
    return this.props.children
  }
}
