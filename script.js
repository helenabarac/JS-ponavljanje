// ============================================================
// JavaScript — Test vježba
// Ime učenika: ___________________________________
// Datum: _________________________________________
// ============================================================
// UPUTE:
// - Riješi svaki zadatak na označenom mjestu
// - Ne brišи komentare s uputama
// - Konzola (F12) ne smije imati greške kad završiš
// - Spremi, refreshaj browser i provjeri rezultate
// ============================================================


// ============================================================
// ZADATAK 1 — Varijable i tipovi (10 bodova)
// ============================================================
// Napravi sljedeće varijable:
//   - ime        → const, tvoje ime (string)
//   - godine     → const, tvoje godine (number)
//   - razred     → const, koji si razred (number: 1, 2 ili 3)
//   - aktivan    → let, jesi li aktivan učenik (boolean: true)
//   - grad       → const, iz kojeg si grada (string)
//
// Zatim provjeri tipove i prikaži u elementima:
//   #z1-tip-ime     → "Tip od 'ime': string"
//   #z1-tip-godine  → "Tip od 'godine': number"
//   #z1-tip-aktivan → "Tip od 'aktivan': boolean"
//
// (hint: koristi typeof)

// OVDJE PIŠI KOD:
const ime = "Helena"
const godine = 17
const razred = 2
let aktivan = true
const grad = "Livnu"


document.getElementById("z1-tip-ime").textContent =
`Tip od 'ime': ${typeof ime}`;

document.getElementById("z1-tip-godine").textContent =
`Tip od 'godine': ${typeof godine}`;

document.getElementById("z1-tip-aktivan").textContent =
`Tip od 'aktivan': ${typeof aktivan}`;



// ============================================================
// ZADATAK 2 — Template literals i DOM (10 bodova)
// ============================================================
// Koristeći varijable iz Zadatka 1, prikaži u elementima:
//
//   #z1-ime  → "Zdravo! Ja sam [ime] i imam [godine] godina."
//
//   #z1-info → "Pohađam [razred]. razred i živim u [grad]."
//              Ako je razred 1 → "Pohađam 1. razred..."
//              Ako je razred 2 → "Pohađam 2. razred..."
//              itd.
//
// (hint: sve treba doći iz varijabli, ne pisati vrijednosti direktno)

// OVDJE PIŠI KOD:
document.getElementById("z1-ime").textContent =
`Zdravo! Ja sam ${ime} i imam ${godine} godina.`;

document.getElementById("z1-info").textContent =
`Pohađam ${razred}. razred i živim u ${grad}.`;



// ============================================================
// ZADATAK 3a — Uvjeti: ocjena (10 bodova)
// ============================================================
// Dana je varijabla:
const testOcjena = 4;
//
// Koristeći if/else if/else, prikaži u #z3-ocjena:
//   5 → "Ocjena 5 — Odličan"
//   4 → "Ocjena 4 — Vrlo dobar"
//   3 → "Ocjena 3 — Dobar"
//   2 → "Ocjena 2 — Dovoljan"
//   1 → "Ocjena 1 — Nedovoljan"
//   ostalo → "Nepoznata ocjena"

// OVDJE PIŠI KOD:
if (testOcjena === 5) {
    document.getElementById("z3-ocjena").textContent =
    "Ocjena 5 — Odličan";
}
else if (testOcjena === 4) {
    document.getElementById("z3-ocjena").textContent =
    "Ocjena 4 — Vrlo dobar";
}
else if (testOcjena === 3) {
    document.getElementById("z3-ocjena").textContent =
    "Ocjena 3 — Dobar";
}
else if (testOcjena === 2) {
    document.getElementById("z3-ocjena").textContent =
    "Ocjena 2 — Dovoljan";
}
else if (testOcjena === 1) {
    document.getElementById("z3-ocjena").textContent =
    "Ocjena 1 — Nedovoljan";
}
else {
    document.getElementById("z3-ocjena").textContent =
    "Nepoznata ocjena";
}



