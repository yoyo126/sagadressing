const SAGA_NAV_ICONS = {
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  live: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
  people: '<circle cx="8" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.6"/><path d="M2.5 19c0-3.4 2.8-5.5 5.5-5.5s5.5 2.1 5.5 5.5"/><path d="M14.5 19c0-2.6 1.7-4.3 4-4.3"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><line x1="8" y1="2.5" x2="8" y2="6.5"/><line x1="16" y1="2.5" x2="16" y2="6.5"/><line x1="3" y1="10" x2="21" y2="10"/>',
  bars: '<rect x="4" y="10" width="4" height="10" rx="1"/><rect x="10" y="5.5" width="4" height="14.5" rx="1"/><rect x="16" y="13" width="4" height="7" rx="1"/>',
  shop: '<path d="M6 8l1.4-3.5A1.6 1.6 0 0 1 8.9 3.5h6.2a1.6 1.6 0 0 1 1.5 1L18 8"/><rect x="4" y="8" width="16" height="12.5" rx="2"/><path d="M9 12a3 3 0 0 0 6 0"/>',
  shield: '<path d="M12 3l7 3v5.5c0 4.2-2.9 7.9-7 9-4.1-1.1-7-4.8-7-9V6l7-3Z"/><polyline points="9,12 11,14 15,10"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>'
};

const SAGA_NAV_ITEMS = [
  { key: 'dashboard',  label: 'Tableau de bord', href: 'dashboard.html',  group: 'Pilotage',     icon: 'grid' },
  { key: 'clientes',   label: 'Clientes',        href: 'clientes.html',   group: 'Pilotage',     icon: 'user' },
  { key: 'lives',      label: 'Lives',           href: 'lives.html',      group: 'Pilotage',     icon: 'live' },
  { key: 'apporteurs', label: 'Apporteurs',      href: 'apporteurs.html', group: 'Pilotage',     icon: 'people' },
  { key: 'agenda',     label: 'Agenda',          href: 'agenda.html',     group: 'Organisation', icon: 'calendar' },
  { key: 'rapports',   label: 'Rapports',        href: 'rapports.html',   group: 'Organisation', icon: 'bars' },
  { key: 'boutique',   label: 'Boutique',        href: 'boutique.html',   group: 'Organisation', icon: 'shop' },
  { key: 'parametres', label: 'Paramètres',      href: 'parametres.html', group: 'Réglages',     icon: 'gear' }
];

function renderSagaSidebar(activeKey) {
  const root = document.getElementById('sidebarRoot');
  if (!root) return;

  const groups = [];
  SAGA_NAV_ITEMS.forEach(item => {
    let g = groups.find(g => g.name === item.group);
    if (!g) { g = { name: item.group, items: [] }; groups.push(g); }
    g.items.push(item);
  });

  // Le logo déposé dans Paramètres remplace la marque partout où elle apparaît
  const logo = sagaLoad('logo_ecran', '') || sagaLoad('logo', '');
  const identite = sagaLoad('identite', {});
  const nomMarque = identite.nom || 'Saga Dressing';

  let html = '';
  html += logo
    ? '<div class="brand brand-logo"><img src="' + logo + '" alt="' + nomMarque + '" /></div>'
    : '<div class="brand"><div class="brand-mark serif">S</div><div class="brand-word">' +
      '<span class="brand-word-main">Saga</span><span class="brand-word-sub">Dressing</span></div></div>';
  html += '<nav class="nav">';
  groups.forEach(g => {
    html += '<div class="nav-label">' + g.name + '</div>';
    g.items.forEach(item => {
      const activeClass = item.key === activeKey ? ' active' : '';
      html += '<a class="nav-item' + activeClass + '" href="' + item.href + '">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' + SAGA_NAV_ICONS[item.icon] + '</svg>' +
        item.label + '</a>';
    });
  });
  html += '</nav>';
  var moi = sagaUtilisateurCourant();
  html += '<div class="sidebar-foot">' +
    '<div class="user-chip"><div class="user-avatar">' + sagaInitiales(moi) + '</div>' +
      '<div class="user-meta"><div class="user-name">' + sagaNomComplet(moi) + '</div>' +
      '<div class="user-role">' + ((SAGA_ROLES[moi.role] || {}).label || 'Utilisateur') + '</div></div></div>' +
    '<a class="version-crm" href="parametres.html" title="Voir l\'historique des versions">Version ' + SAGA_VERSION + '</a>' +
  '</div>';

  root.innerHTML = html;

  monterBarreMobile(logo, nomMarque);

  // Une fois la page en place, les champs date deviennent de vrais calendriers
  setTimeout(function () { sagaInitCalendriers(); }, 0);
}

/* ============ Navigation sur petit écran ============
   Le menu latéral occupe 252 px : sur un téléphone, il mangeait les deux
   tiers de l'écran. Il devient un tiroir, ouvert depuis une barre fixe. */
