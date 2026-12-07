// Contenuti del nastro orizzontale.
// Prima il Bosco di Bobo (un pannello con tre capitoli), poi gli altri prodotti, ognuno a tutto schermo; infine i siti, raccolti insieme in un solo pannello.

export type Fondo = 'carta' | 'cartoncino' | 'arancio' | 'nero';
// Scene della scimmietta: ogni sezione ne dichiara una con data-scena (vedi SCENE in scripts/scimmia.ts)
export type Scena = 'hero' | 'base' | 'bosco' | 'portale' | 'echo' | 'siti' | 'metodo' | 'contatti';

export interface Media { src: string; alt: string }
export interface Link { url: string; etichetta: string }

export interface Prodotto {
  nome: string;
  // heavy = pesante e stretto, light = leggero e largo: alternarli dà ritmo al nastro
  peso: 'heavy' | 'light';
  // Nomi lunghi (oltre ~10 caratteri) vanno rimpiccioliti per non uscire dallo schermo
  lungo?: boolean;
  fondo: Fondo;
  meta: string;
  testo: string;
  link?: Link;
  // Senza media il pannello mostra un riquadro "Registrazione da aggiungere"
  media?: Media;
  // Il nome si ripete a cascata, al posto delle immagini (per un progetto che non ha ancora schermate)
  eco?: boolean;
  scena: Scena;
}

export interface Sito {
  nome: string;
  meta: string;
  testo: string;
  link?: Link;
  media?: Media;
}

// I tre capitoli del Bosco di Bobo, collegati tra loro: stanno in un solo pannello che cambia nome, fondo e schermate
export interface Capitolo {
  nome: string;
  // Nome corto per l'indice dei capitoli
  breve: string;
  peso: 'heavy' | 'light';
  fondo: Fondo;
  scena: Scena;
  meta: string;
  testo: string;
  // Cosa c'è sotto, in una riga leggibile anche da chi non è tecnico
  dettagli: string;
  // Proporzione delle schermate (larghezza / altezza)
  formato: number;
  // La seconda copre la prima a metà capitolo
  schermi: Media[];
}

export const bosco: Capitolo[] = [
  {
    nome: 'Il Bosco di Bobo',
    breve: 'Sito',
    peso: 'light',
    fondo: 'arancio',
    scena: 'bosco',
    meta: 'Startup, ruolo da CTO',
    testo: 'Il marketplace della legna. Sono il CTO e la sviluppatrice: il sito pubblico accompagna i privati dalla richiesta al preventivo.',
    dettagli: 'Sito su WordPress, con widget in HTML e JavaScript e PHP scritto su misura.',
    formato: 16 / 9,
    schermi: [
      { src: '/assets/bosco/bosco-1.webp', alt: 'Il Bosco di Bobo: la prima schermata, con la ricerca della legna disponibile al proprio indirizzo' },
      { src: '/assets/bosco/bosco-2.webp', alt: 'Il Bosco di Bobo: la sezione sulla legna dei fornitori locali, con una catasta davanti a un paese in collina' },
    ],
  },
  {
    nome: 'Portale fornitori',
    breve: 'Portale',
    peso: 'heavy',
    fondo: 'nero',
    scena: 'portale',
    meta: 'Il Bosco di Bobo, area privata',
    testo: 'I fornitori entrano con un codice OTP, gestiscono il catalogo e chiedono supporto.',
    dettagli: 'In Next.js, con i dati su WordPress e PHP scritto su misura.',
    formato: 2000 / 1086,
    schermi: [
      { src: '/assets/portale/catalogo.webp', alt: 'Portale fornitori: il catalogo della legna con le offerte a schede' },
      { src: '/assets/portale/supporto.webp', alt: 'Portale fornitori: il modulo per inviare una richiesta al team, con il livello di urgenza' },
    ],
  },
  {
    nome: 'Dashboard',
    breve: 'Dashboard',
    peso: 'light',
    fondo: 'cartoncino',
    scena: 'portale',
    meta: 'Il Bosco di Bobo, area del team',
    testo: 'L\'altro lato del portale: il team controlla e approva le richieste dei fornitori.',
    dettagli: 'In Next.js, collegata agli stessi dati su WordPress.',
    formato: 2000 / 1086,
    schermi: [
      { src: '/assets/portale/richieste.webp', alt: 'Dashboard del team: le richieste dei fornitori in attesa di approvazione, con nomi di prova' },
      { src: '/assets/portale/campagne.webp', alt: 'Dashboard del team: la gestione delle campagne con metriche dimostrative' },
    ],
  },
];

export const prodotti: Prodotto[] = [
  {
    nome: 'Echo',
    peso: 'light',
    fondo: 'carta',
    scena: 'echo',
    meta: 'Progetto personale, in progettazione',
    testo: 'Un assistente personale che tiene insieme lavoro, fonti e giornata, sul mio computer. La prima versione funziona senza modelli di AI, la seconda li aggiunge.',
    eco: true,
  },
];

// Il pannello dei siti è pensato per 2 voci affiancate; con 3 o 4 le schede si restringono da sole
export const siti: Sito[] = [
  {
    nome: 'duezero.eu',
    meta: 'Sito istituzionale, tirocinio',
    testo: 'Ho rifatto il sito di Due.Zero, che si occupa di comunicazione tecnica.',
    link: { url: 'https://duezero.eu', etichetta: 'Apri il sito' },
    media: { src: '/assets/progetti/duezero.webp', alt: 'duezero.eu: la sezione Chi siamo, con le attività dell\'azienda sopra la foto di una scrivania di lavoro.' },
  },
  {
    nome: 'Hyper.Parts',
    meta: 'Single page per Due.Zero',
    testo: 'Una single page per accedere a documentazione e ricambi delle macchine: login, richiesta di accesso e QR per aprire l\'app, con animazioni e sticker disegnati sul prodotto.',
    link: { url: 'https://hyperparts.it', etichetta: 'Apri il sito' },
    media: { src: '/assets/progetti/hyperparts.webp', alt: 'Hyper.Parts: "Un colpo di spugna al passato", tra sticker di vecchi strumenti d\'ufficio e di ricambi meccanici.' },
  },
];
