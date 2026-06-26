# 📄 CV Interactif — Oumou Khaïry Sall

> Portfolio personnel développé en HTML, CSS et JavaScript natif (Vanilla JS)  
> dans le cadre du cours de Développement Web 1 — Licence 2 Génie Informatique  
> Université Iba Der Thiam de Thiès — 2025/2026

---

## 🔗 Lien du projet

👉 [Voir le CV en ligne](https://mysterious2305.github.io/mon-cv)

---

## 📌 Présentation

Ce projet est un CV interactif et responsive présentant mon parcours académique,
mes compétences techniques, mes projets et mes centres d'intérêt.
Il a été entièrement développé sans framework ni bibliothèque JavaScript externe —
uniquement HTML5, CSS3 et JavaScript natif.

---

## ✨ Fonctionnalités

- 🌙 **Mode sombre / clair** — bascule entre deux palettes de couleurs,
  le choix est mémorisé grâce à `localStorage`
- 📱 **Responsive design** — adapté aux mobiles, tablettes et desktops
- 🍔 **Menu hamburger** — navigation mobile avec ouverture/fermeture animée
- 🎞️ **Animations au scroll** — les sections apparaissent progressivement (fade-up)
- 📊 **Barres de compétences** — pourcentages animés au scroll pour chaque langage
- 🖼️ **Galerie interactive** — cartes qui s'élargissent au survol
- ✅ **Validation de formulaire** — vérification des champs avant envoi
- ⬆️ **Bouton retour en haut** — apparaît après 300px de scroll
- 💡 **Variables CSS** — palette de couleurs centralisée pour le dark/light mode

---

## 🛠️ Technologies utilisées

| Technologie | Usage |
|-------------|-------|
| HTML5 | Structure sémantique de la page |
| CSS3 | Mise en page, animations, responsive, variables |
| JavaScript (ES6+) | Interactivité, DOM, événements, localStorage |
| Devicons | Icônes des langages de programmation |
| Boxicons | Icônes des réseaux sociaux et coordonnées |

---

## 📁 Structure du projet

```
mon-cv/
├── index.html        # Structure de la page
├── css/
│   └── style.css     # Styles, animations, responsive
├── js/
│   └── script.js     # Interactivité JavaScript
├── image/            # Photos et illustrations
└── README.md         # Documentation du projet
```

---

## 📚 Concepts JavaScript utilisés

Tous les concepts viennent du cours de Dr Diallo — Développement Web 1 :

- `querySelector` / `querySelectorAll` — sélection des éléments du DOM
- `addEventListener` — écoute des événements (click, scroll, submit)
- `classList.toggle` / `add` / `remove` — manipulation des classes CSS
- `localStorage` — sauvegarde du thème choisi par l'utilisateur
- `forEach` — parcours des éléments (barres, liens, sections)
- `getAttribute` — lecture des attributs HTML (`data-percent`)
- `getBoundingClientRect()` — détection de la position des éléments
- `preventDefault()` — empêcher le rechargement du formulaire
- Template literals (`${}`) — affichage dynamique des messages

---

## 🎨 Palette de couleurs

| Variable | Couleur | Usage |
|----------|---------|-------|
| `--bg` | `#2C2C2C` | Fond principal (dark) |
| `--surface` | `#612D53` | Cartes et navigation |
| `--accent` | `#853953` | Boutons et bordures |
| `--text` | `#F3F4F4` | Texte principal |
| `--text-soft` | `#d4a0b5` | Texte secondaire |

---

## 📞 Contact

- 📧 oumoukhairysall2305@gmail.com
- 📍 Thiès, Sénégal
- 🐙 [GitHub](https://github.com/mysterious2305)

---

*Conçu & Développé par **Oumou Khaïry Sall** — L2 Génie Logiciel, UIDT 2025/2026*