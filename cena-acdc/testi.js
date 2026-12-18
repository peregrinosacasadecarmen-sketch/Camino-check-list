/* Testi del modulo cena di A Casa de Carmen, 5 lingue.
   ATTENZIONE: cenaMeat / cenaVeg / cenaNo sono i valori che finiscono nel foglio
   "Cene Casa de Carmen" (colonna Cena): non cambiarli senza aggiornare chi legge il foglio. */
window.CENA = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyBS2u1rK_CyUUnqT05JRfD6z9GDhXWiE6iNHCogy04cw0macgmawTjQIDa6FUahBdkTQ/exec',
  ORARI: ['14:00','15:00','16:00','17:00','18:00','18:30','20:00','21:00'],
  LINGUE: ['it','es','en','de','fr'],
  PRIVACY: { it:'/it/legal/#privacy', es:'/es/legal/#privacy', en:'/legal/#privacy', de:'/de/legal/#privacy', fr:'/fr/legal/#privacy' },
  T: {
    it: {
      titolo: 'Stasera ceniamo insieme',
      intro: 'Un minuto e sappiamo quando arrivi e cosa cucinarti.',
      quando: 'Cena alle 18:30 · fatta in casa',
      menuRiga: 'Pasta al sugo fatta in casa, secondo, dolce, acqua e vino.',
      inizia: 'Iniziamo',
      passo: 'Passo {n} di 4',
      indietro: 'Indietro', avanti: 'Avanti',
      qNome: 'Come ti chiami?', namePlaceholder: 'Maria García',
      qArrivo: 'A che ora pensi di arrivare?', arrivoNota: 'Anche a occhio va benissimo.',
      qCena: 'Ceni con noi alle 18:30?',
      nameMeat: 'Menù con carne', descMeat: 'Pasta al sugo, secondo di carne, dolce, acqua e vino',
      nameVeg: 'Menù vegetariano', descVeg: 'Pasta al sugo, secondo vegetariano (anche vegano), dolce, acqua e vino',
      lblNoDinner: 'Stasera non ceno',
      qNote: 'Allergie o intolleranze?', noteNota: 'Tocca quelle che ti riguardano: ci servono per la cena e per la colazione.',
      chip: ['Senza glutine', 'Senza lattosio', 'Frutta a guscio', 'Vegano'],
      notesPlaceholder: 'Altro? Scrivilo qui (allergie, richieste…)',
      privacy: 'Se ci scrivi allergie o intolleranze, le usiamo solo per prepararti i pasti e le cancelliamo dopo il soggiorno.', privacyLink: 'Privacy',
      lblSubmit: 'Conferma', loading: 'Invio in corso…',
      manca: 'Manca ancora: {x}', mNome: 'nome', mArrivo: 'orario', mCena: 'cena',
      lblName: 'Il tuo nome', lblArrival: 'Arrivo', lblMenu: 'La cena', lblNotes: 'Allergie e note',
      succTitle: 'Grazie, ci vediamo presto!', succMsg: 'Abbiamo ricevuto tutto. Ti aspettiamo a Casa de Carmen.',
      summNome: 'Nome', summArrivo: 'Arrivo', summCena: 'Cena', summNote: 'Note',
      errorMsg: 'Non siamo riusciti a inviare. Controlla la connessione e riprova, oppure scrivici su WhatsApp.',
      cenaMeat: 'Menù con carne', cenaVeg: 'Menù vegetariano', cenaNo: 'Non partecipa'
    },
    es: {
      titolo: 'Esta noche cenamos juntos',
      intro: 'Un minuto y sabemos cuándo llegas y qué cocinarte.',
      quando: 'Cena a las 18:30 · casera',
      menuRiga: 'Pasta con salsa casera, segundo, postre, agua y vino.',
      inizia: 'Empezamos',
      passo: 'Paso {n} de 4',
      indietro: 'Atrás', avanti: 'Siguiente',
      qNome: '¿Cómo te llamas?', namePlaceholder: 'Maria García',
      qArrivo: '¿A qué hora crees que llegarás?', arrivoNota: 'Una hora aproximada está perfecta.',
      qCena: '¿Cenas con nosotros a las 18:30?',
      nameMeat: 'Menú con carne', descMeat: 'Pasta, segundo de carne, postre, agua y vino',
      nameVeg: 'Menú vegetariano', descVeg: 'Pasta, segundo vegetariano (también vegano), postre, agua y vino',
      lblNoDinner: 'Esta noche no ceno',
      qNote: '¿Alergias o intolerancias?', noteNota: 'Toca las que te afectan: nos sirven para la cena y el desayuno.',
      chip: ['Sin gluten', 'Sin lactosa', 'Frutos secos', 'Vegano'],
      notesPlaceholder: '¿Algo más? Escríbelo aquí (alergias, peticiones…)',
      privacy: 'Si nos escribes alergias o intolerancias, las usamos solo para prepararte las comidas y las borramos después de la estancia.', privacyLink: 'Privacidad',
      lblSubmit: 'Confirmar', loading: 'Enviando…',
      manca: 'Falta: {x}', mNome: 'nombre', mArrivo: 'hora', mCena: 'cena',
      lblName: 'Tu nombre', lblArrival: 'Llegada', lblMenu: 'La cena', lblNotes: 'Alergias y notas',
      succTitle: '¡Gracias, hasta pronto!', succMsg: 'Lo hemos recibido todo. Te esperamos en Casa de Carmen.',
      summNome: 'Nombre', summArrivo: 'Llegada', summCena: 'Cena', summNote: 'Notas',
      errorMsg: 'No hemos podido enviarlo. Revisa la conexión e inténtalo de nuevo, o escríbenos por WhatsApp.',
      cenaMeat: 'Menú con carne', cenaVeg: 'Menú vegetariano', cenaNo: 'No participa'
    },
    en: {
      titolo: 'Tonight we eat together',
      intro: 'One minute, and we know when you arrive and what to cook for you.',
      quando: 'Dinner at 6:30 PM · home-cooked',
      menuRiga: 'Homemade pasta with tomato sauce, main course, dessert, water and wine.',
      inizia: 'Let\'s start',
      passo: 'Step {n} of 4',
      indietro: 'Back', avanti: 'Next',
      qNome: 'What\'s your name?', namePlaceholder: 'Maria García',
      qArrivo: 'What time do you think you\'ll arrive?', arrivoNota: 'A rough guess is perfectly fine.',
      qCena: 'Will you join us for dinner at 6:30 PM?',
      nameMeat: 'Meat menu', descMeat: 'Pasta, meat main course, dessert, water and wine',
      nameVeg: 'Vegetarian menu', descVeg: 'Pasta, vegetarian main course (vegan too), dessert, water and wine',
      lblNoDinner: 'I won\'t join dinner tonight',
      qNote: 'Any allergies or intolerances?', noteNota: 'Tap the ones that apply: we use them for dinner and breakfast.',
      chip: ['Gluten-free', 'Lactose-free', 'Nuts', 'Vegan'],
      notesPlaceholder: 'Anything else? Write it here (allergies, requests…)',
      privacy: 'If you tell us about allergies or intolerances, we use this only to prepare your meals and delete it after your stay.', privacyLink: 'Privacy policy',
      lblSubmit: 'Confirm', loading: 'Sending…',
      manca: 'Still missing: {x}', mNome: 'name', mArrivo: 'arrival time', mCena: 'dinner',
      lblName: 'Your name', lblArrival: 'Arrival', lblMenu: 'Dinner', lblNotes: 'Allergies and notes',
      succTitle: 'Thank you, see you soon!', succMsg: 'We\'ve got everything. See you at Casa de Carmen.',
      summNome: 'Name', summArrivo: 'Arrival', summCena: 'Dinner', summNote: 'Notes',
      errorMsg: 'We couldn\'t send it. Check your connection and try again, or message us on WhatsApp.',
      cenaMeat: 'Meat menu', cenaVeg: 'Vegetarian menu', cenaNo: 'Not joining'
    },
    de: {
      titolo: 'Heute Abend essen wir zusammen',
      intro: 'Eine Minute, und wir wissen, wann du ankommst und was wir für dich kochen.',
      quando: 'Abendessen um 18:30 · hausgemacht',
      menuRiga: 'Hausgemachte Pasta mit Tomatensoße, Hauptgericht, Dessert, Wasser und Wein.',
      inizia: 'Los geht\'s',
      passo: 'Schritt {n} von 4',
      indietro: 'Zurück', avanti: 'Weiter',
      qNome: 'Wie heißt du?', namePlaceholder: 'Maria García',
      qArrivo: 'Wann kommst du ungefähr an?', arrivoNota: 'Eine grobe Schätzung reicht völlig.',
      qCena: 'Isst du um 18:30 mit uns zu Abend?',
      nameMeat: 'Menü mit Fleisch', descMeat: 'Pasta, Fleischgericht, Dessert, Wasser und Wein',
      nameVeg: 'Vegetarisches Menü', descVeg: 'Pasta, vegetarisches Hauptgericht (auch vegan), Dessert, Wasser und Wein',
      lblNoDinner: 'Heute Abend esse ich nicht mit',
      qNote: 'Allergien oder Unverträglichkeiten?', noteNota: 'Tippe an, was dich betrifft: wir brauchen es für Abendessen und Frühstück.',
      chip: ['Glutenfrei', 'Laktosefrei', 'Nüsse', 'Vegan'],
      notesPlaceholder: 'Noch etwas? Schreib es hier (Allergien, Wünsche…)',
      privacy: 'Wenn du uns Allergien oder Unverträglichkeiten nennst, nutzen wir sie nur für deine Mahlzeiten und löschen sie nach dem Aufenthalt.', privacyLink: 'Datenschutz',
      lblSubmit: 'Bestätigen', loading: 'Wird gesendet…',
      manca: 'Es fehlt noch: {x}', mNome: 'Name', mArrivo: 'Uhrzeit', mCena: 'Abendessen',
      lblName: 'Dein Name', lblArrival: 'Ankunft', lblMenu: 'Abendessen', lblNotes: 'Allergien und Anmerkungen',
      succTitle: 'Danke, bis bald!', succMsg: 'Wir haben alles erhalten. Wir freuen uns auf dich in der Casa de Carmen.',
      summNome: 'Name', summArrivo: 'Ankunft', summCena: 'Abendessen', summNote: 'Anmerkungen',
      errorMsg: 'Das Senden hat nicht geklappt. Prüfe die Verbindung und versuche es noch einmal, oder schreib uns auf WhatsApp.',
      cenaMeat: 'Menü mit Fleisch', cenaVeg: 'Vegetarisches Menü', cenaNo: 'Nimmt nicht teil'
    },
    fr: {
      titolo: 'Ce soir, on dîne ensemble',
      intro: 'Une minute, et nous savons quand vous arrivez et quoi vous cuisiner.',
      quando: 'Dîner à 18h30 · fait maison',
      menuRiga: 'Pâtes maison à la sauce tomate, plat, dessert, eau et vin.',
      inizia: 'Commencer',
      passo: 'Étape {n} sur 4',
      indietro: 'Retour', avanti: 'Suivant',
      qNome: 'Comment vous appelez-vous ?', namePlaceholder: 'Maria García',
      qArrivo: 'À quelle heure pensez-vous arriver ?', arrivoNota: 'Une heure approximative suffit.',
      qCena: 'Vous dînez avec nous à 18h30 ?',
      nameMeat: 'Menu avec viande', descMeat: 'Pâtes, plat de viande, dessert, eau et vin',
      nameVeg: 'Menu végétarien', descVeg: 'Pâtes, plat végétarien (vegan aussi), dessert, eau et vin',
      lblNoDinner: 'Je ne dîne pas ce soir',
      qNote: 'Allergies ou intolérances ?', noteNota: 'Touchez celles qui vous concernent : elles nous servent pour le dîner et le petit-déjeuner.',
      chip: ['Sans gluten', 'Sans lactose', 'Fruits à coque', 'Vegan'],
      notesPlaceholder: 'Autre chose ? Écrivez-le ici (allergies, demandes…)',
      privacy: 'Si vous nous indiquez des allergies ou intolérances, nous les utilisons uniquement pour préparer vos repas et les supprimons après le séjour.', privacyLink: 'Confidentialité',
      lblSubmit: 'Confirmer', loading: 'Envoi en cours…',
      manca: 'Il manque encore : {x}', mNome: 'nom', mArrivo: 'heure', mCena: 'dîner',
      lblName: 'Votre nom', lblArrival: 'Arrivée', lblMenu: 'Le dîner', lblNotes: 'Allergies et remarques',
      succTitle: 'Merci, à très vite !', succMsg: 'Nous avons tout reçu. À bientôt à Casa de Carmen.',
      summNome: 'Nom', summArrivo: 'Arrivée', summCena: 'Dîner', summNote: 'Remarques',
      errorMsg: 'L\'envoi n\'a pas abouti. Vérifiez la connexion et réessayez, ou écrivez-nous sur WhatsApp.',
      cenaMeat: 'Menu avec viande', cenaVeg: 'Menu végétarien', cenaNo: 'Ne participe pas'
    }
  }
};

