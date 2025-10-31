# 🔄 Fluxo do Usuário

## Jornada Completa do Teste

```
┌─────────────────────────────────────────────────────────────────┐
│                      INÍCIO DA JORNADA                          │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TELA 1: BEM-VINDO                                              │
│  ═══════════════════════                                        │
│                                                                 │
│  [Ícone Médico Animado - Pulsando]                             │
│                                                                 │
│  "Avalie Suas Habilidades"                                      │
│  Descubra seu nível de competência...                           │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                     │
│  │ Rapport  │  │Persuasão │  │Objeções  │                     │
│  └──────────┘  └──────────┘  └──────────┘                     │
│                                                                 │
│  Como Funciona:                                                 │
│  ① 24 Questões  ② Escala 1-5  ③ Resultado                    │
│                                                                 │
│  Níveis: [FRACO] [MÉDIO] [HIGH LEVEL]                          │
│                                                                 │
│          [🚀 Iniciar Avaliação]                                │
│          ⏱️ Tempo: 10-15 minutos                               │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                   [Clique no botão]
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TELA 2: CADASTRO                                               │
│  ════════════════════                                           │
│                                                                 │
│  [Ícone de Usuário Grande]                                      │
│                                                                 │
│  "Seus Dados"                                                   │
│  Para iniciar o teste, precisamos de algumas informações        │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ 👤 Nome Completo *                              │           │
│  │ [_____________________________________]          │           │
│  │ Como você gostaria de ser chamado(a)?           │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ ✉️ E-mail *                                     │           │
│  │ [_____________________________________]          │           │
│  │ Enviaremos seus resultados para este e-mail     │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ 📱 WhatsApp *                                   │           │
│  │ [(00) 00000-0000]  ← Máscara automática         │           │
│  │ Formato: (XX) XXXXX-XXXX                        │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ ☑️ Concordo em compartilhar meus dados *        │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  [← Voltar]        [✓ Continuar para o Teste]                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                [Validação dos campos]
                              ↓
              [Dados salvos no localStorage]
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TELA 3: QUESTIONÁRIO                                           │
│  ══════════════════════                                         │
│                                                                 │
│  ▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░  33% Completo                          │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ 🤝 RAPPORT                                      │           │
│  │ Conexão e Empatia com o Paciente               │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  1. Capacidade de estabelecer contato visual...                │
│     ○ 1 - Ruim/Nada                                            │
│     ○ 2 - Regular/Básico                                       │
│     ◉ 3 - Bom/Intermediário  ← Selecionado                     │
│     ○ 4 - Muito Bom/Avançado                                   │
│     ○ 5 - Excelente/Domínio                                    │
│                                                                 │
│  [... 23 questões restantes ...]                               │
│                                                                 │
│         [🧮 Calcular Resultado]                                │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                [Todas as questões respondidas]
                              ↓
                    [Cálculo automático]
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TELA 4: RESULTADOS                                             │
│  ═══════════════════                                            │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐           │
│  │ 👤 Dr. João Silva                               │           │
│  │    joao.silva@email.com                         │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  📊 Seu Resultado                                               │
│                                                                 │
│  ╔═══════════════════════════════════════╗                     │
│  ║     Pontuação Total: 87 / 120         ║                     │
│  ║                                       ║                     │
│  ║      [🟡 NÍVEL MÉDIO]                 ║                     │
│  ╚═══════════════════════════════════════╝                     │
│                                                                 │
│  Pontuação por Competência:                                     │
│                                                                 │
│  🤝 Rapport:          32/40  ▓▓▓▓▓▓▓▓░░                        │
│  💬 Persuasão:        28/40  ▓▓▓▓▓▓▓░░░                        │
│  🛡️ Objeções:         27/40  ▓▓▓▓▓▓░░░░                        │
│                                                                 │
│  📋 Interpretação do Resultado                                  │
│  ┌─────────────────────────────────────────────────┐           │
│  │ Nível: MÉDIO                                    │           │
│  │ Em Desenvolvimento (57-88 pontos)               │           │
│  │                                                 │           │
│  │ Você demonstra competência intermediária...     │           │
│  │                                                 │           │
│  │ Recomendações:                                  │           │
│  │ • Aprofundar técnicas de persuasão              │           │
│  │ • Praticar manejo de objeções                   │           │
│  │ • Buscar feedback regular                       │           │
│  └─────────────────────────────────────────────────┘           │
│                                                                 │
│  [🔄 Refazer Teste]  [🖨️ Imprimir Resultados]                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                   [Refazer Teste?]
                              ↓
                    ┌─────────────────┐
                    │  Manter dados?  │
                    └─────────────────┘
                    ↙              ↘
              [SIM]                  [NÃO]
                ↓                      ↓
        Volta p/ TELA 2         Limpa tudo
        (dados preenchidos)     Volta p/ TELA 1
```

