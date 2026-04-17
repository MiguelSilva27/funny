# 🍽️ Onde Vamos? — O App do Casal Indeciso

Site estático para casais que adoram sair para jantar mas odeiam decidir onde. 💕

## 📁 Estrutura de Ficheiros

```
restaurantes/
├── index.html          # Página principal
├── css/
│   └── style.css       # Todos os estilos
├── js/
│   ├── data.js         # Tipos de comida e dados iniciais
│   ├── app.js          # Lógica principal
│   └── email.js        # Integração opcional com EmailJS
└── README.md
```

## 🚀 Como Publicar no GitHub Pages

### Passo 1 — Criar repositório
1. Vai a [github.com](https://github.com) e cria um novo repositório público
2. Chama-lhe, por exemplo, `onde-vamos`

### Passo 2 — Enviar os ficheiros
```bash
git init
git add .
git commit -m "✨ Primeiro commit — Onde Vamos?"
git branch -M main
git remote add origin https://github.com/SEU_UTILIZADOR/onde-vamos.git
git push -u origin main
```

### Passo 3 — Ativar GitHub Pages
1. No repositório, vai a **Settings → Pages**
2. Em "Source", escolhe **Deploy from a branch**
3. Seleciona `main` e pasta `/ (root)`
4. Clica **Save**
5. Aguarda 1-2 minutos e o site fica disponível em:
   `https://SEU_UTILIZADOR.github.io/onde-vamos/`

## 📧 Ativar Envio de Email (EmailJS)

### Passo 1 — Conta EmailJS
1. Vai a [emailjs.com](https://www.emailjs.com/) e cria conta gratuita
2. Em **Email Services**, adiciona o teu Gmail ou outro serviço
3. Em **Email Templates**, cria um template com este conteúdo sugerido:

```
Assunto: 🍽️ Vamos ao {{restaurant_name}}!

Olá! 👋

Escolhemos o próximo jantar via "Onde Vamos?":

🍴 Restaurante: {{restaurant_name}}
{{food_type}} Tipo: {{food_type}}
📍 Local: {{location}}
📅 Data: {{date}}
🗺️ Maps: {{maps_link}}

Boa apetite e boa companhia! 💕
```

### Passo 2 — Configurar no site
1. Abre `js/email.js`
2. Preenche as constantes:
   ```js
   const EMAILJS_CONFIG = {
     serviceId:  'service_XXXXXX',
     templateId: 'template_XXXXXX',
     publicKey:  'SUA_PUBLIC_KEY',
     enabled: true,  // ← muda para true!
   };
   ```
3. Em `index.html`, antes de `</body>`, adiciona:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   <script>emailjs.init("SUA_PUBLIC_KEY");</script>
   ```

## 💾 Dados dos Restaurantes

Os restaurantes são guardados no **localStorage** do browser. Isso significa:
- Cada pessoa tem a sua própria lista no próprio browser
- Os dados não se perdem ao fechar o browser
- Para partilhar a lista entre devices, exporta/importa o JSON manualmente

### Estrutura de um restaurante
```json
{
  "id": "r1",
  "name": "Tasca do Chico",
  "type": "petiscos",
  "location": "Lisboa, Bairro Alto",
  "link": "https://maps.google.com/...",
  "category": "fomos",
  "notes": "Petiscos deliciosos!"
}
```

### Tipos de comida disponíveis
| id | Label |
|----|-------|
| carne | 🥩 Carne |
| sushi | 🍣 Sushi |
| burgers | 🍔 Hambúrgueres |
| italiano | 🍝 Italiano |
| pizza | 🍕 Pizza |
| frutos-mar | 🦞 Frutos do Mar |
| vegetariano | 🥗 Vegetariano |
| tailandes | 🍜 Tailandês |
| mexicano | 🌮 Mexicano |
| indiano | 🍛 Indiano |
| petiscos | 🧆 Petiscos |
| diferente | 🎲 Algo diferente! |

## 🔮 Evoluções Futuras

- [ ] Exportar/importar lista de restaurantes em JSON
- [ ] Sincronização entre devices via GitHub Gist ou Supabase
- [ ] Histórico de visitas com data e nota
- [ ] Sistema de avaliação por estrelas
- [ ] Modo "lista de espera" com prioridades

---

Feito com ❤️ para casais com fome e pouca decisão.
