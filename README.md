# Teste de Avaliação de Habilidades em Atendimento Clínico

## 📋 Descrição do Projeto

Aplicação web interativa desenvolvida para avaliar as habilidades essenciais de médicos e profissionais de saúde em atendimento clínico, focando em três competências fundamentais: **Rapport**, **Persuasão** e **Quebra de Objeções**.

## 🎯 Objetivos

- Avaliar de forma objetiva e quantitativa as habilidades de comunicação médico-paciente
- Fornecer feedback detalhado sobre pontos fortes e áreas de desenvolvimento
- Classificar profissionais em níveis de competência (Fraco, Médio, High Level)
- Oferecer recomendações personalizadas de desenvolvimento profissional

## ✨ Funcionalidades Implementadas

### ✅ Interface Completa
- **Página de Boas-vindas**: Design moderno com apresentação das competências
- **Formulário de Cadastro**: Coleta de dados do usuário (Nome, E-mail, WhatsApp)
- **Formulário de Teste**: 24 questões organizadas por competência
- **Página de Resultados**: Dashboard completo com análise detalhada e identificação do usuário

### ✅ Sistema de Avaliação
- **24 Questões** divididas em 3 categorias (8 questões cada):
  - 🤝 **Rapport** (Questões 1-8): Conexão, empatia, escuta ativa
  - 💬 **Persuasão** (Questões 9-16): Comunicação de benefícios, motivação
  - 🛡️ **Quebra de Objeções** (Questões 17-24): Manejo de resistências

### ✅ Escala de Pontuação
- **Escala Likert de 1 a 5 pontos**:
  - 1 - Ruim/Nada
  - 2 - Regular/Básico
  - 3 - Bom/Intermediário
  - 4 - Muito Bom/Avançado
  - 5 - Excelente/Domínio Completo

### ✅ Sistema de Classificação
- **Pontuação Total**: 0-120 pontos
  - **24-56 pontos**: Nível FRACO (Desenvolvimento Necessário)
  - **57-88 pontos**: Nível MÉDIO (Em Desenvolvimento)
  - **89-120 pontos**: Nível HIGH LEVEL (Excelência em Atendimento)

### ✅ Recursos Interativos
- 👤 **Cadastro de usuário** com validação de campos
- 📱 **Máscara automática** para formatação de telefone
- 💾 **Salvamento de dados** em localStorage
- ✨ Barra de progresso em tempo real
- 📊 Gráficos visuais de pontuação por competência
- 📈 Análise detalhada com recomendações personalizadas
- 📧 **Envio de e-mail** automático com resultados completos
- 📨 **Relatório por e-mail** formatado e profissional
- 🖨️ Função de impressão de resultados com identificação do usuário
- 🔄 Opção de refazer o teste (mantendo ou limpando dados)
- ⚠️ Proteção contra perda de dados (aviso ao sair)

### ✅ Design Responsivo
- 📱 Totalmente adaptável para mobile, tablet e desktop
- 🎨 Interface moderna com gradientes e animações suaves
- ♿ Acessível e intuitiva
- 🖨️ Otimizado para impressão

## 🚀 Como Usar

### Acessar a Aplicação
1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Ou acesse através do link de deploy (após publicação)

### Realizar o Teste
1. **Ler as Instruções**: Revise as orientações na página inicial
2. **Clicar em "Iniciar Avaliação"**: Comece o processo
3. **Preencher Cadastro**: Informe nome, e-mail e WhatsApp
4. **Aceitar Termos**: Concorde com o compartilhamento de dados
5. **Responder as Questões**: Selecione o nível que melhor descreve sua habilidade atual (24 questões)
6. **Acompanhar o Progresso**: Veja o percentual de conclusão na barra superior
7. **Calcular Resultado**: Clique no botão ao final para obter sua pontuação
8. **Visualizar Análise**: Veja sua classificação personalizada e recomendações detalhadas

### Interpretar os Resultados
- **Pontuação Total**: Indica seu nível geral de competência
- **Pontuação por Competência**: Mostra seus pontos fortes e áreas de melhoria
- **Badge de Nível**: Classificação visual (Fraco/Médio/High Level)
- **Análise Detalhada**: Feedback específico para cada competência
- **Recomendações**: Sugestões práticas de desenvolvimento

## 📁 Estrutura do Projeto