// ============================================================
// ZADATAK 3b — Uvjeti: doba dana (10 bodova)
// ============================================================
// Dana je varijabla:
const sat = 14;
//
// Koristeći if/else if/else, prikaži u #z3-doba:
//   sat >= 5  i sat < 12  → "Dobro jutro! ☀️"
//   sat >= 12 i sat < 18  → "Dobar dan! 🌤️"
//   sat >= 18 i sat < 22  → "Dobra večer! 🌙"
//   ostalo               → "Dobra noć! 🌑"
//
// (hint: trebaš kombinirati uvjete — && operator)

// OVDJE PIŠI KOD:
if (sat >= 5 && sat < 12) {
    document.getElementById("z3-doba").textContent =
    "Dobro jutro! ";
}
else if (sat >= 12 && sat < 18) {
    document.getElementById("z3-doba").textContent =
    "Dobar dan! ";
}
else if (sat >= 18 && sat < 22) {
    document.getElementById("z3-doba").textContent =
    "Dobra večer! ";
}
else {
    document.getElementById("z3-doba").textContent =
    "Dobra noć! ";
}



// ============================================================
// ZADATAK 4 — Logički operatori (15 bodova)
// ============================================================
// Dane su varijable:
const imaRacunalo = true;
const imaInternet = false;
const imaBootstrap = true;
//
// Prikaži u elementima (tekstualno, true ili false):
//
//   #z4-a → "Može programirati od kuće: [true/false]"
//            (treba i računalo I internet)
//
//   #z4-b → "Može pratiti nastavu online: [true/false]"
//            (treba ili internet ILI računalo)
//
//   #z4-c → "Treba naučiti Bootstrap: [true/false]"
//            (treba biti obrnuto od imaBootstrap)
//
// (hint: &&, ||, !)

// OVDJE PIŠI KOD:
document.getElementById("z4-a").textContent =
`Može programirati od kuće: ${imaRacunalo && imaInternet}`;

document.getElementById("z4-b").textContent =
`Može pratiti nastavu online: ${imaRacunalo || imaInternet}`;

document.getElementById("z4-c").textContent =
`Treba naučiti Bootstrap: ${!imaBootstrap}`;



// ============================================================
// ZADATAK 5a — Ternary operator: dostava (10 bodova)
// ============================================================
// Dana je varijabla:
const narudzba = 35;
const LIMIT_DOSTAVA = 50;
//
// Koristeći TERNARY OPERATOR (ne if/else!), prikaži u #z5-dostava:
//   Ako narudzba >= LIMIT_DOSTAVA:
//       "Dostava je besplatna! 🎉"
//   Inače:
//       "Dodaj još [razlika] KM za besplatnu dostavu."
//       (razlika = LIMIT_DOSTAVA - narudzba)

// OVDJE PIŠI KOD:
document.getElementById("z5-dostava").textContent =
narudzba >= LIMIT_DOSTAVA
? "Dostava je besplatna! 🎉"
: `Dodaj još ${LIMIT_DOSTAVA - narudzba} KM za besplatnu dostavu.`;




// ============================================================
// ZADATAK 5b — Ternary operator: pozdrav (5 bodova)
// ============================================================
// Koristeći varijablu 'aktivan' iz Zadatka 1
// i TERNARY OPERATOR, prikaži u #z5-greeting:
//   aktivan je true  → "Dobrodošao, aktivni učeniče!"
//   aktivan je false → "Aktiviraj svoj račun."

// OVDJE PIŠI KOD:
document.getElementById("z5-greeting").textContent =
aktivan
? "Dobrodošao, aktivni učeniče!"
: "Aktiviraj svoj račun.";




