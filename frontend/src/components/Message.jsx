import React from 'react'
import { Bot, User } from 'lucide-react'

// Converte markdown básico para HTML — suficiente pra maioria das respostas do modelo
function parseMarkdown(text) {
  return text
    .replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, _lang, code) =>
      `<pre><code>${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`
    )
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>')
}

export default function Message({ role, content, isStreaming }) {
  const isUser = role === 'user'

  return (
    <div className={`flex gap-3 animate-fade-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>

      <div className={`
        flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
        ${isUser ? 'bg-[var(--clr-green)] text-[var(--clr-bg)]' : 'bg-[var(--clr-card-alt)] text-[var(--clr-muted)]'}
      `}>
        {isUser ? <User size={15} /> : <Bot size={15} />}
      </div>

      <div className={`
        max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed
        ${isUser
          ? 'bg-[var(--clr-green)] text-[var(--clr-bg)] rounded-tr-sm'
          : 'bg-[var(--clr-card)] border border-[var(--clr-border)] text-[var(--clr-text)] rounded-tl-sm'
        }
      `}>
        {isUser
          ? <p className="whitespace-pre-wrap m-0">{content}</p>
          : <div className="prose-msg" dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }} />
        }

        {isStreaming && !isUser && (
          <span className="inline-block w-2 h-4 ml-1 bg-[var(--clr-green)] animate-blink rounded-sm" />
        )}
      </div>

    </div>
  )
}