```
teste-habilidades-clinicas/
│
├── index.html              # Página principal da aplicação
├── css/
│   └── style.css          # Estilos e design responsivo
├── js/
│   └── script.js          # Lógica de cálculo e interatividade
└── README.md              # Documentação do projeto
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Design moderno com Flexbox e Grid
- **JavaScript (Vanilla)**: Lógica de negócio e interatividade
- **Google Fonts (Inter)**: Tipografia profissional
- **Font Awesome**: Ícones vetoriais
- **Responsive Design**: Mobile-first approach

## 📊 Sistema de Pontuação Detalhado

### Cálculo de Pontos
- **Por Questão**: 1-5 pontos
- **Por Competência**: 8-40 pontos (8 questões × 5 pontos)
- **Total Geral**: 24-120 pontos (24 questões × 5 pontos)

### Faixas de Classificação

#### 🔴 Nível FRACO (24-56 pontos)
- Habilidades em estágio inicial
- Necessidade de treinamento intensivo
- Foco em fundamentos de comunicação

#### 🟡 Nível MÉDIO (57-88 pontos)
- Competência intermediária estabelecida
- Base sólida com espaço para crescimento
- Refinamento de técnicas específicas

#### 🟢 Nível HIGH LEVEL (89-120 pontos)
- Domínio avançado das competências
- Excelência em atendimento clínico
- Potencial para mentoria e liderança

## 🎨 Características do Design

### Paleta de Cores
- **Primária**: Azul (#2563eb) - Confiança e profissionalismo
- **Gradiente**: Roxo/Violeta - Sofisticação
- **Sucesso**: Verde (#10b981) - Alto desempenho
- **Alerta**: Laranja (#f59e0b) - Médio desempenho
- **Perigo**: Vermelho (#ef4444) - Baixo desempenho

### Experiência do Usuário
- ✨ Animações suaves e transições fluidas
- 🎯 Feedback visual instantâneo
- 📱 Interface touch-friendly
- 🔄 Estados hover informativos
- ✅ Validação de formulário em tempo real

## 🔄 Funcionalidades Futuras (Recomendações)

### Não Implementadas (Sugestões de Melhoria)
- 💾 Sistema de salvamento de resultados (requer backend)
- 📧 Envio de resultados por e-mail (requer API de e-mail)
- 📊 Dashboard de histórico de testes (requer banco de dados)
- 👥 Comparação com média de outros profissionais (requer dados agregados)
- 🎓 Módulos de treinamento integrados (requer plataforma LMS)
- 🏆 Sistema de certificação (requer autenticação)

### Melhorias Implementáveis (Sem Backend)
- 📥 Exportação de resultados em PDF
- 📱 Modo offline com Service Workers
- 🌐 Suporte multilíngue
- 🎯 Personalização de questões por especialidade médica
- 📈 Gráficos mais avançados com Chart.js ou ECharts

## 💡 Recomendações de Uso

### Para Profissionais de Saúde
- Realizar avaliação periódica (trimestral/semestral)
- Usar resultados para plano de desenvolvimento individual
- Compartilhar com mentores ou supervisores
- Focar em competência com menor pontuação

### Para Instituições de Ensino
- Integrar em programas de residência médica
- Usar como ferramenta diagnóstica pré e pós-treinamento
- Comparar evolução de grupos de profissionais
- Identificar necessidades de capacitação

### Para Gestores de Saúde
- Avaliar competências de comunicação da equipe
- Identificar necessidades de treinamento específicas
- Monitorar desenvolvimento profissional contínuo
- Estabelecer padrões de excelência em atendimento

## 📝 Notas Técnicas

### Validação de Dados
- Todas as 24 questões devem ser respondidas
- Sistema previne envio incompleto
- Proteção contra perda de dados ao navegar

### Performance
- Carregamento rápido (sem dependências pesadas)
- CSS e JS otimizados
- Fontes e ícones via CDN confiável

### Compatibilidade
- ✅ Chrome/Edge (90+)
- ✅ Firefox (85+)
- ✅ Safari (14+)
- ✅ Navegadores mobile modernos

## 📄 Licença e Uso

Este projeto foi desenvolvido como ferramenta educacional e de desenvolvimento profissional. O uso é livre para fins educacionais e de treinamento em instituições de saúde.

## 🤝 Contribuições

Para melhorias ou sugestões:
1. Identifique áreas de melhoria
2. Proponha novas questões ou competências
3. Sugira melhorias na interface
4. Reporte bugs ou problemas de usabilidade

## 📞 Suporte e Contato

### Para Licenciamento e Uso Comercial
Entre em contato com Roque Luz:
- 🌐 [roqueluz.com.br](https://roqueluz.com.br)
- 📧 roque@roqueluz.com.br
- 📱 WhatsApp: +55 27 99316-9432
- 📷 Instagram: [@roqueluzoficial](https://instagram.com/roqueluzoficial)

### Para Dúvidas Técnicas
Consulte a documentação completa do projeto ou entre em contato através dos canais oficiais.

---

---

## 👨‍💼 Desenvolvido por

**Roque Luz**  
Business Consulting

🌐 Website: [roqueluz.com.br](https://roqueluz.com.br)  
📱 Instagram: [@roqueluzoficial](https://instagram.com/roqueluzoficial)  
📧 E-mail: roque@roqueluz.com.br  
📞 WhatsApp: +55 27 99316-9432

### 🏢 Empresas
- **RQZ** - Academia de Vendas & Gestão
- **MED Power Skills**
- **Clube 360**

---

## 📄 Direitos Autorais

© 2025 Roque Luz Business Consulting. Todos os direitos reservados.

⚠️ **AVISO LEGAL**: Este projeto é protegido por direitos autorais. Cópias, distribuição ou uso não autorizado são estritamente proibidos. Para licenciamento ou uso comercial, entre em contato através dos canais oficiais.

**Versão**: 1.3.0  
**Última Atualização**: 2025-10-31  
**Status**: ✅ Funcional e Pronto para Uso

## 📧 Envio de E-mail

A aplicação agora envia automaticamente os resultados do teste para o e-mail do usuário!

### Como Funciona
1. Usuário completa o teste e vê seus resultados
2. Clica no botão **"Enviar Resultados por E-mail"**
3. Recebe relatório completo com:
   - Pontuação total e por competência
   - Nível alcançado
   - Data do teste
   - Dados de contato

### Configuração Necessária
Para ativar o envio de e-mails, siga o guia completo em: **[CONFIGURAR-EMAIL.md](CONFIGURAR-EMAIL.md)**

### Serviço Utilizado
- **EmailJS** (gratuito até 200 e-mails/mês)
- Método alternativo via `mailto` como fallback
- Total conformidade com LGPD

## 📊 Dados Coletados

A aplicação coleta e armazena localmente (localStorage) as seguintes informações:

- **Nome Completo**: Identificação do profissional
- **E-mail**: Para envio de resultados e comunicações
- **WhatsApp**: Contato direto via mensagem
- **Consentimento**: Aceite explícito para uso dos dados

### Privacidade e Segurança
- ✅ Dados salvos apenas no navegador do usuário (localStorage)
- ✅ Não há envio automático para servidores externos
- ✅ Consentimento obrigatório antes do teste
- ✅ Usuário pode limpar dados ao refazer o teste

## 🎨 Atualizações

### v1.3.0 (Atual)
- 📧 **Envio de e-mail** automático com resultados
- ✉️ **Integração EmailJS** para envio profissional
- 📨 **Relatório completo** enviado para o e-mail do usuário
- 🔄 **Método fallback** via mailto se serviço falhar
- 📊 **Conteúdo formatado** com todas as pontuações
- ✅ **Status visual** do envio (sucesso/erro/carregando)
- 🎨 **Seção destacada** em verde para envio de e-mail

### v1.2.0
- 👤 **Formulário de Cadastro** obrigatório antes do teste
- 📝 **Coleta de dados**: Nome, E-mail e WhatsApp
- 💾 **Salvamento local** dos dados do usuário
- ✅ **Validação completa** de e-mail e telefone
- 📱 **Máscara automática** para telefone (XX) XXXXX-XXXX
- 🔒 **Consentimento de privacidade** obrigatório
- 👥 **Identificação nos resultados** com nome e e-mail
- 🔄 **Opção de manter dados** ao refazer teste

### v1.1.0
- ✨ **Novo design hero section** com ícone animado e gradiente
- 📊 **Cards de features** apresentando as 3 competências
- 📋 **Seção "Como Funciona"** com passos numerados
- 🏆 **Preview dos níveis** de classificação
- 🎯 **CTA section** aprimorada com botão animado
- 📱 **Responsividade melhorada** para todos os dispositivos
- 🚀 **Código otimizado** para funcionamento após publicação