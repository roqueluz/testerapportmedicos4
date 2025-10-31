# 📧 Guia de Configuração do Envio de E-mail

## 🎯 Visão Geral

A aplicação agora inclui funcionalidade de **envio automático de resultados por e-mail** usando o serviço gratuito **EmailJS**.

---

## 🚀 Como Funciona

1. **Usuário completa o teste**
2. **Vê seus resultados na tela**
3. **Clica em "Enviar Resultados por E-mail"**
4. **Recebe um relatório completo no e-mail cadastrado**

---

## ⚙️ Configuração do EmailJS (OBRIGATÓRIO)

### Passo 1: Criar Conta no EmailJS

1. Acesse: https://www.emailjs.com/
2. Clique em **"Sign Up"** (Cadastre-se gratuitamente)
3. Confirme seu e-mail

### Passo 2: Adicionar Serviço de E-mail

1. No dashboard, vá em **"Email Services"**
2. Clique em **"Add New Service"**
3. Escolha um provedor:
   - **Gmail** (recomendado para testes)
   - **Outlook/Hotmail**
   - **Yahoo**
   - Ou qualquer outro SMTP
4. Conecte sua conta de e-mail
5. Anote o **Service ID** (ex: `service_abc1234`)

### Passo 3: Criar Template de E-mail

1. Vá em **"Email Templates"**
2. Clique em **"Create New Template"**
3. Use este template:

```
Assunto: Seus Resultados - Teste de Habilidades em Atendimento Clínico

Corpo do E-mail:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Olá {{to_name}}!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Segue abaixo o resultado da sua avaliação de Habilidades em Atendimento Clínico:

📊 RESULTADO GERAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Nível: {{level}}
Pontuação Total: {{total_score}}/120 pontos

📋 PONTUAÇÃO POR COMPETÊNCIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🤝 Rapport: {{rapport_score}}/40 pontos
💬 Persuasão: {{persuasion_score}}/40 pontos
🛡️ Quebra de Objeções: {{objection_score}}/40 pontos

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 Data da Avaliação: {{test_date}}
WhatsApp: {{user_phone}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continue desenvolvendo suas habilidades de comunicação médico-paciente!

Atenciosamente,
Equipe Teste de Habilidades Clínicas
```

4. Clique em **"Save"**
5. Anote o **Template ID** (ex: `template_xyz5678`)

### Passo 4: Obter Chave Pública

1. Vá em **"Account"** → **"General"**
2. Copie sua **Public Key** (ex: `abcd1234EFGH5678`)

### Passo 5: Configurar a Aplicação

Abra o arquivo `index.html` e localize esta linha (próximo ao final):

```javascript
emailjs.init("YOUR_PUBLIC_KEY"); // Será substituído após configuração
```

**Substitua** `YOUR_PUBLIC_KEY` pela sua chave pública:

```javascript
emailjs.init("abcd1234EFGH5678"); // Sua chave aqui
```

### Passo 6: Configurar IDs no JavaScript

Abra o arquivo `js/script.js` e localize esta seção:

```javascript
const response = await emailjs.send(
    'service_test',  // Service ID (configurar no EmailJS)
    'template_test', // Template ID (configurar no EmailJS)
```

**Substitua** pelos seus IDs:

```javascript
const response = await emailjs.send(
    'service_abc1234',  // Seu Service ID
    'template_xyz5678', // Seu Template ID
```

---

## ✅ Testar Configuração

### Teste Manual:

1. **Abra a aplicação** no navegador
2. **Complete o cadastro** com seu e-mail real
3. **Responda o teste** completo
4. **Clique em "Enviar Resultados por E-mail"**
5. **Aguarde** a mensagem de confirmação
6. **Verifique sua caixa de entrada**

### Possíveis Problemas:

#### ❌ "Serviço de e-mail não disponível"
- **Causa**: EmailJS não carregou ou chave inválida
- **Solução**: Verifique a Public Key no `index.html`