function monterBarreMobile(logo, nomMarque) {
  if (document.querySelector('.barre-mobile')) return;

  var barre = document.createElement('header');
  barre.className = 'barre-mobile';
  barre.innerHTML =
    '<button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">' +
      '<line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>' +
    '</button>' +
    (logo
      ? '<img class="barre-mobile-logo" src="' + logo + '" alt="' + nomMarque + '" />'
      : '<span class="barre-mobile-nom serif">' + nomMarque + '</span>');
  document.body.insertBefore(barre, document.body.firstChild);

  var voile = document.createElement('div');
  voile.className = 'voile';
  document.body.appendChild(voile);

  var sidebar = document.getElementById('sidebarRoot');

  function basculer(ouvrir) {
    sidebar.classList.toggle('ouvert', ouvrir);
    voile.classList.toggle('actif', ouvrir);
    document.body.classList.toggle('menu-ouvert', ouvrir);
    barre.querySelector('.burger').setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
  }

  barre.querySelector('.burger').addEventListener('click', function () {
    basculer(!sidebar.classList.contains('ouvert'));
  });
  voile.addEventListener('click', function () { basculer(false); });
  sidebar.addEventListener('click', function (e) {
    if (e.target.closest('.nav-item')) basculer(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') basculer(false);
  });
}

/* ============ Persistance locale (maquette) ============
   Les données saisies survivent aux changements de page et aux rechargements.
   Tout est stocké dans le navigateur : rien n'est envoyé nulle part. */

var SAGA_PREFIX = 'saga_';

function sagaLoad(key, fallback) {
  try {
    var raw = localStorage.getItem(SAGA_PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

/* ============ Textes saisis rendus inoffensifs ============
   Les tableaux de l'application sont construits en assemblant du HTML à la
   main. Un nom de cliente contenant « < » ou une apostrophe droite s'y
   glisserait donc comme balise ou comme fin d'attribut, et pourrait faire
   exécuter n'importe quoi à la page — sans conséquence tant qu'on est seul sur
   son navigateur, mais c'est exactement ce qui devient dangereux le jour où
   plusieurs comptes partagent les mêmes données.

   Plutôt que de compter sur un échappement rappelé à chaque affichage — il en
   manquerait un tôt ou tard — les quatre caractères en cause sont remplacés
   par leurs équivalents typographiques au moment de l'enregistrement. Ils sont
   visuellement identiques, corrects en français (« l'atelier » devient
   « l’atelier »), et inertes partout : HTML, attributs et PDF. */
var SAGA_CARACTERES_SURS = { '<': '‹', '>': '›', '"': '”', "'": '’' };

function sagaTexteSur(valeur) {
  return String(valeur).replace(/[<>"']/g, function (c) { return SAGA_CARACTERES_SURS[c]; });
}

/* Parcourt une donnée enregistrée et neutralise toutes ses chaînes.
   Les images (data:…base64) n'utilisent aucun de ces caractères. */
function sagaAssainir(valeur) {
  if (typeof valeur === 'string') return sagaTexteSur(valeur);
  if (Array.isArray(valeur)) {
    /* Un tableau portant des clés nommées est une table qui s'ignore : le
       serveur rend « [] » là où l'application attendait « {} », et le code
       y range ensuite ses valeurs par nom. .map() ne visite que les indices
       numériques — ces clés partaient à la poubelle à l'enregistrement, en
       silence. C'est ainsi que les photos de la boutique disparaissaient. */
    var nommees = Object.keys(valeur).filter(function (k) { return !/^\d+$/.test(k); });
    if (!nommees.length) return valeur.map(sagaAssainir);
    var table = {};
    Object.keys(valeur).forEach(function (k) { table[k] = sagaAssainir(valeur[k]); });
    return table;
  }
  if (valeur && typeof valeur === 'object') {
    var out = {};
    Object.keys(valeur).forEach(function (k) { out[k] = sagaAssainir(valeur[k]); });
    return out;
  }
  return valeur;
}

function sagaSave(key, value) {
  try {
    localStorage.setItem(SAGA_PREFIX + key, JSON.stringify(sagaAssainir(value)));
    return true;
  } catch (e) {
    // Quota dépassé : le plus souvent à cause des vignettes trop lourdes
    alert("Impossible d'enregistrer : l'espace du navigateur est plein.\n\nSupprimez quelques vignettes ou réinitialisez les données de test dans Paramètres.");
    return false;
  }
}

/* Les données saisies avant ce correctif n'ont jamais été neutralisées :
   on les reprend une fois, puis plus jamais. */
function sagaAssainirLexistant() {
  if (localStorage.getItem(SAGA_PREFIX + 'assaini') === '1') return;
  Object.keys(localStorage)
    .filter(function (k) { return k.indexOf(SAGA_PREFIX) === 0; })
    .forEach(function (k) {
      var brut = localStorage.getItem(k);
      if (!brut || brut.indexOf('<') === -1 && brut.indexOf("'") === -1) return;
      try {
        localStorage.setItem(k, JSON.stringify(sagaAssainir(JSON.parse(brut))));
      } catch (e) { /* valeur illisible : laissée telle quelle */ }
    });
  localStorage.setItem(SAGA_PREFIX + 'assaini', '1');
}
sagaAssainirLexistant();

/* ============ Changer de page après un enregistrement ============
   Sans serveur, il n'y a rien à attendre : on part. Avec un serveur,
   server-sync.js redéfinit ces deux fonctions pour laisser à
   l'enregistrement le temps d'arriver — sans quoi la page suivante
   relit un état où la modification n'existe pas encore. */
function sagaNaviguer(url) { window.location.href = url; }
function sagaRecharger() { window.location.reload(); }

function sagaReset() {
  Object.keys(localStorage)
    .filter(function (k) { return k.indexOf(SAGA_PREFIX) === 0; })
    .forEach(function (k) { localStorage.removeItem(k); });
}

/* Rend un texte saisi inoffensif dans du HTML : sans cela, un nom contenant
   « & » ou un chevron casserait l'affichage. */
function sagaEchapper(texte) {
  return String(texte === undefined || texte === null ? '' : texte)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Réduit une image avant stockage : sans ça, quelques photos suffisent
   à saturer l'espace disponible du navigateur.
   `mime` permet de garder la transparence en PNG pour l'affichage écran,
   là où le PDF exige un JPEG opaque. */
function sagaReadImageFormat(file, maxSize, mime, callback) {
  var reader = new FileReader();
  reader.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      var ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      var ctx = canvas.getContext('2d');
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL(mime, 0.85));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function sagaReadImage(file, maxSize, callback) {
  var reader = new FileReader();
  reader.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      var ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      var ctx = canvas.getContext('2d');
      // Le JPEG ne gère pas la transparence : sans fond blanc, un PNG
      // transparent ressortirait sur un aplat noir.
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* ============ Photos d'annonces ============
   Whatnot ne sait afficher une image que s'il peut aller la chercher à une
   adresse internet : une vignette rangée dans le CRM lui reste invisible, et
   c'est pourquoi la colonne « Image URL » du fichier d'annonces partait vide.
   La photo est donc déposée sur le serveur, qui en renvoie l'adresse — c'est
   elle, et non l'image, que la boutique conserve.

   Hors serveur (la maquette ouverte depuis un dossier), il n'y a personne à
   qui déposer : on retombe sur une vignette locale, qui s'affiche à l'écran
   mais ne partira pas dans le fichier. L'écran le dit. */
function sagaPhotoHebergee(url) {
  return /^https?:\/\//.test(String(url || ''));
}

function sagaTeleverserPhoto(file, auSucces, auxErreurs) {
  var enLigne = typeof window.sagaJetonServeur === 'function';

  if (!enLigne) {
    // Pas de serveur : vignette locale, réduite pour ne pas saturer le stockage
    sagaReadImage(file, 900, function (dataUrl) { auSucces(dataUrl, false); });
    return;
  }

  var corps = new FormData();
  corps.append('photo', file);

  fetch('televerser.php', {
    method: 'POST',
    body: corps,
    headers: { 'X-Saga-Jeton': window.sagaJetonServeur() }
  }).then(function (r) {
    return r.json().then(function (j) { return { ok: r.ok, corps: j }; });
  }).then(function (r) {
    if (!r.ok || !r.corps || !r.corps.url) {
      throw new Error((r.corps && r.corps.erreur) || 'Réponse inattendue du serveur.');
    }
    auSucces(r.corps.url, true);
  }).catch(function (e) {
    if (auxErreurs) auxErreurs(e.message || String(e));
    else alert('La photo n\'a pas pu être envoyée.\n\n' + (e.message || e));
  });
}

/* ============ Pièces jointes des clientes ============
   Un dossier de cliente ne tient pas qu'en chiffres : il y a le contrat
   signé renvoyé scanné, la photo d'une pièce abîmée, un justificatif. Ces
   documents-là sont déposés sur le serveur dans un dossier fermé — rien à
   voir avec /uploads, que Whatnot lit sans compte — et l'état ne garde que
   leur fiche : nom d'origine, taille, date, et le nom de rangement.

   Hors serveur (la maquette ouverte depuis un dossier), le document est
   gardé tel quel dans l'état, à condition de rester petit. */
function sagaPiecesJointes(cle) {
  if (!cle) return [];
  var toutes = sagaLoad('pieces_jointes', {}) || {};
  var liste = toutes[cle];
  return Array.isArray(liste) ? liste : [];
}

function sagaEnregistrerPiecesJointes(cle, liste) {
  if (!cle) return false;
  var toutes = sagaLoad('pieces_jointes', {}) || {};
  if (Array.isArray(toutes)) toutes = {};
  if (liste && liste.length) toutes[cle] = liste;
  else delete toutes[cle];
  return sagaSave('pieces_jointes', toutes);
}

function sagaAjouterPieceJointe(cle, piece) {
  var liste = sagaPiecesJointes(cle).slice();
  piece.id = piece.id || ('pj' + Date.now() + Math.random().toString(16).slice(2, 8));
  piece.ajoutLe = piece.ajoutLe || sagaAujourdhui();
  liste.unshift(piece);
  sagaEnregistrerPiecesJointes(cle, liste);
  return piece;
}

function sagaSupprimerPieceJointe(cle, id) {
  var liste = sagaPiecesJointes(cle);
  var piece = null;
  var restantes = liste.filter(function (p) {
    if (p.id === id) { piece = p; return false; }
    return true;
  });
  if (!piece) return null;
  sagaEnregistrerPiecesJointes(cle, restantes);
  /* Le document lui-même part du serveur : laisser le fichier derrière soi
     reviendrait à croire l'avoir supprimé sans que ce soit vrai. */
  if (piece.fichier && typeof window.sagaJetonServeur === 'function') {
    var corps = new FormData();
    corps.append('action', 'supprimer');
    corps.append('fichier', piece.fichier);
    fetch('fichier_depot.php', {
      method: 'POST',
      body: corps,
      headers: { 'X-Saga-Jeton': window.sagaJetonServeur() }
    }).catch(function () { /* la fiche est retirée : l'essentiel est fait */ });
  }
  return piece;
}

/* L'adresse d'un document : sur le serveur il passe par fichier.php, qui
   exige une session ; hors serveur c'est le contenu gardé dans l'état. */
function sagaUrlPieceJointe(piece, pourTelecharger) {
  if (!piece) return '';
  if (piece.fichier) {
    return 'fichier.php?f=' + encodeURIComponent(piece.fichier) +
      '&n=' + encodeURIComponent(piece.nom || piece.fichier) +
      (pourTelecharger ? '&dl=1' : '');
  }
  return piece.contenu || '';
}

function sagaTailleFichier(octets) {
  var n = Number(octets) || 0;
  if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(1).replace('.', ',') + ' Mo';
  if (n >= 1024) return Math.round(n / 1024) + ' Ko';
  return n + ' o';
}

function sagaTeleverserFichier(file, auSucces, auxErreurs) {
  function echec(message) {
    if (auxErreurs) auxErreurs(message);
    else alert('Le document n\'a pas pu être envoyé.\n\n' + message);
  }
  if (!file) return;

  if (typeof window.sagaJetonServeur !== 'function') {
    // Maquette hors serveur : le document tient dans l'état, s'il est petit
    if (file.size > 1.5 * 1024 * 1024) {
      echec('Hors connexion au serveur, un document de plus de 1,5 Mo ne peut pas être conservé.');
      return;
    }
    var lecteur = new FileReader();
    lecteur.onerror = function () { echec('Fichier illisible.'); };
    lecteur.onload = function (e) {
      auSucces({
        nom: file.name, taille: file.size, type: file.type || '',
        contenu: e.target.result
      });
    };
    lecteur.readAsDataURL(file);
    return;
  }

  var corps = new FormData();
  corps.append('fichier', file);

  fetch('fichier_depot.php', {
    method: 'POST',
    body: corps,
    headers: { 'X-Saga-Jeton': window.sagaJetonServeur() }
  }).then(function (r) {
    return r.json().then(function (j) { return { ok: r.ok, corps: j }; });
  }).then(function (r) {
    if (!r.ok || !r.corps || !r.corps.fichier) {
      throw new Error((r.corps && r.corps.erreur) || 'Réponse inattendue du serveur.');
    }
    auSucces({
      nom: r.corps.nom || file.name,
      fichier: r.corps.fichier,
      taille: r.corps.taille || file.size,
      type: r.corps.type || file.type || ''
    });
  }).catch(function (e) {
    echec(e.message || String(e));
  });
}

/* Téléchargement d'un fichier généré côté navigateur */
function sagaDownload(filename, content, mime) {
  var blob = new Blob([content], { type: (mime || 'text/plain') + ';charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

/* ============ Lives : source unique partagée ============
   Un live contient ses articles, chacun rattaché à une lettre de dressing.
   Tous les totaux (par cliente, par live) sont recalculés à partir de cette
   liste : corriger la lettre d'un article suffit à basculer la vente sur la
   bonne cliente, partout dans l'application. */

function sagaAgenda() { return sagaLoad('agenda', []); }

function sagaLives() { return sagaLoad('lives', []); }
function sagaSaveLives(lives) { return sagaSave('lives', lives); }

function sagaLive(id) {
  return sagaLives().filter(function (l) { return l.id === id; })[0] || null;
}

/* ============ Apporteurs d'affaires ============
   Une seule liste pour toute l'application : la page des apporteurs l'affiche,
   les formulaires clientes y prennent les noms proposés. Sans cela, les
   formulaires proposaient deux apporteurs d'exemple qui n'existaient pas. */
function sagaApporteurs() {
  return sagaLoad('apporteurs', []);
}

/* Taux d'un apporteur, retrouvé par son nom */
function sagaPctApporteur(nom) {
  var a = sagaApporteurs().filter(function (x) { return x.nom === nom; })[0];
  return a ? (a.pct || 0) : 0;
}

/* Remplit une liste déroulante d'apporteurs en conservant le choix courant. */
function sagaRemplirApporteurs(select, valeur, avecTaux) {
  if (!select) return;
  var html = ['<option value="">Aucun</option>'];
  sagaApporteurs().forEach(function (a) {
    html.push('<option value="' + sagaEchapper(a.nom) + '">' + sagaEchapper(a.nom)
      + (avecTaux ? ' (' + (a.pct || 0) + ' %)' : '') + '</option>');
  });
  select.innerHTML = html.join('');
  select.value = valeur || '';
}

/* Fiches clientes détaillées, telles qu'elles ont été saisies. */
function sagaFiches() {
  return sagaLoad('clients_data', {});
}

/* Taux appliqués à un code de dressing.
   Priorité à la fiche cliente saisie, puis à son entrée de liste. */
/* ============ Dressings retirés ============
   Supprimer une cliente qui a déjà vendu ne supprime pas ses ventes : elles
   sont rattachées au code du dressing. Sans mémoire de son taux, le calcul
   retombait sur les 30 % par défaut et réécrivait l'histoire — une cliente à
   25 % voyait sa commission passer de 100 à 120 € après coup.

   On garde donc, à part, ce qu'il faut pour que les montants d'hier restent
   ceux d'hier : nom, taux, apporteur. Ces entrées ne sont pas des clientes —
   elles n'apparaissent nulle part dans les listes — seulement de quoi lire
   correctement un historique. */
function sagaDressingsRetires() { return sagaLoad('dressings_retires', {}); }

function sagaArchiverDressing(code, infos) {
  if (!code) return;
  var registre = sagaDressingsRetires();
  registre[code] = {
    prenom: infos.prenom || ('Dressing ' + code),
    nom: infos.nom || infos.prenom || '',
    lettre: infos.lettre || '',
    commission: infos.commission,
    apporteur: infos.apporteur || '',
    apporteurPct: infos.apporteurPct || 0,
    retireLe: sagaAujourdhui()
  };
  sagaSave('dressings_retires', registre);
}

/* Le code redevient celui d'une cliente vivante : l'archive n'a plus lieu d'être */
function sagaOublierDressingRetire(code) {
  var registre = sagaDressingsRetires();
  if (!code || !registre[code]) return;
  delete registre[code];
  sagaSave('dressings_retires', registre);
}

/* Retrouve la cliente désignée par un identifiant de part : une clé de fiche
   d'abord, une lettre ensuite pour les articles pas encore repris.
   Renvoie { fiche, entree } — l'un des deux peut manquer. */
function sagaResoudreDressing(id) {
  var fiches = sagaFiches();
  var liste = sagaLoad('clientes', []);
  var fiche = fiches[id] || null;
  var cle = fiche ? id : '';
  var c = liste.filter(function (x) { return x.key === id; })[0] || null;
  if (c) cle = c.key;
  if (!fiche && c) fiche = fiches[c.key] || null;

  /* Identifiant hérité : avant la bascule, les articles portaient la lettre.
     On ne se rabat là-dessus que si aucune clé ne correspond, sinon deux
     clientes du même code se remettraient à se confondre. */
  if (!fiche && !c) {
    c = liste.filter(function (x) { return x.lettre === id; })[0] || null;
    if (c) cle = c.key || '';
    var cleFiche = Object.keys(fiches).filter(function (k) { return fiches[k].lettre === id; })[0];
    fiche = (c && fiches[c.key]) || (cleFiche ? fiches[cleFiche] : null);
    if (!cle && cleFiche) cle = cleFiche;
  }
  return { fiche: fiche, entree: c, cle: cle };
}

function sagaTauxDressing(id) {
  var trouve = sagaResoudreDressing(id);
  var fiche = trouve.fiche, c = trouve.entree;
  // Cliente supprimée : ses taux d'alors, pour ne pas rejouer ses ventes autrement
  var r = sagaDressingsRetires()[id]
       || (c && sagaDressingsRetires()[c.lettre])
       || null;
  var lettre = (fiche && fiche.lettre) || (c && c.lettre) || (r && r.lettre) || id;

  function choisir() {
    for (var i = 0; i < arguments.length; i++) {
      if (arguments[i] !== undefined && arguments[i] !== null && arguments[i] !== '') return arguments[i];
    }
    return arguments[arguments.length - 1];
  }

  var source = fiche || c || r || null;
  return {
    lettre: lettre, cle: trouve.cle || '',
    prenom: choisir(fiche && fiche.prenom, c && c.prenom, r && r.prenom, 'Dressing ' + lettre),
    commission: choisir(fiche && fiche.commission, c && c.pct, r && r.commission, 30),
    apporteur: source ? (source.apporteur || '') : '',
    apporteurPct: (fiche && fiche.apporteurPct) || (r && r.apporteurPct) || 0,
    retire: !fiche && !c && !!r
  };
}

/* Toutes les clientes connues, quelle que soit la page déjà ouverte :
   fiches détaillées, liste des clientes, puis correspondance par défaut. */
function sagaToutesClientes() {
  var vues = {};
  var res = [];

  function ajouter(lettre, prenom, nom, fiche) {
    if (!lettre || vues[lettre]) return;
    vues[lettre] = true;
    res.push({ lettre: lettre, prenom: prenom || ('Dressing ' + lettre), nom: nom || '', fiche: fiche || '' });
  }

  var fiches = sagaFiches();
  Object.keys(fiches).forEach(function (k) {
    ajouter(fiches[k].lettre, fiches[k].prenom, fiches[k].nom, k);
  });
  sagaLoad('clientes', []).forEach(function (c) { ajouter(c.lettre, c.prenom, c.nom, c.key); });

  return res.sort(function (a, b) { return a.prenom.localeCompare(b.prenom, 'fr'); });
}

/* ============ Codes dressing : doublons assumés ============
   Deux clientes peuvent porter le même code — deux Carole en C, par exemple.
   La création ne l'interdit plus : c'est la génération de la boutique qui le
   refuse, puisque c'est là que le code doit désigner une seule cliente. */

/* Contrairement à sagaToutesClientes(), qui regroupe par code, cette liste
   garde chaque cliente séparément : les doublons y restent visibles. */
function sagaListeClientes() {
  var res = [], vues = {};

  function ajouter(c) {
    if (!c.lettre && !c.prenom) return;
    var id = c.key || ('code:' + c.lettre);
    if (vues[id]) return;
    vues[id] = true;
    c.id = id;
    res.push(c);
  }

  sagaLoad('clientes', []).forEach(function (c) {
    ajouter({ key: c.key || '', prenom: c.prenom, nom: c.nom || c.prenom, lettre: c.lettre,
              statut: c.statut === 'inactive' ? 'inactive' : 'active', vignette: c.vignette || '' });
  });
  var fiches = sagaFiches();
  Object.keys(fiches).forEach(function (k) {
    var f = fiches[k];
    ajouter({ key: k, prenom: f.prenom, nom: f.nom || f.prenom, lettre: f.lettre,
              statut: f.statut === 'Inactive' ? 'inactive' : 'active', vignette: '' });
  });
  return res.sort(function (a, b) {
    return String(a.prenom || '').localeCompare(String(b.prenom || ''), 'fr');
  });
}

/* Codes portés par plus d'une cliente : { CODE: [clientes] } */
function sagaCodesEnDoublon(liste) {
  var par = {}, out = {};
  (liste || sagaListeClientes()).forEach(function (c) {
    var code = String(c.lettre || '').toUpperCase();
    if (!code) return;
    (par[code] = par[code] || []).push(c);
  });
  Object.keys(par).forEach(function (code) {
    if (par[code].length > 1) out[code] = par[code];
  });
  return out;
}

/* Autres clientes portant déjà ce code (`sauf` = clé de celle qu'on édite) */
function sagaClientesDuCode(code, sauf) {
  code = String(code || '').toUpperCase();
  return sagaListeClientes().filter(function (c) {
    return String(c.lettre || '').toUpperCase() === code && c.id !== sauf && c.key !== sauf;
  });
}

/* Un code s'écrit partout de la même façon : majuscules, sans espace,
   une à trois lettres. « c a » saisi à la main devient donc « CA ». */
function sagaNormaliserCode(brut) {
  return String(brut || '').toUpperCase().replace(/[^A-ZÀ-Ý]/g, '').slice(0, 3);
}

/* Clé de fiche déduite du prénom et du code */
function sagaCleCliente(prenom, code) {
  var base = String(prenom || 'cliente').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return base + '-' + String(code || '').toLowerCase();
}

/* Création d'une cliente depuis n'importe quelle page. La liste et la fiche
   détaillée sont écrites ensemble : sans la seconde, une cliente créée
   depuis un live n'aurait aucune fiche à ouvrir. */
function sagaCreerCliente(champs) {
  champs = champs || {};
  var prenom = String(champs.prenom || '').trim();
  var code = sagaNormaliserCode(champs.lettre);
  var nomComplet = String(champs.nom || '').trim() || prenom;

  var store = sagaLoad('clientes', []);
  var cle = sagaCleCliente(prenom, code), base = cle, n = 2;
  // Deux clientes de même prénom et de même code auraient sinon la même fiche
  while (store.some(function (c) { return c.key === cle; })) { cle = base + '-' + (n++); }

  var entree = {
    key: cle,
    prenom: prenom,
    nom: nomComplet,
    email: String(champs.email || '').trim(),
    tel: sagaTelephone(champs.tel || ''),
    adresse: String(champs.adresse || '').trim(),
    lettre: code,
    apporteur: champs.apporteur || '',
    pct: parseInt(champs.pct, 10) || 30,
    statut: 'active',
    vignette: champs.vignette || ''
  };
  store.push(entree);
  sagaSave('clientes', store);
  // Le code reprend du service : l'archive du dressing retiré n'a plus d'objet
  sagaOublierDressingRetire(code);

  var fiches = sagaFiches();
  fiches[cle] = {
    prenom: prenom, nom: nomComplet, lettre: code, statut: 'Active',
    tel: entree.tel, email: entree.email, adresse: entree.adresse,
    commission: entree.pct,
    apporteur: entree.apporteur || null,
    apporteurPct: sagaPctApporteur(entree.apporteur),
    depuis: sagaDateLongue(sagaAujourdhui()).replace(/^\d+ /, ''),
    pending: null
  };
  sagaSave('clients_data', fiches);
  sagaTracer('Création cliente', prenom + ' (' + code + ')');
  return entree;
}

/* Changement de code d'une cliente, depuis la liste comme depuis la boutique.
   Les ventes restent rattachées à l'ancien code : elles sont enregistrées par
   code de dressing, pas par fiche. L'appelant en avertit. */
function sagaChangerCodeCliente(cle, nouveauCode) {
  var code = sagaNormaliserCode(nouveauCode);
  if (!cle || !code) return '';

  var store = sagaLoad('clientes', []);
  var entree = store.filter(function (c) { return c.key === cle; })[0];
  var ancien = entree ? entree.lettre : '';
  if (entree) { entree.lettre = code; sagaSave('clientes', store); }

  var fiches = sagaFiches();
  if (fiches[cle]) {
    ancien = ancien || fiches[cle].lettre;
    fiches[cle].lettre = code;
    sagaSave('clients_data', fiches);
  }
  sagaTracer('Changement de code dressing', (entree ? entree.prenom : cle) + ' : ' + ancien + ' → ' + code);
  return ancien;
}

/* Suppression d'une cliente : sa fiche et son entrée de liste disparaissent,
   ainsi que les notes qui lui étaient rattachées si son code n'est plus porté
   par personne. Les ventes, elles, restent attachées au code du dressing —
   c'est leur source, pas la fiche — et l'appelant doit en avertir. */
function sagaSupprimerCliente(cle, options) {
  if (!cle) return null;
  options = options || {};

  var store = sagaLoad('clientes', []);
  var entree = store.filter(function (c) { return c.key === cle; })[0] || null;

  var fiches = sagaFiches();
  var fiche = fiches[cle] || null;
  var code = (entree && entree.lettre) || (fiche && fiche.lettre) || '';
  var nom = (entree && (entree.nom || entree.prenom))
         || (fiche && (fiche.nom || fiche.prenom)) || cle;

  sagaSave('clientes', store.filter(function (c) { return c.key !== cle; }));

  if (fiche) {
    delete fiches[cle];
    sagaSave('clients_data', fiches);
  }

  /* Les notes appartiennent à la cliente, plus au code : deux clientes sur
     « S » ne se partagent plus les mêmes. */
  var notesRetirees = 0;
  var notes = sagaNotes();
  var notesRestantes = notes.filter(function (n) { return sagaPartArticle(n) !== cle; });
  notesRetirees = notes.length - notesRestantes.length;
  if (notesRetirees) sagaSaveNotes(notesRestantes);

  /* Les ventes suivent l'identité de la cliente. Deux issues, et l'appelant
     tranche : les emporter avec la fiche, ou les conserver — et dans ce cas
     mémoriser le taux, sinon leurs montants changeraient. */
  var ventesRetirees = 0;
  if (options.supprimerVentes) {
    var lives = sagaLives();
    lives.forEach(function (live) {
      var avant = live.articles.length;
      live.articles = live.articles.filter(function (a) { return sagaPartArticle(a) !== cle; });
      ventesRetirees += avant - live.articles.length;
      if (live.paiements) delete live.paiements[cle];
      if (live.tauxParCode) delete live.tauxParCode[cle];
    });
    // Un live vidé de tous ses articles n'a plus de raison d'être
    sagaSaveLives(lives.filter(function (live) { return live.articles.length > 0; }));

    var directes = sagaVentesDirectes();
    var restantes = directes.filter(function (v) { return sagaPartArticle(v) !== cle; });
    ventesRetirees += directes.length - restantes.length;
    if (restantes.length !== directes.length) sagaSaveVentesDirectes(restantes);

    sagaOublierDressingRetire(cle);
  } else if (sagaVentesDuDressing(cle).length) {
    sagaArchiverDressing(cle, {
      prenom: (entree && entree.prenom) || (fiche && fiche.prenom) || '',
      nom: nom, lettre: code,
      commission: (fiche && fiche.commission) || (entree && entree.pct) || 30,
      apporteur: (fiche && fiche.apporteur) || (entree && entree.apporteur) || '',
      apporteurPct: (fiche && fiche.apporteurPct) || 0
    });
  }

  sagaTracer('Suppression cliente', nom + (code ? ' (' + code + ')' : ''),
             options.supprimerVentes ? ventesRetirees + ' vente(s) supprimée(s)'
                                     : 'ventes conservées');
  return { nom: nom, code: code, notesRetirees: notesRetirees, ventesRetirees: ventesRetirees };
}

/* Formulaire minimal de création, ouvrable au milieu d'un autre écran :
   attribuer un article à une cliente encore inconnue ne doit pas obliger à
   quitter le live en cours. Rappelle sagaCreerCliente() puis auCreer(entree). */
function sagaModaleNouvelleCliente(options, auCreer) {
  options = options || {};
  var fond = document.createElement('div');
  fond.className = 'modale';
  fond.innerHTML =
    '<div class="modale-boite" style="width:min(460px,100%);">' +
      '<div class="modale-tete"><strong>Nouvelle cliente</strong>' +
        '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button></div>' +
      '<div class="modale-corps">' +
        '<p class="card-note" style="margin-bottom:14px;">' +
          (options.detail ? sagaEchapper(options.detail)
                          : 'La fiche complète pourra être complétée ensuite dans Clientes.') + '</p>' +
        '<div class="form-field" style="flex-direction:row; gap:12px;">' +
          '<div style="flex:1;"><label class="form-label" for="sagaNcPrenom">Prénom</label>' +
            '<input class="form-input" id="sagaNcPrenom" placeholder="Ex. Carole" /></div>' +
          '<div style="flex:1;"><label class="form-label" for="sagaNcNom">Nom</label>' +
            '<input class="form-input" id="sagaNcNom" placeholder="Ex. Dupont" /></div>' +
        '</div>' +
        '<div class="form-field" style="flex-direction:row; gap:12px; margin-top:12px;">' +
          '<div style="flex:1;"><label class="form-label" for="sagaNcCode">Code dressing</label>' +
            '<input class="form-input" id="sagaNcCode" maxlength="3" placeholder="C ou CA" ' +
              'value="' + sagaEchapper(options.code || '') + '" /></div>' +
          '<div style="flex:1;"><label class="form-label" for="sagaNcPct">Commission Saga (%)</label>' +
            '<input class="form-input" type="number" id="sagaNcPct" value="30" /></div>' +
        '</div>' +
        '<span class="card-note" id="sagaNcInfo" style="display:block; margin-top:8px;">' +
          'Une à trois lettres. Deux clientes peuvent porter le même code : ' +
          'la boutique le signalera au moment de la génération.</span>' +
        '<div class="form-field" style="margin-top:12px;">' +
          '<label class="form-label" for="sagaNcApporteur">Apporteur</label>' +
          '<select class="form-select" id="sagaNcApporteur"></select></div>' +
        '<div style="display:flex; gap:10px; margin-top:18px;">' +
          '<button class="btn btn-primary btn-sm" data-valider>Créer la cliente</button>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Annuler</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(fond);
  document.body.classList.add('modale-ouverte');
  sagaRemplirApporteurs(fond.querySelector('#sagaNcApporteur'), '', true);

  function fermer() {
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
    if (options.auFermer) options.auFermer();
  }
  function auClavier(e) { if (e.key === 'Escape') fermer(); }
  document.addEventListener('keydown', auClavier);

  fond.querySelectorAll('[data-fermer]').forEach(function (b) { b.onclick = fermer; });
  fond.addEventListener('mousedown', function (e) { if (e.target === fond) fermer(); });

  var champCode = fond.querySelector('#sagaNcCode');
  var info = fond.querySelector('#sagaNcInfo');

  // Le doublon est annoncé, pas interdit : c'est la boutique qui tranchera
  function verifierCode() {
    var code = sagaNormaliserCode(champCode.value);
    var autres = code ? sagaClientesDuCode(code) : [];
    if (!autres.length) {
      info.style.color = '';
      info.textContent = 'Une à trois lettres. Deux clientes peuvent porter le même code : '
        + 'la boutique le signalera au moment de la génération.';
      return;
    }
    info.style.color = 'var(--warn, #a8710f)';
    info.textContent = 'Code déjà porté par ' + autres.map(function (c) {
      return c.nom || c.prenom;
    }).join(', ') + ' — à départager avant de générer la boutique.';
  }
  champCode.addEventListener('input', verifierCode);
  verifierCode();

  fond.querySelector('[data-valider]').onclick = function () {
    var prenom = fond.querySelector('#sagaNcPrenom').value.trim();
    var code = sagaNormaliserCode(champCode.value);
    if (!prenom) { fond.querySelector('#sagaNcPrenom').focus(); return; }
    if (!code) { champCode.focus(); return; }
    var nom = fond.querySelector('#sagaNcNom').value.trim();
    var entree = sagaCreerCliente({
      prenom: prenom,
      nom: nom ? prenom + ' ' + nom : prenom,
      lettre: code,
      pct: parseInt(fond.querySelector('#sagaNcPct').value, 10) || 30,
      apporteur: fond.querySelector('#sagaNcApporteur').value
    });
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
    if (auCreer) auCreer(entree);
  };

  setTimeout(function () { fond.querySelector('#sagaNcPrenom').focus(); }, 0);
}

/* Clé de fiche (?c=…) correspondant à un identifiant de part */
function sagaFicheDressing(id) {
  return sagaResoudreDressing(id).cle || '';
}

/* Coordonnées complètes d'une cliente, pour les fiches et les documents */
function sagaInfosCliente(id) {
  var trouve = sagaResoudreDressing(id);
  var fiche = trouve.fiche, c = trouve.entree;
  var r = sagaDressingsRetires()[id];
  var t = sagaTauxDressing(id);
  return {
    lettre: t.lettre,
    prenom: t.prenom,
    nom: (fiche && fiche.nom) || (c && c.nom) || (r && r.nom) || t.prenom,
    adresse: (fiche && fiche.adresse) || (c && c.adresse) || '',
    tel: (fiche && fiche.tel) || (c && c.tel) || '',
    email: (fiche && fiche.email) || (c && c.email) || '',
    commission: t.commission,
    apporteur: t.apporteur
  };
}

/* Les montants sont arrêtés au centime dès le calcul.
   Sans cela, les additions en virgule flottante dérivent et un total peut
   tomber sur un demi-centime : le même montant s'arrondissait alors
   différemment selon l'ordre d'addition, et le total affiché ne
   correspondait plus à la somme des lignes affichées. */
/* Les frais de port des giveaways sont intégralement supportés par la
   cliente, au prorata de ses ventes sur le live — cette répartition est faite
   à l'import (sagaRepartirGiveaways). Il n'y a plus de plafond : la règle des
   10 € par live a été abandonnée le 19/08/2026, le contrat suit. */

function sagaCentimes(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

/* ============ Ce qui identifie une part de live ============
   Le code de dressing est une étiquette, pas une identité. Whatnot n'en
   connaît qu'une seule lettre par annonce, et rien n'empêche deux clientes
   d'écrire « S » — tant qu'elles ne vendent pas sur le même live, c'est sans
   conséquence pour elles. Tant que la lettre servait d'identité, en revanche,
   elles partageaient le même chiffre d'affaires, le même taux de commission
   et les mêmes notes ; et renommer un code détachait une cliente de tout son
   historique d'un seul coup.

   Chaque article porte donc la clé de sa fiche (`cle`), qui ne change jamais.
   La lettre ne sert plus qu'à deux choses : l'afficher, et lire les exports
   Whatnot. La changer n'a plus d'effet sur le passé.

   Les articles d'avant cette bascule n'ont pas de clé : la lettre en tient
   lieu, le temps que sagaReparerIdentites() les complète. */
function sagaPartArticle(a) {
  if (!a) return '';
  return a.cle || a.lettre || '';
}

/* ============ Reprise : l'identité passe du code à la fiche ============
   À faire une fois, et pendant que la correspondance lettre → cliente est
   encore sans ambiguïté : après, il sera trop tard pour deviner à qui
   appartenait le « S » de tel live.

   Aucun montant ne bouge ici. On ne fait que nommer autrement ce qui existe
   déjà : là où la donnée disait « la lettre S », elle dira « la cliente
   severine-sa ». Une lettre portée par deux clientes est laissée telle
   quelle — on ne tranche pas à la place de l'utilisateur — et signalée. */
function sagaReparerIdentites() {
  if (sagaLoad('identites_reprises', 0)) return null;

  var liste = sagaListeClientes().filter(function (c) { return c.key; });

  var parLettre = {};
  liste.forEach(function (c) {
    var code = String(c.lettre || '').toUpperCase();
    if (!code) return;
    (parLettre[code] = parLettre[code] || []).push(c.key);
  });

  var cleDe = {}, ambigues = [];
  Object.keys(parLettre).forEach(function (code) {
    if (parLettre[code].length === 1) cleDe[code] = parLettre[code][0];
    else ambigues.push(code);
  });

  /* Codes que plus personne ne porte : ce sont ceux qu'une cliente a quittés
     en changeant de lettre, à l'époque où les ventes ne suivaient pas. Elles
     s'en retrouvent détachées — 11 421,86 € au 5 septembre 2026, dont tout
     l'historique de Fabienne MIALANE, restée sur « F » après son passage en
     « FM ». La clé de fiche garde la trace du code d'origine : elle a été
     construite « prénom-lettre » le jour de la création. On ne s'en sert que
     si une seule cliente correspond ; sinon on préfère ne rien trancher. */
  var orphelins = [];
  function cle(lettre) {
    var code = String(lettre || '').toUpperCase();
    if (!code) return '';
    if (cleDe[code]) return cleDe[code];
    if (Object.prototype.hasOwnProperty.call(cleDe, code)) return '';

    var suffixe = '-' + code.toLowerCase();
    var candidats = liste.filter(function (c) {
      return c.key.length > suffixe.length && c.key.slice(-suffixe.length) === suffixe;
    });
    cleDe[code] = candidats.length === 1 ? candidats[0].key : '';
    if (!cleDe[code]) orphelins.push(code);
    return cleDe[code];
  }
  /* Rebaptise les clés d'un objet indexé par lettre (paiements, taux figés). */
  function rekey(obj) {
    if (!obj) return obj;
    var out = {};
    Object.keys(obj).forEach(function (k) { out[cle(k) || k] = obj[k]; });
    return out;
  }

  var articles = 0, touches = 0;
  var lives = sagaLives();
  lives.forEach(function (live) {
    (live.articles || []).forEach(function (a) {
      if (a.cle || !a.lettre) return;
      var k = cle(a.lettre);
      if (!k) return;
      a.cle = k;
      articles++;
    });
    live.paiements = rekey(live.paiements);
    live.tauxParCode = rekey(live.tauxParCode);
    touches++;
  });
  if (touches) sagaSaveLives(lives);

  var directes = sagaVentesDirectes(), directesTouchees = 0;
  directes.forEach(function (v) {
    if (v.cle || !v.lettre) return;
    var k = cle(v.lettre);
    if (!k) return;
    v.cle = k;
    directesTouchees++;
  });
  if (directesTouchees) sagaSaveVentesDirectes(directes);

  var notes = sagaNotes(), notesTouchees = 0;
  notes.forEach(function (n) {
    if (n.cle || !n.lettre) return;
    var k = cle(n.lettre);
    if (!k) return;
    n.cle = k;
    notesTouchees++;
  });
  if (notesTouchees) sagaSaveNotes(notes);

  /* Les règlements d'apporteur sont repérés par « live|lettre » : la même
     clé doit désigner la même commission après la bascule, sinon un
     versement déjà fait réapparaîtrait comme dû. */
  var paies = sagaPaiementsApporteurs(), paiesTouchees = 0;
  Object.keys(paies).forEach(function (nom) {
    var avant = paies[nom] || {}, apres = {};
    Object.keys(avant).forEach(function (k) {
      var coupe = k.lastIndexOf('|');
      var neuf = coupe === -1 ? k
        : k.slice(0, coupe + 1) + (cle(k.slice(coupe + 1)) || k.slice(coupe + 1));
      if (neuf !== k) paiesTouchees++;
      apres[neuf] = avant[k];
    });
    paies[nom] = apres;
  });
  if (paiesTouchees) sagaSave('paiements_apporteurs', paies);

  /* Ce qui n'a pas trouvé preneur doit se voir, pas se taire : un article
     sans cliente est un montant qui manque sur une fiche. */
  var restants = 0;
  sagaLives().forEach(function (live) {
    (live.articles || []).forEach(function (a) { if (!a.cle) restants++; });
  });

  sagaSave('identites_reprises', 1);
  sagaTracer('Reprise des identités',
    articles + ' article(s), ' + directesTouchees + ' vente(s) hors live, '
    + notesTouchees + ' note(s)',
    [ambigues.length ? 'Codes portés par plusieurs clientes : ' + ambigues.join(', ') : '',
     orphelins.length ? 'Codes sans cliente : ' + orphelins.join(', ') : '',
     restants ? restants + ' article(s) restés sans cliente' : 'Tous les articles rattachés'
    ].filter(Boolean).join(' · '));

  return { articles: articles, directes: directesTouchees, notes: notesTouchees,
           ambigues: ambigues, orphelins: orphelins, restants: restants };
}

/* ============ Tables vides rendues en tableaux ============
   Le serveur relisait l'état en tableaux associatifs PHP, où un objet JSON
   vide est indiscernable d'un tableau vide : « {} » repartait en « [] ».
   L'application, elle, y range des valeurs par nom — une photo de boutique,
   un règlement d'apporteur — et une clé nommée sur un tableau ne survit pas
   à l'enregistrement. Corrigé côté serveur ; ceci remet d'aplomb ce qui a
   déjà été abîmé, et ne coûte rien quand tout va bien. */
function sagaTablesAttendues() {
  return {
    paiements_apporteurs: true, clients_data: true, apporteurs_data: true,
    dressings_retires: true, mail_config: true, factures: true,
    pieces_jointes: true
  };
}

function sagaReparerTablesVides() {
  var corrige = 0;

  Object.keys(sagaTablesAttendues()).forEach(function (cle) {
    var v = sagaLoad(cle, null);
    if (Array.isArray(v) && !v.length) { sagaSave(cle, {}); corrige++; }
  });

  var bc = sagaLoad('boutique_config', null);
  if (bc && typeof bc === 'object') {
    var touche = false;
    ['images', 'selection', 'paliersActifs'].forEach(function (champ) {
      if (Array.isArray(bc[champ])) { bc[champ] = {}; touche = true; }
    });
    if (touche) { sagaSave('boutique_config', bc); corrige++; }
  }

  var lives = sagaLives(), livesTouches = false;
  lives.forEach(function (live) {
    ['paiements', 'tauxParCode'].forEach(function (champ) {
      if (Array.isArray(live[champ])) { live[champ] = {}; livesTouches = true; }
    });
  });
  if (livesTouches) { sagaSaveLives(lives); corrige++; }

  return corrige;
}

/* ============ Règlements rangés sous la lettre ============
   Entre la 1.20.0 et la 1.24.1, le bouton « Payer » de la fiche cliente
   rangeait le règlement sous la lettre du dressing, alors que le calcul le
   cherche sous l'identité de la cliente. Ces règlements existent : on les
   remet à leur place plutôt que de les faire ressaisir.

   Dans un live, une lettre ne désigne qu'une part — sauf si deux clientes
   du même code vendent le même soir. Dans ce cas on ne devine pas : le
   règlement reste où il est, et le journal le signale. */
function sagaReparerPaiementsParLettre() {
  var lives = sagaLives(), deplaces = 0, douteux = [];

  lives.forEach(function (live) {
    if (!live.paiements || Array.isArray(live.paiements)) return;
    var parts = sagaPartsDuLive(live);
    var ids = parts.map(function (p) { return p.id; });

    Object.keys(live.paiements).forEach(function (cle) {
      if (ids.indexOf(cle) !== -1) return;            // déjà à sa place
      var visees = parts.filter(function (p) { return p.lettre === cle; });
      if (visees.length !== 1) {
        if (visees.length > 1) douteux.push(live.titre + ' (' + cle + ')');
        return;
      }
      var cible = visees[0].id;
      // Un règlement déjà présent sous l'identité fait foi
      if (!live.paiements[cible]) live.paiements[cible] = live.paiements[cle];
      delete live.paiements[cle];
      deplaces++;
    });
  });

  if (deplaces) {
    sagaSaveLives(lives);
    sagaTracer('Reprise des règlements', deplaces + ' règlement(s) remis à leur cliente',
      douteux.length ? 'Laissés en l’état, code partagé sur le live : ' + douteux.join(', ') : '');
  }
  return { deplaces: deplaces, douteux: douteux };
}

/* Pas tout de suite : server-sync.js s'exécute juste après nav.js, efface le
   stockage local et y réinstalle l'état du serveur. Lancée maintenant, la
   reprise travaillerait sur les restes de la page précédente et son résultat
   serait balayé sans jamais repartir vers le serveur. Le temps mort la place
   après cet amorçage, et sagaSave y est déjà l'enveloppe qui synchronise. */
setTimeout(function () {
  /* Un compte en consultation ou comptable ne répare rien : il n'en a pas le
     droit, et le serveur refuserait. Les réparations ont de toute façon déjà
     eu lieu, au premier passage d'un compte qui pouvait les faire. */
  if (sagaCompteRestreint()) return;
  sagaReparerTablesVides();
  sagaReparerIdentites();
  sagaReparerPaiementsParLettre();
}, 0);

/* Les parts d'un live, une par cliente présente, dans l'ordre d'apparition.
   `id` sert aux calculs, `lettre` à l'affichage. La part sans identifiant
   rassemble les articles pas encore attribués. */
/* Un article remboursé n'a jamais rapporté : il sort de tous les calculs.
   La ligne reste visible, avec son motif, pour qu'on sache pourquoi le
   décompte a bougé — mais ni la cliente ni l'apporteur ne sont payés dessus,
   et la commission Saga tombe avec. */
function sagaEstRembourse(a) {
  return !!(a && a.rembourse);
}

/* Frais annexes d'un live — valeur des cadeaux offerts, achats, emballages —
   supportés par Saga et jamais par la cliente. Saisis une fois sur le live,
   ils se répartissent entre ses dressings au prorata des ventes, la même clé
   que le port des giveaways.

   Ne pas confondre avec `portGiveaway`, qui est le *port* des cadeaux et
   reste, lui, à la charge de la cliente : deux montants opposés dont les noms
   se ressemblent de trop près. */
function sagaFraisAnnexesPart(live, ventesPart) {
  var total = Number((live && live.fraisAnnexes) || 0);
  if (!total || !(total > 0)) return 0;
  var ventesLive = ((live && live.articles) || [])
    .filter(function (a) { return a.type !== 'giveaway' && !sagaEstRembourse(a); })
    .reduce(function (s, a) { return s + a.montant; }, 0);
  if (ventesLive <= 0) return 0;
  return sagaCentimes(total * ventesPart / ventesLive);
}

function sagaPartsDuLive(live) {
  var vus = [], res = [];
  ((live && live.articles) || []).forEach(function (a) {
    var id = sagaPartArticle(a);
    if (vus.indexOf(id) !== -1) return;
    vus.push(id);
    res.push({ id: id, cle: (a && a.cle) || '', lettre: (a && a.lettre) || '' });
  });
  return res;
}

/* Décompte d'un dressing sur un live, recalculé depuis ses articles.
   `part` est un identifiant de part, ou la part elle-même.

   base            = ventes − frais Whatnot
   net reversé     = base − port des giveaways − commission Saga
   commission app. = (commission Saga − frais annexes) × son taux
   marge Saga      = commission Saga − frais annexes − commission apporteur

   L'apporteur d'affaires est un commercial payé sur la marge : son taux ne
   touche donc jamais le net de la cliente, qui ne doit rien savoir de lui. */
function sagaDecompte(live, part) {
  var id = (part && part.id !== undefined) ? part.id : (part || '');
  var arts = live.articles.filter(function (a) { return sagaPartArticle(a) === id; });
  var vendus = arts.filter(function (a) { return !sagaEstRembourse(a); });
  var ventes = vendus.filter(function (a) { return a.type !== 'giveaway'; })
                   .reduce(function (s, a) { return s + a.montant; }, 0);
  var giveaways = vendus.filter(function (a) { return a.type === 'giveaway'; })
                      .reduce(function (s, a) { return s + a.montant; }, 0);
  var rembourses = arts.filter(sagaEstRembourse)
                       .reduce(function (s, a) { return s + a.montant; }, 0);
  /* La lettre affichée est celle que portaient les articles ce soir-là : un
     changement de code ne réécrit pas les lives passés. */
  var lettre = (arts[0] && arts[0].lettre)
    || ((part && part.lettre) || (typeof part === 'string' ? part : '')) || '';
  var t = sagaTauxDressing(id);

  /* Taux figé sur le live, s'il en porte un.
     Les lives repris de l'ancien CRM gardent le taux avec lequel ils ont été
     réglés à l'époque : une cliente passée de 30 à 20 % verrait sinon ses
     anciens lives recalculés au nouveau taux, et l'historique cesserait de
     correspondre à ce qui lui a été versé. */
  var pctSaga = (live.tauxParCode && live.tauxParCode[id] !== undefined)
    ? live.tauxParCode[id] : t.commission;

  // Une vente hors Whatnot ne supporte pas les frais de la plateforme
  var soumisFrais = vendus.filter(function (a) { return a.type === 'vente'; })
                        .reduce(function (s, a) { return s + a.montant; }, 0);
  var horsLive = vendus.filter(function (a) { return a.type === 'horslive'; })
                     .reduce(function (s, a) { return s + a.montant; }, 0);
  var base = sagaCentimes(soumisFrais * (1 - (live.fraisPct || 0) / 100) + horsLive);
  var commSaga = sagaCentimes(base * pctSaga / 100);

  var fraisAnnexes = sagaFraisAnnexesPart(live, ventes);

  /* Son pourcentage porte sur ce que Saga gagne réellement, frais annexes
     déduits — et non sur les ventes, ce qui le faisait sortir de la poche de
     la cliente. Plancher à zéro : sur un live déficitaire, Saga absorbe. */
  var commApporteur = t.apporteur
    ? Math.max(0, sagaCentimes((commSaga - fraisAnnexes) * t.apporteurPct / 100))
    : 0;

  /* Giveaways : le montant remonté par Whatnot correspond aux frais de port
     du cadeau — la plateforme n'en connaît pas la valeur, que Saga finance.
     Ces frais sont déduits en totalité du net de la cliente. */
  var portGiveaway = giveaways;

  /* Whatnot déduit les frais de port des giveaways avant de verser : le
     chiffre d'affaires est donc ce qui reste une fois ces frais retirés.
     C'est le montant réellement encaissé, et celui que l'ancien CRM
     affichait. `ventes` reste le brut, pour le détail. */
  var ca = sagaCentimes(ventes - portGiveaway);

  /* On ne réclame jamais d'argent à une cliente : si ses ventes ont été
     remboursées alors que le port des giveaways a bien été payé, le net
     tomberait sous zéro. Il est plafonné, et ce qui n'est pas repris lui est
     offert — donc retiré de la marge de Saga, sinon elle afficherait un
     bénéfice qui n'existe pas. */
  var netBrut = sagaCentimes(base - commSaga - portGiveaway);
  var net = Math.max(0, netBrut);
  var absorbe = sagaCentimes(net - netBrut);

  var paiement = (live.paiements || {})[id] || null;
  return {
    id: id, cle: (arts[0] && arts[0].cle) || '',
    lettre: lettre, prenom: t.prenom, articles: arts, ca: ca,
    pctSaga: pctSaga, tauxFige: pctSaga !== t.commission,
    ventes: sagaCentimes(ventes), giveaways: sagaCentimes(giveaways), base: base,
    portGiveaway: sagaCentimes(portGiveaway),
    commSaga: commSaga, commApporteur: commApporteur, apporteur: t.apporteur,
    fraisAnnexes: fraisAnnexes, rembourses: sagaCentimes(rembourses),
    nbRembourses: arts.filter(sagaEstRembourse).length,
    absorbe: absorbe,
    margeSaga: sagaCentimes(commSaga - fraisAnnexes - commApporteur - absorbe),
    net: net,
    paye: !!paiement, paiement: paiement
  };
}

/* ============ Import d'un export Whatnot ============
   Whatnot → Revenus → Exporter. Le fichier ne contient pas le prix de vente
   affiché mais le montant net réellement versé, frais de plateforme déduits :
   c'est donc sur ce net que se calculent la commission Saga et la part de la
   cliente. Pendant les promotions « 0 frais », le net est plus élevé et tout
   le monde y gagne, sans réglage à faire.

   Le libellé d'une vente ressemble à :
     « Revenus générés par la vente de :  PDD 5€ F ( pas d'annulation, ni
       reprise ) #12 »
   la lettre qui suit le prix de départ étant celle du dressing. Les cadeaux
   apparaissent séparément (« Charged deduction of €3.54 for giveaway order
   … »), sans lettre : leur coût est réparti au prorata des ventes. */

/* Lecteur CSV : les libellés contiennent des virgules et des guillemets,
   un simple découpage sur la virgule ne suffit pas. */
function sagaLireCSV(texte) {
  var lignes = [], ligne = [], champ = '', dansGuillemets = false;
  texte = String(texte).replace(/^﻿/, '');

  function finDeChamp() { ligne.push(champ); champ = ''; }
  function finDeLigne() {
    finDeChamp();
    var vide = ligne.every(function (c) { return c.trim() === ''; });
    if (!vide) lignes.push(ligne);
    ligne = [];
  }

  for (var i = 0; i < texte.length; i++) {
    var c = texte.charAt(i);
    if (dansGuillemets) {
      if (c === '"') {
        if (texte.charAt(i + 1) === '"') { champ += '"'; i++; }
        else dansGuillemets = false;
      } else champ += c;
    } else if (c === '"') {
      dansGuillemets = true;
    } else if (c === ',') {
      finDeChamp();
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && texte.charAt(i + 1) === '\n') i++;
      finDeLigne();
    } else champ += c;
  }
  if (champ !== '' || ligne.length) finDeLigne();
  return lignes;
}

/* « 9,41 € » (avec espace insécable) → 9.41 ; « -3,54 € » → -3.54 */
function sagaMontantWhatnot(txt) {
  var n = parseFloat(String(txt).replace(/[^0-9,.\-]/g, '').replace(',', '.'));
  return isNaN(n) ? 0 : n;
}

var SAGA_MOIS_COURTS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin',
                        'juil', 'août', 'sept', 'oct', 'nov', 'déc'];

/* « 28 juil. 2026, 23:43:39 » → « 2026-07-28 » */
function sagaDateWhatnot(txt) {
  var m = String(txt).match(/(\d{1,2})\s+([A-Za-zÀ-ÿ.]+)\s+(\d{4})/);
  if (!m) return '';
  var mois = m[2].toLowerCase().replace(/\./g, '')
    .replace('fevr', 'févr').replace('aout', 'août').replace('dec', 'déc');
  var i = -1;
  SAGA_MOIS_COURTS.forEach(function (court, k) {
    if (i === -1 && mois.indexOf(court) === 0) i = k;
  });
  if (i === -1) return '';
  return m[3] + '-' + ('0' + (i + 1)).slice(-2) + '-' + ('0' + m[1]).slice(-2);
}

/* « 28 juil. 2026, 23:43:39 » → « 23h43 ». */
function sagaHeureWhatnot(txt) {
  var m = String(txt).match(/(\d{1,2}):(\d{2})/);
  return m ? (('0' + m[1]).slice(-2) + 'h' + m[2]) : '';
}

/* Même date, en minutes, pour mesurer le silence entre deux ventes.
   `null` si la ligne n'est pas datée : on ne devine pas. */
function sagaInstantWhatnot(txt) {
  var jour = sagaDateWhatnot(txt);
  if (!jour) return null;
  var p = jour.split('-');
  var h = String(txt).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  return Date.UTC(+p[0], +p[1] - 1, +p[2],
                  h ? +h[1] : 0, h ? +h[2] : 0, (h && h[3]) ? +h[3] : 0) / 60000;
}

/* Code de dressing dans « PDD 5€ F #12 » ou « PDD 5€ CA #12 » ;
   vide si la vente n'en porte pas. Un code de deux ou trois lettres n'est
   retenu que s'il correspond à une cliente connue : sans cela, un mot collé
   au montant serait pris pour un code. */
function sagaLettreWhatnot(libelle) {
  var m = String(libelle).match(/€\s*([A-Za-zÀ-ÿ]{1,3})(?![A-Za-zÀ-ÿ])/);
  if (!m) return '';
  var code = m[1].toUpperCase();
  if (code.length === 1) return code;

  /* Le code est rendu tel qu'il est écrit, connu ou non.
     Se rabattre sur la première lettre était une fausse bonne idée : le live
     du 08/09/2026 portait « CM » pour Christine MOUILLON, dont la fiche
     n'existait pas encore. Le code devenait « C », et les 106 ventes
     partaient chez Carole SELEUCIDE sans un mot — il a fallu les déplacer
     une par une. Un code inconnu doit poser la question, jamais désigner
     quelqu'un d'autre. L'écran d'import s'en charge. */
  return code;
}

/* Numéros de commande déjà importés, pour ne pas compter deux fois le même
   live si le fichier est déposé une seconde fois. */
function sagaCommandesImportees() {
  var vues = {};
  sagaLives().forEach(function (live) {
    (live.articles || []).forEach(function (a) {
      if (a.commande) vues[a.commande] = live.titre || live.id;
    });
    /* Les giveaways d’un live sont regroupés en une seule ligne, au prorata
       des ventes : leurs numéros de commande ne tiennent donc pas sur
       l’article. Sans cette liste, ils échappaient au garde-fou et un export
       couvrant plusieurs jours les rechargeait en entier sur le nouveau live.
       C’est ce qui a mis 150 giveaways et 154,48 € sur le live du 08/12/2026,
       importé deux jours plus tard depuis un export plus large. */
    (live.commandesGiveaway || []).forEach(function (num) {
      if (num) vues[num] = live.titre || live.id;
    });
  });
  return vues;
}

/* Analyse d'un export : ne touche à rien, se contente de dire ce qu'il contient. */
function sagaAnalyserWhatnot(texte) {
  /* Un tableau de lignes déjà lues est accepté tel quel : c'est ce que passe
     sagaSeancesWhatnot quand un fichier contient plusieurs lives. */
  var lignes = Array.isArray(texte) ? texte : sagaLireCSV(texte);
  if (lignes.length < 2) return { erreur: 'Fichier vide ou illisible.' };

  var entetes = lignes[0].map(function (h) { return h.trim().toLowerCase(); });
  function col(nom) { return entetes.indexOf(nom); }
  var iDate = col('date de création'), iMontant = col('montant'),
      iCommande = col('numéro de commande'), iMessage = col('message'),
      iStatut = col('statut'), iType = col('type de transaction');

  if (iMontant === -1 || iMessage === -1) {
    return { erreur: "Ce fichier n'a pas le format d'un export Whatnot : "
      + 'les colonnes « Montant » et « Message » sont introuvables.' };
  }

  var dejaVues = sagaCommandesImportees();
  var ventes = [], giveaways = [], ignorees = [], doublons = [];

  for (var i = 1; i < lignes.length; i++) {
    var r = lignes[i];
    var message = (r[iMessage] || '').trim();
    var ligne = {
      commande: iCommande === -1 ? '' : (r[iCommande] || '').trim(),
      date: sagaDateWhatnot(iDate === -1 ? '' : r[iDate]),
      montant: sagaMontantWhatnot(r[iMontant]),
      message: message
    };
    var statut = iStatut === -1 ? 'completed' : (r[iStatut] || '').trim().toLowerCase();
    var type = iType === -1 ? 'SALES' : (r[iType] || '').trim().toUpperCase();

    if (statut !== 'completed') { ligne.raison = 'statut « ' + statut + ' »'; ignorees.push(ligne); continue; }
    if (type !== 'SALES') { ligne.raison = 'ligne ' + type + ' (virement)'; ignorees.push(ligne); continue; }

    if (ligne.commande && dejaVues[ligne.commande]) {
      ligne.raison = 'déjà importée dans « ' + dejaVues[ligne.commande] + ' »';
      doublons.push(ligne);
      continue;
    }

    if (/giveaway/i.test(message)) {
      ligne.montant = Math.abs(ligne.montant);   // Whatnot le note en négatif
      giveaways.push(ligne);
      continue;
    }

    var m = message.match(/vente de\s*:\s*(.+)$/i);
    if (!m) { ligne.raison = 'libellé non reconnu'; ignorees.push(ligne); continue; }

    ligne.libelle = m[1]
      .replace(/\(\s*pas d['’]annulation[^)]*\)/i, '')
      .replace(/\s+/g, ' ').trim();
    ligne.lettre = sagaLettreWhatnot(ligne.libelle);

    if (ligne.montant <= 0) { ligne.raison = 'montant nul ou négatif'; ignorees.push(ligne); continue; }
    ventes.push(ligne);
  }

  // Regroupement par lettre, la chaîne vide rassemblant les ventes sans lettre
  var groupes = {}, ordre = [];
  ventes.forEach(function (v) {
    if (!groupes[v.lettre]) { groupes[v.lettre] = { lettre: v.lettre, ventes: [], total: 0 }; ordre.push(v.lettre); }
    groupes[v.lettre].ventes.push(v);
    groupes[v.lettre].total = sagaCentimes(groupes[v.lettre].total + v.montant);
  });

  var dates = ventes.map(function (v) { return v.date; }).filter(Boolean).sort();

  return {
    ventes: ventes,
    giveaways: giveaways,
    ignorees: ignorees,
    doublons: doublons,
    parLettre: ordre.sort().map(function (l) { return groupes[l]; }),
    date: dates[0] || sagaAujourdhui(),
    totalVentes: sagaCentimes(ventes.reduce(function (s, v) { return s + v.montant; }, 0)),
    totalGiveaways: sagaCentimes(giveaways.reduce(function (s, g) { return s + g.montant; }, 0))
  };
}

/* ============ Un fichier, plusieurs lives ============
   Whatnot n'exporte pas un live mais une période de revenus : un même fichier
   contient souvent les deux lives de la journée, celui de l'après-midi et
   celui du soir. Importé d'un bloc, tout atterrissait sur un seul live — une
   seule date, et surtout les giveaways du soir répartis au prorata sur des
   clientes qui n'avaient vendu que l'après-midi.

   On coupe sur le silence : au-delà de SAGA_ECART_LIVES minutes sans une
   seule vente, c'est un autre live. Les virements (PAYOUT) ne comptent pas —
   ils tombent justement entre deux lives et n'appartiennent à aucun.

   Renvoie toujours un tableau, d'un seul élément quand il n'y a qu'un live :
   l'écran d'import n'a ainsi qu'un seul chemin à suivre. */
var SAGA_ECART_LIVES = 90;

function sagaSeancesWhatnot(texte) {
  var lignes = sagaLireCSV(texte);
  function entier() { return [{ analyse: sagaAnalyserWhatnot(texte) }]; }
  if (lignes.length < 2) return entier();

  var entetes = lignes[0].map(function (h) { return h.trim().toLowerCase(); });
  var iDate = entetes.indexOf('date de création');
  var iType = entetes.indexOf('type de transaction');
  if (iDate === -1) return entier();

  var corps = lignes.slice(1).filter(function (r) {
    return r.some(function (c) { return String(c).trim() !== ''; });
  });

  var datees = corps.map(function (r) {
    return {
      r: r, t: sagaInstantWhatnot(r[iDate]),
      vente: iType === -1 || String(r[iType]).trim().toUpperCase() === 'SALES'
    };
  });

  // Une seule ligne sans date suffit à rendre le découpage faux : on renonce.
  if (datees.some(function (d) { return d.t === null; })) return entier();

  var ventes = datees.filter(function (d) { return d.vente; });
  if (ventes.length < 2) return entier();
  ventes.sort(function (a, b) { return a.t - b.t; });

  var groupes = [[ventes[0]]];
  for (var i = 1; i < ventes.length; i++) {
    if (ventes[i].t - ventes[i - 1].t > SAGA_ECART_LIVES) groupes.push([]);
    groupes[groupes.length - 1].push(ventes[i]);
  }
  if (groupes.length < 2) return entier();

  return groupes.map(function (g) {
    /* L'export va du plus récent au plus ancien : on lui rend cet ordre, pour
       que chaque morceau se lise exactement comme le fichier d'origine. */
    var corpsG = g.map(function (d) { return d.r; }).slice().reverse();
    return {
      analyse: sagaAnalyserWhatnot([lignes[0]].concat(corpsG)),
      heureDebut: sagaHeureWhatnot(g[0].r[iDate]),
      heureFin: sagaHeureWhatnot(g[g.length - 1].r[iDate])
    };
  });
}

/* Coût des giveaways réparti au prorata des ventes de chaque dressing.
   Le dernier centime va au plus gros vendeur : sans cela, la somme des parts
   ne retombait pas exactement sur le total à répartir. */
function sagaRepartirGiveaways(total, totauxParLettre) {
  var parts = {};
  var lettres = Object.keys(totauxParLettre);
  var somme = lettres.reduce(function (s, l) { return s + totauxParLettre[l]; }, 0);
  if (!total || !lettres.length || somme <= 0) {
    lettres.forEach(function (l) { parts[l] = 0; });
    return parts;
  }

  var cumul = 0, plusGros = lettres[0];
  lettres.forEach(function (l) {
    parts[l] = sagaCentimes(total * totauxParLettre[l] / somme);
    cumul = sagaCentimes(cumul + parts[l]);
    if (totauxParLettre[l] > totauxParLettre[plusGros]) plusGros = l;
  });
  parts[plusGros] = sagaCentimes(parts[plusGros] + (total - cumul));
  return parts;
}

/* Construit le live à partir de l'analyse et des choix faits à l'écran.
   `affectations` associe chaque lettre du fichier à la lettre retenue ;
   `sansLettre` fait de même, commande par commande, pour les ventes qui
   n'en portaient pas. */
function sagaLiveDepuisWhatnot(analyse, options) {
  var affectations = options.affectations || {};
  var sansLettre = options.sansLettre || {};
  var articles = [], totaux = {};

  /* `affectations` et `sansLettre` désignent des clientes, pas des lettres :
     c'est l'écran d'import qui a tranché. L'article retient l'identité de la
     cliente, et la lettre qu'elle portait ce soir-là. */
  var lettreDe = {};

  analyse.ventes.forEach(function (v) {
    var choix = v.lettre
      ? (affectations[v.lettre] || v.lettre)
      : (sansLettre[v.commande] || '');
    var t = sagaTauxDressing(choix);
    var id = t.cle || choix;
    lettreDe[id] = t.lettre || choix;
    articles.push({
      id: 'a' + (v.commande || articles.length),
      commande: v.commande,
      libelle: v.libelle,
      cle: t.cle,
      lettre: lettreDe[id],
      montant: sagaCentimes(v.montant),
      type: 'vente'
    });
    totaux[id] = sagaCentimes((totaux[id] || 0) + v.montant);
  });

  var parts = sagaRepartirGiveaways(analyse.totalGiveaways, totaux);
  Object.keys(parts).forEach(function (id) {
    if (!parts[id]) return;
    var t = sagaTauxDressing(id);
    articles.push({
      id: 'g-' + id,
      libelle: 'Giveaways du live (' + analyse.giveaways.length + ') — part au prorata des ventes',
      cle: t.cle,
      lettre: lettreDe[id] || t.lettre || id,
      montant: parts[id],
      type: 'giveaway'
    });
  });

  /* Conservés pour que ces giveaways ne reviennent pas au prochain import :
     ils ne figurent sur aucun article, la ligne étant une part au prorata. */
  var commandesGiveaway = analyse.giveaways
    .map(function (g) { return g.commande; })
    .filter(function (n) { return !!n; });

  return {
    id: 'l-' + analyse.date.replace(/-/g, '') + '-' + Date.now().toString(36),
    commandesGiveaway: commandesGiveaway,
    date: analyse.date,
    titre: options.titre || ('Live du ' + sagaDateLongue(analyse.date)),
    categorie: options.categorie || '',
    /* Les montants importés sont déjà nets des frais Whatnot : les déduire
       une seconde fois amputerait la cliente. */
    fraisPct: 0,
    /* Frais annexes : valeur des cadeaux offerts et achats faits pour ce live,
       à la charge de Saga. Saisis à l'import tant qu'on les a en tête, ils se
       répartissent ensuite entre les dressings au prorata des ventes. */
    fraisAnnexes: Math.max(0, Number(options.fraisAnnexes) || 0),
    fraisAnnexesNote: options.fraisAnnexesNote || '',
    encaisse: { statut: 'En attente', date: '' },
    articles: articles
  };
}

/* Lettres présentes sur un live, dans l'ordre d'apparition */
function sagaTotauxLive(live) {
  var t = { ventes: 0, ca: 0, giveaways: 0, base: 0, commSaga: 0, commApporteur: 0,
            portGiveaway: 0, net: 0, reste: 0, clientes: 0,
            fraisAnnexes: 0, rembourses: 0, nbRembourses: 0, margeSaga: 0, absorbe: 0 };
  sagaPartsDuLive(live).forEach(function (part) {
    var d = sagaDecompte(live, part);
    t.clientes++;
    t.ventes += d.ventes; t.ca += d.ca; t.giveaways += d.giveaways; t.base += d.base;
    t.commSaga += d.commSaga; t.commApporteur += d.commApporteur; t.net += d.net;
    t.portGiveaway += d.portGiveaway;
    t.rembourses += d.rembourses; t.nbRembourses += d.nbRembourses;
    t.absorbe += d.absorbe;
    if (!d.paye) t.reste += d.net;
  });

  /* Les frais annexes se lisent sur le live, pas en additionnant les parts :
     la répartition au prorata arrondit, et un live dont tout a été remboursé
     n'aurait plus aucune part sur qui les imputer — ils resteraient invisibles
     alors que l'argent est bien sorti. */
  t.fraisAnnexes = sagaCentimes(Number(live.fraisAnnexes || 0));
  t.margeSaga = t.commSaga - t.fraisAnnexes - t.commApporteur - t.absorbe;

  ['ventes','ca','giveaways','base','commSaga','commApporteur','portGiveaway','net','reste',
   'fraisAnnexes','rembourses','margeSaga','absorbe']
    .forEach(function (k) { t[k] = sagaCentimes(t[k]); });
  return t;
}

/* ============ Virements reçus de Whatnot ============
   Deux flux d'argent à ne pas confondre : ce que Whatnot vous verse pour un
   live, et ce que vous reversez ensuite à chaque cliente. Le second était
   suivi, le premier non — impossible de savoir ce qui restait à encaisser.

   Le montant attendu est le chiffre d'affaires encaissé du live, soit les
   ventes moins les frais de port des giveaways que Whatnot retient. Le
   montant reçu est saisi tel qu'il apparaît sur le relevé bancaire : s'ils
   diffèrent, l'écart est affiché plutôt que corrigé en silence. */

function sagaEncaissement(live) {
  var e = live.encaisse || {};
  var attendu = sagaTotauxLive(live).ca;
  var recu = (e.statut === 'Reçu');
  var montant = recu && e.montant !== undefined && e.montant !== null
    ? sagaCentimes(Number(e.montant)) : null;
  return {
    recu: recu,
    date: e.date || '',
    reference: e.reference || '',
    attendu: attendu,
    montant: montant,
    // Différence entre le virement reçu et ce que le live laissait attendre
    ecart: (recu && montant !== null) ? sagaCentimes(montant - attendu) : 0
  };
}

function sagaMarquerEncaisse(live, infos) {
  live.encaisse = {
    statut: 'Reçu',
    date: infos.date || sagaAujourdhui(),
    montant: sagaCentimes(Number(infos.montant) || 0),
    reference: (infos.reference || '').trim()
  };
  sagaTracer('Virement Whatnot reçu', live.titre,
             sagaEUR(live.encaisse.montant) + ' le ' + sagaDateFR(live.encaisse.date));
  return live.encaisse;
}

function sagaAnnulerEncaisse(live) {
  live.encaisse = { statut: 'En attente', date: '', montant: null, reference: '' };
  sagaTracer('Virement Whatnot annulé', live.titre);
  return live.encaisse;
}

/* Fenêtre d'enregistrement d'un virement. Partagée entre la page d'un live et
   la liste des lives : le geste doit être possible d'un endroit comme de
   l'autre, sans avoir à ouvrir chaque live un par un. */
function sagaModaleVirement(live, auValider) {
  var e = sagaEncaissement(live);
  /* Enregistrer ou corriger : c'est le même geste. Un virement saisi de
     travers doit pouvoir être repris sans avoir à l'effacer d'abord. */
  var montantSaisi = e.recu && e.montant !== null ? e.montant : e.attendu;

  var fond = document.createElement('div');
  fond.className = 'modale';
  fond.innerHTML =
    '<div class="modale-boite" style="width:min(440px,100%);">' +
      '<div class="modale-tete"><strong>' +
        (e.recu ? 'Corriger le virement' : 'Virement reçu de Whatnot') + '</strong>' +
        '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button></div>' +
      '<div class="modale-corps">' +
        '<p class="card-note" style="margin-bottom:14px;">' + sagaEchapper(live.titre) +
          ' — montant attendu <strong>' + sagaEUR(e.attendu) + '</strong>.</p>' +
        '<div class="form-field"><label class="form-label" for="sagaVirDate">Date du virement</label>' +
          '<input class="form-input" type="date" id="sagaVirDate" value="' +
            (e.recu && e.date ? e.date : sagaAujourdhui()) + '" /></div>' +
        '<div class="form-field" style="margin-top:12px;">' +
          '<label class="form-label" for="sagaVirMontant">Montant reçu (€)</label>' +
          '<input class="form-input" type="number" step="0.01" id="sagaVirMontant" value="' +
            montantSaisi.toFixed(2) + '" />' +
          '<span class="card-note">Saisissez ce qui figure sur le relevé : un écart avec le ' +
            'montant attendu sera signalé, jamais masqué.</span></div>' +
        '<div class="form-field" style="margin-top:12px;">' +
          '<label class="form-label" for="sagaVirRef">Référence (facultatif)</label>' +
          '<input class="form-input" id="sagaVirRef" value="' + sagaEchapper(e.reference) +
            '" placeholder="Ex. libellé du virement" /></div>' +
        '<div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">' +
          '<button class="btn btn-primary btn-sm" data-valider>Enregistrer</button>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Annuler</button>' +
          (e.recu
            ? '<button class="btn btn-ghost btn-sm" style="margin-left:auto; color:var(--critical);" ' +
              'data-retirer>Retirer le virement</button>'
            : '') +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(fond);
  document.body.classList.add('modale-ouverte');
  sagaInitCalendriers(fond);

  function fermer() {
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
  }
  function auClavier(ev) { if (ev.key === 'Escape') fermer(); }
  document.addEventListener('keydown', auClavier);
  fond.querySelectorAll('[data-fermer]').forEach(function (b) { b.onclick = fermer; });
  fond.addEventListener('mousedown', function (ev) { if (ev.target === fond) fermer(); });

  fond.querySelector('[data-valider]').onclick = function () {
    var date = fond.querySelector('#sagaVirDate').value;
    var montant = parseFloat(fond.querySelector('#sagaVirMontant').value);
    if (!date) { fond.querySelector('#sagaVirDate').focus(); return; }
    if (isNaN(montant)) { fond.querySelector('#sagaVirMontant').focus(); return; }
    sagaMarquerEncaisse(live, {
      date: date, montant: montant,
      reference: fond.querySelector('#sagaVirRef').value
    });
    fermer();
    if (auValider) auValider(live);
  };

  var retirer = fond.querySelector('[data-retirer]');
  if (retirer) {
    retirer.onclick = function () {
      if (!confirm('Retirer ce virement ?\n\n« ' + live.titre
        + ' » repassera en attente de Whatnot.')) return;
      sagaAnnulerEncaisse(live);
      fermer();
      if (auValider) auValider(live);
    };
  }

  setTimeout(function () { fond.querySelector('#sagaVirMontant').focus(); }, 0);
}

/* Ce que Whatnot doit encore, tous lives confondus. */
function sagaTotauxEncaissement(lives) {
  var t = { attendu: 0, recu: 0, reste: 0, livesEnAttente: 0, livesRecus: 0, ecart: 0 };
  (lives || sagaLives()).forEach(function (live) {
    var e = sagaEncaissement(live);
    t.attendu += e.attendu;
    if (e.recu) {
      t.recu += (e.montant === null ? e.attendu : e.montant);
      t.ecart += e.ecart;
      t.livesRecus++;
    } else {
      t.reste += e.attendu;
      t.livesEnAttente++;
    }
  });
  ['attendu', 'recu', 'reste', 'ecart'].forEach(function (k) { t[k] = sagaCentimes(t[k]); });
  return t;
}

/* ============ Date du jour ============
   Le CRM travaille sur la date réelle du poste : toutes les pages
   partagent cette référence, il n'y a plus de date figée en dur. */
function sagaAujourdhui() {
  var d = new Date();
  return d.getFullYear() + '-' +
    ('0' + (d.getMonth() + 1)).slice(-2) + '-' +
    ('0' + d.getDate()).slice(-2);
}

var SAGA_JOURS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];

function sagaDateJourLongue(iso) {
  var d = new Date((iso || sagaAujourdhui()) + 'T00:00:00');
  return SAGA_JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + SAGA_MOIS[d.getMonth()] + ' ' + d.getFullYear();
}

// Décalage en jours par rapport à aujourd'hui (négatif = passé)
function sagaDecalageJours(iso) {
  return Math.round((new Date(iso + 'T00:00:00') - new Date(sagaAujourdhui() + 'T00:00:00')) / 86400000);
}

/* ============================================================
   Ventes d'une cliente — source unique
   Les ventes vivaient en double : une copie dans la fiche cliente,
   une autre dans le store des lives. Les deux divergeaient (live
   supprimé encore visible, cliente absente de sa propre fiche…).
   Tout est désormais dérivé de `lives` + `ventes_directes`.
   ============================================================ */

function sagaVentesDirectes() { return sagaLoad('ventes_directes', []); }
function sagaSaveVentesDirectes(v) { return sagaSave('ventes_directes', v); }

/* Décompte d'une vente hors Whatnot : ni frais de plateforme, ni giveaway */
function sagaDecompteDirect(v) {
  var t = sagaTauxDressing(sagaPartArticle(v));
  var rembourse = sagaEstRembourse(v);
  var montant = rembourse ? 0 : sagaCentimes(v.montant);
  var commSaga = sagaCentimes(montant * t.commission / 100);

  /* Comme sur un live : sa commission se prend sur celle de Saga, pas sur la
     vente. Cocher ou non la case ne change donc plus rien à ce que touche la
     cliente — seulement ce que Saga garde. Une vente hors live n'a pas de
     frais annexes : ils se saisissent sur un live. */
  var commApporteur = (v.apporteur && !rembourse)
    ? Math.max(0, sagaCentimes(commSaga * t.apporteurPct / 100))
    : 0;
  var frais = rembourse ? 0 : (v.frais || 0);

  // Même règle que sur un live : rien n'est réclamé à la cliente
  var netBrutDirect = sagaCentimes(montant - commSaga - frais);
  var netDirect = Math.max(0, netBrutDirect);
  var absorbeDirect = sagaCentimes(netDirect - netBrutDirect);

  return {
    ventes: montant, giveaways: 0, base: montant,
    commSaga: commSaga, commApporteur: commApporteur, frais: frais,
    fraisAnnexes: 0, rembourse: rembourse,
    rembourses: rembourse ? sagaCentimes(v.montant) : 0,
    nbRembourses: rembourse ? 1 : 0,
    absorbe: absorbeDirect,
    margeSaga: sagaCentimes(commSaga - commApporteur - absorbeDirect),
    net: netDirect,
    apporteur: v.apporteur ? t.apporteur : ''
  };
}

/* Toutes les ventes d'un dressing, lives et hors live réunis, du plus récent au plus ancien.
   C'est ce que lit la fiche cliente : elle ne conserve plus sa propre copie. */
function sagaVentesDuDressing(id) {
  var res = [];

  sagaLives().forEach(function (live) {
    var parts = sagaPartsDuLive(live).filter(function (p) { return p.id === id; });
    if (!parts.length) return;
    var d = sagaDecompte(live, parts[0]);
    res.push({
      origine: 'live', liveId: live.id, date: live.date, label: live.titre,
      partId: d.id, lettre: d.lettre, ventes: d.ventes, ca: d.ca, giveaways: d.giveaways,
      portGiveaway: d.portGiveaway,
      commission: d.commSaga, apporteurMontant: d.commApporteur, frais: 0,
      fraisAnnexes: d.fraisAnnexes, margeSaga: d.margeSaga,
      rembourses: d.rembourses, nbRembourses: d.nbRembourses,
      net: d.net, paye: d.paye ? 1 : 0,
      datePaiement: d.paye ? d.paiement.date : '', modePaiement: d.paye ? d.paiement.mode : '',
      nbArticles: d.articles.length
    });
  });

  sagaVentesDirectes().filter(function (v) { return sagaPartArticle(v) === id; }).forEach(function (v) {
    var d = sagaDecompteDirect(v);
    res.push({
      origine: 'direct', venteId: v.id, date: v.date, label: v.libelle,
      lettre: v.lettre || '', ventes: d.ventes, ca: d.ventes, giveaways: 0, portGiveaway: 0,
      commission: d.commSaga, apporteurMontant: d.commApporteur, frais: d.frais,
      fraisAnnexes: 0, margeSaga: d.margeSaga,
      rembourse: d.rembourse, motifRemb: v.motifRemb || '', dateRemb: v.dateRemb || '',
      rembourses: d.rembourses, nbRembourses: d.nbRembourses,
      net: d.net, paye: v.paye ? 1 : 0,
      datePaiement: v.datePaiement || '', modePaiement: v.paye ? 'Virement' : '',
      nbArticles: 1
    });
  });

  return res.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
}

function sagaFichesApporteurs() {
  return sagaLoad('apporteurs_data', {});
}

/* Pièces exigées d'un apporteur d'affaires. Définies ici pour que la liste
   et la fiche comptent la même chose : la liste affichait un nombre figé à
   la création, la fiche comptait les documents réellement fournis. */
var SAGA_DOCS_APPORTEUR = [
  { key: 'kbis',     label: 'Extrait Kbis / avis SIRENE',      required: true },
  { key: 'urssaf',   label: 'Attestation de vigilance URSSAF', required: true, renouvelable: true },
  { key: 'identite', label: "Pièce d'identité",                required: true },
  { key: 'rib',      label: 'RIB',                             required: true },
  { key: 'contrat',  label: "Contrat d'apporteur signé",       required: true },
  { key: 'assurance',label: 'Attestation RC professionnelle',  required: false },
  { key: 'das2',     label: 'Déclaration DAS2 (honoraires)',   required: false },
  { key: 'facture',  label: 'Facture de commission',           required: false },
  { key: 'autre',    label: 'Autre document',                  required: false }
];

/* État d'un justificatif : absent, expiré, bientôt expiré, ou à jour. */
function sagaEtatDoc(doc, aujourdhui) {
  if (!doc) return 'missing';
  if (!doc.expire) return 'ok';
  var jours = Math.round(
    (new Date(doc.expire + 'T00:00:00') - new Date((aujourdhui || sagaAujourdhui()) + 'T00:00:00'))
    / 86400000);
  if (jours < 0) return 'expired';
  if (jours <= 30) return 'soon';
  return 'ok';
}

/* Pièces à régulariser : exigées et absentes, ou expirées / bientôt expirées.
   Une seule règle pour la liste et la fiche, qui annonçaient des comptes
   différents pour le même apporteur. */
function sagaDocsARegulariser(fiche, aujourdhui) {
  var fournis = (fiche && fiche.docs) || [];
  return SAGA_DOCS_APPORTEUR
    .filter(function (t) { return t.key !== 'autre'; })
    .filter(function (t) {
      var doc = fournis.filter(function (d) { return d.type === t.key; })[0];
      var etat = sagaEtatDoc(doc, aujourdhui);
      return (t.required && !doc) || etat === 'expired' || etat === 'soon';
    });
}

function sagaDocsManquants(cle) {
  return sagaDocsARegulariser(sagaFichesApporteurs()[cle]).length;
}

/* Totaux d'un dressing, lives et ventes hors live réunis.
   La liste des clientes lisait des champs `ca` / `commission` / `reste`
   enregistrés une fois pour toutes à la création de la fiche : ils ne
   bougeaient plus jamais, et une vente importée n'y apparaissait pas. Tout
   part maintenant des ventes elles-mêmes. */
function sagaTotauxDressing(lettre) {
  var t = { ca: 0, commission: 0, net: 0, reste: 0, nbVentes: 0 };
  sagaVentesDuDressing(lettre).forEach(function (v) {
    t.ca += v.ca;
    t.commission += v.commission;
    t.net += v.net;
    t.nbVentes++;
    if (!v.paye) t.reste += v.net;
  });
  ['ca', 'commission', 'net', 'reste'].forEach(function (k) { t[k] = sagaCentimes(t[k]); });
  return t;
}

/* ============ Facturation ============
   Les factures se font chez Qonto, pas ici. Le CRM ne fait que retenir
   lesquelles sont parties, ligne par ligne — un live d'une cliente, ou une
   vente hors live — exactement là où l'on note déjà le règlement.

   Le montant n'est pas conservé comme une vérité : la commission se
   recalcule depuis les ventes, comme partout. Seul l'acte de facturation
   est enregistré : sa date et son numéro. */
function sagaFactures() { return sagaLoad('factures', {}); }
function sagaSaveFactures(f) { return sagaSave('factures', f); }

/* Une ligne de vente : un live pour une cliente, ou une vente hors live. */
function sagaCleFacture(cle, vente) {
  if (!cle || !vente) return '';
  return cle + '|' + (vente.origine === 'direct' ? 'v:' + vente.venteId : vente.liveId);
}

function sagaFactureDe(cle, vente) {
  var k = sagaCleFacture(cle, vente);
  return k ? (sagaFactures()[k] || null) : null;
}

function sagaMarquerFacturee(cle, vente, infos) {
  var k = sagaCleFacture(cle, vente);
  if (!k) return false;
  var f = sagaFactures();
  f[k] = {
    date: (infos && infos.date) || sagaAujourdhui(),
    numero: (infos && infos.numero) || '',
    montant: (infos && infos.montant !== undefined) ? infos.montant : null
  };
  return sagaSaveFactures(f);
}

function sagaAnnulerFacture(cle, vente) {
  var k = sagaCleFacture(cle, vente);
  if (!k) return false;
  var f = sagaFactures();
  delete f[k];
  return sagaSaveFactures(f);
}

/* Ce qui reste à facturer pour une cliente, sur ses ventes déjà enregistrées. */
function sagaTotauxFacturation(cle) {
  var t = { aFaire: 0, faites: 0, nbAFaire: 0, nbFaites: 0 };
  var factures = sagaFactures();
  sagaVentesDuDressing(cle).forEach(function (v) {
    if (factures[sagaCleFacture(cle, v)]) { t.faites += v.commission; t.nbFaites++; }
    else { t.aFaire += v.commission; t.nbAFaire++; }
  });
  t.aFaire = sagaCentimes(t.aFaire);
  t.faites = sagaCentimes(t.faites);
  return t;
}

/* Saisie d'une facture émise : sa date et son numéro chez Qonto. Le montant
   n'est pas demandé — il vient des ventes, et le retaper inviterait à
   l'écart. Il est rappelé, pour vérification. */
function sagaModaleFacture(cle, vente, auValider) {
  var infosCliente = sagaInfosCliente(cle);
  var ligne = {
    nom: infosCliente.nom,
    libelle: vente.label,
    date: vente.date,
    commission: vente.commission,
    ca: vente.ca,
    facture: sagaFactureDe(cle, vente)
  };
  var fond = document.createElement('div');
  fond.className = 'modale';
  var dejaFaite = !!ligne.facture;
  fond.innerHTML =
    '<div class="modale-boite" style="width:min(440px,100%);">' +
      '<div class="modale-tete"><strong>' +
        (dejaFaite ? 'Corriger la facture' : 'Noter la facture émise') + '</strong>' +
        '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button></div>' +
      '<div class="modale-corps">' +
        '<p class="card-note" style="margin-bottom:14px;">' +
          sagaEchapper(ligne.nom) + ' — ' + sagaEchapper(ligne.libelle) +
          ' (' + sagaDateFR(ligne.date) + ')' +
          '<br/>Commission Saga à facturer : <strong>' + sagaEUR(ligne.commission) + '</strong>' +
          ' (sur ' + sagaEUR(ligne.ca) + ' de ventes)</p>' +
        '<div class="form-field"><label class="form-label" for="sagaFactDate">Date de la facture</label>' +
          '<input class="form-input" type="date" id="sagaFactDate" value="' +
            ((dejaFaite && ligne.facture.date) || sagaAujourdhui()) + '" /></div>' +
        '<div class="form-field" style="margin-top:12px;">' +
          '<label class="form-label" for="sagaFactNum">Numéro de facture</label>' +
          '<input class="form-input" id="sagaFactNum" placeholder="Ex. 2026-014" value="' +
            sagaEchapper((dejaFaite && ligne.facture.numero) || '') + '" />' +
          '<span class="card-note">Celui de Qonto, pour retrouver la facture sans la chercher.</span></div>' +
        '<div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">' +
          '<button class="btn btn-primary btn-sm" data-valider>Enregistrer</button>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Annuler</button>' +
          (dejaFaite
            ? '<button class="btn btn-ghost btn-sm" style="margin-left:auto; color:var(--critical);" ' +
              'data-retirer>Marquer non facturée</button>'
            : '') +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(fond);
  document.body.classList.add('modale-ouverte');
  sagaInitCalendriers(fond);

  function fermer() {
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
  }
  function auClavier(ev) { if (ev.key === 'Escape') fermer(); }
  document.addEventListener('keydown', auClavier);
  fond.querySelectorAll('[data-fermer]').forEach(function (b) { b.onclick = fermer; });
  fond.addEventListener('mousedown', function (ev) { if (ev.target === fond) fermer(); });

  fond.querySelector('[data-valider]').onclick = function () {
    var date = fond.querySelector('#sagaFactDate').value;
    if (!date) { fond.querySelector('#sagaFactDate').focus(); return; }
    sagaMarquerFacturee(cle, vente, {
      date: date,
      numero: fond.querySelector('#sagaFactNum').value.trim(),
      montant: ligne.commission
    });
    sagaTracer('Facture émise', ligne.nom + ' — ' + ligne.libelle, sagaEUR(ligne.commission));
    fermer();
    if (auValider) auValider();
  };

  var retirer = fond.querySelector('[data-retirer]');
  if (retirer) {
    retirer.onclick = function () {
      if (!confirm('Marquer cette vente comme non facturée ?\n\n'
        + ligne.nom + ' — ' + ligne.libelle
        + '\n\nElle repassera dans les ventes à facturer.')) return;
      sagaAnnulerFacture(cle, vente);
      sagaTracer('Facture annulée', ligne.nom + ' — ' + ligne.libelle);
      fermer();
      if (auValider) auValider();
    };
  }

  setTimeout(function () { fond.querySelector('#sagaFactNum').focus(); }, 0);
}

/* ============ Commissions d'apporteur ============
   Dérivées des ventes, jamais recopiées : un apporteur voit exactement ce que
   les lives et les ventes hors live lui ont rapporté. Seuls les règlements
   sont enregistrés, commission par commission. */

/* Nom sous lequel un apporteur est désigné sur les fiches clientes */
function sagaNomApporteur(cle) {
  var entree = sagaApporteurs().filter(function (a) { return a.key === cle; })[0];
  return entree ? entree.nom : '';
}

function sagaPaiementsApporteurs() { return sagaLoad('paiements_apporteurs', {}); }

function sagaCommissionsApporteur(nom) {
  if (!nom) return [];
  var regles = sagaPaiementsApporteurs()[nom] || {};
  var res = [];

  sagaLives().forEach(function (live) {
    sagaPartsDuLive(live).forEach(function (part) {
      var d = sagaDecompte(live, part);
      if (d.apporteur !== nom || !d.commApporteur) return;
      var cle = live.id + '|' + part.id;
      res.push({
        cle: cle, origine: 'Live', date: live.date, session: live.titre,
        lettre: d.lettre, cliente: d.prenom,
        /* Son assiette n'est plus le chiffre d'affaires mais la commission que
           Saga garde, frais annexes du live déduits : afficher la base de
           ventes donnerait un pourcentage qui ne tombe pas. */
        base: sagaCentimes(d.commSaga - d.fraisAnnexes),
        montant: d.commApporteur,
        paye: !!regles[cle], paiement: regles[cle] || null
      });
    });
  });

  sagaVentesDirectes().forEach(function (v) {
    var d = sagaDecompteDirect(v);
    if (d.apporteur !== nom || !d.commApporteur) return;
    var cle = 'direct|' + v.id;
    res.push({
      cle: cle, origine: 'Hors live', date: v.date, session: v.libelle,
      lettre: v.lettre, cliente: sagaTauxDressing(v.lettre).prenom,
      base: d.commSaga, montant: d.commApporteur,
      paye: !!regles[cle], paiement: regles[cle] || null
    });
  });

  return res.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
}

/* Ce qu'un apporteur a touché, ce qu'on lui doit, et qui il a apporté */
function sagaTotauxApporteur(nom) {
  var t = { verse: 0, du: 0, nbDu: 0, total: 0, nb: 0, clientes: [] };

  sagaCommissionsApporteur(nom).forEach(function (c) {
    t.total += c.montant;
    t.nb++;
    if (c.paye) t.verse += c.montant;
    else { t.du += c.montant; t.nbDu++; }
  });

  sagaToutesClientes().forEach(function (c) {
    if (nom && sagaTauxDressing(c.lettre).apporteur === nom) {
      t.clientes.push(c.prenom + ' (' + c.lettre + ')');
    }
  });

  ['verse', 'du', 'total'].forEach(function (k) { t[k] = sagaCentimes(t[k]); });
  return t;
}

function sagaReglerCommissionsApporteur(nom, cles, paiement) {
  var tous = sagaPaiementsApporteurs();
  tous[nom] = tous[nom] || {};
  cles.forEach(function (cle) { tous[nom][cle] = paiement; });
  return sagaSave('paiements_apporteurs', tous);
}

function sagaAnnulerCommissionApporteur(nom, cle) {
  var tous = sagaPaiementsApporteurs();
  if (tous[nom]) delete tous[nom][cle];
  return sagaSave('paiements_apporteurs', tous);
}

/* Marque une vente réglée, quel que soit son support de stockage */
function sagaMarquerPayee(vente, dateIso) {
  if (vente.origine === 'live') {
    var lives = sagaLives();
    var live = lives.filter(function (l) { return l.id === vente.liveId; })[0];
    if (!live) return false;
    live.paiements = live.paiements || {};
    /* Rangé sous l'identité de la part, celle que lit sagaDecompte. Rangé
       sous la lettre, comme avant la 1.20.0, le règlement s'enregistrait
       bel et bien — « Enregistré » s'affichait — mais la fiche le cherchait
       ailleurs et la vente restait « en attente ». */
    var id = vente.partId || vente.lettre;
    if (vente.lettre && vente.lettre !== id) delete live.paiements[vente.lettre];
    live.paiements[id] = { date: dateIso, mode: 'Virement' };
    return sagaSaveLives(lives);
  }
  var ventes = sagaVentesDirectes();
  var v = ventes.filter(function (x) { return x.id === vente.venteId; })[0];
  if (!v) return false;
  v.paye = 1; v.datePaiement = dateIso;
  return sagaSaveVentesDirectes(ventes);
}

function sagaAnnulerPaiement(vente) {
  if (vente.origine === 'live') {
    var lives = sagaLives();
    var live = lives.filter(function (l) { return l.id === vente.liveId; })[0];
    if (!live || !live.paiements) return false;
    // Les deux clés : un règlement saisi avant le correctif dort sous la lettre
    if (vente.partId) delete live.paiements[vente.partId];
    if (vente.lettre) delete live.paiements[vente.lettre];
    return sagaSaveLives(lives);
  }
  var ventes = sagaVentesDirectes();
  var v = ventes.filter(function (x) { return x.id === vente.venteId; })[0];
  if (!v) return false;
  v.paye = 0; delete v.datePaiement;
  return sagaSaveVentesDirectes(ventes);
}

/* ============================================================
   Notes et choses à faire — partagées
   Une note peut être rattachée à une cliente (lettre) ou rester
   générale : les deux vues lisent la même liste.
   ============================================================ */

function sagaNotes() { return sagaLoad('notes', []); }
function sagaSaveNotes(n) { return sagaSave('notes', n); }

/* `cible` est la cliente : sa clé de fiche, ou sa lettre à défaut. Une note
   suit sa cliente, y compris après un changement de code. */
function sagaAjouterNote(type, texte, cible) {
  var notes = sagaNotes();
  var t = sagaTauxDressing(cible || '');
  notes.unshift({
    id: 'n' + Date.now(), type: type,
    cle: cible || '', lettre: (cible ? t.lettre : ''),
    texte: texte, date: sagaAujourdhui(), done: false
  });
  sagaSaveNotes(notes);
  sagaTracer(type === 'todo' ? 'Ajout à faire' : 'Ajout note', texte.slice(0, 60));
  return notes;
}

function sagaBasculerNote(id) {
  var notes = sagaNotes();
  var n = notes.filter(function (x) { return x.id === id; })[0];
  if (n) { n.done = !n.done; sagaSaveNotes(notes); }
  return notes;
}

function sagaSupprimerNote(id) {
  var notes = sagaNotes().filter(function (x) { return x.id !== id; });
  sagaSaveNotes(notes);
  return notes;
}

// Étiquette de la cliente rattachée, pour l'affichage
function sagaEtiquetteNote(note) {
  if (!note.lettre) return '';
  var i = sagaInfosCliente(note.lettre);
  return i.nom + ' (' + note.lettre + ')';
}

var SAGA_MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];

/* Numéros de téléphone toujours présentés par paires de chiffres.
   Saisis collés, copiés depuis un tableur ou importés, ils s'affichent
   partout de la même façon : 06 12 34 56 78. */
function sagaTelephone(brut) {
  if (!brut) return '';
  var t = String(brut).trim();
  var international = t.indexOf('+') === 0;
  var chiffres = t.replace(/\D/g, '');

  // Format international français : +33 6 12 34 56 78
  if (international && chiffres.indexOf('33') === 0 && chiffres.length === 11) {
    var reste = chiffres.slice(2);
    return '+33 ' + reste[0] + ' ' + reste.slice(1).replace(/(\d{2})(?=\d)/g, '$1 ');
  }
  if (international) return '+' + chiffres.replace(/(\d{2})(?=\d)/g, '$1 ');

  // Numéro français à dix chiffres
  if (chiffres.length === 10) return chiffres.replace(/(\d{2})(?=\d)/g, '$1 ');

  // Longueur inattendue : on rend le numéro tel quel plutôt que de le déformer
  return t;
}

/* Les montants s'affichent au centime. Arrondir à l'euro faussait la lecture
   — un net à reverser de 288,45 € annoncé « 288 € » — et surtout empêchait
   les colonnes de s'additionner : la somme des lignes affichées ne tombait
   plus sur le total affiché. Les calculs, eux, ont toujours été au centime. */
function sagaEUR(n) {
  return (Number(n) || 0).toLocaleString('fr-FR', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  }) + ' €';
}

/* Sans décimales : réservé aux libellés où le centime n'apporte rien,
   comme un palier de prix de boutique. */
function sagaEURrond(n) { return Math.round(Number(n) || 0).toLocaleString('fr-FR') + ' €'; }

function sagaDateFR(iso) {
  if (!iso) return '—';
  var p = iso.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

function sagaDateLongue(iso) {
  if (!iso) return '—';
  var d = new Date(iso + 'T00:00:00');
  return d.getDate() + ' ' + SAGA_MOIS[d.getMonth()] + ' ' + d.getFullYear();
}

/* Ouvre un document imprimable : l'utilisateur choisit « Enregistrer au format PDF »
   dans la boîte d'impression du navigateur. */
function sagaImprimer(titre, corps) {
  var w = window.open('', '_blank');
  if (!w) { alert("Autorisez les fenêtres pop-up pour générer le PDF."); return; }
  w.document.write(
    '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8" /><title>' + titre + '</title><style>' +
    'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;color:#241F1A;' +
    'max-width:820px;margin:32px auto;padding:0 28px;line-height:1.5;}' +
    'h1{font-size:1.5rem;margin:0 0 4px;} h2{font-size:1rem;margin:26px 0 8px;border-bottom:1px solid #E7DFCF;padding-bottom:5px;}' +
    '.sous{color:#726952;font-size:.85rem;margin:0 0 18px;}' +
    'table{width:100%;border-collapse:collapse;font-size:.82rem;margin-bottom:10px;}' +
    'th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #EFE8DA;}' +
    'th{color:#726952;font-weight:600;font-size:.72rem;text-transform:uppercase;letter-spacing:.05em;}' +
    'td.num,th.num{text-align:right;font-variant-numeric:tabular-nums;}' +
    'tfoot td{font-weight:700;border-top:2px solid #241F1A;border-bottom:0;}' +
    '.recap{background:#FBF6EE;border:1px solid #E7DFCF;border-radius:8px;padding:12px 14px;margin:10px 0 4px;}' +
    '.recap div{display:flex;justify-content:space-between;padding:3px 0;font-size:.85rem;}' +
    '.recap .total{border-top:1px solid #E7DFCF;margin-top:6px;padding-top:8px;font-weight:700;}' +
    '.pied{margin-top:28px;color:#9C9276;font-size:.72rem;}' +
    '@media print{body{margin:0;} .noprint{display:none;}}' +
    '</style></head><body>' + corps +
    '<p class="pied">Saga Dressing — document généré le ' + sagaDateLongue(new Date().toISOString().slice(0, 10)) + '</p>' +
    '</body></html>'
  );
  w.document.close();
  w.focus();
  setTimeout(function () { w.print(); }, 400);
}

/* ============ Utilisateurs ============
   Les comptes vivent ici pour que toutes les pages sachent qui agit. */
var SAGA_ROLES = {
  admin:   { label: 'Administratrice', detail: 'Tous les droits, y compris la gestion des utilisateurs' },
  gestion: { label: 'Gestionnaire',    detail: 'Gère les clientes, lives, paiements et documents' },
  comptable: { label: 'Comptable',     detail: 'Consulte tout, note les factures, ne modifie rien d’autre' },
  lecture: { label: 'Consultation',    detail: 'Consulte sans rien modifier' }
};

/* Le rôle qui fait foi est celui du compte connecté, transmis par le serveur.
   Sans serveur — la maquette ouverte depuis un dossier —, tous les droits. */
function sagaRoleServeur() {
  var moi = window.SAGA_UTILISATEUR_SERVEUR;
  return (moi && moi.role) || 'admin';
}
function sagaCompteRestreint() {
  var r = sagaRoleServeur();
  return r === 'lecture' || r === 'comptable';
}

/* Comptes du CRM. Une seule liste, partagée par le menu et les Paramètres :
   il y en avait deux qui s'ignoraient, si bien qu'un compte créé dans les
   réglages n'existait nulle part ailleurs.
   `status` vaut 'active' ou 'invited' ; `owner` marque la propriétaire, qui
   ne peut être ni supprimée ni rétrogradée. */
var SAGA_UTILISATEURS_DEFAUT = [
  { id: 1, prenom: 'Sarah', nom: 'Danino', email: 'sarah@sagadressing.fr', tel: '',
    role: 'admin', perms: null, last: '—', status: 'active', owner: true,
    creele: '' }
];

/* Le CRM démarre avec la seule propriétaire : sans elle, plus personne ne
   pourrait administrer l'application ni inviter les autres comptes. */
function sagaUtilisateurs() {
  return sagaLoad('utilisateurs', SAGA_UTILISATEURS_DEFAUT);
}
function sagaSaveUtilisateurs(u) { return sagaSave('utilisateurs', u); }

function sagaUtilisateurCourant() {
  var id = sagaLoad('utilisateur_courant', null);
  var tous = sagaUtilisateurs();
  return tous.filter(function (u) { return u.id === id; })[0] || tous[0];
}

function sagaNomComplet(u) { return u ? ((u.prenom || '') + ' ' + (u.nom || '')).trim() : '—'; }

function sagaInitiales(u) {
  if (!u) return '?';
  return ((u.prenom || ' ')[0] + (u.nom || ' ')[0]).toUpperCase().trim() || '?';
}

/* ============ Journal d'activité ============
   Trace horodatée de ce qui se passe dans le CRM, par utilisateur.
   Volontairement plafonné pour ne pas saturer le stockage du navigateur. */
var SAGA_JOURNAL_MAX = 500;

function sagaJournal() { return sagaLoad('journal', []); }

function sagaTracer(action, cible, detail) {
  /* Le journal nomme la personne réellement connectée : la liste locale des
     utilisateurs ne connaît pas les comptes du serveur, et attribuait tout à
     l'administratrice. Avec plusieurs comptes, c'est ce qui dit qui a fait quoi. */
  var serveur = window.SAGA_UTILISATEUR_SERVEUR;
  var u = serveur
    ? { id: 's' + serveur.id, prenom: serveur.prenom, nom: serveur.nom }
    : sagaUtilisateurCourant();
  var entrees = sagaJournal();
  entrees.unshift({
    date: new Date().toISOString(),
    utilisateur: sagaNomComplet(u) || (serveur && serveur.email) || '—',
    utilisateurId: u ? u.id : null,
    action: action,
    cible: cible || '',
    detail: detail || ''
  });
  if (entrees.length > SAGA_JOURNAL_MAX) entrees = entrees.slice(0, SAGA_JOURNAL_MAX);
  sagaSave('journal', entrees);
}

function sagaHorodatage(iso) {
  var d = new Date(iso);
  return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' +
    d.getFullYear() + ' à ' + ('0' + d.getHours()).slice(-2) + 'h' + ('0' + d.getMinutes()).slice(-2);
}

/* ============ Versions du CRM ============
   Historique des évolutions, consultable depuis Paramètres. */
var SAGA_VERSION = '1.32.1';

var SAGA_VERSIONS = [
  { version: '1.32.1', date: '2026-12-18', titre: 'Des giveaways déjà importés revenaient se facturer une seconde fois', points: [
    'Les ventes d’un fichier déjà importé étaient bien reconnues et écartées, grâce à leur numéro de commande. Les giveaways, non : ils sont regroupés en une seule ligne répartie au prorata des ventes, qui ne porte aucun numéro. Un export Whatnot couvrant plusieurs jours rechargeait donc en entier les giveaways des lives précédents sur le nouveau live.',
    'Conséquence sur le live du 08/12/2026, importé deux jours plus tard depuis un export plus large : 150 giveaways et 154,48 € de port, là où la moyenne d’un live est de 15 €. La cliente en a supporté la totalité, puisque le port des giveaways lui est déduit en entier.',
    'Les numéros de commande des giveaways sont désormais conservés sur le live. Un giveaway déjà importé est reconnu et listé parmi les lignes écartées, comme une vente. Les lives importés avant ce correctif ne portent pas ces numéros : leurs giveaways restent réimportables, et un live déjà gonflé doit être refait depuis un export limité à sa seule date.'
  ] },
  { version: '1.32.0', date: '2026-12-18', titre: 'Un récap des factures, et plus aucun live qui semble disparu', points: [
    'Nouveau bloc « Factures » dans les Rapports : ce qui reste à facturer d’un côté, les factures déjà émises de l’autre, de la plus récente à la plus ancienne, avec leur numéro et la cliente. La facturation se notait déjà ligne par ligne sur chaque fiche, mais il fallait les ouvrir une par une pour savoir où l’on en était.',
    'Les montants restent recalculés depuis les ventes : le CRM ne retient de la facture que sa date et son numéro, jamais un chiffre recopié qui pourrait dériver.',
    'La page Lives annonce le nombre de sessions derrière chacun de ses filtres — « En cours (3) · Soldées (12) · Toutes (15) ». Un live entièrement réglé bascule en « Soldée » et sort de la vue par défaut : sans ce compte, il paraissait avoir disparu du CRM alors qu’il était seulement derrière l’onglet d’à côté.'
  ] },
  { version: '1.31.0', date: '2026-12-13', titre: 'Un export Whatnot contenant deux lives se sépare tout seul', points: [
    'Whatnot n’exporte pas un live mais une période de revenus : le fichier du 10 décembre contenait les deux lives de la journée, celui de l’après-midi et celui du soir. Importé d’un bloc, tout atterrissait sur une seule fiche — une seule date, et surtout les giveaways du soir répartis au prorata sur des clientes qui n’avaient vendu que l’après-midi.',
    'L’import repère maintenant les lives d’un même fichier : au-delà de 90 minutes sans une seule vente, c’est un autre live. Il les annonce avec leurs horaires, leur nombre de ventes, leur CA et leurs codes de dressing, et les prépare l’un après l’autre sans qu’il faille redéposer le fichier ni le découper à la main.',
    'Chaque live garde ainsi sa date, ses propres frais annexes et ses giveaways répartis entre les seules clientes qui y ont vendu. Les lives du même jour reçoivent leur heure de début dans le titre, pour ne pas se confondre dans la liste.',
    'Les virements Whatnot ne coupent rien : ils tombent souvent entre deux lives et n’appartiennent à aucun.'
  ] },
  { version: '1.30.0', date: '2026-10-08', titre: 'L’apporteur d’affaires est payé sur la marge, et les remboursements se déduisent', points: [
    'La commission d’un apporteur était prélevée sur les ventes, au même titre que celle de Saga : elle sortait donc de la poche de la cliente, et son nom apparaissait sur les récapitulatifs qu’elle reçoit. Elle se calcule désormais sur la commission de Saga — comme pour un commercial — et n’apparaît plus nulle part côté cliente. Son taux ne peut plus modifier ce qui lui est reversé.',
    'Aucun montant déjà reversé ne change : aucune cliente n’avait d’apporteur enregistré, le terme valait zéro partout.',
    'Nouveau champ « frais annexes » sur un live, à saisir à l’import ou dans ses informations : la valeur des cadeaux offerts et les achats faits pour ce live. Ils sont à la charge de Saga, jamais refacturés à la cliente, et se répartissent entre les dressings au prorata des ventes. Ils réduisent la marge et l’assiette des apporteurs.',
    'Les écrans montrent enfin la marge réelle — commission moins frais annexes moins part des apporteurs — là où ils n’affichaient que la commission encaissée. Visible par cliente, par live et sur les rapports.',
    'Un article peut être marqué remboursé, avec son motif et sa date : pièce non conforme, colis perdu, litige… Il reste visible, barré, mais sort de tous les calculs — ni la cliente ni l’apporteur ne sont payés dessus, et la commission baisse d’autant. Si la cliente a déjà été réglée, l’écart à récupérer est annoncé avant de valider.',
    'Le net d’une cliente ne peut jamais devenir négatif : si ses ventes sont remboursées alors que le port des giveaways a bien été payé, ce port reste à la charge de Saga plutôt que de lui être réclamé. Il est alors retiré de la marge du live, pour qu’elle ne montre pas un bénéfice qui n’existe pas.',
    'Le contrat d’apporteur annonçait un pourcentage « du produit des ventes » : il décrit maintenant le calcul réellement appliqué, le plancher à zéro sur un live déficitaire et le sort des articles remboursés.'
  ] },
  { version: '1.29.2', date: '2026-09-30', titre: 'Une pièce jointe glissée s’ouvrait dans un onglet au lieu de s’ajouter', points: [
    'Sur une fiche cliente ayant déjà un document, glisser un fichier sur l’onglet « Pièces jointes » ne l’ajoutait pas : le navigateur l’ouvrait dans un nouvel onglet. Sur une cliente sans aucun document, le même geste fonctionnait — d’où l’impression que le CRM marchait pour les unes et pas pour les autres.',
    'La fiche s’interrompait au chargement dès qu’elle avait une pièce jointe à dessiner, avant d’avoir mis en place le glisser-déposer. Le premier document passait donc toujours, et la fiche restait bloquée ensuite. C’est corrigé : les documents s’ajoutent à nouveau, en les glissant comme par le bouton.',
    'Par sécurité, un fichier lâché sur le CRM ne peut plus jamais s’ouvrir à la place de la page, et une fiche dont une partie ne peut pas s’afficher le dit désormais dans un bandeau au lieu de s’arrêter en silence.'
  ] },
  { version: '1.29.1', date: '2026-09-23', titre: 'L’onglet Paiements montrait des règlements qui n’existaient pas', points: [
    'Cet onglet, sur la fiche d’une cliente, affichait trois lignes d’exemple restées de la maquette — 522 € et 660 € en virement, 410 € en espèces — identiques pour toutes les clientes, y compris celles qui n’ont jamais rien reçu.',
    'Il montre désormais les règlements réellement enregistrés : la date, le montant net reversé et le live concerné, avec le total en bas. Aucun chiffre n’a été modifié : ces trois lignes n’étaient qu’un affichage, elles n’entraient dans aucun calcul.'
  ] },
  { version: '1.29.0', date: '2026-09-23', titre: 'Des pièces jointes qu’on peut vraiment ajouter', points: [
    'L’onglet « Pièces jointes » d’une cliente accepte enfin les documents : contrat renvoyé signé, justificatif, photo d’une pièce. On les dépose par le bouton ou en les glissant sur la liste ; ils restent attachés à la fiche, consultables et téléchargeables, et se suppriment à la demande.',
    'Ces documents sont rangés dans un dossier fermé du serveur, hors de portée d’internet : contrairement aux photos d’annonces, ils ne se lisent qu’une fois connecté au CRM.',
    'Sur les ventes d’une cliente, « Facture » et « Facturer » se ressemblaient trop : le bouton dit maintenant « Facturer » ou « Modifier la facture », et la colonne affiche « À facturer » tant que la facture reste à faire.'
  ] },
  { version: '1.28.4', date: '2026-09-19', titre: 'Paramètres : la page s’arrêtait en plein chargement', points: [
    'En ligne, la page Paramètres cherchait le formulaire de comptes de la maquette, remplacé par les vrais comptes du serveur. Ne le trouvant pas, elle s’arrêtait : « Enregistrer » et « Envoyer un email de test » ne faisaient plus rien, et les réglages d’email n’étaient jamais sauvegardés.'
  ] },
  { version: '1.28.3', date: '2026-09-19', titre: 'Email de test : toujours une réponse', points: [
    'Le résultat du test s’affiche dans une fenêtre en plus du texte sous les boutons, et l’attente est bornée à 35 secondes : un serveur d’envoi muet ne laisse plus la page suspendue sans rien dire.'
  ] },
  { version: '1.28.2', date: '2026-09-19', titre: 'Sans bandeau pour les comptes restreints', points: [
    'Le bandeau « Compte comptable » / « Compte en consultation » en haut des pages est retiré. Les droits ne changent pas : les boutons interdits restent grisés et inactifs.'
  ] },
  { version: '1.28.1', date: '2026-09-19', titre: 'Le rôle « Comptable » s’enregistre vraiment', points: [
    'La base n’acceptait que trois rôles. Choisir « Comptable » enregistrait un rôle vide — en affichant pourtant « rôle modifié » —, et ce rôle vide ne subissait aucune restriction : le compte gardait tous les droits.',
    'La base est mise à jour d’elle-même au premier chargement. Un compte au rôle vide repasse en « Consultation » ; il suffit ensuite de le mettre en « Comptable ».',
    'Protection durable : un rôle inconnu ne donne désormais que la consultation, jamais plus. Le compte propriétaire reste toujours administrateur.'
  ] },
  { version: '1.28.0', date: '2026-09-19', titre: 'Des droits qui tiennent : consultation et comptable', points: [
    'Le compte « Consultation » ne peut vraiment plus rien modifier : les boutons qui modifient sont grisés et inactifs, les Paramètres ne sont plus accessibles. Rester possible : tout regarder, filtrer, chercher, exporter et imprimer.',
    'Nouveau rôle « Comptable » : même chose, avec en plus le bouton « Facturer » sur la fiche d’une cliente. Elle note les factures, et rien d’autre — ni live, ni cliente, ni paiement.',
    'La règle est tenue par le serveur, pas seulement par l’écran : un enregistrement qui sortirait de ces droits est refusé.',
    'Le menu affiche le vrai rôle du compte connecté — il indiquait « Administratrice » pour tout le monde —, et le journal nomme la personne qui a réellement agi.'
  ] },
  { version: '1.27.3', date: '2026-09-19', titre: 'Factures à faire : le nombre, sans montant', points: [
    'La colonne « À facturer » de la liste des clientes et la fiche cliente indiquent seulement le nombre de ventes à facturer.'
  ] },
  { version: '1.27.2', date: '2026-09-19', titre: 'Les factures à faire, d’un coup d’œil', points: [
    'Liste des clientes : une colonne « À facturer » avec le montant et le nombre de ventes restant à facturer pour chacune, et le total en pied de tableau. Plus besoin d’ouvrir chaque fiche.'
  ] },
  { version: '1.27.1', date: '2026-09-18', titre: 'La facturation revient sur la fiche cliente', points: [
    'Le suivi des factures quitte les Rapports pour l’onglet Lives de la fiche cliente : un bouton « Facturer » à côté de « Payer », sur chaque ligne, et une colonne qui montre le numéro Qonto une fois la facture émise.',
    'Sous « Ma commission », le montant qu’il reste à facturer pour cette cliente, toutes ventes confondues.'
  ] },
  { version: '1.27.0', date: '2026-09-18', titre: 'Suivi des factures, et détail par cliente dans le récap PDF', points: [
    'Rapports : un panneau « Facturation mensuelle ». Une ligne par cliente et par mois, avec la commission Saga à facturer, un bouton « Marquer facturée » où noter la date et le numéro Qonto, et un filtre À faire / Faites / Toutes.',
    'Deux indicateurs, sur le modèle des virements Whatnot : « Reste à facturer » et « Déjà facturé ».',
    'Le récap PDF de tous les lives détaille désormais chaque soirée cliente par cliente — CA, giveaways, commissions, net et statut de règlement.',
    'Le cumul par cliente de ce PDF affichait la clé interne (« fabienne-f ») au lieu de la lettre du dressing.'
  ] },
  { version: '1.26.2', date: '2026-09-17', titre: 'Fin des pages gardées en cache', points: [
    'Les pages du CRM demandent désormais à ne pas être mises en cache. Un navigateur pouvait servir une page de la veille : ses boutons restaient inertes ou grisés — c’est ce qui faisait croire que l’écran des emails ne fonctionnait pas.',
    'Plus important : l’état du CRM est écrit dans chaque page. Une page en cache affichait donc des ventes, des paiements et des chiffres périmés, sans rien qui le signale.'
  ] },
  { version: '1.26.1', date: '2026-09-17', titre: 'L’écran des emails annonçait encore qu’il ne servait à rien', points: [
    'Le bandeau « l’envoi n’est pas encore raccordé » est resté en place alors que l’envoi fonctionne depuis la 1.26.0. Il indique maintenant la marche à suivre : choisir la boîte SMTP, enregistrer son mot de passe, envoyer un test.',
    'La pastille distingue « à configurer », « réglé — à tester » et « voie non raccordée » selon le moyen d’envoi choisi.'
  ] },
  { version: '1.26.0', date: '2026-09-17', titre: 'Envoi d’emails : réglages complets et test réel', points: [
    'Tout se saisit dans Paramètres, mot de passe de la boîte compris — plus besoin de toucher au serveur.',
    'Le mot de passe ne passe pas par les données du CRM : il part directement au serveur, n’en ressort jamais, et il est écarté des sauvegardes téléchargées. Seul un compte administrateur peut l’enregistrer.',
    'Le bouton « Envoyer un email de test » expédie un vrai message et affiche la réponse exacte du serveur en cas d’échec.',
    'L’invitation de compte et la réinitialisation de mot de passe ne sont pas encore branchées : elles viendront une fois le test concluant.'
  ] },
  { version: '1.25.0', date: '2026-09-17', titre: 'Rapports et tableau de bord comptent par cliente', points: [
    'Les rapports regroupaient par code de dressing. Une cliente qui avait changé de code figurait donc sur deux lignes : Fabienne MIALANE apparaissait en « F » et en « FM », Christine SAYZ en « D » et « CS ». Elles n’en font plus qu’une.',
    'Et deux clientes partageant un code ne seront plus additionnées sur la même ligne — leurs chiffres restent séparés.',
    'Le filtre « Cliente » des rapports et le nombre de clientes du tableau de bord suivent la même règle.'
  ] },
  { version: '1.24.1', date: '2026-09-13', titre: 'Le bouton « Payer » de la fiche cliente fonctionne de nouveau', points: [
    'Le règlement s’enregistrait — « Enregistré » s’affichait — mais la vente restait « en attente » : il était rangé sous la lettre du dressing alors que la fiche le cherchait sous l’identité de la cliente.',
    'Les règlements déjà saisis ainsi sont remis à leur place au chargement, avec leur date : rien à ressaisir. Si deux clientes du même code ont vendu le même soir, le règlement n’est attribué à personne et le journal le signale.'
  ] },
  { version: '1.24.0', date: '2026-09-10', titre: 'Réattribuer plusieurs articles d’un coup', points: [
    'Dans un live, chaque vente porte une case à cocher. Cochez, choisissez la cliente, transférez : un live entier tombé sur la mauvaise personne se rattrape en un geste au lieu d’article en article.',
    'La photo de la fiche cliente est envoyée sur le serveur, comme celles de la boutique : elle sert donc aux annonces au lieu de rester un simple décor. Pensez à enregistrer la fiche après l’avoir choisie.',
    'Dans la boutique, un bouton « Vignette de la fiche » reprend la photo de la cliente quand on a vidé la liste par erreur.'
  ] },
  { version: '1.23.2', date: '2026-09-10', titre: 'Boutique : la photo se remplace enfin', points: [
    'Retirer une photo ne servait à rien quand le dressing n’avait que la vignette de sa fiche : elle revenait aussitôt. Et déposer une photo la rangeait derrière cette vignette au lieu de la remplacer — « changer la photo » était donc impossible.',
    'La vignette héritée de la fiche est maintenant nommée pour ce qu’elle est : « vignette de la fiche — non exportable ». Elle dépanne à l’écran, mais Whatnot ne sait pas la lire.',
    'Le bouton indique « Remplacer » quand il n’y a que cette vignette, « Ajouter » quand de vraies photos sont déjà déposées.'
  ] },
  { version: '1.23.1', date: '2026-09-10', titre: 'Boutique : le message de fin disait faux', points: [
    'Après génération, le fichier annonçait encore que les vignettes n’étaient pas exportées — un texte resté de l’ancienne version alors que les colonnes d’images étaient bel et bien remplies. Il dit maintenant ce qui est réellement parti.',
    'L’aperçu distingue une photo envoyée sur le serveur d’une vignette restée dans le navigateur, qui ne peut pas partir.',
    'La page de diagnostic affiche le numéro de version déposé et vérifie le dossier des photos.'
  ] },
  { version: '1.23.0', date: '2026-09-10', titre: 'Dates de virement et codes inconnus à l’import', points: [
    'La date d’un virement ou d’un règlement se choisit de nouveau : le calendrier s’ouvrait derrière la fenêtre, invisible et inclicquable, et la date restait bloquée sur celle du jour.',
    'Un code d’annonce que personne ne porte ne désigne plus quelqu’un d’autre. « CM » devenait « C » : les ventes d’un live entier étaient attribuées à Carole SELEUCIDE au lieu de Christine MOUILLON. L’import s’arrête maintenant dessus et demande à qui elles reviennent.'
  ] },
  { version: '1.22.0', date: '2026-09-09', titre: 'Les photos repartent dans les annonces Whatnot', points: [
    'Les photos sont de nouveau déposées sur le serveur, comme le faisait le générateur d’origine : le fichier d’annonces porte leur adresse, et Whatnot les affiche.',
    'Jusqu’à huit photos par dressing, comme avant. Elles se retirent une par une.',
    'Une photo enregistrée hors ligne est signalée : elle s’affiche dans le CRM mais ne peut pas partir dans le fichier.'
  ] },
  { version: '1.21.0', date: '2026-09-09', titre: 'Les photos de la boutique ne disparaissent plus', points: [
    'Une photo ajoutée à un dressing s’affichait, puis s’effaçait au rechargement. Le serveur rendait la table des images sous forme de liste vide, et une image rangée par nom n’y survivait pas à l’enregistrement. Corrigé de bout en bout ; les tables déjà abîmées sont remises d’aplomb au chargement.',
    'Même cause, même correction pour les règlements d’apporteur, qui pouvaient se perdre de la même façon.',
    'Attention : les photos sont désormais conservées, mais elles ne partent pas encore dans le fichier Whatnot — celui-ci demande une adresse internet publique, pas une image rangée dans le CRM.'
  ] },
  { version: '1.20.0', date: '2026-09-05', titre: 'Le code de dressing n’est plus une identité', points: [
    'Chaque vente est rattachée à la cliente elle-même, plus à sa lettre. Changer un code ne déplace donc plus rien : l’ancienneté, le chiffre d’affaires et les notes restent à leur place.',
    'Deux clientes peuvent porter le même code — deux « S » — sans mélanger leurs chiffres. Si elles vendent sur le même live, l’import demande simplement à qui revient chaque ligne.',
    'Ventes détachées récupérées : un code quitté lors d’un renommage laissait ses ventes derrière lui. Elles retrouvent leur cliente — 11 421,86 €, dont tout l’historique de Fabienne MIALANE, resté sur « F » après son passage en « FM ».',
    'Reprise automatique au premier chargement : les ventes déjà enregistrées reçoivent l’identité de leur cliente. Aucun montant n’est recalculé.'
  ] },
  { version: '1.19.0', date: '2026-08-19', titre: 'Le CSV de boutique repasse dans Whatnot', points: [
    'Whatnot refusait le fichier : trois colonnes portaient « Non », « Non » et « Utilisé » là où le générateur d\'origine les laissait vides',
    'Le profil de livraison redevient un champ libre, avec le libellé exact qui fonctionnait — Whatnot le compare au mot près',
    'Le champ « État » revient, facultatif et vide par défaut',
    'Le fichier produit est désormais identique, caractère pour caractère, à celui de l\'ancien générateur'
  ]},
  { version: '1.18.4', date: '2026-08-19', titre: 'Les fichiers modifiés ne restent plus en cache', points: [
    'Les fichiers partagés portent le numéro de version : un navigateur qui gardait l\'ancien nav.js faisait échouer les boutons récents, sans rien afficher',
    'Un bouton qui appelle une fonction absente le dit désormais, au lieu de ne rien faire',
    '« annuler » revient à côté de « corriger », sur la liste des lives comme sur la page d\'un live'
  ]},
  { version: '1.18.3', date: '2026-08-19', titre: 'Corriger un virement, sans étirer le tableau', points: [
    'Un virement déjà enregistré se corrige : date, montant et référence se reprennent, et le retrait se fait depuis la même fenêtre',
    'Les actions passent en lien discret sous le montant : les lignes du tableau des lives ont retrouvé leur hauteur'
  ]},
  { version: '1.18.2', date: '2026-08-19', titre: 'Pointer les virements depuis la liste des lives', points: [
    'Un bouton « J\'ai reçu » sur chaque ligne de la liste des lives : plus besoin d\'ouvrir chaque live pour pointer un virement',
    'Le tableau de bord porte une seule case, « Reste à percevoir de Whatnot », à la place du panneau détaillé'
  ]},
  { version: '1.18.1', date: '2026-08-19', titre: 'Le tableau de bord montre tout l\'argent', points: [
    'Un panneau « Où est l\'argent » suit les trois circuits d\'un coup : ce que Whatnot doit et a versé, ce qui revient aux clientes, ce qui revient à Saga',
    'Un solde en caisse indique ce qui est entré sans être encore ressorti — en rappelant qu\'il n\'est pas entièrement à vous',
    'Les écarts entre virements reçus et montants attendus y sont signalés'
  ]},
  { version: '1.18.0', date: '2026-08-19', titre: 'Suivi des virements reçus de Whatnot', points: [
    'Chaque live permet d\'enregistrer le virement reçu : date, montant et référence du relevé',
    'La page des lives annonce ce qui reste à recevoir de Whatnot, ce qui a déjà été encaissé, et ce qui reste à reverser aux clientes — trois montants qu\'il ne faut pas confondre',
    'Un virement qui ne correspond pas au montant attendu est signalé, jamais corrigé en silence',
    'Les virements déjà enregistrés dans l\'ancien CRM sont repris avec leur montant'
  ]},
  { version: '1.17.0', date: '2026-08-19', titre: 'Le chiffre d\'affaires est celui que Whatnot verse', points: [
    'Whatnot retient les frais de port des giveaways avant de verser : le chiffre d\'affaires les a désormais déjà déduits, partout — écrans, tableaux et PDF',
    'Les montants retrouvent ceux de l\'ancien CRM, cliente par cliente : 37 651,86 € au total',
    'Sur un live, la ligne se lit de gauche à droite : ventes, moins giveaways, égale CA encaissé, moins commissions, égale net à reverser',
    'Le taux de commission affiché est celui du contrat, et non plus un rapport recalculé qui l\'aurait légèrement faussé'
  ]},
  { version: '1.16.1', date: '2026-08-19', titre: 'Le chiffre d\'affaires dit ce qu\'il compte', points: [
    'L\'ancien CRM affichait le net versé par Whatnot, giveaways déjà retirés ; le nouveau affiche les ventes et déduit les giveaways plus bas. Mêmes données, deux définitions — les montants à reverser, eux, sont identiques',
    'Le chiffre d\'affaires indique désormais le montant des giveaways déduits, pour que le rapprochement avec l\'ancien CRM soit immédiat'
  ]},
  { version: '1.16.0', date: '2026-08-19', titre: 'Les montants s\'affichent au centime', points: [
    'Les euros étaient arrondis à l\'affichage : un net de 527,24 € s\'annonçait « 527 € », et la somme des lignes ne tombait plus sur le total',
    'Tous les montants portent désormais leurs centimes, à l\'écran comme dans les PDF — les calculs, eux, étaient déjà exacts',
    'Sept fonctions d\'affichage recopiées d\'une page à l\'autre n\'en font plus qu\'une'
  ]},
  { version: '1.15.1', date: '2026-08-19', titre: 'Les accès sont là où on les cherche', points: [
    'La gestion des accès rejoint l\'onglet « Utilisateurs » des Paramètres, à la place de la liste de démonstration — il n\'y a plus deux endroits pour une seule chose',
    'Après une création ou une modification, la page revient sur le bon onglet, et un rafraîchissement ne rejoue plus l\'action'
  ]},
  { version: '1.15.0', date: '2026-08-19', titre: 'Vrais comptes, et remise à zéro mise sous clé', points: [
    'Des accès peuvent enfin être créés : la page des comptes gère les vraies connexions, avec leurs rôles',
    'Chacun peut y changer son propre mot de passe, sans passer par quelqu\'un d\'autre',
    'La remise à zéro compte ce qui sera perdu et exige d\'écrire « EFFACER TOUT » : une confirmation d\'un clic ne convient plus avec de vraies données',
    'Elle est réservée aux administrateurs'
  ]},
  { version: '1.14.1', date: '2026-08-19', titre: 'Les données ont leur onglet', points: [
    'Sauvegarde et remise à zéro étaient rangées au bas de l\'onglet « Envoi des emails », où personne ne pense à les chercher : elles ont désormais leur propre onglet « Données »',
    'Le texte annonçait encore que tout était conservé dans le navigateur — il dit maintenant que les données vivent sur le serveur'
  ]},
  { version: '1.14.0', date: '2026-08-19', titre: 'Sauvegarde automatique', points: [
    'Le serveur enregistre chaque nuit une copie complète — état du CRM, comptes et réglages — conservée trente jours',
    'Les copies sont écrites dans un dossier que le web ne sert pas : une sauvegarde téléchargeable par n\'importe qui serait pire que pas de sauvegarde',
    'Un bouton dans Paramètres → Données permet d\'en télécharger une à tout moment, pour la ranger hors du serveur'
  ]},
  { version: '1.13.1', date: '2026-08-19', titre: 'Les réglages d\'envoi sont enfin enregistrés', points: [
    'Le bouton « Enregistrer » des emails ne faisait que changer son propre libellé : les réglages sont désormais réellement conservés',
    'Les mots de passe de boîte et clés d\'API ne se saisissent plus ici — ils seraient lisibles par tous les comptes ; leur place est dans la configuration du serveur',
    'Le bouton de test annonçait un envoi qui n\'avait jamais lieu ; il dit maintenant que l\'envoi n\'est pas raccordé'
  ]},
  { version: '1.13.0', date: '2026-08-19', titre: 'Supprimer une cliente sans réécrire le passé', points: [
    'Supprimer une cliente qui avait vendu ramenait sa commission au taux par défaut : ses lives passés changeaient de montant. Son taux est désormais mémorisé, les chiffres d\'hier restent ceux d\'hier',
    'La suppression demande ce qu\'il faut faire des ventes : les conserver — l\'historique reste juste et lisible — ou les supprimer avec la fiche',
    'Le décompte annoncé distingue les lives, les ventes hors live et les articles'
  ]},
  { version: '1.12.2', date: '2026-08-19', titre: 'Rien ne se perd en changeant de page', points: [
    'Supprimer une cliente ou un live, importer un live, réinitialiser : ces actions attendent désormais que l\'enregistrement soit parvenu au serveur avant de changer de page',
    'Si l\'enregistrement échoue, la page reste ouverte et le dit, au lieu de partir en laissant la modification derrière elle'
  ]},
  { version: '1.12.1', date: '2026-08-19', titre: 'Supprimer une cliente', points: [
    'Une fiche cliente peut être supprimée depuis son onglet Infos — il fallait jusqu\'ici la laisser en place',
    'L\'avertissement dit combien de ventes sont enregistrées sous son code et rappelle qu\'elles ne disparaissent pas avec la fiche',
    'Les notes qui la concernaient sont retirées avec elle, si son code n\'est plus porté par personne'
  ]},
  { version: '1.12.0', date: '2026-08-19', titre: 'Giveaways : plafond supprimé', points: [
    'Les frais de port des giveaways sont désormais déduits en totalité, sans plafond de 10 €',
    'Ils restent répartis entre les clientes d\'un même live au prorata de leurs ventes',
    'Le contrat de dépôt-vente est mis à jour en conséquence — texte à faire valider'
  ]},
  { version: '1.11.2', date: '2026-08-19', titre: 'Base réellement vide et mentions légales exactes', points: [
    'Derniers restes des données d\'exemple retirés : coordonnées inscrites en dur dans le contrat, fiches ouvertes par défaut sur une cliente inventée',
    'Une fiche ouverte sans référence renvoie vers la liste au lieu d\'afficher une page vide',
    'SIRET corrigé dans le contrat de dépôt-vente et la convention d\'apporteur : 103 429 833'
  ]},
  { version: '1.11.1', date: '2026-08-19', titre: 'Textes saisis rendus inoffensifs', points: [
    'Un nom ou un libellé contenant des chevrons ou des guillemets ne peut plus s\'insérer dans le code de la page',
    'Les apostrophes et guillemets droits deviennent typographiques à l\'enregistrement : même apparence, aucun risque',
    'Les données déjà saisies sont reprises une fois au premier chargement'
  ]},
  { version: '1.11.0', date: '2026-08-19', titre: 'Fin des données d\'exemple', points: [
    'Toutes les clientes, lives, apporteurs, notes, rendez-vous et ventes d\'exemple sont retirés du code',
    'Le jeu de démonstration et son bouton dans les Paramètres disparaissent : l\'application ne connaît plus que vos données',
    'Un seul compte au départ, celui de la propriétaire ; les collègues fictifs sont supprimés',
    'Les bandeaux « maquette — données fictives » sont retirés de toutes les pages'
  ]},
  { version: '1.10.0', date: '2026-08-19', titre: 'Relevés PDF, clientes créées à la volée, codes en double', points: [
    'Relevé PDF d\'une cliente depuis sa fiche : ses lives et ventes hors live, avec le détail des articles et le décompte',
    'Export PDF de la liste des clientes, telle qu\'elle est filtrée à l\'écran',
    'Une cliente peut être créée sans quitter l\'écran : pendant l\'import d\'un live comme au moment d\'attribuer un article',
    'Le code de dressing accepte une à trois lettres : « C » et « CA » distinguent deux clientes',
    'Deux clientes peuvent porter le même code ; c\'est la génération de la boutique qui le refuse, avec de quoi le corriger sur place'
  ]},
  { version: '1.9.0', date: '2026-08-17', titre: 'Tout ce qui peut fonctionner sans serveur, fonctionne', points: [
    'Commissions d\'apporteur calculées depuis les ventes : elles apparaissent sur sa fiche, se règlent et s\'annulent',
    'Une seule liste d\'utilisateurs, partagée par les Paramètres et le reste du CRM',
    'Règlements saisis dans une vraie fenêtre, avec sélecteur de date et mode de paiement',
    'Les anciennes données d\'exemple restées dans un navigateur sont repérées et retirables d\'un clic',
    'Les écrans qui exigent un serveur (connexion, emails, Yousign, iCloud) le disent clairement'
  ]},
  { version: '1.8.0', date: '2026-08-16', titre: 'Import Whatnot réel et démarrage à vide', points: [
    'Le CRM démarre vide : les exemples deviennent un jeu de démonstration, à charger depuis Paramètres',
    'Import d\'un export Whatnot : le fichier est réellement lu, les lettres reconnues, les ventes sans lettre affectées à l\'écran',
    'Les montants importés sont ceux versés par Whatnot, frais déduits : plus de taux de frais à saisir',
    'Le coût des giveaways est réparti entre les clientes du live, au prorata de leurs ventes',
    'Réimporter le même fichier ne crée plus de doublon',
    'Liste des clientes : le chiffre d\'affaires suit les ventes au lieu d\'être figé à la création de la fiche',
    'Justificatifs des apporteurs comptés de la même façon dans la liste et sur la fiche'
  ]},
  { version: '1.7.3', date: '2026-08-14', titre: 'Calendrier remis en proportion', points: [
    'Le calendrier remplit son panneau, avec des cases carrées de taille lisible'
  ]},
  { version: '1.7.2', date: '2026-08-14', titre: 'Appellation « Giveaway » rétablie', points: [
    'Le terme « Giveaway » revient partout : colonne, indicateurs, décompte et libellés'
  ]},
  { version: '1.7.1', date: '2026-08-14', titre: 'Ajustements', points: [
    'Giveaways : le montant importé de Whatnot correspond aux frais de port du cadeau',
    'Notes : le type choisi est respecté et la vue bascule pour montrer ce qui vient d\'être créé',
    'Boutique : aucune cliente cochée d\'office',
    'Téléphones affichés et enregistrés par paires de chiffres partout'
  ]},
  { version: '1.7.0', date: '2026-08-14', titre: 'Giveaways, agenda et lecture des chiffres', points: [
    'Giveaways : Saga finance le cadeau, seuls les frais de port sont refacturés à la cliente',
    'Le reste à reverser se décompose entre lives et hors live, pour être rapproché de la page Lives',
    'Tableau de bord : l\'agenda prend la colonne de droite',
    'Agenda : le formulaire devient une fenêtre, ouverte à la demande',
    'Rapports : chaque barre du graphique ouvre le détail de sa semaine',
    'Version du CRM affichée en bas du menu',
    'Sous-menus défilants et recentrés sur téléphone'
  ]},
  { version: '1.6.0', date: '2026-08-14', titre: 'Calculs vérifiés et usage sur téléphone', points: [
    'Les ventes hors live manquaient au tableau de bord et aux rapports : 685 € non comptés',
    'Le reste à reverser portait sur la période affichée, il porte désormais sur la dette entière',
    'Montants arrêtés au centime dès le calcul, pour que les totaux correspondent aux lignes',
    'Menu escamotable et mise en page repensée pour les téléphones, sur toutes les pages'
  ]},
  { version: '1.5.2', date: '2026-08-14', titre: 'Mise en page et vues par défaut', points: [
    'Tableau de bord et agenda : colonnes équilibrées, calendrier compact',
    'Agenda : seules les clientes retenues sont listées, les autres se cherchent',
    'Clientes : les actives sont affichées par défaut',
    'Lives : les sessions en cours par défaut, recherche par nom ou par date'
  ]},
  { version: '1.5.1', date: '2026-08-14', titre: 'Logo, tableau de bord et mots de passe', points: [
    'Logo du menu affiché en pleine largeur',
    'Panneau « Reste à reverser par cliente » retiré du tableau de bord',
    'Seuil de sécurité imposé sur les mots de passe : 12 caractères, 3 types de caractères, ni mot courant ni suite'
  ]},
  { version: '1.5.0', date: '2026-08-14', titre: 'Source unique des ventes', points: [
    'Les ventes ne sont plus recopiées sur la fiche cliente : lives et ventes hors live sont la seule source',
    'Un live supprimé disparaît partout ; une cliente ajoutée à un live apparaît aussitôt sur sa fiche',
    'Notes et choses à faire partagées, avec vue générale sur le tableau de bord',
    'Création cliente alignée sur celle des apporteurs : prénom, nom, adresse',
    'Mot de passe définissable à la création d\'un utilisateur',
    'Boutique : seules les clientes retenues sont affichées, les autres se trouvent par la recherche',
    'Cartes du tableau de bord adaptées à la largeur disponible',
    'Logo agrandi dans les documents PDF'
  ]},
  { version: '1.4.0', date: '2026-08-14', titre: 'Lisibilité, journal et calendriers', points: [
    'Typographie agrandie sur toute l\'application',
    'Logo repris dans le menu et sur tous les documents',
    'Sélecteurs de date remplacés par un calendrier complet',
    'Journal d\'activité et gestion complète des utilisateurs',
    'Agenda : consultation, modification et suppression d\'un événement',
    'Suppression d\'un live en cas d\'erreur d\'import',
    'Aperçu du PDF avant enregistrement'
  ]},
  { version: '1.3.0', date: '2026-08-14', titre: 'Documents PDF', points: [
    'Générateur de PDF intégré : logo, en-tête et mise en page soignée',
    'Contrats et bons de restitution enregistrés et re-téléchargeables',
    'Rapports reconstruits sur les données réelles des lives',
    'Reversements toujours par virement : seule la date est demandée'
  ]},
  { version: '1.2.0', date: '2026-08-13', titre: 'Lives détaillés', points: [
    'Chaque live porte ses articles, rattachés à une lettre de dressing',
    'Vue filtrée par cliente depuis sa fiche',
    'Articles modifiables : libellé, dressing, montant, type',
    'Récapitulatifs par cliente, par live et tous lives confondus'
  ]},
  { version: '1.1.0', date: '2026-08-13', titre: 'Fiabilisation des boutons', points: [
    'Audit complet : plus aucun bouton sans effet',
    'Annuler restaure et referme réellement les formulaires',
    'Agenda : plusieurs clientes par événement'
  ]},
  { version: '1.0.0', date: '2026-08-12', titre: 'Première maquette', points: [
    'Clientes, lives, apporteurs, agenda, rapports, boutique et paramètres'
  ]}
];

/* ============ Calendrier ============
   Remplace le sélecteur natif, trop petit et illisible : un vrai calendrier
   mensuel s'ouvre sous le champ, avec navigation et raccourci « Aujourd'hui ».
   Le champ reste un input date : la valeur lue par les pages ne change pas. */

function sagaInitCalendriers(racine) {
  (racine || document).querySelectorAll('input[type="date"]:not([data-cal])').forEach(function (input) {
    input.dataset.cal = '1';
    input.readOnly = true;                 // la saisie passe par le calendrier
    input.classList.add('date-input');
    input.addEventListener('click', function (e) {
      e.preventDefault();
      sagaOuvrirCalendrier(input);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sagaOuvrirCalendrier(input); }
    });
  });
}

function sagaFermerCalendrier() {
  var ouvert = document.querySelector('.cal-pop');
  if (ouvert) ouvert.remove();
  document.removeEventListener('mousedown', sagaCalHorsClic, true);
}

function sagaCalHorsClic(e) {
  var pop = document.querySelector('.cal-pop');
  if (pop && !pop.contains(e.target) && !e.target.dataset.cal) sagaFermerCalendrier();
}

function sagaOuvrirCalendrier(input) {
  var dejaOuvert = document.querySelector('.cal-pop');
  sagaFermerCalendrier();
  if (dejaOuvert && dejaOuvert.dataset.pour === input.id) return;

  var pop = document.createElement('div');
  pop.className = 'cal-pop';
  pop.dataset.pour = input.id || '';
  document.body.appendChild(pop);

  var valeur = input.value || sagaAujourdhui();
  var curseur = new Date(valeur + 'T00:00:00');
  var moisAffiche = new Date(curseur.getFullYear(), curseur.getMonth(), 1);

  function dessiner() {
    var annee = moisAffiche.getFullYear(), mois = moisAffiche.getMonth();
    var premier = new Date(annee, mois, 1);
    var decalage = (premier.getDay() + 6) % 7;          // semaine démarrant lundi
    var nbJours = new Date(annee, mois + 1, 0).getDate();
    var nbJoursPrec = new Date(annee, mois, 0).getDate();
    var aujourdhui = sagaAujourdhui();

    var cases = [];
    for (var i = decalage - 1; i >= 0; i--) cases.push({ jour: nbJoursPrec - i, hors: true });
    for (var j = 1; j <= nbJours; j++) cases.push({ jour: j, hors: false });
    while (cases.length % 7 !== 0) cases.push({ jour: cases.length - decalage - nbJours + 1, hors: true });

    pop.innerHTML =
      '<div class="cal-head">' +
        '<button type="button" data-nav="-1" aria-label="Mois précédent">‹</button>' +
        '<div class="cal-mois">' +
          '<select class="cal-select" data-select="mois">' +
            SAGA_MOIS.map(function (m, i) {
              return '<option value="' + i + '"' + (i === mois ? ' selected' : '') + '>' +
                m.charAt(0).toUpperCase() + m.slice(1) + '</option>';
            }).join('') +
          '</select>' +
          '<select class="cal-select" data-select="annee">' +
            (function () {
              var out = '', base = new Date().getFullYear();
              for (var a = base - 8; a <= base + 3; a++) {
                out += '<option value="' + a + '"' + (a === annee ? ' selected' : '') + '>' + a + '</option>';
              }
              return out;
            })() +
          '</select>' +
        '</div>' +
        '<button type="button" data-nav="1" aria-label="Mois suivant">›</button>' +
      '</div>' +
      '<div class="cal-grille">' +
        ['L','M','M','J','V','S','D'].map(function (d) { return '<span class="cal-dow">' + d + '</span>'; }).join('') +
        cases.map(function (c) {
          if (c.hors) return '<span class="cal-jour hors"></span>';
          var iso = annee + '-' + ('0' + (mois + 1)).slice(-2) + '-' + ('0' + c.jour).slice(-2);
          var classes = 'cal-jour';
          if (iso === input.value) classes += ' choisi';
          if (iso === aujourdhui) classes += ' aujourdhui';
          return '<button type="button" class="' + classes + '" data-iso="' + iso + '">' + c.jour + '</button>';
        }).join('') +
      '</div>' +
      '<div class="cal-pied">' +
        '<button type="button" data-aujourdhui>Aujourd\'hui</button>' +
        '<button type="button" data-effacer>Effacer</button>' +
      '</div>';
  }

  function choisir(iso) {
    input.value = iso;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    sagaFermerCalendrier();
  }

  pop.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-nav]');
    if (nav) { moisAffiche.setMonth(moisAffiche.getMonth() + parseInt(nav.dataset.nav, 10)); dessiner(); return; }
    var jour = e.target.closest('[data-iso]');
    if (jour) { choisir(jour.dataset.iso); return; }
    if (e.target.closest('[data-aujourdhui]')) { choisir(sagaAujourdhui()); return; }
    if (e.target.closest('[data-effacer]')) { choisir(''); return; }
  });

  pop.addEventListener('change', function (e) {
    var sel = e.target.closest('[data-select]');
    if (!sel) return;
    if (sel.dataset.select === 'mois') moisAffiche.setMonth(parseInt(sel.value, 10));
    else moisAffiche.setFullYear(parseInt(sel.value, 10));
    dessiner();
  });

  dessiner();

  // Positionnement sous le champ, recalé s'il déborde de l'écran
  var r = input.getBoundingClientRect();
  pop.style.top = (window.scrollY + r.bottom + 6) + 'px';
  var gauche = window.scrollX + r.left;
  pop.style.left = Math.min(gauche, window.scrollX + window.innerWidth - pop.offsetWidth - 12) + 'px';
  if (r.bottom + pop.offsetHeight + 12 > window.innerHeight) {
    pop.style.top = (window.scrollY + r.top - pop.offsetHeight - 6) + 'px';
  }

  setTimeout(function () { document.addEventListener('mousedown', sagaCalHorsClic, true); }, 0);
}

/* ============ Saisie d'un règlement ============
   Une fenêtre plutôt que la boîte du navigateur : le sélecteur de date natif
   s'ouvre sur téléphone, et il n'y a plus de format à respecter à la main.
   Le résultat arrive par `auValider`, la fenêtre étant asynchrone. */
var SAGA_MODES_PAIEMENT = ['Virement', 'Espèces', 'Chèque', 'Remise en main propre', 'Autre'];

function sagaDemanderPaiement(options, auValider) {
  options = options || {};
  var fond = document.createElement('div');
  fond.className = 'modale';
  fond.innerHTML =
    '<div class="modale-boite" style="width:min(420px,100%);">' +
      '<div class="modale-tete"><strong>' + sagaEchapper(options.titre || 'Enregistrer un règlement') + '</strong>' +
        '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button></div>' +
      '<div class="modale-corps">' +
        (options.detail ? '<p class="card-note" style="margin-bottom:14px;">' + sagaEchapper(options.detail) + '</p>' : '') +
        (options.montant !== undefined
          ? '<div class="calc-recap" style="margin-bottom:16px;"><div class="calc-row calc-total">' +
              '<span>Montant</span><span class="tabular">' + sagaEUR(options.montant) + '</span></div></div>'
          : '') +
        '<div class="form-field"><label class="form-label" for="sagaPaieDate">Date du règlement</label>' +
          '<input class="form-input" type="date" id="sagaPaieDate" value="' +
            (options.date || sagaAujourdhui()) + '" /></div>' +
        '<div class="form-field" style="margin-top:12px;"><label class="form-label" for="sagaPaieMode">Mode</label>' +
          '<select class="form-select" id="sagaPaieMode">' +
            SAGA_MODES_PAIEMENT.map(function (m) {
              return '<option value="' + m + '"' + (m === (options.mode || 'Virement') ? ' selected' : '') + '>' + m + '</option>';
            }).join('') +
          '</select></div>' +
        '<div style="display:flex; gap:10px; margin-top:18px;">' +
          '<button class="btn btn-primary btn-sm" data-valider>' +
            sagaEchapper(options.libelleBouton || 'Enregistrer le règlement') + '</button>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Annuler</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(fond);
  document.body.classList.add('modale-ouverte');

  function fermer() {
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
  }
  function auClavier(e) { if (e.key === 'Escape') fermer(); }
  document.addEventListener('keydown', auClavier);

  fond.querySelectorAll('[data-fermer]').forEach(function (b) { b.onclick = fermer; });
  fond.addEventListener('mousedown', function (e) { if (e.target === fond) fermer(); });

  fond.querySelector('[data-valider]').onclick = function () {
    var date = fond.querySelector('#sagaPaieDate').value;
    if (!date) { fond.querySelector('#sagaPaieDate').focus(); return; }
    var mode = fond.querySelector('#sagaPaieMode').value;
    fermer();
    auValider({ date: date, mode: mode });
  };

  setTimeout(function () { fond.querySelector('#sagaPaieDate').focus(); }, 0);
}

/* ============ Marquer un article comme remboursé ============
   Une pièce part, revient, l'acheteur est remboursé : elle n'a jamais
   rapporté. Le motif est demandé sur place — six mois plus tard, « pourquoi
   ce live a-t-il baissé de 80 € » est une question sans réponse si personne
   ne l'a écrit.

   Si la cliente a déjà été réglée pour ce live, son net recalculé devient
   inférieur à ce qu'elle a touché : l'écart est annoncé ici plutôt que
   découvert plus tard sur un relevé qui ne tombe plus juste. */
var SAGA_MOTIFS_REMBOURSEMENT = [
  'Pièce non conforme à l\'annonce',
  'Article défectueux',
  'Erreur de taille',
  'Colis perdu ou non reçu',
  'Litige acheteur',
  'Annulation de la vente'
];

function sagaModaleRemboursement(options, auValider) {
  options = options || {};
  var fond = document.createElement('div');
  fond.className = 'modale';
  fond.innerHTML =
    '<div class="modale-boite" style="width:min(460px,100%);">' +
      '<div class="modale-tete"><strong>Marquer un remboursement</strong>' +
        '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button></div>' +
      '<div class="modale-corps">' +
        '<div class="calc-recap" style="margin-bottom:16px;"><div class="calc-row calc-total">' +
          '<span>' + sagaEchapper(options.libelle || 'Article') + '</span>' +
          '<span class="tabular">' + sagaEUR(options.montant || 0) + '</span></div></div>' +
        (options.alerte
          ? '<div class="alert-bar" style="margin-bottom:16px; display:block;">' +
              sagaEchapper(options.alerte) + '</div>'
          : '') +
        '<div class="form-field"><label class="form-label" for="sagaRembMotif">Motif</label>' +
          '<select class="form-select" id="sagaRembMotif">' +
            SAGA_MOTIFS_REMBOURSEMENT.map(function (m) {
              return '<option value="' + sagaEchapper(m) + '">' + sagaEchapper(m) + '</option>';
            }).join('') +
            '<option value="">Autre motif…</option>' +
          '</select></div>' +
        '<div class="form-field" style="margin-top:12px; display:none;" id="sagaRembAutreBloc">' +
          '<label class="form-label" for="sagaRembAutre">Précisez</label>' +
          '<input class="form-input" id="sagaRembAutre" placeholder="Ex. geste commercial" /></div>' +
        '<div class="form-field" style="margin-top:12px;">' +
          '<label class="form-label" for="sagaRembDate">Date du remboursement</label>' +
          '<input class="form-input" type="date" id="sagaRembDate" value="' +
            (options.date || sagaAujourdhui()) + '" /></div>' +
        '<p class="card-note" style="margin-top:12px;">' +
          'L\'article reste visible avec son motif. Il sort du calcul : ni la cliente ni ' +
          'l\'apporteur ne sont payés dessus, et la commission Saga baisse d\'autant.</p>' +
        '<div style="display:flex; gap:10px; margin-top:18px;">' +
          '<button class="btn btn-primary btn-sm" data-valider>Marquer comme remboursé</button>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Annuler</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(fond);
  document.body.classList.add('modale-ouverte');

  function fermer() {
    fond.remove();
    document.body.classList.remove('modale-ouverte');
    document.removeEventListener('keydown', auClavier);
  }
  function auClavier(e) { if (e.key === 'Escape') fermer(); }
  document.addEventListener('keydown', auClavier);

  fond.querySelectorAll('[data-fermer]').forEach(function (b) { b.onclick = fermer; });
  fond.addEventListener('mousedown', function (e) { if (e.target === fond) fermer(); });

  var champMotif = fond.querySelector('#sagaRembMotif');
  var blocAutre = fond.querySelector('#sagaRembAutreBloc');
  champMotif.onchange = function () {
    var libre = champMotif.value === '';
    blocAutre.style.display = libre ? 'block' : 'none';
    if (libre) fond.querySelector('#sagaRembAutre').focus();
  };

  fond.querySelector('[data-valider]').onclick = function () {
    var motif = champMotif.value;
    if (motif === '') {
      motif = fond.querySelector('#sagaRembAutre').value.trim();
      if (!motif) { fond.querySelector('#sagaRembAutre').focus(); return; }
    }
    var date = fond.querySelector('#sagaRembDate').value;
    if (!date) { fond.querySelector('#sagaRembDate').focus(); return; }
    fermer();
    auValider({ motif: motif, date: date });
  };

  setTimeout(function () { champMotif.focus(); }, 0);
}

/* ============ Aperçu d'un PDF avant enregistrement ============
   Le document s'affiche dans une fenêtre : on le relit, puis on décide
   de l'enregistrer ou non. */
function sagaApercuPdf(pdf, nomFichier, titre) {
  /* Certains appelants passent déjà un nom terminé par .pdf : sans cela
     l'aperçu annonçait « Contrat_v1.pdf.pdf ». */
  nomFichier = String(nomFichier || 'document').replace(/\.pdf$/i, '');
  var fond = document.createElement('div');
  fond.className = 'pdf-modal';
  fond.innerHTML =
    '<div class="pdf-modal-box">' +
      '<div class="pdf-modal-head">' +
        '<div><strong>' + (titre || 'Aperçu du document') + '</strong>' +
          '<div class="muted" style="font-size:.8rem;">' + nomFichier + '.pdf</div></div>' +
        '<div class="pdf-modal-actions">' +
          '<a class="btn btn-ghost btn-sm" data-onglet target="_blank" rel="noopener">Ouvrir dans un onglet</a>' +
          '<button class="btn btn-ghost btn-sm" data-fermer>Fermer</button>' +
          '<button class="btn btn-primary btn-sm" data-enregistrer>Enregistrer le PDF</button>' +
        '</div>' +
      '</div>' +
      '<iframe class="pdf-modal-vue" title="Aperçu"></iframe>' +
    '</div>';
  document.body.appendChild(fond);

  /* Un lien blob: est affiché de façon fiable par le lecteur PDF intégré,
     là où une URL data: est refusée dans une iframe par plusieurs navigateurs. */
  var blob = new Blob([pdf.octets()], { type: 'application/pdf' });
  var url = URL.createObjectURL(blob);
  fond.querySelector('.pdf-modal-vue').src = url;
  fond.querySelector('[data-onglet]').href = url;

  function fermer() {
    fond.remove();
    URL.revokeObjectURL(url);
    document.removeEventListener('keydown', auClavier);
  }
  function auClavier(e) { if (e.key === 'Escape') fermer(); }

  fond.querySelector('[data-fermer]').onclick = fermer;
  fond.querySelector('[data-enregistrer]').onclick = function () {
    pdf.enregistrer(nomFichier);
    fermer();
  };
  fond.addEventListener('mousedown', function (e) { if (e.target === fond) fermer(); });
  document.addEventListener('keydown', auClavier);
}

function renderSpark(el, values) {
  if (!el) return;
  el.innerHTML = '';
  const max = Math.max(...values);
  values.forEach(v => {
    const bar = document.createElement('span');
    bar.style.height = Math.max(10, (v / max) * 100) + '%';
    el.appendChild(bar);
  });
}

function initRowLinks(root) {
  (root || document).querySelectorAll('[data-href]').forEach(row => {
    row.addEventListener('click', () => { window.location.href = row.dataset.href; });
  });
}

function initTabs(root) {
  (root || document).querySelectorAll('.tabs').forEach(tabs => {
    // Sur petit écran la barre défile : on amène l'onglet choisi sous les yeux
    tabs.querySelectorAll('.tab-item').forEach(tab => {
      tab.addEventListener('click', () => {
        /* On centre l'onglet choisi dans la barre. Le calcul se fait par
           rapport à la barre elle-même : offsetLeft se réfère au premier
           ancêtre positionné, qui n'est pas forcément celui-ci. */
        if (tabs.scrollWidth > tabs.clientWidth) {
          const cadre = tabs.getBoundingClientRect();
          const cible = tab.getBoundingClientRect();
          tabs.scrollTo({
            left: Math.max(0, tabs.scrollLeft + (cible.left - cadre.left) - (cadre.width - cible.width) / 2),
            behavior: 'smooth'
          });
        }
        tabs.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const panelId = tab.dataset.tab;
        const panelGroup = tabs.dataset.panelGroup;
        document.querySelectorAll('.tab-panel[data-panel-group="' + panelGroup + '"]').forEach(p => p.classList.remove('active'));
        document.getElementById(panelId).classList.add('active');
      });
    });
  });
}
