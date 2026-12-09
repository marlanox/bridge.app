import { site, plans, addons, offer } from './config.mjs';
import { services } from './data/services.mjs';
import { audiences } from './data/audiences.mjs';
import { locations, regions, travelRule, travelRuleEs } from './data/locations.mjs';
import { esc, makeLinker, leadForm, faqBlock, faqSchema } from './layout.mjs';
import { sceneSvg, landSvg } from './scene.mjs';
import { heroArt } from './heroart.mjs';
import { mix } from './config.mjs';

export const checkpoints = {
  en: [
    ['Exterior', ['Roof line, gutters and downspouts', 'Walls, stucco and paint for cracks', 'Windows and screens', 'Fences, gates and latches', 'Exterior lights and timers', 'Drainage and standing water', 'Water meter read for hidden leaks']],
    ['Entry & signs of occupancy', ['Every exterior door and lock tested', 'Garage doors and side entries', 'Signs of forced entry', 'Signs someone is living in the home', 'Alarm system status', 'Police authorization letter current']],
    ['Interior · with your key', ['Ceilings for water stains', 'Floors around toilets, tubs and sinks', 'Walls and windows for moisture or mold', 'Odors, pests and droppings', 'Smoke and CO detectors', 'Doors and windows locked inside', 'Blinds and lights set to look lived-in']],
    ['Systems · with your key', ['Run every tap and flush every toilet', 'Water heater and supply lines', 'HVAC running and thermostat setting', 'Fridge and freezer temperatures', 'Electrical panel and outages', 'Pool and spa equipment', 'Irrigation timer and leaks']],
    ['Lived-in look', ['Flyers and door hangers removed', 'Packages moved out of sight', 'Bins moved on collection day']],
    ['Landscape & city code', ['Branches over sidewalks and roofs', 'Dry brush and fire clearance', 'Lawn and planters cared for', 'City or HOA notices posted']],
  ],
  es: [
    ['Exterior', ['Techo, canaletas y bajantes', 'Paredes y estuco', 'Ventanas y mosquiteros', 'Cercas, rejas y cerrojos', 'Luces exteriores y temporizadores', 'Drenaje y agua estancada', 'Lectura del medidor de agua']],
    ['Entradas y ocupación', ['Cada puerta y cerradura', 'Garaje y entradas laterales', 'Señales de entrada forzada', 'Señales de que alguien vive allí', 'Estado de la alarma', 'Carta de autorización policial vigente']],
    ['Interior · con su llave', ['Techos y manchas de agua', 'Pisos junto a baños y lavabos', 'Humedad y moho', 'Olores y plagas', 'Detectores de humo y CO', 'Puertas y ventanas cerradas', 'Persianas y luces para que parezca habitada']],
    ['Sistemas · con su llave', ['Abrir llaves y descargar inodoros', 'Calentador y tuberías', 'Aire acondicionado y termostato', 'Temperatura del refrigerador', 'Panel eléctrico', 'Equipo de piscina y spa', 'Riego y fugas']],
    ['Aspecto habitado', ['Volantes retirados', 'Paquetes fuera de la vista', 'Botes de basura en su día']],
    ['Jardín y código municipal', ['Ramas sobre aceras y techos', 'Maleza seca y prevención de incendios', 'Césped y jardineras', 'Avisos de la ciudad o HOA']],
  ],
};

export const generalFaqs = {
  en: [
    ['What exactly is home watch?', 'Scheduled visits to your empty home. We walk the whole property outside, check doors, windows, roof, yard and the water meter, send photos the same day and act fast if something is wrong.'],
    ['Do you go inside my home?', 'Only if you want us to. Every plan starts outside. When you are ready to trust us with a key, we add interior checks: taps, toilets, ceilings, AC and fridge. Keys are coded, kept in a safe and every use is logged.'],
    ['What if I need an extra visit?', 'Ask in the portal or call us. An extra visit on request is $99, for example after a storm warning or before guests arrive.'],
    ['Is mail included?', 'Flyers and packages are always removed so the house does not look empty. Full mail handling (collecting, scanning every envelope and forwarding) is a $49/mo add-on to any plan.'],
    ['How is this different from a property manager?', 'Property managers handle tenants and rent. We look after homes where no one is living, and we never take a percentage of rent.'],
    ['Are you a security company?', 'No. We do not provide guards, patrols or alarm monitoring. We visit on a schedule, document what we see and coordinate the next step with you.'],
    ['Is there a long contract?', 'No. Plans are month to month. Cancel any time with 30 days’ notice.'],
    ['How do you keep my keys safe?', 'Keys are coded, never labeled with your address, and stored in a locked safe. Every key use is logged in your portal.'],
    ['Which areas do you cover?', 'All of Southern California: Los Angeles, the South Bay, Calabasas, Orange County, Montecito, Palm Springs and San Diego. Standard prices within 30 miles of our Santa Monica office; farther out we add a travel fee, quoted for your home.'],
  ],
  es: [
    ['¿Qué es exactamente la vigilancia de casas?', 'Visitas programadas a su casa vacía. Recorremos toda la propiedad por fuera, revisamos puertas, ventanas, techo, jardín y el medidor de agua, y enviamos fotos el mismo día.'],
    ['¿Entran a mi casa?', 'Solo si usted quiere. Todos los planes empiezan por fuera. Cuando nos confíe una llave, agregamos revisiones interiores. Las llaves están codificadas y cada uso queda registrado.'],
    ['¿Y si necesito una visita extra?', 'Pídala en el portal o llámenos. Una visita extra cuesta $99, por ejemplo antes de una tormenta o de que lleguen invitados.'],
    ['¿El correo está incluido?', 'Siempre retiramos volantes y paquetes. El manejo completo del correo (recoger, escanear y reenviar) cuesta $49 al mes en cualquier plan.'],
    ['¿Son una empresa de seguridad?', 'No. No ofrecemos guardias, patrullas ni monitoreo de alarmas. Visitamos en un horario, documentamos lo que vemos y coordinamos el siguiente paso con usted.'],
    ['¿Hay contrato a largo plazo?', 'No. Los planes son mes a mes. Puede cancelar con 30 días de aviso.'],
    ['¿Cómo protegen mis llaves?', 'Las llaves se codifican, nunca llevan su dirección y se guardan en una caja fuerte. Cada uso queda registrado.'],
    ['¿Hablan español?', 'Sí. Nuestro equipo trabaja en inglés y en español, y también nuestros informes.'],
    ['¿Qué zonas cubren?', 'Todo el Sur de California. Precios estándar dentro de 30 millas de Santa Monica; más lejos se agrega un cargo de traslado.'],
  ],
};

