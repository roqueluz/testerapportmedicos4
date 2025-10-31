// Teste de Habilidades em Atendimento Clínico - JavaScript

// Aguardar carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Variáveis globais
let instructionsSection;
let registrationSection;
let testFormSection;
let resultsSection;
let startTestBtn;
let userRegistrationForm;
let backToInstructionsBtn;
let questionnaireForm;
let restartTestBtn;
let printResultsBtn;
let progressFill;
let progressText;

// Dados do usuário
let userData = {
    name: '',
    email: '',
    phone: ''
};

// Resultados do teste
let testResults = {
    total: 0,
    rapport: 0,
    persuasion: 0,
    objection: 0,
    level: null,
    date: null
};

// Configurações do teste
const TOTAL_QUESTIONS = 24;
const QUESTIONS_PER_CATEGORY = 8;
const MAX_SCORE_PER_QUESTION = 5;
const MAX_TOTAL_SCORE = TOTAL_QUESTIONS * MAX_SCORE_PER_QUESTION; // 120

// Faixas de classificação
const LEVELS = {
    FRACO: { min: 24, max: 56, label: 'FRACO', class: 'level-weak' },
    MEDIO: { min: 57, max: 88, label: 'MÉDIO', class: 'level-medium' },
    HIGH: { min: 89, max: 120, label: 'HIGH LEVEL', class: 'level-high' }
};

// Inicializar aplicação
function initializeApp() {
    // Elementos DOM
    instructionsSection = document.getElementById('instructions');
    registrationSection = document.getElementById('registrationForm');
    testFormSection = document.getElementById('testForm');
    resultsSection = document.getElementById('results');
    startTestBtn = document.getElementById('startTest');
    userRegistrationForm = document.getElementById('userRegistrationForm');
    backToInstructionsBtn = document.getElementById('backToInstructions');
    questionnaireForm = document.getElementById('questionnaireForm');
    restartTestBtn = document.getElementById('restartTest');
    printResultsBtn = document.getElementById('printResults');
    progressFill = document.getElementById('progressFill');
    progressText = document.getElementById('progressText');

    // Event Listeners
    if (startTestBtn) {
        startTestBtn.addEventListener('click', showRegistrationForm);
    }
    
    if (userRegistrationForm) {
        userRegistrationForm.addEventListener('submit', handleRegistration);
        
        // Máscara de telefone
        const phoneInput = document.getElementById('userPhone');
        if (phoneInput) {
            phoneInput.addEventListener('input', formatPhoneNumber);
        }
    }
    
    if (backToInstructionsBtn) {
        backToInstructionsBtn.addEventListener('click', backToInstructions);
    }
    
    if (questionnaireForm) {
        questionnaireForm.addEventListener('submit', calculateResults);
        questionnaireForm.addEventListener('change', updateProgress);
    }
    
    if (restartTestBtn) {
        restartTestBtn.addEventListener('click', restartTest);
    }
    
    if (printResultsBtn) {
        printResultsBtn.addEventListener('click', printResults);
    }

    // Botão de enviar e-mail
    const sendEmailBtn = document.getElementById('sendEmail');
    if (sendEmailBtn) {
        sendEmailBtn.addEventListener('click', sendResultsByEmail);
    }

    // Carregar dados salvos do localStorage
    loadSavedUserData();

    console.log('Aplicação inicializada com sucesso!');
}

// Carregar dados do usuário salvos
function loadSavedUserData() {
    const savedData = localStorage.getItem('testUserData');
    if (savedData) {
        try {
            userData = JSON.parse(savedData);
            console.log('Dados do usuário carregados:', userData);
        } catch (e) {
            console.error('Erro ao carregar dados salvos:', e);
        }
    }
}

