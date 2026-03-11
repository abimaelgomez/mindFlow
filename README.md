# 🧠 MindFlow — Chatbot Local com IA

> Converse com modelos de IA diretamente no seu computador. Sem nuvem. Sem rastreamento. 100% privado.

Chatbot privado e local usando **Ollama + FastAPI + React + Tailwind CSS**.  
Suas conversas nunca saem do seu computador.

---

## 📷 Interface

![MindFlow UI](frontend/projeto.gif)

---

## 📖 Sobre o Projeto

O **MindFlow** é um chatbot local de inteligência artificial que roda completamente no seu computador, sem enviar nenhum dado para servidores externos.

Ele conecta uma interface React moderna a modelos LLM locais via Ollama, com um backend FastAPI servindo como caminho intermediário. Ideal para quem quer explorar IA com privacidade total.

---

## 🏗️ Arquitetura

```
Frontend (React + Tailwind)
         ↓
  Backend (FastAPI)
         ↓
    Ollama API
         ↓
  Modelo LLM local
```

---

## 📁 Estrutura de Pastas

```
mindFlow/
├── backend/
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Message.jsx
    │   │   └── ModelSelector.jsx
    │   ├── hooks/
    │   │   └── useChat.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── projeto.gif
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

---

## ✅ Pré-requisitos

Instale as ferramentas abaixo antes de começar:

| Ferramenta | Download | Como verificar |
|-----------|----------|----------------|
| Python 3.12+ | https://python.org/downloads | `python --version` |
| Node.js 20+ | https://nodejs.org | `node --version` |
| Ollama | https://ollama.com/download | `ollama --version` |

> ⚠️ Durante a instalação do Python no Windows, marque a opção **"Add Python to PATH"**

---

## ⚡ Quick Start

```bash
git clone https://github.com/seuusuario/mindflow.git
cd mindflow
```

Em seguida, siga o passo a passo abaixo.

---

## 🚀 Passo a Passo para Rodar

Você vai precisar de **3 terminais abertos ao mesmo tempo**.

---

### 🖥️ Terminal 1 — Iniciar o Ollama

```bash
ollama serve
```

Na primeira vez, baixe o modelo de IA:
```bash
ollama pull llama3.2
```

> ✅ Pronto quando aparecer: `Listening on 127.0.0.1:11434`  
> Deixe esse terminal aberto.

---

### 🐍 Terminal 2 — Iniciar o Backend (Python)

```bash
cd mindFlow/backend
```

Crie e ative o ambiente virtual:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate
```

> ✅ Você saberá que funcionou quando aparecer `(venv)` no início da linha

Instale as dependências:
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Inicie o servidor:
```bash
python -m uvicorn main:app --reload --port 8000
```

> ✅ Pronto quando aparecer: `Uvicorn running on http://127.0.0.1:8000`  
> Deixe esse terminal aberto.

---

### ⚛️ Terminal 3 — Iniciar o Frontend (React)

```bash
cd mindFlow/frontend
```

Instale os pacotes:
```bash
npm install
```

Inicie o app:
```bash
npm run dev
```

> ✅ Pronto quando aparecer: `Local: http://localhost:5173/`  
> Deixe esse terminal aberto.

---

### 🌐 Abrir no Navegador

```
http://localhost:5173
```

**O MindFlow estará funcionando!** 🎉

---

## 📌 Resumo — os 3 terminais

| Terminal | Pasta | Comando |
|----------|-------|---------|
| 1 — Ollama | qualquer | `ollama serve` |
| 2 — Backend | `backend/` | `python -m uvicorn main:app --reload --port 8000` |
| 3 — Frontend | `frontend/` | `npm run dev` |

> ⚠️ Todos os 3 precisam estar rodando ao mesmo tempo para o chatbot funcionar.

---

## ✨ Funcionalidades

- 💬 Streaming de resposta em tempo real
- 🧠 Histórico de conversa mantido na sessão
- 🔄 Seleção de modelo Ollama no header
- 🌙 Dark / Light mode
- 🗑️ Botão para limpar o histórico
- ⌨️ **Enter** envia · **Shift+Enter** quebra linha
- 🔒 100% local — nenhum dado sai do seu PC

---

## 🤖 Modelos Recomendados

```bash
ollama pull llama3.2        # rápido e leve
ollama pull mistral         # ótimo equilíbrio
ollama pull deepseek-r1     # raciocínio avançado
```

Para listar os modelos instalados:
```bash
ollama list
```

---

## 🔧 Problemas Comuns

**`'python' não é reconhecido`**  
→ Reinstale o Python marcando **"Add Python to PATH"**

**`'npm' não é reconhecido`**  
→ Reinstale o Node.js em https://nodejs.org

**`'uvicorn' não é reconhecido`**  
→ Você esqueceu de ativar o venv. Rode: `venv\Scripts\activate`

**`Could not open requirements file`**  
→ Você está na pasta errada. Navegue até `mindFlow/backend`

**Erro de CORS / sem resposta no chat**  
→ Verifique se os 3 terminais estão rodando simultaneamente

**Modelo não aparece no dropdown**  
→ Rode `ollama pull llama3.2` e reinicie o backend

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para abrir uma _issue_ ou enviar um _pull request_.

1. Faça um fork do projeto
2. Crie sua branch: `git checkout -b feature/minha-feature`
3. Commit suas mudanças: `git commit -m 'feat: minha nova feature'`
4. Push para a branch: `git push origin feature/minha-feature`
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