// ============================================================
// ZADATAK 6 — Nizovi (15 bodova)
// ============================================================
// Dan je niz:
const balkanskaGrada = ["Sarajevo", "Zagreb", "Beograd", "Ljubljana", "Podgorica"];
//
// Prikaži u elementima:
//
//   #z6-prvi    → "Prvi grad: [prvi element niza]"
//
//   #z6-zadnji  → "Zadnji grad: [zadnji element niza]"
//                 (hint: koristi .length, ne pisati indeks direktno)
//
//   #z6-duljina → "Broj gradova: [koliko ih ima]"
//
// Zatim:
//   Dodaj "Mostar" na kraj niza (hint: push)
//   Promijeni prvi element na "SARAJEVO" (velika slova)
//   Prikaži u #z6-nakon-push:
//       "Nakon izmjena: [cijeli niz]"
//       (hint: niz možeš direktno staviti u template literal)

// OVDJE PIŠI KOD:
document.getElementById("z6-prvi").textContent =
`Prvi grad: ${balkanskaGrada[0]}`;

document.getElementById("z6-zadnji").textContent =
`Zadnji grad: ${balkanskaGrada[balkanskaGrada.length - 1]}`;

document.getElementById("z6-duljina").textContent =
`Broj gradova: ${balkanskaGrada.length}`;

balkanskaGrada.push("Mostar");

balkanskaGrada[0] = "SARAJEVO";

document.getElementById("z6-nakon-push").textContent =
`Nakon izmjena: ${balkanskaGrada}`;



// ============================================================
// ZADATAK 7a — Petlja: popis gradova (10 bodova)
// ============================================================
// Koristeći niz balkanskaGrada (nakon izmjena iz Zadatka 6),
// generiraj HTML listu u #z7-gradovi.
//
// Svaki grad treba biti <li> element:
//   <li>1. SARAJEVO</li>
//   <li>2. Zagreb</li>
//   <li>3. Beograd</li>
//   ... itd.
//
// (hint: trebaš redni broj → koristi klasični for s indeksom, ne for...of)
// (hint: innerHTML +=)

// OVDJE PIŠI KOD:
const lista = document.getElementById("z7-gradovi");

for (let i = 0; i < balkanskaGrada.length; i++) {
    lista.innerHTML += `<li>${i + 1}. ${balkanskaGrada[i]}</li>`;
}



// ============================================================
// ZADATAK 7b — Petlja: statistike ocjena (10 bodova)
// ============================================================
// Dan je niz:
const ocjeneRazreda = [5, 3, 4, 2, 5, 4, 3, 5, 2, 4, 3];
//
// Koristeći petlju (for ili for...of), izračunaj:
//
//   1. Zbroj svih ocjena
//      Prikaži u #z7-zbroj: "Zbroj svih ocjena: [broj]"
//
//   2. Prosjek ocjena (zbroj / broj ocjena)
//      Prikaži u #z7-prosjek: "Prosjek razreda: [broj na 2 decimale]"
//      (hint: .toFixed(2))
//
//   3. Najveća ocjena u nizu
//      Prikaži u #z7-max: "Najveća ocjena: [broj]"
//      (hint: počni s let max = 0, pa u petlji provjeri je li trenutna ocjena > max)

// OVDJE PIŠI KOD:
let zbroj = 0;
let max = 0;

for (const ocjena of ocjeneRazreda) {

    zbroj += ocjena;

    if (ocjena > max) {
        max = ocjena;
    }
}

const prosjek = zbroj / ocjeneRazreda.length;

document.getElementById("z7-zbroj").textContent =
`Zbroj svih ocjena: ${zbroj}`;

document.getElementById("z7-prosjek").textContent =
`Prosjek razreda: ${prosjek.toFixed(2)}`;

document.getElementById("z7-max").textContent =
`Najveća ocjena: ${max}`;




// ============================================================
// ✅ PROVJERA — kad završiš sve zadatke:
// 1. Spremi script.js (Ctrl+S)
// 2. Refreshaj browser (F5)
// 3. Provjeri da su svi elementi popunjeni
// 4. Otvori konzolu (F12) — ne smije biti crvenih grešaka
// 5. git add . && git commit -m "js-test-vjezba-rijesena" && git push
// ============================================================
