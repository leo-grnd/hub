# Léo Garnaud — Outils web

La **porte d'entrée** d'une collection de petits outils web : une page d'accueil qui présente chaque outil et renvoie vers celui qu'on veut. Galerie de tuiles, même identité visuelle brutaliste que les outils, mise en page distincte.

Déployé sur **https://leo-grnd.github.io/hub/**.

## Les outils

| Outil | Quoi | Lien |
|---|---|---|
| **Octane** | Prix des carburants en temps réel | https://leo-grnd.github.io/Octane/ |
| **Pantone** | Correspondance Pantone d'une couleur | https://leo-grnd.github.io/Pantone-colors/ |
| **Tempo** | Couleur EDF Tempo & prix du kWh | https://leo-grnd.github.io/EDF-tempo/ |
| **Atmo** | Qualité de l'air, UV & pollens | https://leo-grnd.github.io/Atmo/ |

## Stack

HTML / CSS **vanilla**, **zéro dépendance, zéro build**. Une seule page (présentation pure ; seul JS = le toggle de thème). PWA légère (manifest + service worker), déployable tel quel sur **GitHub Pages**.

## Développer en local

```bash
python -m http.server 8300 --directory .
# puis http://localhost:8300
```

## Déploiement

GitHub Pages depuis `main` (racine). Le `.nojekyll` sert les fichiers tels quels.

## Licence

MIT — voir [LICENSE](LICENSE).