/* Parte comune alle due versioni: lingua, invio al foglio, riepilogo. */
window.CENA.lingua = function () {
  var q = new URLSearchParams(location.search).get('lang');
  var b = (q || navigator.language || 'en').slice(0, 2).toLowerCase();
  return CENA.LINGUE.indexOf(b) >= 0 ? b : 'en';
};
window.CENA.nomeDaLink = function () {
  var q = new URLSearchParams(location.search);
  return (q.get('nome') || q.get('name') || '').trim().slice(0, 80);
};
window.CENA.componiNote = function (chips, testo) {
  var parti = chips.slice();
  if (testo) parti.push(testo);
  return parti.join(', ') || '-';
};
window.CENA.invia = function (dati) {
  var p = new URLSearchParams({ nome: dati.nome, arrivo: dati.arrivo, cena: dati.cena, note: dati.note, lingua: dati.lingua.toUpperCase() });
  return fetch(CENA.SCRIPT_URL + '?' + p.toString(), { method: 'GET', mode: 'no-cors' });
};
window.CENA.riempiRiepilogo = function (box, t, dati) {
  box.textContent = '';
  [[t.summNome, dati.nome], [t.summArrivo, dati.arrivo], [t.summCena, dati.cena], [t.summNote, dati.note === '-' ? '' : dati.note]].forEach(function (r) {
    if (!r[1]) return;
    var dt = document.createElement('dt'); dt.textContent = r[0];
    var dd = document.createElement('dd'); dd.textContent = r[1];
    box.appendChild(dt); box.appendChild(dd);
  });
};
window.CENA.privacyHTML = function (box, t, lang) {
  box.textContent = t.privacy + ' ';
  var a = document.createElement('a');
  a.href = 'https://www.albergueacasadecarmen.eu' + CENA.PRIVACY[lang];
  a.target = '_blank'; a.rel = 'noopener'; a.textContent = t.privacyLink;
  box.appendChild(a);
};
