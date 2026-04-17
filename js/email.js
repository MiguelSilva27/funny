// ============================================================
// EMAIL.JS — Integração opcional com EmailJS
// ============================================================
//
// Para ativar o envio real de emails:
//
// 1. Regista-te em https://www.emailjs.com/ (tem plano gratuito)
// 2. Cria um "Email Service" (ex: Gmail) e um "Email Template"
// 3. No template, usa estas variáveis:
//    {{restaurant_name}}, {{food_type}}, {{location}}, {{date}}, {{to_email}}
// 4. Preenche as constantes abaixo com os teus dados do EmailJS
// 5. Descomenta a linha do SDK no index.html (ver comentário abaixo)
//
// No index.html, antes do </body>, adiciona:
//   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
//   <script>emailjs.init("A_TUA_PUBLIC_KEY");</script>
// ============================================================

const EMAILJS_CONFIG = {
  serviceId:  'SEU_SERVICE_ID',   // ex: 'service_abc123'
  templateId: 'SEU_TEMPLATE_ID',  // ex: 'template_xyz789'
  publicKey:  'SUA_PUBLIC_KEY',   // ex: 'abcDEFghiJKL'
  enabled: false,                 // muda para true quando estiver configurado
};

function sendEmail() {
  const fromEmail = document.getElementById('email-from').value.trim();
  const toEmail   = document.getElementById('email-to').value.trim();
  const rest      = STATE.chosenRestaurant;

  if (!fromEmail || !toEmail) {
    showToast('⚠️ Preenche ambos os emails!');
    return;
  }
  if (!rest) {
    showToast('Nenhum restaurante escolhido!');
    return;
  }

  const ft = FOOD_TYPES.find(f => f.id === rest.type) || { emoji: '🍽️', label: rest.type };
  const dateStr = formatDateDisplay ? formatDateDisplay() : '';

  // Sem EmailJS configurado: simula envio
  if (!EMAILJS_CONFIG.enabled) {
    showToast('📧 (Simulado) Email enviado com sucesso!');
    closeEmailModal();

    // Mostrar preview numa janela
    const subject = encodeURIComponent(`🍽️ Vamos ao ${rest.name}!`);
    const body = encodeURIComponent(
      `Olá! 👋\n\nEscolhemos o nosso próximo jantar:\n\n` +
      `🍴 Restaurante: ${rest.name}\n` +
      `${ft.emoji} Tipo: ${ft.label}\n` +
      `📍 Local: ${rest.location}\n` +
      `📅 Data: ${dateStr || 'A definir'}\n\n` +
      `Gerado com amor pelo "Onde Vamos?" 💕`
    );
    window.open(`mailto:${toEmail}?subject=${subject}&body=${body}`, '_blank');
    return;
  }

  // Com EmailJS configurado:
  if (typeof emailjs === 'undefined') {
    showToast('EmailJS não carregado. Verifica o index.html!');
    return;
  }

  const templateParams = {
    restaurant_name: rest.name,
    food_type:       `${ft.emoji} ${ft.label}`,
    location:        rest.location,
    date:            dateStr || 'A definir',
    to_email:        toEmail,
    from_email:      fromEmail,
    maps_link:       rest.link || 'Sem link',
  };

  emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)
    .then(() => {
      showToast('💌 Email enviado com sucesso!');
      closeEmailModal();
    })
    .catch(err => {
      console.error('EmailJS error:', err);
      showToast('❌ Erro ao enviar. Verifica a configuração.');
    });
}
