<div align="center">

<sub>UN SIMULATEUR DE TRANSPORT INDÉPENDANT</sub>

# WORLD : TRANSPORT

### La route vous appartient.

*Une route à suivre, un horizon à découvrir.*  
*Prenez le volant, explorez le monde et faites de chaque trajet votre propre voyage.*

[**Téléchargements officiels →**](https://github.com/Armahan/world-transport-releases/releases) · [**Le site du jeu**](https://armahan.github.io/world-transport-releases/) · [Journal des versions](https://github.com/Armahan/world-transport-releases/releases)

**Monde ouvert · Conduite · Multijoueur · En développement**

</div>

---

## Choisissez votre plateforme

| Plateforme | Installateur | Informations |
| :--- | :--- | :--- |
| **macOS — Apple Silicon** | DMG ARM64 | M1 et générations suivantes |
| **macOS — Intel** | DMG x64 | Mac Intel compatibles |
| **Windows** | EXE x64 | Version en préparation |
| **Android** | APK | Version en préparation |

Les installateurs effectivement publiés sont disponibles dans [Releases](https://github.com/Armahan/world-transport-releases/releases). L'absence de fichier signifie que la version correspondante n'est pas encore distribuée. La compatibilité macOS visée est Ventura 13 et ultérieur, avec un GPU compatible Electron/WebGL ; consultez les notes de validation.

## Le voyage commence ici

**Explorez.** Des routes, des villes, des reliefs et des paysages inspirés de données géographiques réelles.

**Conduisez.** Berline ou autocar, conduite libre, véhicules interactifs, météo et cycle de jour et de nuit.

**Partagez.** Retrouvez vos amis et partagez le voyage. Le multijoueur entre plateformes est en cours de validation.

## Carnet de route

Les premières captures d'écran prises directement en jeu seront ajoutées ici.

## Installation et mises à jour

- Sur Mac, ouvrez le DMG correspondant à votre processeur, puis glissez World Transport dans Applications.
- Consultez le fichier `SHA256SUMS.txt` et les notes de publication. Les bêta locales peuvent être signées ad hoc et comporter des restrictions de distribution ; ne désactivez pas les protections du système.
- Un gestionnaire de mises à jour différentielles du contenu est en préparation. Le fonctionnement effectif dépend de la version installée. Les modifications du launcher peuvent nécessiter un nouvel installateur.
- Les sauvegardes et paramètres sont conçus pour être conservés séparément de l'application.

---

Ce dépôt public est réservé à la distribution et à la présentation du jeu. Le dépôt de développement reste privé. Aucun secret de publication ne doit être ajouté ici.

La page de téléchargement est conservée dans `docs/index.html`. Pour l'activer : **Settings → Pages → Deploy from a branch → main → /docs → Save**. Tant que GitHub Pages n'est pas activé, utilisez le lien direct vers Releases.

## Contenu différentiel du launcher 0.0.44

Après l’installation initiale du launcher, les mises à jour ordinaires du jeu utilisent le [canal signé content-stable](https://github.com/Armahan/world-transport-releases/tree/content-stable). Les ressources sont adressées par SHA-256 et seules les différences sont téléchargées. Le contenu reste local, hors de l’application ; le jeu complet initial permet de démarrer hors connexion. Les ressources et JavaScript distribués sont inspectables, tandis que le dépôt de développement reste privé. Les signatures Ed25519 du contenu n’exigent pas de nouvelle signature Apple à chaque mise à jour du jeu. Les DMG natifs et leur notarisation constituent un circuit distinct.
