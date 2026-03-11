import { useState, useCallback } from 'react'

const API_URL = 'http://localhost:8000'

export function useChat() {
  const [messages, setMessages] = useState([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(async (text, model) => {
    if (!text.trim() || isStreaming) return

    const userMessage = { role: 'user', content: text }
    const history = [...messages, userMessage]

    setMessages(history)
    setIsStreaming(true)
    setError(null)

    // Adiciona mensagem vazia do assistente que vai sendo preenchida pelo stream
    const reply = { role: 'assistant', content: '' }
    setMessages([...history, reply])

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, model }),
      })

      if (!res.ok) throw new Error(`Erro HTTP ${res.status}`)

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        // SSE chega em linhas — processa cada uma
        const lines = buffer.split('\n')
        buffer = lines.pop() // última linha pode estar incompleta, guarda pro próximo chunk

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue

          const parsed = JSON.parse(line.slice(6))

          if (parsed.error) {
            setError(parsed.error)
            break
          }

          if (parsed.done) break

          if (parsed.content) {
            reply.content += parsed.content
            setMessages(prev => {
              const updated = [...prev]
              updated[updated.length - 1] = { ...reply }
              return updated
            })
          }
        }
      }
    } catch (err) {
      setError(err.message)
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setIsStreaming(false)
    }
  }, [messages, isStreaming])

  const clearChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, isStreaming, error, sendMessage, clearChat }
}

export async function fetchModels() {
  try {
    const res = await fetch(`${API_URL}/models`)
    const data = await res.json()
    return data.models
  } catch {
    return ['llama3.2']
  }
}