const icons = [
  '<path d="M3 11.5 12 4l9 7.5M5.5 9.8V20h13V9.8M10 20v-5h4v5"/>',
  '<rect x="3" y="7" width="18" height="13" rx="1"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7l1.6-2.6h3.8L15.5 7"/>',
  '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2.5"/>',
  '<path d="M12 21v-6M12 3.5c-3.6 0-6 2.8-6 5.8 0 3 2.6 5.2 6 5.2s6-2.2 6-5.2c0-3-2.4-5.8-6-5.8zM8 21h8"/>',
  '<path d="M12 3.5c3.8 4.6 6 7.8 6 10.8a6 6 0 0 1-12 0c0-3 2.2-6.2 6-10.8z"/>',
  '<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.4 10.9V16h6.8v-2.1A6 6 0 0 0 12 3z"/>',
];

const tIcons = [
  '<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
  '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
  '<rect x="3" y="7" width="18" height="13" rx="1"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7l1.6-2.6h3.8L15.5 7"/>',
  '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
];

const T = {
  en: {
    title: 'Home Watch Los Angeles & Southern California | Mansionly',
    description: 'Home watch for empty and second homes in Los Angeles and Southern California. Weekly visits and a dated photo report the same day. From $189/mo.',
    eyebrow: 'White-glove home watch · Southern California',
    h1: 'Home watch for empty and second homes in Los Angeles and Southern California.',
    lead: 'Your house can’t call you. We can. An empty home cannot tell you about a broken window, a leak or someone moving in. We walk the property, photograph it and call you the minute something is wrong.',
    chips: ['The same person every visit', 'Dated photo report', 'From $189/mo · month to month', 'English & Español'],
    tband: [['The same person every visit', 'One home watcher learns your home, so changes stand out.'], ['White-glove, every visit', 'The same person, in uniform, with gloves and shoe covers inside your home.'], ['Proof of every visit', 'Timestamped, location-tagged photos, the same day.'], ['Keys coded, never labeled', 'Kept in a safe, every use logged. Month to month, no markups.']],
    cta1: 'Book a free walkthrough', cta2: 'See plans', scroll: 'Scroll',
    logHead: ['Example layout', 'Tuesday · 6:42 pm'],
    log: [['6:42', 'Arrived · gate and front door'], ['6:45', 'Windows, side doors, garage'], ['6:49', 'Roof line, gutters, trees'], ['6:53', 'Pool, yard and irrigation'], ['6:56', 'Water meter: no flow'], ['6:58', 'Flyers and packages removed'], ['7:02', 'Dated photo report sent']],
    logFoot: ['Your home watcher', 'All clear'],
    trust: [],
    inclEyebrow: 'Every visit includes', inclH: 'The whole property, from the outside. Every visit.',
    incl: [
      ['A walk around the whole property', 'Every door, window, gate and fence, the roof line, gutters, yard and pool. The same route every visit, so nothing is skipped.'],
      ['Photo report the same day', 'Timestamped, location-tagged photos on your phone within two hours. Saved forever, ready for your insurer.'],
      ['Squatters and break-ins', 'Broken glass, a forced lock, a mattress by the pool house. If someone got in or is staying there, we call the police and you right away.'],
      ['Leaks, without going inside', 'We read the water meter on every visit. If it moves while nobody is home, there is a leak, and you hear about it that day.'],
      ['A home that does not look empty', 'Flyers, door hangers and packages removed, bins moved. An empty-looking house is the first thing thieves and squatters look for.'],
      ['Inside too, when you are ready', 'Most owners start outside. When you trust us with a key, we add interior checks: taps, toilets, ceilings, AC and fridge.'],
    ],
    factsEyebrow: 'Why it matters', factsH: 'An empty home is the most expensive home to own.',
    facts: [
      ['30–60 days', 'Insurance stops being simple', 'Many home policies limit coverage once a house sits vacant this long. Our dated reports prove it was checked.'],
      ['1 week', 'The difference between a repair and a renovation', 'A slow leak found in week one is a plumber. Found in month two, it is new floors, mold and a claim.'],
      ['Months', 'To remove squatters in California', 'Getting someone out through the courts can take months. A weekly visit and a lived-in look keep them from coming in.'],
      ['$0', 'In city fines, if we see it first', 'Overgrown trees, dry brush and code notices bring fines. We spot them early and fix them before the city does.'],
    ],
    plansEyebrow: 'Plans', plansH: 'Choose how often we come.', plansP: 'Every plan starts outside: the whole property walked, photographed and reported the same day. Higher plans add interior checks once you trust us with a key. Mail, trees and city-code watch are separate, so you pay only for what you use.',
    choose: 'Choose', mostChosen: 'Every week', perMonth: '/mo', addH: 'Add only what you need', compare: 'Build your plan and see the exact price',
    trustEyebrow: 'Why owners trust us', trustH: 'You hand us the keys. Here is what you get in return.',
    trustList: [
      ['The same person every visit', 'One home watcher learns your home. The same route, every time.'],
      ['A dated photo report', 'Timestamped, location-tagged photos in your portal the same day.'],
      ['Your keys, coded', 'Never labeled with your address, kept in a safe, every use logged.'],
      ['A written checklist', 'The same checkpoints outside, and inside once you give us a key.'],
      ['A real office', site.address.street + ', ' + site.address.city + '. Come and meet us.'],
      ['No long contract', 'Month to month. Cancel with 30 days’ notice.'],
      ['No markups', 'When a vendor is needed, you pay their price, with the receipt.'],
      ['English & Español', 'Our team and our reports, in both languages.'],
    ],
    howEyebrow: 'How it works', howH: 'From the first call to the first report.',
    steps: [['Free walkthrough', 'We meet you or your representative at the home, or by video, and learn how it works.'], ['Keys and emergency plan', 'Keys are coded and stored. We agree what to do in an emergency and set the visit schedule.'], ['Visits begin', 'The same person every visit, the same checklist, a dated photo report the same day.'], ['Everything in one place', 'Reports, photos, requests and invoices in your private portal.']],
    visitEyebrow: 'Each visit', visitH: 'What happens on a visit.', visitP: 'The same person follows the same order, then sends a dated photo report.',
    visit: [['Arrive', 'Your home watcher walks the property on the agreed day.'], ['Outside first', 'Doors, windows, gates, the roof line, the yard and the water meter.'], ['Inside, if you gave us a key', 'Taps, ceilings, HVAC and the fridge. Not until you ask.'], ['Report the same day', 'A dated photo report in your portal, with anything that changed called out.']],
    reportEyebrow: 'Example layout', reportH: 'A dated photo report, after every visit.', reportP: 'This is an example of the layout. It is not a client report. There is no address and no name.',
    checkEyebrow: 'The full checklist', checkH: '34 checkpoints, every visit.', checkP: 'The same list every time, photographed every time. So when something changes, we notice.',
    portalEyebrow: 'Your private portal', portalH: 'Every visit, every photo. On your phone.', portalP: 'See your home’s full history, approve a vendor, request an extra visit or message us from anywhere. Your family, attorney or agent can get their own access.', portalCta: 'Preview the portal',
    portalItems: [['Visit report · all clear', 'Example · same day', ''], ['Dated photos', 'Example layout', ''], ['Water meter · no flow', 'Example note', ''], ['Checklist complete', 'Example layout', '']],
    offerP: 'Refer a friend and you both get one month free.', offerCta: 'Ask about the founding rate', referral: 'How referrals work',
    moreEyebrow: 'When you need more', moreH: 'One trusted team for everything else your home needs.', moreP: 'Most clients start with home watch. When they need more, the same people take care of it: vendors, arrivals, mail, preparing and selling the home, and acting on their behalf.', whoLabel: 'Who we work with',
    areasEyebrow: 'Where we work', areasH: 'All of Southern California.',
    faqEyebrow: 'Questions', faqH: 'Straight answers.', allFaq: 'All questions',
    endEyebrow: 'Start here', endH: 'See what we would check at your home.', endP: 'Book a free 30-minute walkthrough. We show you exactly what we look for, and you keep the written risk check even if you do not sign up.',
  },
  es: {
    title: 'Vigilancia de casas en Los Ángeles | Mansionly',
    description: 'Vigilancia de casas vacías y segundas residencias en Los Ángeles y el sur de California. Visitas e informe con fotos el mismo día. Desde $189/mes.',
    eyebrow: 'Vigilancia de casas de guante blanco · Sur de California',
    h1: 'Vigilancia de casas vacías y segundas residencias en Los Ángeles y el sur de California.',
    lead: 'Su casa no puede llamarle. Nosotros sí. Una casa vacía no puede avisarle de una ventana rota, una fuga o alguien que se mudó. Recorremos la propiedad, la fotografiamos y le llamamos en cuanto algo anda mal.',
    chips: ['La misma persona en cada visita', 'Informe con fotos y fecha', 'Desde $189/mes · mes a mes', 'English & Español'],
    tband: [['La misma persona en cada visita', 'Quien visita su casa la conoce y nota cualquier cambio.'], ['Guante blanco en cada visita', 'La misma persona, de uniforme, con guantes y cubrezapatos dentro de su casa.'], ['Prueba de cada visita', 'Fotos con fecha, hora y ubicación, el mismo día.'], ['Llaves codificadas', 'En caja fuerte, cada uso registrado. Mes a mes, sin recargos.']],
    cta1: 'Reserve una visita gratis', cta2: 'Ver planes', scroll: 'Desplace',
    logHead: ['Ejemplo de formato', 'Martes · 6:42 pm'],
    log: [['6:42', 'Llegada · reja y puerta principal'], ['6:45', 'Ventanas, puertas laterales, garaje'], ['6:49', 'Techo, canaletas, árboles'], ['6:53', 'Piscina, jardín y riego'], ['6:56', 'Medidor de agua: sin flujo'], ['6:58', 'Volantes y paquetes retirados'], ['7:02', 'Informe con fecha enviado']],
    logFoot: ['Quien visita su casa', 'Todo en orden'],
    trust: ['La misma persona cada visita', 'Informe con fotos el mismo día', 'English & Español', 'Oficina en Santa Monica'],
    inclEyebrow: 'Cada visita incluye', inclH: 'Toda la propiedad, por fuera. En cada visita.',
    incl: [
      ['Recorrido por toda la propiedad', 'Cada puerta, ventana, reja y cerca, el techo, las canaletas, el jardín y la piscina. La misma ruta en cada visita.'],
      ['Informe con fotos el mismo día', 'Fotos con fecha, hora y ubicación en su teléfono en dos horas. Guardadas para siempre.'],
      ['Okupas y robos', 'Vidrios rotos, una cerradura forzada, señales de que alguien se queda allí. Llamamos a la policía y a usted de inmediato.'],
      ['Fugas, sin entrar', 'Leemos el medidor de agua en cada visita. Si se mueve sin nadie en casa, hay una fuga, y usted lo sabe ese mismo día.'],
      ['Una casa que no parece vacía', 'Retiramos volantes y paquetes y movemos los botes de basura. Una casa que parece vacía atrae problemas.'],
      ['También por dentro, cuando quiera', 'Muchos empiezan por fuera. Cuando nos confíe una llave, agregamos revisiones interiores.'],
    ],
    factsEyebrow: 'Por qué importa', factsH: 'Una casa vacía es la casa más cara de mantener.',
    facts: [
      ['30–60 días', 'El seguro deja de ser simple', 'Muchas pólizas limitan la cobertura cuando la casa está vacía tanto tiempo. Nuestros informes prueban que se revisó.'],
      ['1 semana', 'Entre una reparación y una remodelación', 'Una fuga encontrada en la primera semana es un plomero. En el segundo mes, son pisos nuevos y moho.'],
      ['Meses', 'Para sacar okupas en California', 'El proceso judicial puede tardar meses. Una visita semanal evita que entren.'],
      ['$0', 'En multas, si lo vemos primero', 'Árboles, maleza y avisos de código traen multas. Los detectamos antes que la ciudad.'],
    ],
    plansEyebrow: 'Planes', plansH: 'Elija cada cuánto venimos.', plansP: 'Todos los planes empiezan por fuera: la propiedad recorrida, fotografiada e informada el mismo día. Los planes superiores agregan revisiones interiores cuando nos confía una llave. El correo y el control de árboles y código se pagan aparte.',
    choose: 'Elegir', mostChosen: 'Cada semana', perMonth: '/mes', addH: 'Agregue solo lo que necesita', compare: 'Arme su plan y vea el precio exacto',
    trustEyebrow: 'Por qué confían en nosotros', trustH: 'Usted nos da las llaves. Esto es lo que recibe.',
    trustList: [
      ['La misma persona en cada visita', 'Quien visita su casa la conoce. La misma ruta, siempre.'],
      ['Informe con fecha', 'Fotos con fecha, hora y ubicación en su portal el mismo día.'],
      ['Llaves codificadas', 'Nunca con su dirección, guardadas en caja fuerte.'],
      ['Una lista escrita', 'Los mismos puntos por fuera, y por dentro cuando nos da una llave.'],
      ['Oficina real', site.address.street + ', ' + site.address.city + '.'],
      ['Sin contrato largo', 'Mes a mes. Cancele con 30 días de aviso.'],
      ['Sin recargos', 'Paga el precio del proveedor, con recibo.'],
      ['English & Español', 'Equipo e informes en ambos idiomas.'],
    ],
    howEyebrow: 'Cómo funciona', howH: 'De la primera llamada al primer informe.',
    steps: [['Visita gratis', 'Nos reunimos en la casa, o por video, y aprendemos cómo funciona.'], ['Llaves y plan de emergencia', 'Codificamos las llaves y acordamos qué hacer en una emergencia.'], ['Comienzan las visitas', 'La misma persona, la misma lista, informe con fecha el mismo día.'], ['Todo en un lugar', 'Informes, fotos, solicitudes y facturas en su portal.']],
    visitEyebrow: 'Cada visita', visitH: 'Qué ocurre en una visita.', visitP: 'La misma persona sigue el mismo orden y luego envía un informe con fotos y fecha.',
    visit: [['Llegada', 'Quien visita su casa recorre la propiedad el día acordado.'], ['Primero por fuera', 'Puertas, ventanas, rejas, techo, jardín y el medidor de agua.'], ['Por dentro, si nos dio una llave', 'Llaves de agua, techos, aire y refrigerador. Solo cuando usted lo pide.'], ['Informe el mismo día', 'Un informe con fotos y fecha en su portal, con cualquier cambio señalado.']],
    reportEyebrow: 'Ejemplo de formato', reportH: 'Un informe con fotos y fecha, después de cada visita.', reportP: 'Esto es un ejemplo del formato. No es el informe de un cliente. No hay dirección ni nombre.',
    checkEyebrow: 'La lista completa', checkH: '34 puntos en cada visita.', checkP: 'La misma lista cada vez, con fotos cada vez.',
    portalEyebrow: 'Su portal privado', portalH: 'Cada visita, cada foto. En su teléfono.', portalP: 'Vea el historial de su casa, apruebe un proveedor o pida una visita extra desde cualquier lugar.', portalCta: 'Ver el portal',
    portalItems: [['Informe · todo en orden', 'Ejemplo · el mismo día', ''], ['Fotos con fecha', 'Ejemplo de formato', ''], ['Medidor de agua · sin flujo', 'Nota de ejemplo', ''], ['Lista completa', 'Ejemplo de formato', '']],
    offerP: 'Recomiende a un amigo y ambos reciben un mes gratis.', offerCta: 'Preguntar por la tarifa fundadora', referral: 'Cómo funcionan las referencias',
    moreEyebrow: 'Cuando necesite más', moreH: 'Un solo equipo de confianza para todo lo demás.', moreP: 'La mayoría empieza con la vigilancia. Cuando necesitan más, las mismas personas se encargan: proveedores, llegadas, correo, preparar y vender la casa.', whoLabel: 'Con quién trabajamos',
    areasEyebrow: 'Dónde trabajamos', areasH: 'Todo el Sur de California.',
    faqEyebrow: 'Preguntas', faqH: 'Respuestas directas.', allFaq: 'Todas las preguntas',
    endEyebrow: 'Empiece aquí', endH: 'Vea lo que revisaríamos en su casa.', endP: 'Reserve una visita gratis de 30 minutos. Se queda con el informe de riesgos aunque no contrate.',
  },
};

