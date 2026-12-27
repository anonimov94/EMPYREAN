// Ustawienia Twojej strony. Otworz w Notatniku, zmien, zapisz. Ten plik lezy obok index.html.
window.WLOT_KONFIG = {
  marka: 'FLUX',            // nazwa w lewym gornym rogu
  stronaGlowna: '../',               // adres po kliknieciu nazwy, np. 'https://twojastrona.pl'
  zamowienia: true,               // przycisk "Zamow wydruk"
  email: '',                      // Twoj adres na zamowienia. Pusty = klient tylko pobiera plik zamowienia
  adresWysylki: '',               // opcjonalnie: adres formularza (np. Formspree), dostanie zamowienie jako JSON
  pobieraniePlikow: true,         // false = klient nie pobierze STL/3MF, moze tylko zamowic
  haslo: '',                      // gdy pobieranie wylaczone: dopisz ?wlasciciel=HASLO do adresu, zeby odblokowac u siebie (to wygoda, nie zabezpieczenie)
  waluta: 'zł', cenaStala: 0, cenaZaGram: 0,   // zera = cena sie nie pokazuje
  gestosc: { 'ASA': 1.07, 'PETG': 1.27, 'ABS': 1.04, 'PC': 1.20, 'PA-CF': 1.09 },  // g/cm3, z tego liczy sie masa i lista materialow
};
