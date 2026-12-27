# JobFinder

JobFinder është një aplikacion web për kërkimin, postimin dhe aplikimin në vende pune në Kosovë. Është punuar si projekt grupor për lëndën **Programimi në ueb nga ana e klientit** (UP, FIEK).

Projekti ka dy pjesë:

1. **Versioni kryesor** me HTML, CSS, JavaScript dhe jQuery.
2. **Versioni React**, një projekt i veçantë që paraqet faqen kryesore me komponente.

## Funksionalitetet

### Faqet

| Faqja | Çfarë mundëson |
|---|---|
| Kreu (`index.html`) | Kërkim i shpejtë, statistika (punë, kompani, qytete) dhe tri punë të veçuara |
| Punët (`jobs.html`) | Lista e punëve, kërkimi sipas pozitës ose kompanisë, filtrat sipas qytetit, kategorisë dhe kontratës, punët e ruajtura |
| Detajet (`job-details.html`) | Përshkrimi dhe kërkesat e punës së zgjedhur, ruajtja ose heqja e saj |
| Posto punë (`post-job.html`) | Formular për shtimin e një pune të re |
| Apliko (`apply.html`) | Formular aplikimi dhe tabela “Aplikimet e mia” |

### Të përgjithshme

- Dizajn responsiv për desktop, tablet dhe telefon, me menu të palosshme në ekrane të vogla.
- Validim i formularëve me mesazhe suksesi dhe gabimi.
- Ruajtje e të dhënave në `localStorage`: punët e postuara, punët e ruajtura dhe aplikimet.
- Animacione me CSS dhe jQuery (`fadeIn`, `slideToggle`).

### Versioni React

- Komponentet: `Navbar`, `Stats`, `JobCard`, `Footer`.
- Kërkim sipas pozitës ose qytetit.
- Butoni “Shiko detajet” shfaq ose fsheh përshkrimin e punës.
- Përdor `useState`, `props`, `map` dhe `filter`.

## Teknologjitë

HTML5, CSS3 (Flexbox, Grid, media queries), JavaScript (ES6), jQuery 3.7.1, React.

## Struktura e projektit

```
JobFinder/
├── HTML/
│   ├── index.html
│   ├── jobs.html
│   ├── job-details.html
│   ├── post-job.html
│   └── apply.html
├── CSS/
│   └── style.css
├── JS/
│   └── script.js
├── react-app/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Stats.jsx
│       │   ├── JobCard.jsx
│       │   └── Footer.jsx
│       ├── App.jsx
│       ├── main.jsx
│       ├── data.js
│       └── index.css
└── README.md
```

## Udhëzime për përdorim

**Kërkimi i punës**
1. Te **Kreu**, shkruani pozitën ose kompaninë dhe klikoni **Kërko punë**.
2. Te **Punët**, ngushtoni rezultatet me filtra.

**Detajet dhe ruajtja**
1. Klikoni **Shiko detajet** te një punë.
2. Klikoni **Ruaj punën**. Ajo shfaqet te **Punët e ruajtura**.
3. Me **Shfaq/Fshih kërkesat** kontrolloni listën e kërkesave.

**Aplikimi**
1. Te detajet e punës klikoni **Apliko tani**.
2. Plotësoni formularin. Letra motivuese duhet të ketë së paku 30 karaktere.
3. Klikoni **Dërgo aplikimin**. Aplikimi shtohet në tabelë.

**Postimi i një pune**
1. Hapni **Posto punë** dhe plotësoni fushat. Përshkrimi duhet të ketë së paku 20 karaktere.
2. Klikoni **Posto punën**. Puna shfaqet te faqja **Punët**.