#### ❌ "Failed to send email"
- **Causa**: Service ID ou Template ID incorretos
- **Solução**: Verifique os IDs no `js/script.js`

#### ❌ E-mail não chegou
- **Causa**: Pode estar na pasta de spam
- **Solução**: Verifique spam/lixo eletrônico

---

## 🔄 Método Alternativo (Fallback)

Se o EmailJS falhar, a aplicação automaticamente:

1. **Abre o cliente de e-mail padrão** (Gmail, Outlook, etc.)
2. **Preenche automaticamente**:
   - Destinatário (e-mail do usuário)
   - Assunto
   - Corpo com os resultados
3. **Usuário só precisa clicar em "Enviar"**

---

## 💰 Limites Gratuitos do EmailJS

### Plano Free:
- ✅ **200 e-mails por mês**
- ✅ **2 serviços de e-mail**
- ✅ **10 templates**
- ✅ Suporte básico

### Se precisar de mais:
- Upgrade para plano pago (a partir de $9/mês)
- Ou use serviço SMTP próprio

---

## 🎨 Personalização do E-mail

### Adicionar Logo/Imagem:

No template do EmailJS, use HTML:

```html
<img src="https://seusite.com/logo.png" alt="Logo" style="width: 200px;">
```

### Mudar Cores:

```html
<div style="background: #667eea; color: white; padding: 20px;">
    Seu conteúdo aqui
</div>
```

### Adicionar Links:

```html
<a href="https://seusite.com" style="color: #2563eb;">
    Visite nosso site
</a>
```

---

## 📊 Conteúdo do E-mail Enviado

O usuário recebe:

✉️ **Assunto**: "Seus Resultados - Teste de Habilidades em Atendimento Clínico"

📄 **Conteúdo**:
- Nome do usuário
- Nível alcançado (Fraco/Médio/High Level)
- Pontuação total (X/120)
- Pontuação por competência:
  - Rapport (X/40)
  - Persuasão (X/40)
  - Quebra de Objeções (X/40)
- Data e hora do teste
- WhatsApp informado

---

## 🔒 Segurança e Privacidade

### ✅ Dados Protegidos:
- E-mails enviados via SSL/TLS
- Chaves públicas não expõem credenciais
- Dados não são armazenados no EmailJS
- Apenas o usuário recebe seus resultados

### ⚠️ Boas Práticas:
- Não compartilhe sua Public Key publicamente
- Use e-mail corporativo como remetente
- Configure SPF/DKIM no domínio (opcional)

---

## 📱 Responsividade

O e-mail é legível em:
- 📧 Clientes desktop (Outlook, Thunderbird)
- 📱 Apps mobile (Gmail, Outlook, Apple Mail)
- 🌐 Webmails (Gmail.com, Outlook.com)

---

## 🐛 Solução de Problemas

### Problema: Console mostra erro 401
**Solução**: Chave pública inválida ou expirada

### Problema: Console mostra erro 403
**Solução**: Service ID ou Template ID incorretos

### Problema: E-mail vai para spam
**Solução**: 
1. Configure SPF record no domínio
2. Peça ao usuário adicionar remetente aos contatos
3. Use domínio verificado no EmailJS

### Problema: Template não formata corretamente
**Solução**: Use HTML simples, evite CSS complexo

---

## 📞 Suporte

### EmailJS:
- Documentação: https://www.emailjs.com/docs/
- Suporte: support@emailjs.com

### Aplicação:
- Verifique o console do navegador (F12)
- Logs de erro contêm detalhes do problema

---

## 🎉 Pronto!

Após configurar:

1. ✅ E-mails serão enviados automaticamente
2. ✅ Usuários receberão resultados completos
3. ✅ Fallback via mailto como backup
4. ✅ Total conformidade com LGPD

---

**Configuração necessária**: ⚙️ 10-15 minutos  
**Dificuldade**: ⭐⭐☆☆☆ (Fácil)  
**Custo**: 💰 Gratuito (até 200 e-mails/mês)