// Mostrar formulário de cadastro
function showRegistrationForm() {
    instructionsSection.style.display = 'none';
    registrationSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Voltar para instruções
function backToInstructions() {
    registrationSection.style.display = 'none';
    instructionsSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Formatar número de telefone
function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (value.length > 0) {
        value = value.replace(/^(\d*)/, '($1');
    }
    
    e.target.value = value;
}

// Processar cadastro do usuário
function handleRegistration(e) {
    e.preventDefault();
    
    // Capturar dados do usuário
    userData.name = document.getElementById('userName').value.trim();
    userData.email = document.getElementById('userEmail').value.trim();
    userData.phone = document.getElementById('userPhone').value.trim();
    
    // Validar e-mail
    if (!isValidEmail(userData.email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
    }
    
    // Validar telefone
    if (!isValidPhone(userData.phone)) {
        alert('Por favor, insira um telefone válido no formato (XX) XXXXX-XXXX');
        return;
    }
    
    // Salvar dados no localStorage
    localStorage.setItem('testUserData', JSON.stringify(userData));
    
    console.log('Dados do usuário salvos:', userData);
    
    // Ir para o teste
    startTest();
}

// Validar e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validar telefone
function isValidPhone(phone) {
    const phoneDigits = phone.replace(/\D/g, '');
    return phoneDigits.length === 10 || phoneDigits.length === 11;
}

// Iniciar teste
function startTest() {
    registrationSection.style.display = 'none';
    testFormSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Atualizar barra de progresso
function updateProgress() {
    const formData = new FormData(questionnaireForm);
    const answeredQuestions = new Set();
    
    for (let [name, value] of formData.entries()) {
        answeredQuestions.add(name);
    }
    
    const progress = (answeredQuestions.size / TOTAL_QUESTIONS) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '% Completo';
}

// Calcular resultados
function calculateResults(e) {
    e.preventDefault();
    
    const formData = new FormData(questionnaireForm);
    
    // Verificar se todas as questões foram respondidas
    if (formData.entries().length === 0 || new Set([...formData.keys()]).size < TOTAL_QUESTIONS) {
        alert('Por favor, responda todas as questões antes de calcular o resultado.');
        return;
    }
    
    // Calcular pontuações
    let rapportScore = 0;
    let persuasionScore = 0;
    let objectionScore = 0;
    
    // Questões 1-8: Rapport
    for (let i = 1; i <= 8; i++) {
        rapportScore += parseInt(formData.get(`q${i}`)) || 0;
    }
    
    // Questões 9-16: Persuasão
    for (let i = 9; i <= 16; i++) {
        persuasionScore += parseInt(formData.get(`q${i}`)) || 0;
    }
    
    // Questões 17-24: Quebra de Objeções
    for (let i = 17; i <= 24; i++) {
        objectionScore += parseInt(formData.get(`q${i}`)) || 0;
    }
    
    const totalScore = rapportScore + persuasionScore + objectionScore;
    
    // Determinar nível
    const level = determineLevel(totalScore);
    
    // Exibir resultados
    displayResults(totalScore, rapportScore, persuasionScore, objectionScore, level);
    
    // Scroll para resultados
    testFormSection.style.display = 'none';
    resultsSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Determinar nível baseado na pontuação
function determineLevel(score) {
    if (score >= LEVELS.HIGH.min && score <= LEVELS.HIGH.max) {
        return LEVELS.HIGH;
    } else if (score >= LEVELS.MEDIO.min && score <= LEVELS.MEDIO.max) {
        return LEVELS.MEDIO;
    } else {
        return LEVELS.FRACO;
    }
}

// Exibir resultados
function displayResults(total, rapport, persuasion, objection, level) {
    // Salvar resultados globalmente
    testResults = {
        total: total,
        rapport: rapport,
        persuasion: persuasion,
        objection: objection,
        level: level,
        date: new Date().toLocaleString('pt-BR')
    };

    // Exibir informações do usuário
    const resultUserName = document.getElementById('resultUserName');
    const resultUserEmail = document.getElementById('resultUserEmail');
    const confirmEmail = document.getElementById('confirmEmail');
    
    if (resultUserName && userData.name) {
        resultUserName.textContent = userData.name;
    }
    
    if (resultUserEmail && userData.email) {
        resultUserEmail.textContent = userData.email;
    }

    if (confirmEmail && userData.email) {
        confirmEmail.textContent = userData.email;
    }
    
    // Pontuação total
    document.getElementById('totalScore').textContent = total;
    
    // Badge de nível
    const levelBadge = document.getElementById('levelBadge');
    levelBadge.textContent = level.label;
    levelBadge.className = `level-badge ${level.class}`;
    
    // Pontuações por competência
    document.getElementById('rapportScore').textContent = rapport;
    document.getElementById('persuasionScore').textContent = persuasion;
    document.getElementById('objectionScore').textContent = objection;
    
    // Barras de progresso
    const maxScorePerCategory = QUESTIONS_PER_CATEGORY * MAX_SCORE_PER_QUESTION; // 40
    updateScoreBar('rapportBar', rapport, maxScorePerCategory);
    updateScoreBar('persuasionBar', persuasion, maxScorePerCategory);
    updateScoreBar('objectionBar', objection, maxScorePerCategory);
    
    // Interpretação
    const interpretation = getInterpretation(level, rapport, persuasion, objection);
    document.getElementById('interpretation').innerHTML = interpretation;
}

// Atualizar barra de pontuação
function updateScoreBar(barId, score, maxScore) {
    const bar = document.getElementById(barId);
    const percentage = (score / maxScore) * 100;
    bar.style.width = percentage + '%';
    
    // Colorir barra baseado no desempenho
    if (percentage >= 75) {
        bar.style.backgroundColor = '#10b981';
    } else if (percentage >= 50) {
        bar.style.backgroundColor = '#f59e0b';
    } else {
        bar.style.backgroundColor = '#ef4444';
    }
}

// Gerar interpretação dos resultados
function getInterpretation(level, rapport, persuasion, objection) {
    const maxScorePerCategory = QUESTIONS_PER_CATEGORY * MAX_SCORE_PER_QUESTION;
    
    let html = `<h3><i class="fas fa-clipboard-check"></i> Interpretação do Resultado</h3>`;
    
    // Descrição do nível geral
    html += `<div class="level-description ${level.class}">`;
    html += `<h4>Nível: ${level.label}</h4>`;
    
    if (level.label === 'FRACO') {
        html += `
            <p><strong>Desenvolvimento Necessário (24-56 pontos)</strong></p>
            <p>Suas habilidades de comunicação clínica estão em estágio inicial de desenvolvimento. Este resultado indica uma importante oportunidade de crescimento profissional.</p>
            <p><strong>Recomendações prioritárias:</strong></p>
            <ul>
                <li>Participar de treinamentos específicos em comunicação médico-paciente</li>
                <li>Buscar mentoria com profissionais experientes</li>
                <li>Praticar técnicas de escuta ativa diariamente</li>
                <li>Estudar casos e role-plays de atendimento clínico</li>
                <li>Investir em cursos de rapport e persuasão ética</li>
            </ul>
        `;
    } else if (level.label === 'MÉDIO') {
        html += `
            <p><strong>Em Desenvolvimento (57-88 pontos)</strong></p>
            <p>Você demonstra competência intermediária nas habilidades de comunicação clínica. Há uma base sólida, mas ainda existe espaço significativo para aprimoramento.</p>
            <p><strong>Recomendações:</strong></p>
            <ul>
                <li>Aprofundar técnicas específicas de persuasão ética</li>
                <li>Praticar manejo de objeções em situações desafiadoras</li>
                <li>Buscar feedback regular de pacientes e colegas</li>
                <li>Estudar comunicação não-verbal e linguagem corporal</li>
                <li>Participar de workshops de comunicação avançada</li>
            </ul>
        `;
    } else {
        html += `
            <p><strong>Excelência em Atendimento (89-120 pontos)</strong></p>
            <p>Parabéns! Você demonstra domínio avançado das habilidades essenciais de comunicação clínica. Suas competências de rapport, persuasão e quebra de objeções estão em nível de excelência.</p>
            <p><strong>Próximos passos:</strong></p>
            <ul>
                <li>Tornar-se mentor para outros profissionais</li>
                <li>Compartilhar suas melhores práticas através de palestras ou artigos</li>
                <li>Aprimorar continuamente técnicas específicas</li>
                <li>Explorar áreas de especialização em comunicação médica</li>
                <li>Manter-se atualizado com as últimas pesquisas em comunicação clínica</li>
            </ul>
        `;
    }
    html += `</div>`;
    
    // Análise detalhada por competência
    html += `<div class="detailed-analysis">`;
    html += `<h4><i class="fas fa-microscope"></i> Análise Detalhada por Competência</h4>`;
    
    // Rapport
    html += generateCompetencyAnalysis('Rapport', rapport, maxScorePerCategory, 
        'A capacidade de estabelecer conexão emocional e confiança com o paciente.');
    
    // Persuasão
    html += generateCompetencyAnalysis('Persuasão', persuasion, maxScorePerCategory,
        'A habilidade de comunicar benefícios do tratamento e motivar adesão.');
    
    // Quebra de Objeções
    html += generateCompetencyAnalysis('Quebra de Objeções', objection, maxScorePerCategory,
        'A competência em lidar com resistências e preocupações do paciente.');
    
    html += `</div>`;
    
    return html;
}

// Gerar análise individual de competência
function generateCompetencyAnalysis(name, score, maxScore, description) {
    const percentage = (score / maxScore) * 100;
    let level, recommendation;
    
    if (percentage >= 75) {
        level = 'Excelente';
        recommendation = `Você demonstra domínio avançado em ${name}. Continue refinando suas técnicas e compartilhe seu conhecimento com outros profissionais.`;
    } else if (percentage >= 50) {
        level = 'Bom';
        recommendation = `Suas habilidades de ${name} estão em bom nível. Foque em situações mais desafiadoras para alcançar a excelência.`;
    } else {
        level = 'Necessita Desenvolvimento';
        recommendation = `${name} é uma área que requer atenção especial. Priorize o desenvolvimento desta competência através de treinamento específico.`;
    }
    
    return `
        <div class="competency-analysis">
            <h5><i class="fas fa-chevron-right"></i> ${name}</h5>
            <p class="competency-desc">${description}</p>
            <p><strong>Pontuação:</strong> ${score}/${maxScore} (${Math.round(percentage)}%)</p>
            <p><strong>Avaliação:</strong> ${level}</p>
            <p class="recommendation"><i class="fas fa-lightbulb"></i> ${recommendation}</p>
        </div>
    `;
}

// Reiniciar teste
function restartTest() {
    // Perguntar se deseja manter os dados
    const keepData = confirm('Deseja manter seus dados cadastrados?\n\nClique em OK para manter ou Cancelar para recadastrar.');
    
    questionnaireForm.reset();
    resultsSection.style.display = 'none';
    progressFill.style.width = '0%';
    progressText.textContent = '0% Completo';
    
    if (keepData && userData.name) {
        // Voltar para o formulário de cadastro com dados preenchidos
        registrationSection.style.display = 'block';
        document.getElementById('userName').value = userData.name;
        document.getElementById('userEmail').value = userData.email;
        document.getElementById('userPhone').value = userData.phone;
    } else {
        // Limpar dados e voltar para o início
        userData = { name: '', email: '', phone: '' };
        localStorage.removeItem('testUserData');
        userRegistrationForm.reset();
        instructionsSection.style.display = 'block';
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Imprimir resultados
function printResults() {
    window.print();
}

// Animação suave para scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Prevenir envio acidental do formulário
window.addEventListener('beforeunload', function (e) {
    if (testFormSection.style.display !== 'none' && 
        resultsSection.style.display === 'none' &&
        document.querySelector('input[type="radio"]:checked')) {
        e.preventDefault();
        e.returnValue = 'Você tem um teste em andamento. Tem certeza que deseja sair?';
    }
});

// Enviar resultados por e-mail
async function sendResultsByEmail() {
    const sendBtn = document.getElementById('sendEmail');
    const statusDiv = document.getElementById('emailStatus');
    
    if (!userData.email) {
        showEmailStatus('error', 'E-mail não encontrado. Por favor, refaça o cadastro.');
        return;
    }

    // Desabilitar botão e mostrar loading
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    showEmailStatus('loading', 'Preparando e enviando seu relatório...');

    try {
        // Montar conteúdo do e-mail
        const emailContent = buildEmailContent();
        
        // Verificar se EmailJS está disponível
        if (typeof emailjs === 'undefined') {
            throw new Error('Serviço de e-mail não disponível. Por favor, tente novamente mais tarde.');
        }

        // Enviar e-mail usando EmailJS
        const response = await emailjs.send(
            'service_test',  // Service ID (configurar no EmailJS)
            'template_test', // Template ID (configurar no EmailJS)
            {
                to_email: userData.email,
                to_name: userData.name,
                from_name: 'Teste de Habilidades Clínicas',
                subject: 'Seus Resultados - Teste de Habilidades em Atendimento Clínico',
                message: emailContent,
                user_phone: userData.phone,
                total_score: testResults.total,
                level: testResults.level.label,
                rapport_score: testResults.rapport,
                persuasion_score: testResults.persuasion,
                objection_score: testResults.objection,
                test_date: testResults.date
            }
        );

        // Sucesso
        showEmailStatus('success', '✓ E-mail enviado com sucesso! Confira sua caixa de entrada.');
        sendBtn.innerHTML = '<i class="fas fa-check-circle"></i> E-mail Enviado';
        
        // Registrar envio
        console.log('E-mail enviado:', response);

    } catch (error) {
        console.error('Erro ao enviar e-mail:', error);
        
        // Erro - tentar método alternativo (mailto)
        showEmailStatus('error', 'Não foi possível enviar automaticamente. Preparando alternativa...');
        
        setTimeout(() => {
            sendViaMailto();
        }, 2000);

        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Resultados por E-mail';
    }
}

// Construir conteúdo do e-mail
function buildEmailContent() {
    const levelEmoji = testResults.level.label === 'HIGH LEVEL' ? '🟢' : 
                       testResults.level.label === 'MÉDIO' ? '🟡' : '🔴';
    
    return `
Olá ${userData.name}!

Segue abaixo o resultado da sua avaliação de Habilidades em Atendimento Clínico:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 RESULTADO GERAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${levelEmoji} Nível: ${testResults.level.label}
📈 Pontuação Total: ${testResults.total}/120 pontos

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 PONTUAÇÃO POR COMPETÊNCIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🤝 Rapport: ${testResults.rapport}/40 pontos (${Math.round((testResults.rapport/40)*100)}%)
💬 Persuasão: ${testResults.persuasion}/40 pontos (${Math.round((testResults.persuasion/40)*100)}%)
🛡️ Quebra de Objeções: ${testResults.objection}/40 pontos (${Math.round((testResults.objection/40)*100)}%)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 Data da Avaliação: ${testResults.date}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Continue desenvolvendo suas habilidades de comunicação médico-paciente!

Atenciosamente,
Equipe Teste de Habilidades Clínicas
    `.trim();
}

// Método alternativo usando mailto
function sendViaMailto() {
    const subject = encodeURIComponent('Meus Resultados - Teste de Habilidades Clínicas');
    const body = encodeURIComponent(buildEmailContent());
    
    // Criar link mailto
    const mailtoLink = `mailto:${userData.email}?subject=${subject}&body=${body}`;
    
    // Abrir cliente de e-mail
    window.location.href = mailtoLink;
    
    showEmailStatus('success', 'Abrindo seu cliente de e-mail... Você pode enviar o relatório para si mesmo.');
}

// Mostrar status do envio de e-mail
function showEmailStatus(type, message) {
    const statusDiv = document.getElementById('emailStatus');
    if (!statusDiv) return;
    
    statusDiv.className = `email-status ${type}`;
    
    let icon = '';
    if (type === 'success') icon = '<i class="fas fa-check-circle"></i>';
    else if (type === 'error') icon = '<i class="fas fa-exclamation-circle"></i>';
    else if (type === 'loading') icon = '<i class="fas fa-spinner fa-spin"></i>';
    
    statusDiv.innerHTML = icon + ' ' + message;
    statusDiv.style.display = 'block';
    
    // Esconder mensagem de erro após 10 segundos
    if (type === 'error') {
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 10000);
    }
}