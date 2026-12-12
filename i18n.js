/* ============================================================
   Hyper - Instituto de la Visión
   Traducciones de la web.
   - El español es el texto que ya está en el HTML: no se repite acá
     (salvo los textos que solo arma el JS, como "Cerrar menú").
   - Cada clave corresponde a un data-i18n="clave" (texto) o a un
     data-i18n-attr="atributo:clave" (alt, aria-label, title, href...).
   - Si a un idioma le falta una clave, se muestra el texto en español.
   ============================================================ */

// Links que se repiten dentro de los términos y condiciones
const LINK_IDV =
  '<a href="https://institutodelavision.com" target="_blank" rel="noopener noreferrer">institutodelavision.com</a>';
const LINK_MAIL =
  '<a href="mailto:turnos@institutodelavision.com">turnos@institutodelavision.com</a>';
const linkPrivacidad = (texto) =>
  `<a href="https://institutodelavision.com/politica-de-privacidad/" target="_blank" rel="noopener noreferrer">${texto}</a>`;

const TRADUCCIONES = {
  es: {
    "nav.abrir": "Abrir menú",
    "nav.cerrar": "Cerrar menú",
    "prefs.idioma": "Idioma",
    "video.pausar": "Pausar",
    "video.reproducir": "Reproducir",
  },

  en: {
    /* --- Comunes (header, footer, WhatsApp) --- */
    "ticker.servicio": "🧬 Exclusive IDV service with on-site professionals",
    "ticker.guardia": "🕒 24-HOUR EMERGENCY CARE",
    "nav.label": "Main navigation",
    "nav.logo": "Hyper IDV",
    "nav.inicio": "Home",
    "nav.sobre": "About",
    "nav.contacto": "Contact",
    "nav.masinfo": "MORE INFO",
    "nav.abrir": "Open menu",
    "nav.cerrar": "Close menu",
    "video.ampliar": "View larger",
    "video.ampliarAria": "Watch the video in full screen",
    "video.titulo": "Video of the Revitalair hyperbaric chamber",
    "video.cerrar": "Close",
    "video.pausar": "Pause",
    "video.reproducir": "Play",
    "video.girar": "<i class=\"fa-solid fa-mobile-screen-button\" aria-hidden=\"true\"></i> Turn your phone sideways to see it bigger",
    "video.ayuda": "To go back, tap “Close” or your phone's back button.",
    "prefs.label": "Language and theme",
    "prefs.idioma": "Language",
    "tema.oscuro": "Dark mode",

    "footer.llamar": "Call 6091-2900",
    "footer.desc":
      "A floor dedicated to high-quality hyperbaric technology, located in the ophthalmology center, with round-the-clock, personalized care",
    "footer.instituto": "Institute",
    "footer.home": "Home",
    "footer.sobre": "About",
    "footer.equipamiento": "Equipment",
    "footer.turnos": "Appointments",
    "footer.recursos": "Resources",
    "footer.blog": "Ophthalmology Blog",
    "footer.ayuda": "Help",
    "footer.llegar": "Getting here",
    "footer.contacto": "Contact",
    "footer.quejas": "Complaints and suggestions",
    "footer.terminos": "Terms and privacy",
    "footer.dev": "Developed by Daniel Herrera",

    "wa.dialogo": "WhatsApp chat",
    "wa.cerrar": "Close chat",
    "wa.hola": "Hi 👋",
    "wa.ayuda": "How can we help you?",
    "wa.abrir": "Open chat",
    "wa.fab": "Open WhatsApp chat",
    "wa.url":
      "https://wa.me/5491155722763?text=Hi%2C%20I%27d%20like%20to%20ask%20about%20the%20hyperbaric%20chamber",

    /* --- Inicio --- */
    "home.tag": "HYPERBARIC EXCELLENCE",
    "home.titulo": "+ Oxygen<br>Improve your Health",
    "home.p":
      "Oxygenate every cell and boost your performance. It combines clinical-grade pressurization with AI-powered monitoring to unlock your cellular regeneration.",
    "home.turno": "Book an Appointment",
    "home.ciencia": "See the Science",
    "home.nivel": "Oxygen Level",
    "home.recuperacion": "RECOVERY",
    "home.optimizada": "Optimized",

    "vit.titulo": "Instant Vitality",
    "vit.c1t": "Oxygen Immersion",
    "vit.c1p":
      "Breathe 100% oxygen in a pressure-controlled environment, designed to increase oxygen availability in your body during the session.",
    "vit.c2t": "Mental Clarity",
    "vit.c2p":
      "Regain a sense of clarity and focus. An experience designed to support your cognitive well-being.",
    "vit.c3t": "Rapid Recharge",
    "vit.c3p":
      "Protocols adapted to today's pace of life. Efficient sessions that support your recovery and well-being without interrupting your day.",

    "reel.link": "View on Instagram",
    "reel.v1": "Video of the Hyper IDV hyperbaric chamber",
    "reel.v2": "Hyper IDV video, Instituto de la Visión",

    "info.urgencia": "24/7 emergency service",
    "info.telefono": "Phone support<br>Monday to Friday",
    "info.horario": "09:00 to 18:00",
    "info.contactenos": "Contact us by",
    "info.ubicacion": "Location",

    "rec.titulo": "Biological Generation",
    "rec.p":
      "Step into a deep regeneration experience that supports cellular activity and the function of your mitochondria, your body's power plants.",
    "rec.plus": "+ Oxygen = + Life",
    "rec.d1t": "Deep Regeneration",
    "rec.d1p":
      "Speeds up healing and reduces systemic inflammation at the molecular level.",
    "rec.d2p": "STEM CELL PRODUCTION",
    "rec.d2txt":
      "Studies show that hyperbaric pressure multiplies the release of circulating stem cells.",
    "rec.d3t": "DNA Repair",
    "rec.d3p": "Oxidative Protection",
    "rec.d4t": "Immunity",
    "rec.d4p": "Biological Shield",

    "perf.titulo": "Peak Performance",
    "perf.p":
      "You don't just recover, you get ready to perform at your best. The choice of elite athletes and professionals looking to boost their well-being and performance.",
    "perf.1t": "Instant ATP Boost",
    "perf.1p":
      "Optimizes your cells' energy cycle for tireless endurance on your most demanding days.",
    "perf.2t": "Lactic Acid Reduction",
    "perf.2p":
      "Clears metabolic waste 40% faster than traditional passive recovery.",
    "perf.3t": "Optimized Neuro-conduction",
    "perf.3p":
      "Faster reflexes and a superior nerve response in high-pressure situations.",
    "perf.tag": "PERFORMANCE",
    "perf.img":
      "Open hyperbaric chamber, ready for a session",

    /* --- Contacto --- */
    "contacto.titulo": "Contact · Hyper IDV · Instituto de la Visión",
    "contacto.desc":
      "Contact the hyperbaric floor at Instituto de la Visión: phone, WhatsApp, email, location in CABA, appointments and FAQs.",
    "hero.h1": "How to reach us",
    "hero.p": "Find several ways to get in touch with us.",
    "medios.eyebrow": "Ways to reach us",
    "medios.h2": "We're here to help",
    "medios.p":
      "Choose the channel that suits you best. We'll reply the same day.",
    "medios.horario": "Monday to Friday, 9:00 to 18:00.",
    "medios.tel": "By phone",
    "medios.mail": "Email",
    "ubic.llegar": "Get directions",
    "mapa.titulo": "Map: Marcelo Torcuato de Alvear 2261, CABA",
    "mapa.cargando": "Loading map…",
    "turnos.h2": "Book your appointment",
    "turnos.p":
      "Book your session at the hyperbaric floor of Instituto de la Visión, with round-the-clock, personalized care.",
    "turnos.btn": "Book an appointment",
    "turnos.img": "Woman about to book an appointment",
    "faq.h2": "Frequently asked questions",
    "faq.q1": "How do I book an appointment?",
    "faq.a1":
      "You can book an appointment by calling (011) 6091-2900, Monday to Friday from 9:00 to 18:00, via WhatsApp at 11-5572-2763, or by filling out the form in that section.",
    "faq.b1": "Book Appointment",
    "faq.q2": "Health insurance we accept",
    "faq.a2":
      "We work with more than 40 health insurance and prepaid medical plans. You can see the full list in the coverage section.",
    "faq.b2": "Medical Coverage",
    "faq.q3": "Documents required for your visit",
    "faq.a3":
      "For your visit, bring your ID (DNI), your current health insurance or prepaid plan card and, if your coverage requires it, the corresponding medical order or referral.",

    /* --- Términos y condiciones --- */
    "tyc.titulo": "Terms and Privacy · Hyper IDV · Instituto de la Visión",
    "tyc.desc":
      "Terms of use and privacy for Hyper IDV, the informational site for the hyperbaric service of Instituto de la Visión in Buenos Aires.",
    "tyc.eyebrow": "Legal",
    "tyc.h1": "Terms and privacy",
    "tyc.intro":
      "Terms of use and privacy for Hyper IDV, the informational site for the hyperbaric service of Instituto de la Visión.",
    "tyc.fecha": "Last updated: December 11, 2026",

    "tyc.s1.t": "1. About this site",
    "tyc.s1.p1":
      "Hyper IDV (hyperidv.com.ar) is an informational website that presents the hyperbaric oxygen therapy service offered by Instituto de la Visión (the “Institute”) on one of the floors of its facility, located at Marcelo Torcuato de Alvear 2261, Autonomous City of Buenos Aires, Argentina.",
    "tyc.s1.p2": `This site complements the Institute's official website, ${LINK_IDV}, which is the official source for institutional information, appointments, coverage and policies. Using this site means accepting these terms. Anyone who does not agree with them should refrain from using it.`,

    "tyc.s2.t": "2. Informational purpose: not medical advice",
    "tyc.s2.p1":
      "The content of this site (text, images, videos and data) is for general informational purposes only. It does not constitute a diagnosis, a treatment recommendation or medical advice, and it does not replace a consultation with a health professional.",
    "tyc.s2.p2":
      "Hyperbaric oxygen therapy requires a prior medical evaluation. Its indication, number of sessions and possible contraindications must be determined by a professional on a case-by-case basis. The benefits, figures and studies mentioned are general references: results vary from person to person and are not guaranteed.",
    "tyc.s2.p3":
      "In a medical emergency, contact emergency services (SAME, 107 in the City of Buenos Aires) or go to the nearest emergency room.",

    "tyc.s3.t": "3. Appointments, care and coverage",
    "tyc.s3.p1":
      "This site does not handle appointments or payments. Appointment requests, inquiries and care are handled through the Institute's official channels (phone, WhatsApp, email or its official website) and are governed by the Institute's conditions in force at that time. Coverage by each health insurance or prepaid plan depends on the plan and must be confirmed with the Institute before the visit.",

    "tyc.s4.t": "4. Personal data",
    "tyc.s4.p1": `This site has no forms and does not request personal data. If users contact the Institute by phone, WhatsApp or email, the data they share will be processed by the Institute in accordance with its ${linkPrivacidad("privacy policy")} and Argentine Law No. 25,326 on Personal Data Protection.`,
    "tyc.s4.p2":
      "Data subjects have the right to access, rectify and request the deletion of their data by contacting the Institute through its official channels.",
    "tyc.s4.p3":
      "The Agency for Access to Public Information (Agencia de Acceso a la Información Pública), as the supervisory authority under Law No. 25,326, is empowered to handle complaints and claims filed by anyone whose rights are affected by non-compliance with personal data protection regulations.",

    "tyc.s5.t": "5. Preferences, cookies and statistics",
    "tyc.s5.p1":
      "To remember the selected language and light or dark mode, the site saves those two preferences in the browser's local storage. This information stays only on the user's device, does not identify the person and is not sent to any server. Preferences can be deleted at any time from the browser settings.",
    "tyc.s5.p2":
      "To understand how the site is used and improve it, we use Google Analytics, a measurement service by Google. Analytics stores first-party cookies (such as <code>_ga</code>) and collects aggregated browsing statistics: pages visited, time on site, device and browser type, approximate location (country or city) and clicks on the contact buttons. This data is not used for advertising or to identify individuals, and Google Analytics does not store IP addresses.",
    "tyc.s5.p3":
      `If you do not want to be measured, you can block or delete cookies in your browser settings, or install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>.`,

    "tyc.s6.t": "6. Third-party services and links",
    "tyc.s6.p1":
      "To work, the site uses third-party services such as Google Maps (location map), Google Analytics (usage statistics), Google Fonts (typefaces) and cdnjs (icons). When loaded, these services may receive technical connection data, such as the IP address, and are governed by their own policies.",
    "tyc.s6.p2":
      "The site also includes links to the Institute's official website, Instagram, Facebook and WhatsApp, among others. The Institute does not control and is not responsible for the content, availability or privacy practices of third-party sites or services.",

    "tyc.s7.t": "7. Intellectual property",
    "tyc.s7.p1":
      "The text, logos, trademarks, images, videos and design of this site belong to Instituto de la Visión or their respective owners and are protected by intellectual property law. Third-party trademarks that may appear, such as those of the equipment, belong to their owners. Reproducing, modifying or using this content for commercial purposes without prior written authorization is not permitted.",

    "tyc.s8.t": "8. Accuracy of information and changes",
    "tyc.s8.p1":
      "We strive to keep the published information accurate and up to date, but hours, phone numbers, services and coverage may change without notice. In case of any discrepancy, the information on the Institute's official channels prevails. These terms may be modified at any time; the version in force is the one published on this page, with its update date.",

    "tyc.s9.t": "9. Limitation of liability",
    "tyc.s9.p1":
      "To the extent permitted by law, the Institute shall not be liable for damages arising from decisions made solely on the basis of the information on this site, from interruptions or technical errors of the site, or from the content or operation of third-party services. Nothing in these terms limits the rights granted to users by applicable law, including consumer protection law.",

    "tyc.s10.t": "10. Languages",
    "tyc.s10.p1":
      "This site is available in Spanish, English and Portuguese. Translations are provided as a courtesy; in case of any difference in interpretation, the Spanish version prevails.",

    "tyc.s11.t": "11. Governing law and jurisdiction",
    "tyc.s11.p1":
      "These terms are governed by the laws of the Argentine Republic. Any dispute shall be submitted to the ordinary courts of the Autonomous City of Buenos Aires, without prejudice to the jurisdiction that corresponds to the user as a consumer.",

    "tyc.s12.t": "12. Contact",
    "tyc.s12.p1":
      "For questions about these terms, users can contact Instituto de la Visión:",
    "tyc.s12.dir": "<b>Address:</b> Marcelo Torcuato de Alvear 2261, CABA",
    "tyc.s12.tel": "<b>Phone:</b> (011) 6091-2900",
    "tyc.s12.mail": `<b>Email:</b> ${LINK_MAIL}`,
  },

  pt: {
    /* --- Comunes (header, footer, WhatsApp) --- */
    "ticker.servicio": "🧬 Serviço exclusivo do IDV com profissionais de campo",
    "ticker.guardia": "🕒 PLANTÃO ATIVO 24 H",
    "nav.label": "Navegação principal",
    "nav.logo": "Hyper IDV",
    "nav.inicio": "Início",
    "nav.sobre": "Sobre",
    "nav.contacto": "Contato",
    "nav.masinfo": "SAIBA MAIS",
    "nav.abrir": "Abrir menu",
    "nav.cerrar": "Fechar menu",
    "video.ampliar": "Ver em tamanho grande",
    "video.ampliarAria": "Ver o vídeo em tela cheia",
    "video.titulo": "Vídeo da câmara hiperbárica Revitalair",
    "video.cerrar": "Fechar",
    "video.pausar": "Pausar",
    "video.reproducir": "Reproduzir",
    "video.girar": "<i class=\"fa-solid fa-mobile-screen-button\" aria-hidden=\"true\"></i> Gire o celular para ver maior",
    "video.ayuda": "Para voltar, toque em “Fechar” ou no botão voltar do seu celular.",
    "prefs.label": "Idioma e tema",
    "prefs.idioma": "Idioma",
    "tema.oscuro": "Modo escuro",

    "footer.llamar": "Ligue para 6091-2900",
    "footer.desc":
      "Andar especializado em tecnologia hiperbárica de alta qualidade, localizado no centro de oftalmologia, com atendimento permanente e personalizado",
    "footer.instituto": "Instituto",
    "footer.home": "Início",
    "footer.sobre": "Sobre",
    "footer.equipamiento": "Equipamentos",
    "footer.turnos": "Agendamentos",
    "footer.recursos": "Recursos",
    "footer.blog": "Blog de Oftalmologia",
    "footer.ayuda": "Ajuda",
    "footer.llegar": "Como chegar",
    "footer.contacto": "Contato",
    "footer.quejas": "Reclamações e sugestões",
    "footer.terminos": "Termos e privacidade",
    "footer.dev": "Desenvolvido por Daniel Herrera",

    "wa.dialogo": "Chat do WhatsApp",
    "wa.cerrar": "Fechar chat",
    "wa.hola": "Olá 👋",
    "wa.ayuda": "Como podemos ajudar?",
    "wa.abrir": "Abrir chat",
    "wa.fab": "Abrir chat do WhatsApp",
    "wa.url":
      "https://wa.me/5491155722763?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20sobre%20a%20c%C3%A2mara%20hiperb%C3%A1rica",

    /* --- Inicio --- */
    "home.tag": "EXCELÊNCIA HIPERBÁRICA",
    "home.titulo": "+ Oxigênio<br>Melhore sua Saúde",
    "home.p":
      "Oxigene cada célula e acelere seu desempenho. Combina pressurização de nível clínico com monitoramento por IA para liberar sua regeneração celular.",
    "home.turno": "Agendar Consulta",
    "home.ciencia": "Ver a Ciência",
    "home.nivel": "Nível de Oxigênio",
    "home.recuperacion": "RECUPERAÇÃO",
    "home.optimizada": "Otimizada",

    "vit.titulo": "Vitalidade Instantânea",
    "vit.c1t": "Imersão em Oxigênio",
    "vit.c1p":
      "Respire oxigênio a 100% em um ambiente de pressão controlada, projetado para favorecer maior disponibilidade de oxigênio no organismo durante a sessão.",
    "vit.c2t": "Clareza Mental",
    "vit.c2p":
      "Recupere a sensação de clareza e concentração. Uma experiência pensada para acompanhar seu bem-estar cognitivo.",
    "vit.c3t": "Recarga Rápida",
    "vit.c3p":
      "Protocolos adaptados ao ritmo de vida atual. Sessões eficientes para acompanhar sua recuperação e bem-estar sem interromper o seu dia.",

    "reel.link": "Ver no Instagram",
    "reel.v1": "Vídeo da câmara hiperbárica da Hyper IDV",
    "reel.v2": "Vídeo da Hyper IDV, Instituto de la Visión",

    "info.urgencia": "Serviço de urgência permanente",
    "info.telefono": "Atendimento telefônico<br>Segunda a sexta",
    "info.horario": "09:00 às 18:00",
    "info.contactenos": "Fale conosco por",
    "info.ubicacion": "Localização",

    "rec.titulo": "Geração Biológica",
    "rec.p":
      "Entre em uma experiência de regeneração profunda que favorece a atividade celular e acompanha o funcionamento das suas mitocôndrias, as usinas de energia do seu corpo.",
    "rec.plus": "+ Oxigênio = + Vida",
    "rec.d1t": "Regeneração Profunda",
    "rec.d1p":
      "Acelera a cicatrização e reduz a inflamação sistêmica em nível molecular.",
    "rec.d2p": "PRODUÇÃO DE CÉLULAS-TRONCO",
    "rec.d2txt":
      "Estudos demonstram que a pressão hiperbárica multiplica a liberação de células-tronco circulantes.",
    "rec.d3t": "Reparação do DNA",
    "rec.d3p": "Proteção Oxidativa",
    "rec.d4t": "Imunidade",
    "rec.d4p": "Escudo Biológico",

    "perf.titulo": "Máximo Desempenho",
    "perf.p":
      "Você não apenas se recupera, você se prepara para render ao máximo. A escolha de atletas de alto nível e profissionais que buscam potencializar seu bem-estar e desempenho.",
    "perf.1t": "ATP Boost Imediato",
    "perf.1p":
      "Otimiza o ciclo de energia das suas células para uma resistência inesgotável nas suas jornadas mais exigentes.",
    "perf.2t": "Redução do Ácido Lático",
    "perf.2p":
      "Elimina os resíduos metabólicos 40% mais rápido que a recuperação passiva tradicional.",
    "perf.3t": "Neurocondução Otimizada",
    "perf.3p":
      "Reflexos mais rápidos e uma resposta nervosa superior em situações de alta pressão.",
    "perf.tag": "DESEMPENHO",
    "perf.img":
      "Câmara hiperbárica aberta, pronta para uma sessão",

    /* --- Contacto --- */
    "contacto.titulo": "Contato · Hyper IDV · Instituto de la Visión",
    "contacto.desc":
      "Entre em contato com o andar hiperbárico do Instituto de la Visión: telefone, WhatsApp, e-mail, localização em CABA, agendamentos e perguntas frequentes.",
    "hero.h1": "Como entrar em contato",
    "hero.p": "Encontre várias formas de se comunicar conosco.",
    "medios.eyebrow": "Canais de contato",
    "medios.h2": "Estamos aqui para ajudar",
    "medios.p":
      "Escolha o canal mais conveniente para você. Respondemos no mesmo dia.",
    "medios.horario": "Segunda a sexta, das 9:00 às 18:00.",
    "medios.tel": "Por telefone",
    "medios.mail": "E-mail",
    "ubic.llegar": "Como chegar",
    "mapa.titulo": "Mapa: Marcelo Torcuato de Alvear 2261, CABA",
    "mapa.cargando": "Carregando mapa…",
    "turnos.h2": "Agende sua consulta",
    "turnos.p":
      "Reserve sua sessão no andar hiperbárico do Instituto de la Visión, com atendimento permanente e personalizado.",
    "turnos.btn": "Agendar consulta",
    "turnos.img": "Mulher querendo agendar uma consulta",
    "faq.h2": "Perguntas frequentes",
    "faq.q1": "Como agendo uma consulta?",
    "faq.a1":
      "Você pode agendar uma consulta ligando para (011) 6091-2900, de segunda a sexta das 9:00 às 18:00, pelo WhatsApp no 11-5572-2763, ou preenchendo o formulário na seção.",
    "faq.b1": "Agendar Consulta",
    "faq.q2": "Convênios que atendemos",
    "faq.a2":
      "Trabalhamos com mais de 40 convênios e planos de saúde. Você pode ver a lista completa na seção de coberturas.",
    "faq.b2": "Coberturas Médicas",
    "faq.q3": "Documentação para o atendimento",
    "faq.a3":
      "Para o seu atendimento, apresente seu documento de identidade (DNI), a carteirinha vigente do seu convênio ou plano de saúde e, se a sua cobertura exigir, o pedido ou encaminhamento médico correspondente.",

    /* --- Términos y condiciones --- */
    "tyc.titulo": "Termos e privacidade · Hyper IDV · Instituto de la Visión",
    "tyc.desc":
      "Termos de uso e privacidade do Hyper IDV, o site informativo do serviço hiperbárico do Instituto de la Visión em Buenos Aires.",
    "tyc.eyebrow": "Legal",
    "tyc.h1": "Termos e privacidade",
    "tyc.intro":
      "Condições de uso e privacidade do Hyper IDV, o site informativo do serviço hiperbárico do Instituto de la Visión.",
    "tyc.fecha": "Última atualização: 11 de dezembro de 2026",

    "tyc.s1.t": "1. Sobre este site",
    "tyc.s1.p1":
      "O Hyper IDV (hyperidv.com.ar) é um site informativo que apresenta o serviço de oxigenoterapia hiperbárica oferecido pelo Instituto de la Visión (o «Instituto») em um dos andares de seu estabelecimento, localizado na Marcelo Torcuato de Alvear 2261, Cidade Autônoma de Buenos Aires, Argentina.",
    "tyc.s1.p2": `Este site complementa o site oficial do Instituto, ${LINK_IDV}, que é a fonte oficial de informações institucionais, agendamentos, coberturas e políticas. O uso deste site implica a aceitação destes termos. Quem não concordar com eles deve abster-se de utilizá-lo.`,

    "tyc.s2.t": "2. Caráter informativo: não é aconselhamento médico",
    "tyc.s2.p1":
      "Os conteúdos deste site (textos, imagens, vídeos e dados) têm fins exclusivamente informativos e de divulgação geral. Não constituem diagnóstico, indicação de tratamento nem aconselhamento médico, e não substituem a consulta com um profissional de saúde.",
    "tyc.s2.p2":
      "A oxigenoterapia hiperbárica requer avaliação médica prévia. Sua indicação, número de sessões e possíveis contraindicações devem ser definidos por um profissional em cada caso. Os benefícios, números e estudos mencionados são referências gerais: os resultados variam de pessoa para pessoa e não são garantidos.",
    "tyc.s2.p3":
      "Em caso de emergência médica, entre em contato com o serviço de emergência (SAME, 107 na Cidade de Buenos Aires) ou dirija-se ao pronto-socorro mais próximo.",

    "tyc.s3.t": "3. Agendamentos, atendimento e coberturas",
    "tyc.s3.p1":
      "Este site não gerencia agendamentos nem pagamentos. Os pedidos de agendamento, as consultas e o atendimento são realizados pelos canais oficiais do Instituto (telefone, WhatsApp, e-mail ou seu site oficial) e se regem pelas condições do Instituto vigentes no momento. A cobertura de cada convênio ou plano de saúde depende do plano e deve ser confirmada com o Instituto antes do atendimento.",

    "tyc.s4.t": "4. Dados pessoais",
    "tyc.s4.p1": `Este site não possui formulários nem solicita dados pessoais. Se o usuário entrar em contato com o Instituto por telefone, WhatsApp ou e-mail, os dados compartilhados serão tratados pelo Instituto de acordo com sua ${linkPrivacidad("política de privacidade")} e com a Lei argentina n.º 25.326 de Proteção de Dados Pessoais.`,
    "tyc.s4.p2":
      "O titular dos dados tem direito de acessá-los, retificá-los e solicitar sua exclusão, entrando em contato com o Instituto por seus canais oficiais.",
    "tyc.s4.p3":
      "A Agência de Acesso à Informação Pública (Agencia de Acceso a la Información Pública), como órgão de controle da Lei n.º 25.326, tem a atribuição de atender às denúncias e reclamações apresentadas por quem tiver seus direitos afetados pelo descumprimento das normas de proteção de dados pessoais.",

    "tyc.s5.t": "5. Preferências, cookies e estatísticas",
    "tyc.s5.p1":
      "Para lembrar o idioma e o modo claro ou escuro escolhidos, o site salva essas duas preferências no armazenamento local do navegador do usuário. Essa informação fica apenas no seu dispositivo, não identifica a pessoa e não é enviada a nenhum servidor. As preferências podem ser apagadas a qualquer momento nas configurações do navegador.",
    "tyc.s5.p2":
      "Para entender como o site é usado e melhorá-lo, utilizamos o Google Analytics, um serviço de medição do Google. O Analytics salva cookies próprios (como <code>_ga</code>) e coleta dados estatísticos de navegação de forma agregada: páginas visitadas, tempo de permanência, tipo de dispositivo e navegador, localização aproximada (país ou cidade) e cliques nos botões de contato. Esses dados não são usados para fins publicitários nem para identificar pessoas, e o Google Analytics não armazena endereços IP.",
    "tyc.s5.p3":
      `Se você não quiser ser medido, pode bloquear ou apagar os cookies nas configurações do seu navegador ou instalar o <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">complemento de desativação do Google Analytics</a>.`,

    "tyc.s6.t": "6. Serviços e links de terceiros",
    "tyc.s6.p1":
      "Para funcionar, o site utiliza serviços de terceiros, como Google Maps (mapa de localização), Google Analytics (estatísticas de uso), Google Fonts (tipografias) e cdnjs (ícones). Ao serem carregados, esses serviços podem receber dados técnicos da conexão, como o endereço IP, e se regem por suas próprias políticas.",
    "tyc.s6.p2":
      "O site também inclui links para o site oficial do Instituto, Instagram, Facebook e WhatsApp, entre outros. O Instituto não controla nem se responsabiliza pelo conteúdo, disponibilidade ou práticas de privacidade de sites ou serviços de terceiros.",

    "tyc.s7.t": "7. Propriedade intelectual",
    "tyc.s7.p1":
      "Os textos, logotipos, marcas, imagens, vídeos e o design deste site pertencem ao Instituto de la Visión ou aos seus respectivos titulares e são protegidos pela legislação de propriedade intelectual. As marcas de terceiros que possam aparecer, como as dos equipamentos, pertencem aos seus donos. Não é permitido reproduzir, modificar ou usar estes conteúdos com fins comerciais sem autorização prévia e por escrito.",

    "tyc.s8.t": "8. Exatidão das informações e alterações",
    "tyc.s8.p1":
      "Procuramos manter as informações publicadas corretas e atualizadas, mas horários, telefones, serviços e coberturas podem mudar sem aviso prévio. Em caso de divergência, prevalecem as informações dos canais oficiais do Instituto. Estes termos podem ser modificados a qualquer momento; a versão vigente é a publicada nesta página, com sua data de atualização.",

    "tyc.s9.t": "9. Limitação de responsabilidade",
    "tyc.s9.p1":
      "Na medida permitida por lei, o Instituto não será responsável por danos decorrentes de decisões tomadas exclusivamente com base nas informações deste site, de interrupções ou erros técnicos do site, nem do conteúdo ou funcionamento de serviços de terceiros. Nada do disposto nestes termos limita os direitos que a legislação vigente, incluída a de defesa do consumidor, reconhece aos usuários.",

    "tyc.s10.t": "10. Idiomas",
    "tyc.s10.p1":
      "Este site está disponível em espanhol, inglês e português. As traduções são oferecidas como cortesia; em caso de qualquer diferença de interpretação, prevalece a versão em espanhol.",

    "tyc.s11.t": "11. Lei aplicável e foro",
    "tyc.s11.p1":
      "Estes termos se regem pelas leis da República Argentina. Qualquer controvérsia será submetida aos tribunais ordinários da Cidade Autônoma de Buenos Aires, sem prejuízo da jurisdição que corresponda ao usuário na qualidade de consumidor.",

    "tyc.s12.t": "12. Contato",
    "tyc.s12.p1":
      "Para dúvidas sobre estes termos, o usuário pode entrar em contato com o Instituto de la Visión:",
    "tyc.s12.dir": "<b>Endereço:</b> Marcelo Torcuato de Alvear 2261, CABA",
    "tyc.s12.tel": "<b>Telefone:</b> (011) 6091-2900",
    "tyc.s12.mail": `<b>E-mail:</b> ${LINK_MAIL}`,
  },
};
