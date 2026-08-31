# English ⇄ Romagnol — web app

Applicazione web (PWA) generata da `index_totale.html`. Dati invariati:
9.891 voci inglesi, 19.325 forme dialettali, stessa grafica e stessa ricerca
per prefisso dell'originale.

## File

| File | Funzione |
|---|---|
| `index.html` | l'app completa, dati inclusi (2,9 MB): funziona anche da sola, aperta col doppio clic |
| `manifest.webmanifest` | nome, icone e colori per l'installazione sul telefono |
| `sw.js` | service worker: tiene l'app in cache e la fa funzionare senza rete |
| `icona.svg` | l'icona in formato vettoriale (favicon del browser) |
| `icona-192.png`, `icona-512.png`, `icona-512-maskable.png`, `icona-apple-180.png` | icone della schermata home |
| `icona-alternativa-san-giorgio.svg`, `alternativa-san-giorgio-512.png` | variante con la croce di San Giorgio al posto della Union Jack (non usata) |

## Icona

Metà sinistra la bandiera britannica, metà destra il galletto romagnolo su
fondo carta, divisi da un filetto oro; cornice color ruggine, la stessa tinta
dell'app. La versione *maskable* ripete il disegno rientrato, perché Android
ritaglia l'icona a cerchio o a goccia secondo il telefono. Per usare la
variante con la croce di San Giorgio basta rigenerare le PNG da
`icona-alternativa-san-giorgio.svg`.

`index.html` funziona da solo; gli altri file servono solo a rendere l'app
installabile. Se mancano, l'app non dà errore.

## Pubblicazione (necessaria per installare l'app)

L'installazione richiede un indirizzo `https://`. Il modo più semplice è
GitHub Pages:

1. crea un repository nuovo su GitHub;
2. carica tutti i file di questa cartella nella radice del repository;
3. *Settings → Pages → Source: Deploy from a branch → main / (root)*;
4. dopo un paio di minuti l'app è su `https://<utente>.github.io/<repo>/`.

Vanno bene allo stesso modo Netlify (trascinare la cartella su
`app.netlify.com/drop`), Cloudflare Pages o un qualsiasi spazio web.

## Installazione sul telefono

- **Android / Chrome**: apre il sito, compare il pulsante *Install this
  dictionary* nella schermata iniziale, oppure *menu ⋮ → Aggiungi a schermata
  Home*.
- **iPhone / Safari**: *Condividi → Aggiungi a Home*.

Dopo la prima apertura l'app resta in memoria e si consulta senza rete.

## Blocco della traduzione automatica

Il rischio principale di un dizionario inglese aperto da un telefono italiano
è che Chrome o Safari traducano la pagina: i lemmi inglesi diventerebbero
italiani e le forme romagnole verrebbero storpiate. Sono stati inseriti
quattro livelli di protezione:

1. `<html lang="en" translate="no">` — la pagina è dichiarata inglese e non
   traducibile;
2. `<meta name="google" content="notranslate">` e `class="notranslate"` sul
   `body` — Google Traduttore e il traduttore integrato di Chrome saltano la
   pagina;
3. ogni lemma, glossa e forma dialettale generata a video porta
   `translate="no"` e la lingua giusta (`lang="en"` per l'inglese,
   `lang="rgn"` per il romagnolo, codice ISO 639-3);
4. se un traduttore forzato da estensione riesce comunque a intervenire, l'app
   se ne accorge e mostra un avviso in cima allo schermo.

Un'estensione di terze parti che ignori deliberatamente `translate="no"` non è
bloccabile dalla pagina: in quel caso vale l'avviso del punto 4.

## Aggiornare i dati

I due archivi stanno nel primo blocco `<script>` di `index.html`, come
`const FWD = [...]` (inglese → dialetto) e `const INV = [...]` (dialetto →
inglese). Sostituendo quei due array si aggiorna l'app. Dopo ogni modifica va
alzato il numero di versione in cima a `sw.js` (`dizioneri-en-v1` →
`dizioneri-en-v2`), altrimenti i telefoni continuano a servire la copia vecchia
tenuta in cache.