export function homePage(lang = 'en') {
  const es = lang === 'es';
  const path = es ? 'es/index' : 'index';
  const { link } = makeLinker(path);
  const t = T[lang];
  const tStep = [0.05, 0.16, 0.28, 0.4, 0.52, 0.68, 0.8];
  const log = t.log.map(([time, txt], i) => `<li style="--t:${tStep[i]}"><time>${time}</time><i></i><span>${txt}</span></li>`).join('');
  const incl = t.incl.map(([h, p], i) => `<div class="rv"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[i]}</svg><h3>${h}</h3><p>${p}</p></div>`).join('');
  const facts = t.facts.map(([b, h, p]) => `<div class="rv"><b>${b}</b><h3>${h}</h3><p>${p}</p></div>`).join('');
  const startLink = link(es ? 'es/contacto' : 'get-started');
  const plansHtml = plans.map((p) => `<div class="plan${p.featured ? ' featured' : ''}">${p.featured ? `<span class="badge">${t.mostChosen}</span>` : ''}<h3>${p.name}</h3><p class="small" style="opacity:.8">${es ? p.es.cadence : p.cadence}</p><div class="amt">$${p.price}<small>${t.perMonth}</small></div><ul>${(es ? p.es.features : p.features).map((f) => `<li>${f}</li>`).join('')}</ul><a class="btn${p.featured ? '' : ' line'}" href="${startLink}?plan=${p.id}">${t.choose} ${p.name}</a></div>`).join('');
  const addHtml = addons.filter((a) => ['inside', 'mail', 'code', 'visit', 'vendor', 'arrival'].includes(a.id)).map((a) => `<div><b>$${a.price}</b><span>${es ? a.es : a.name}</span><small>${a.unit === '/mo' ? (es ? 'al mes' : 'per month') : es ? 'por uso' : a.unit}</small></div>`).join('');
  const trustL = t.trustList.map(([h, p]) => `<div class="rv"><h3>${h}</h3><p>${p}</p></div>`).join('');
  const steps = t.steps.map(([h, p]) => `<li class="rv"><h3>${h}</h3><p class="muted">${p}</p></li>`).join('');
  const visit = t.visit.map(([h, p]) => `<li class="rv"><h3>${h}</h3><p class="muted">${p}</p></li>`).join('');
  const checks = checkpoints[lang].map(([h, items]) => `<div class="rv"><h3>${h} <span>${items.length}</span></h3><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('');
  const pItems = t.portalItems.map(([a, b, c]) => `<div class="item"><span class="dot ${c}"></span><span>${a}</span><small>${b}</small></div>`).join('');
  const more = services.filter((s) => s.slug !== 'home-watch').map((s) => `<a href="${link(s.slug)}">${esc(s.name)}</a>`).join('');
  const who = audiences.map((a) => `<a href="${link('for/' + a.slug)}">${esc(a.name)}</a>`).join('');
  const areas = regions.map((r) => { const ls = locations.filter((l) => (l.region || 'Los Angeles') === r); return ls.length ? `<div class="region"><p class="eyebrow">${r}</p><ul class="links">${ls.map((l) => `<li><a href="${link('home-watch/' + l.slug)}">${l.name}</a></li>`).join('')}</ul></div>` : ''; }).join('');
  const faqs = generalFaqs[lang];


  const D = es ? {
    eye: 'Mansionly · Más allá de Home Watch', h: 'Cuando la casa necesita más que una visita.',
    p: 'Home Watch es lo que hacemos cada semana. Cuando necesita más, el mismo equipo se encarga a través de tres divisiones, con una sola llamada y las mismas fotos.',
    core: 'Servicio principal', more: 'Ver servicio', price: 'Ver precios',
    hw: ['Home Watch', 'Cuidada como si nunca se hubiera ido.', 'Visitas programadas a su casa vacía. Revisamos toda la propiedad por fuera, leemos el medidor de agua y le enviamos el informe con fotos el mismo día.', [['34', 'puntos en cada visita'], ['2 h', 'informe con fotos'], ['$189', 'desde, al mes']]],
    divs: [['Concierge', 'Un mensaje. Hecho, con fotos.', [['vendor-contractor-access', 'Acceso de proveedores'], ['pre-arrival-preparation', 'Preparación de llegada'], ['renovation-oversight', 'Supervisión de obras']], 'concierge'],
      ['Estates', 'De cuidada a vendida.', [['pre-sale-preparation-staging', 'Preparación y staging'], ['vacant-listing-care', 'Casas en venta vacías'], ['sell-your-home', 'Venta con agente licenciado']], 'es/vender'],
      ['Private Office', 'Sus manos en California.', [['power-of-attorney-services', 'Poder notarial'], ['estate-property-care', 'Sucesiones y herencias'], ['insurance-vacancy-inspections', 'Informes para seguros']], 'power-of-attorney-services']],
    trust: t.tband.map((x) => x[0])
  } : {
    eye: 'Mansionly · Beyond home watch', h: 'When the house needs more than a visit.',
    p: 'Home watch is what we do every week. When you need more, the same team handles it through three divisions, with one call and the same photo proof.',
    core: 'Our core service', more: 'Explore', price: 'See pricing',
    hw: ['Home Watch', 'Kept as if you never left.', 'Scheduled visits to your empty home. The whole property checked from the outside, the water meter read, and a photo report on your phone the same day.', [['34', 'points every visit'], ['2 hrs', 'to your photo report'], ['$189', 'from, per month']]],
    divs: [['Concierge', 'One message. Done, with photos.', [['vendor-contractor-access', 'Vendor access'], ['pre-arrival-preparation', 'Arrival preparation'], ['renovation-oversight', 'Renovation oversight']], 'concierge'],
      ['Estates', 'From kept to sold.', [['pre-sale-preparation-staging', 'Pre-sale prep & staging'], ['vacant-listing-care', 'Vacant listing care'], ['sell-your-home', 'Sell with our licensed agent']], 'sell'],
      ['Private Office', 'Your hands in California.', [['power-of-attorney-services', 'Power of attorney'], ['estate-property-care', 'Estate & probate homes'], ['insurance-vacancy-inspections', 'Insurance-ready reports']], 'power-of-attorney-services']],
    trust: t.tband.map((x) => x[0])
  };
  const lock = (sub) => `<span class="dlock"><span class="wm"><span class="wm-m">m</span>ansionly<span class="wm-m">.</span></span><b>${sub}</b></span>`;
  const divisionsHtml = `<section class="divs" aria-label="${D.eye}"><div class="wrap">
  <div class="divs-head"><span class="eyebrow">${D.eye}</span><h2>${D.h}</h2><p class="lead">${D.p}</p></div>
  <div class="divs-grid">
    <a class="dcore" hidden href="${link('home-watch')}">
      <span class="dnum">01 · ${D.core}</span>${lock(D.hw[0])}
      <p class="dtag">${D.hw[1]}</p><p class="ddesc">${D.hw[2]}</p>
      <div class="dfacts">${D.hw[3].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
      <span class="dgo">${D.more} →</span>
    </a>
    ${D.divs.map(([n, tag, subs, main], i) => `<div class="dcard"><span class="dnum">0${i + 2}</span>${lock(n)}<p class="dtag">${tag}</p><ul>${subs.map(([sl, nm]) => `<li><a href="${link(sl)}">${nm}</a></li>`).join('')}</ul><a class="dgo" href="${link(main)}">${D.more} →</a></div>`).join('')}
  </div>
  <p class="eyebrow" style="margin:40px 0 14px">${t.whoLabel}</p>
  <div class="more-svcs">${who}</div>
</div></section>`;
  const trustHtml = `<ul class="dtrust">${D.trust.map((x, i) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${tIcons[i]}</svg>${x}</li>`).join('')}</ul>`;


  const M = es ? {
    eye: 'Arme su propio plan', h: 'Elija solo lo que necesita.',
    p: 'Marque los servicios que quiere, a precios del mercado de Los Ángeles. Con 3 o más, 10% de descuento cada mes. La poda y los trabajos puntuales se cotizan, y los proveedores se pagan a costo.',
    sub: 'Subtotal', off: 'Descuento por 3+ servicios', tot: 'Su precio', mo: '/mes', none: 'Elija al menos un servicio', cta: 'Pedir este plan',
    more: 'Agregue {n} más para 10% de descuento', yes: '10% de descuento aplicado',
    laterH: 'Y cuando llegue el momento de vender', laterP: 'El mismo equipo prepara, muestra y vende la casa. Presupuesto según su casa; con cualquier plan, 10% de descuento.',
    later: [['sell-your-home', 'Vender con nuestro agente licenciado'], ['vacant-listing-care', 'Open houses mientras usted está lejos'], ['pre-sale-preparation-staging', 'Staging antes de las fotos'], ['pre-sale-preparation-staging', 'Arreglos cosméticos antes de vender'], ['renovation-oversight', 'Supervisión de obras'], ['pre-sale-preparation-staging', 'Interiorismo con su presupuesto'], ['pre-sale-preparation-staging', 'Staging de un día para las fotos'], ['pre-sale-preparation-staging', 'Sesión de fotos y video']]
  } : {
    eye: 'Build your own', h: 'Pick only what you need.',
    p: 'Tick the services you want, at Los Angeles market prices. Choose 3 or more and save 10% every month. Tree trimming and one-off jobs are quoted, vendor work is billed at cost.',
    sub: 'Subtotal', off: '3+ services discount', tot: 'Your price', mo: '/mo', none: 'Pick at least one service', cta: 'Request this plan',
    more: 'Add {n} more to save 10%', yes: '10% discount applied',
    laterH: 'And when the time comes to sell', laterP: 'The same team prepares, shows and sells the home. Quoted for your home and budget; clients on any plan save 10%.',
    later: [['sell-your-home', 'Sell with our licensed agent'], ['vacant-listing-care', 'Open houses while you are away'], ['pre-sale-preparation-staging', 'Staging before the photos'], ['pre-sale-preparation-staging', 'Cosmetic refresh before a sale'], ['renovation-oversight', 'Oversight of any work on the house'], ['pre-sale-preparation-staging', 'Interior design on your budget'], ['pre-sale-preparation-staging', 'One-day photo staging'], ['pre-sale-preparation-staging', 'Photo & video shoot']]
  };
  const mixHtml = `<section class="sec" id="build"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${M.eye}</span><h2>${M.h}</h2><p class="lead">${M.p}</p></div>
  <div class="mix" data-mix data-at="${mix.discountAt}" data-off="${mix.discount}">
    <div class="mix-opts">${mix.items.map((it) => { const [n, d] = es ? it.es : it.en; return `<label class="mopt"><input type="checkbox" name="mix" value="${it.id}" data-price="${it.price}"${it.group ? ` data-group="${it.group}"` : ''}><span><b>${n}</b><small>${d}</small></span><em>$${it.price}<small>${M.mo}</small></em></label>`; }).join('')}</div>
    <aside class="mix-tot">
      <div class="mrow"><span>${M.sub}</span><span data-sub>$0</span></div>
      <div class="mrow moff"><span>${M.off}</span><span data-off-amt>−$0</span></div>
      <div class="mbig"><span>${M.tot}</span><b><span data-total>$0</span><small>${M.mo}</small></b></div>
      <p class="mhint" data-hint data-none="${M.none}" data-more="${M.more}" data-yes="${M.yes}">${M.none}</p>
      <a class="btn arrow" data-mix-go href="#start">${M.cta}</a>
    </aside>
  </div>
  <div class="later"><h3>${M.laterH}</h3><p class="muted">${M.laterP}</p><div class="more-svcs">${M.later.map(([sl, n]) => `<a href="${link(sl)}">${n}</a>`).join('')}</div><p><a href="${link(es ? 'es/vender' : 'sell')}">${es ? 'Todo sobre vender y preparar la casa' : 'Everything about selling and pre-sale'} →</a></p></div>
</div></section>`;

  const body = `
<section class="scene" id="top" aria-label="${es ? 'Introducción' : 'Introduction'}">
  <div class="stage">
    <div class="sky"></div><div class="night"></div><div class="stars"></div>
    <div class="land">${landSvg()}<div class="ground"></div></div>
    <div class="wrap copy on-dark">
      <div class="hero-in">
        <span class="eyebrow" style="color:var(--slate)">${t.eyebrow}</span>
        <h1 style="margin-top:18px">${t.h1}</h1>
        <p class="lead">${t.lead}</p>
        <div class="row"><a class="btn arrow" href="#start">${t.cta1}</a><a class="btn line" href="#plans">${t.cta2}</a><a class="tel" href="tel:${site.phoneE164}">${site.phone}</a></div>
        <div class="hero-trust">${t.chips.map((c) => `<span>${c}</span>`).join('')}</div>
      </div>
      <div class="log" aria-label="${es ? 'Ejemplo de registro de visita' : 'Example visit log'}">
        <div class="log-h"><span>${t.logHead[0]}</span><span>${t.logHead[1]}</span></div>
        <ol>${log}</ol>
        <div class="log-f"><span>${t.logFoot[0]}</span><b>${t.logFoot[1]}</b></div>
      </div>
    </div>
    ${heroArt()}
    <span class="cue" aria-hidden="true">${t.scroll}</span>
  </div>
</section>
<section class="sec stone"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.factsEyebrow}</span><h2>${t.factsH}</h2></div>
  <div class="facts">${facts}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.inclEyebrow}</span><h2>${t.inclH}</h2></div>
  <div class="incl">${incl}</div>
  ${trustHtml}
</div></section>

<section class="sec stone" id="plans"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.plansEyebrow}</span><h2>${t.plansH}</h2><p class="lead">${t.plansP}</p></div>
  <div class="plans rv">${plansHtml}</div>
  <h3 style="margin-top:40px">${t.addH}</h3>
  <div class="addons">${addHtml}</div>
  <p class="member">${es ? 'Con cualquier plan: 10% de descuento en todos los extras y servicios adicionales.' : 'On any plan: 10% off every add-on and extra service.'}</p>
  <p style="margin-top:22px"><a href="${link(es ? 'es/precios' : 'pricing')}">${t.compare} →</a></p>
</div></section>

${mixHtml}

<section class="sec"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.howEyebrow}</span><h2>${t.howH}</h2></div>
  <ol class="steps">${steps}</ol>
</div></section>

<section class="sec stone"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.visitEyebrow}</span><h2>${t.visitH}</h2><p class="lead">${t.visitP}</p></div>
  <ol class="steps">${visit}</ol>
</div></section>

<section class="sec stone"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.checkEyebrow}</span><h2>${t.checkH}</h2><p class="lead">${t.checkP}</p></div>
  <div class="checks">${checks}</div>
</div></section>

<section class="sec stone"><div class="wrap portal">
  <div style="display:grid;gap:18px"><span class="eyebrow">${t.portalEyebrow}</span><h2>${t.portalH}</h2><p class="lead">${t.portalP}</p><p><a class="btn line arrow" href="${link('portal')}">${t.portalCta}</a></p></div>
  <div class="device rv" aria-hidden="true"><div class="top"><span>Example layout</span><span>${es ? 'No es un cliente' : 'Not a client home'}</span></div><div class="photos"><span></span><span></span><span></span><span></span></div>${pItems}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.reportEyebrow}</span><h2>${t.reportH}</h2><p class="lead">${t.reportP}</p></div>
  <article class="report">
    <header>
      <p class="example-tag">${es ? 'Ejemplo de formato · no es un informe de cliente' : 'Example layout · not a client report'}</p>
      <h3>${es ? 'Informe de visita' : 'Visit report'}</h3>
      <p class="muted">${es ? 'Fecha de ejemplo · martes, 6:42 pm · resultado: todo en orden' : 'Example date · Tuesday, 6:42 pm · result: all clear'}</p>
    </header>
    <ul class="rows">
      ${(es
        ? [['Reja y puertas', 'Revisado'], ['Ventanas y entradas laterales', 'Revisado'], ['Techo y canaletas', 'Revisado'], ['Medidor de agua', 'Sin flujo'], ['Jardín y riego', 'Revisado'], ['Volantes y paquetes', 'Retirados']]
        : [['Front gate and doors', 'Checked'], ['Windows and side entries', 'Checked'], ['Roof line and gutters', 'Checked'], ['Water meter', 'No flow'], ['Yard and irrigation', 'Checked'], ['Flyers and packages', 'Removed']]
      ).map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}
    </ul>
    <div class="phgrid">
      ${(es ? ['Foto de ejemplo · reja', 'Foto de ejemplo · medidor', 'Foto de ejemplo · jardín'] : ['Example photo frame · front gate', 'Example photo frame · water meter', 'Example photo frame · yard']).map((c) => `<figure><div class="ph" role="img" aria-label="${esc(c)}"></div><figcaption>${c}</figcaption></figure>`).join('')}
    </div>
    <p class="note">${es ? 'Solo un ejemplo del formato. Un informe real usa fotos tomadas ese día en la propiedad, con fecha y hora en cada una. No mostramos una dirección ni un nombre de cliente.' : 'Example layout only. A real report uses photos taken that day at the property, with the date and time on each one. No address and no client name are shown here.'}</p>
  </article>
</div></section>

<section class="sec tight dark"><div class="wrap offer">
  <div style="display:grid;gap:10px"><span class="eyebrow" style="color:var(--slate)">${offer.title}</span><h2 style="font-size:clamp(26px,3vw,36px)">${es ? offer.es : offer.text}</h2><p>${t.offerP} <a href="${link('referral')}">${t.referral}</a></p></div>
  <div class="on-dark"><a class="btn arrow" href="#start">${t.offerCta}</a></div>
</div></section>

${divisionsHtml}

<section class="sec"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${t.areasEyebrow}</span><h2>${t.areasH}</h2><p class="lead">${es ? travelRuleEs : travelRule}</p></div>
  <div class="regions">${areas}</div>
  <p class="eyebrow" style="margin:36px 0 14px">${es ? 'También' : 'Also'}</p>
  <div class="more-svcs">
    <a href="${link('pacific-palisades-rebuild-home-watch')}">${es ? 'Reconstrucción en Pacific Palisades' : 'Pacific Palisades fire-rebuild watch'}</a>
    <a href="${link('malibu-second-home-watch')}">${es ? 'Segundas casas en Malibu' : 'Malibu second-home watch'}</a>
    <a href="${link('snowbird-home-watch')}">${es ? 'Casas de temporada en Palm Springs' : 'Snowbird & Palm Springs home watch'}</a>
    <a href="${link('gated-community-home-watch')}">${es ? 'Comunidades cerradas y HOA' : 'Gated communities & HOAs'}</a>
  </div>
</div></section>

<section class="sec paper rule"><div class="wrap split">
  <div style="display:grid;gap:18px;align-content:start"><span class="eyebrow">${t.faqEyebrow}</span><h2>${t.faqH}</h2><p><a href="${link(es ? 'es/preguntas-frecuentes' : 'faq')}">${t.allFaq} →</a></p></div>
  ${faqBlock(faqs)}
</div></section>

<section class="sec dark" id="start"><div class="wrap split">
  <div style="display:grid;gap:18px;align-content:start"><span class="eyebrow" style="color:var(--slate)">${t.endEyebrow}</span><h2>${t.endH}</h2><p class="lead">${t.endP}</p>
    <p style="margin-top:12px"><a href="tel:${site.phoneE164}" style="font:500 32px/1.2 var(--serif);color:var(--stone);text-decoration:none">${site.phone}</a><br><span>${site.email}</span><br><span>${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}</span></p>
  </div>
  ${leadForm({ path, lang, id: 'start-form', dark: true, source: 'home-bottom' })}
</div></section>`;
  return { path, lang, title: t.title, description: t.description, body, schema: [faqSchema(faqs)], home: true };
}
