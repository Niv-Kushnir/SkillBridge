import { useEffect, useState } from 'react'
import { getHealth } from './api.ts'

type ConnectionStatus = 'loading' | 'connected' | 'disconnected'

function BackendStatus() {
  const [status, setStatus] = useState<ConnectionStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    async function checkHealth() {
      try {
        await getHealth()

        setStatus('connected')
      } catch (error) {
        console.error(error)
        setStatus('disconnected')
      }
    }

    checkHealth()
  }, [attempt])

  function handleRetry() {
    setStatus('loading')
    setAttempt(attempt + 1)
  }

  return (
    <div className="mt-6 text-sm" role="status">
      {status === 'loading' && <p className="text-gray-500">Connecting...</p>}
      {status === 'connected' && (
        <p className="text-green-600">Backend connected</p>
      )}
      {status === 'disconnected' && (
        <>
          <p className="text-red-600">Backend disconnected</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-2 cursor-pointer rounded border border-gray-300 px-3 py-1"
          >
            Retry
          </button>
        </>
      )}
    </div>
  )
}

export default BackendStatus
