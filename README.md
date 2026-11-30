# World : Transport — téléchargements

Ce dépôt public est réservé aux installateurs, sommes de contrôle et manifestes de mise à jour de World : Transport. Le dépôt de développement reste privé ; aucun secret ni code source de développement n'est publié ici.

## macOS

Les versions Apple Silicon et Intel sont distribuées séparément pour réduire la taille des téléchargements. Configuration visée : macOS Ventura 13 ou supérieur, avec un GPU compatible avec Electron/WebGL.

Les téléchargements validés seront disponibles dans [Releases](https://github.com/Armahan/world-transport-releases/releases). Vérifiez SHA256SUMS.txt avant installation. Ouvrez le DMG puis glissez World Transport dans Applications.

Les builds locaux de bêta portent une signature ad hoc. Une release destinée à la mise à jour automatique doit être signée Developer ID et notarisée par Apple. Aucun contournement de ces vérifications n'est proposé.

## Mises à jour

L'application vérifie une signature Ed25519 du manifeste, l'empreinte SHA-512 du téléchargement et les vérifications natives de signature macOS. Les manifestes ARM64 et Intel sont séparés. Les sauvegardes et paramètres sont stockés hors de l'application et conservés lors d'une mise à jour.

Aucune release publique n'est annoncée comme validée tant que ses installateurs, signatures et rapport de validation ne sont pas joints à la release.
