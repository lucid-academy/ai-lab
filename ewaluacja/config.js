// Wspólne ustawienia ankiety (index.html) i panelu (panel.html).
// ENDPOINT = adres aplikacji internetowej Google Apps Script (kończy się na /exec).
// Instrukcja: ewaluacja/README.md. Dopóki ENDPOINT jest pusty, ankieta wysyła odpowiedzi e-mailem (jak stara ankieta.html).
window.EWAL_CONFIG = {
  ENDPOINT: '',
  // Zapasowa ścieżka, gdy ENDPOINT jest pusty albo nie odpowiada: e-mail przez FormSubmit, a w ostateczności mailto.
  // Adres składany w przeglądarce, żeby boty zbierające e-maile nie znalazły go w kodzie strony (używany do mailto).
  FALLBACK_EMAIL: ['piotr.jarczyk.ai', 'gmail.com'].join('@'),
  // Alias FormSubmit zamiast jawnego adresu (z maila aktywacyjnego FormSubmit). Odpowiedzi trafiają na ten sam adres.
  FORMSUBMIT_KEY: '53ea0cb1c49b9a4f91fef2615631054f',
  // Lista szkoleń pokazywana, gdy arkusz „Szkolenia” jest niedostępny. Docelowo edytuj listę w Arkuszu Google.
  TRAININGS: [
    'Sprawdź, zanim zaufasz (eFajfy)',
    'Warsztaty AI',
    'Wykład o AI',
    'Nowoczesna edukacja z AI'
  ],
  // Krótkie kody do linków i QR: ?s=efajfy zamiast pełnej nazwy szkolenia.
  ALIASES: {
    efajfy: 'Sprawdź, zanim zaufasz (eFajfy)',
    ai: 'Warsztaty AI',
    nauczyciele: 'Nowoczesna edukacja z AI'
  },
  // Adres publiczny ankiety (do kodów QR w panelu).
  PUBLIC_URL: 'https://lucid-academy.github.io/ai-lab/ewaluacja/'
};
