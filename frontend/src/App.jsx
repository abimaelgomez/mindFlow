import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Sun, Moon, Send, Trash2, Zap, AlertCircle } from 'lucide-react'

import { useChat, fetchModels } from './hooks/useChat'
import Message from './components/Message'
import ModelSelector from './components/ModelSelector'

function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-up">
      <div className="w-8 h-8 rounded-lg bg-[var(--clr-card-alt)] flex items-center justify-center">
        <Zap size={14} className="text-[var(--clr-green)]" />
      </div>
      <div className="bg-[var(--clr-card)] border border-[var(--clr-border)] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[var(--clr-muted)]"
            style={{ animation: `pulse_dot 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const [models, setModels] = useState(['llama3.2'])
  const [selectedModel, setSelectedModel] = useState('llama3.2')
  const [input, setInput] = useState('')

  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  const { messages, isStreaming, error, sendMessage, clearChat } = useChat()

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  useEffect(() => {
    fetchModels().then(list => {
      setModels(list)
      setSelectedModel(list[0])
    })
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isStreaming])

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }, [input])

  const handleSend = useCallback(() => {
    if (!input.trim() || isStreaming) return
    sendMessage(input.trim(), selectedModel)
    setInput('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }, [input, isStreaming, sendMessage, selectedModel])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-screen bg-[var(--clr-bg)] transition-colors duration-300">

      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--clr-border)] bg-[var(--clr-card)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[var(--clr-green)] flex items-center justify-center">
            <Zap size={16} className="text-[var(--clr-bg)]" />
          </div>
          <div>
            <h1 className="font-display text-base font-bold text-[var(--clr-text)] leading-none tracking-tight">
              MindFlow
            </h1>
            <p className="text-[10px] text-[var(--clr-muted)] mt-0.5 font-mono">
              local · privado · rápido
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ModelSelector
            models={models}
            selected={selectedModel}
            onChange={setSelectedModel}
          />

          {messages.length > 0 && (
            <button
              onClick={clearChat}
              title="Limpar conversa"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--clr-muted)] hover:text-red-400 hover:bg-red-400/10 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          )}

          <button
            onClick={() => setIsDark(v => !v)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--clr-card-alt)] text-[var(--clr-muted)] hover:text-[var(--clr-text)] transition-colors"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
        <div className="max-w-3xl mx-auto space-y-4">

          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 gap-4 opacity-40">
              <div className="w-16 h-16 rounded-2xl bg-[var(--clr-card-alt)] flex items-center justify-center">
                <Zap size={28} className="text-[var(--clr-green)]" />
              </div>
              <div className="text-center">
                <p className="font-display text-lg font-semibold text-[var(--clr-text)]">
                  Olá! Como posso ajudar?
                </p>
                <p className="text-sm text-[var(--clr-muted)] mt-1 font-mono">
                  Enter para enviar · Shift+Enter para nova linha
                </p>
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <Message
              key={i}
              role={msg.role}
              content={msg.content}
              isStreaming={isStreaming && i === messages.length - 1 && msg.role === 'assistant'}
            />
          ))}

          {isStreaming && messages.at(-1)?.content === '' && <TypingIndicator />}

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
              <AlertCircle size={15} />
              <span className="font-mono">{error}</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <footer className="px-4 md:px-8 py-4 border-t border-[var(--clr-border)] bg-[var(--clr-card)]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-3 bg-[var(--clr-card-alt)] rounded-2xl px-4 py-3 border border-transparent focus-within:border-[var(--clr-green)] transition-colors duration-200">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Digite sua mensagem..."
              rows={1}
              disabled={isStreaming}
              className="flex-1 bg-transparent text-[var(--clr-text)] text-sm font-mono placeholder:text-[var(--clr-muted)] resize-none outline-none leading-relaxed disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--clr-green)] text-[var(--clr-bg)] disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 active:scale-95 transition-all duration-150"
            >
              <Send size={14} />
            </button>
          </div>
          <p className="text-center text-[10px] text-[var(--clr-muted)] mt-2 font-mono opacity-60">
            MindFlow · rodando localmente · suas conversas ficam só no seu PC
          </p>
        </div>
      </footer>

    </div>
  )
}