---

## 📊 Dados Capturados em Cada Etapa

### Tela 1 - Boas-vindas
- **Ação**: Visualização
- **Dados**: Nenhum
- **Storage**: Nenhum

### Tela 2 - Cadastro
- **Ação**: Preenchimento de formulário
- **Dados Coletados**:
  - `userData.name` (string)
  - `userData.email` (string)
  - `userData.phone` (string)
  - `privacyConsent` (boolean)
- **Storage**: `localStorage.testUserData`
- **Validações**:
  - Nome: mínimo 3 caracteres
  - E-mail: formato válido (regex)
  - Telefone: 10 ou 11 dígitos
  - Consentimento: obrigatório

### Tela 3 - Questionário
- **Ação**: Resposta às questões
- **Dados Coletados**:
  - `q1` a `q24` (valores 1-5)
- **Storage**: Temporário (não salvo)
- **Validações**:
  - Todas as 24 questões obrigatórias
  - Valores entre 1 e 5

### Tela 4 - Resultados
- **Ação**: Visualização de análise
- **Dados Exibidos**:
  - Nome e e-mail do usuário
  - Pontuação total (24-120)
  - Pontuação por competência (8-40 cada)
  - Nível (Fraco/Médio/High Level)
  - Análise detalhada
  - Recomendações personalizadas
- **Storage**: Nenhum adicional
- **Ações Disponíveis**:
  - Imprimir resultados
  - Refazer teste (com/sem dados)

---

## 🔒 Privacidade e LGPD

### Conformidade
✅ **Consentimento explícito**: Checkbox obrigatório  
✅ **Transparência**: Explicação do uso dos dados  
✅ **Controle do usuário**: Pode limpar dados a qualquer momento  
✅ **Armazenamento local**: Dados não saem do navegador  
✅ **Sem cookies**: Apenas localStorage  
✅ **Sem tracking**: Nenhuma ferramenta de analytics  

### Dados Sensíveis
❌ Não coletamos: CPF, RG, dados médicos, senhas  
✅ Coletamos apenas: Nome, e-mail, telefone de contato  

### Direitos do Usuário
- **Acessar**: Dados visíveis nos resultados
- **Retificar**: Pode refazer cadastro
- **Apagar**: Opção ao refazer teste
- **Portabilidade**: Pode copiar/imprimir resultados

---

## ⏱️ Tempo Estimado por Etapa

| Etapa | Tempo Médio | Ação |
|-------|-------------|------|
| Tela 1 - Boas-vindas | 1-2 min | Leitura |
| Tela 2 - Cadastro | 1-2 min | Preenchimento |
| Tela 3 - Questionário | 8-12 min | 24 questões |
| Tela 4 - Resultados | 3-5 min | Análise |
| **TOTAL** | **13-21 min** | - |

---

## 📱 Responsividade

Todas as telas são otimizadas para:

- 📱 **Mobile** (375px+): Layout vertical, campos grandes
- 💻 **Tablet** (768px+): Layout adaptado
- 🖥️ **Desktop** (1024px+): Layout completo

---

**Fluxo validado**: ✅  
**Sem quebras**: ✅  
**UX otimizada**: ✅