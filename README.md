# Skills

Collection de skills réutilisables pour les agents de développement. Chaque skill contient un fichier `SKILL.md` qui précise quand l'utiliser et les instructions à suivre ; certains comprennent aussi des références, recettes ou scripts.

## Combinaisons

Ces skills en enchaînent d’autres. Ils se lancent explicitement, par exemple `/fix-send`, et ont besoin que les skills qu’ils appellent soient installés à côté d’eux : le plus simple est d’installer toute la collection. Ceux qui finissent par `full-send` mergent sans redemander.

| Combinaison | Pour quand | Skills combinés | Fin |
| --- | --- | --- | --- |
| [fix-send](skills/fix-send/SKILL.md) | Corriger un bug | `systematic-debugging`, `ponytail`, `karpathy-guidelines` | `full-send` |
| [think-send](skills/think-send/SKILL.md) | Une fonctionnalité encore floue | `grilling`, `show-me`, `domain-modeling`, `codebase-design` | `full-send` |
| [ui-new](skills/ui-new/SKILL.md) | Un nouvel écran | `build-design`, `prototype`, `pick-ui-library`, `state-machine` | `full-stop` |
| [ui-pass](skills/ui-pass/SKILL.md) | Finir un écran existant | `break-ui`, `better-interface` et les `better-*`, `mobile-native`, `unslop`, `interface-review` | `full-stop` |
| [motion-pass](skills/motion-pass/SKILL.md) | Les animations | `remove-`, `improve-`, `find-`, `review-animations`, `animate`, `choreograph`, `gestures`, etc. | `full-stop` |
| [deep-review](skills/deep-review/SKILL.md) | Relire un changement important | `ponytail-review`, `security-audit`, `sol-loop` ou `council`, `receiving-code-review` | rapport |
| [sweep](skills/sweep/SKILL.md) | Nettoyer un dépôt | `ponytail-audit`, `ponytail-debt`, `prune-tests`, `security-audit` | `full-stop`, une PR par lot |
| [revive](skills/revive/SKILL.md) | Vieille PR ou vieux fil | `catch-up`, `takeover`, `modernize`, `leaving-pr-comments` | `full-stop` |
| [onboard](skills/onboard/SKILL.md) | Préparer un projet | `create-agents-md`, `create-identity-skill`, `better-readme` | fichiers à relire |
| [retro](skills/retro/SKILL.md) | Fin de session | `learn-taste`, `self-learning` | règles enregistrées |

## Index

### Animation et interactions

| Skill | Utilisation |
| --- | --- |
| [animate](skills/animate/SKILL.md) | Concevoir et implémenter une animation web ou une transition. |
| [animate-expo](skills/animate-expo/SKILL.md) | Créer des animations et interactions pour React Native et Expo. |
| [animation-performance](skills/animation-performance/SKILL.md) | Diagnostiquer et améliorer les performances des animations web. |
| [animation-vocabulary](skills/animation-vocabulary/SKILL.md) | Trouver le terme précis correspondant à un effet de mouvement. |
| [choreograph](skills/choreograph/SKILL.md) | Coordonner les animations de plusieurs éléments. |
| [find-animation-opportunities](skills/find-animation-opportunities/SKILL.md) | Repérer les endroits où une animation serait utile, sans modifier le code. |
| [gestures](skills/gestures/SKILL.md) | Construire des interactions tactiles : glisser, balayer, tiroirs et panneaux. |
| [improve-animations](skills/improve-animations/SKILL.md) | Auditer les animations d'un projet et préparer un plan d'amélioration. |
| [remove-animations](skills/remove-animations/SKILL.md) | Repérer et retirer les animations superflues. |
| [review-animations](skills/review-animations/SKILL.md) | Examiner la qualité d'une animation existante ; invocation explicite. |

### Interfaces et design

| Skill | Utilisation |
| --- | --- |
| [better-accessibility](skills/better-accessibility/SKILL.md) | Examiner et améliorer l’accessibilité des interfaces. |
| [better-colors](skills/better-colors/SKILL.md) | Créer des palettes et vérifier leur contraste. |
| [better-layout](skills/better-layout/SKILL.md) | Structurer les mises en page et leur adaptation aux écrans. |
| [better-typography](skills/better-typography/SKILL.md) | Améliorer la typographie et le rendu du texte. |
| [better-writing](skills/better-writing/SKILL.md) | Rédiger et relire les textes d’interface. |
| [build-design](skills/build-design/SKILL.md) | Construire une interface à partir d’une maquette ou d’une image. |
| [create-identity-skill](skills/create-identity-skill/SKILL.md) | Faire choisir l’identité d’un projet à l’utilisateur, puis la fixer : `DESIGN.md`, skill d’identité et règles de lint. |
| [explain-interface](skills/explain-interface/SKILL.md) | Expliquer la construction d’une interface ou d’un effet visuel. |
| [interface-review](skills/interface-review/SKILL.md) | Repérer les régressions d’interface dans un changement. |
| [learn-taste](skills/learn-taste/SKILL.md) | Conserver les corrections et préférences de design d’un projet. |
| [state-machine](skills/state-machine/SKILL.md) | Afficher et explorer les différents états d’un composant. |
| [apple-design](skills/apple-design/SKILL.md) | Appliquer au web les principes d'interface et de mouvement inspirés d'Apple. |
| [ask-sonner](skills/ask-sonner/SKILL.md) | Installer, utiliser et dépanner les notifications Sonner pour React. |
| [break-ui](skills/break-ui/SKILL.md) | Tester une interface avec des données extrêmes et relever les problèmes. |
| [designing-data-visualizations](skills/designing-data-visualizations/SKILL.md) | Choisir, concevoir et améliorer des graphiques et visualisations de données. |
| [emil-design-eng](skills/emil-design-eng/SKILL.md) | Soigner les composants, animations et détails d'interface selon les principes d'Emil Kowalski. |
| [mobile-native](skills/mobile-native/SKILL.md) | Adapter une application web aux usages et aux interactions mobiles. |
| [pick-ui-library](skills/pick-ui-library/SKILL.md) | Choisir une bibliothèque frontend adaptée à un besoin ; invocation explicite. |
| [prototype](skills/prototype/SKILL.md) | Créer et comparer plusieurs variantes d'une interface ; invocation explicite. |
| [shadcn-svelte](skills/shadcn-svelte/SKILL.md) | Gérer les composants et projets shadcn-svelte. |
| [tailwind-4-docs](skills/tailwind-4-docs/SKILL.md) | Consulter la documentation et les usages de Tailwind CSS v4. |
| [unslop](skills/unslop/SKILL.md) | Revoir et améliorer une interface pour lui donner une identité visuelle propre. |
| [vocabulary](skills/vocabulary/SKILL.md) | Trouver le vocabulaire précis du design et des interfaces. |
| [better-interface](skills/better-interface/SKILL.md) | Passer une interface en revue avec tous les skills `better-*` et rendre un seul rapport. |
| [better-motion](skills/better-motion/SKILL.md) | Décider ce qui doit bouger et le construire avec des valeurs précises. |
| [better-ui](skills/better-ui/SKILL.md) | Soigner les surfaces et les icônes avec des valeurs précises. |

### Développement et méthodes

| Skill | Utilisation |
| --- | --- |
| [better-readme](skills/better-readme/SKILL.md) | Auditer et réécrire le README d’un projet. |
| [commit](skills/commit/SKILL.md) | Créer des commits Git conventionnels. |
| [create-agents-md](skills/create-agents-md/SKILL.md) | Créer, auditer et restructurer les fichiers `AGENTS.md` à partir du dépôt et des choix de l’utilisateur. |
| [codebase-design](skills/codebase-design/SKILL.md) | Concevoir des interfaces de modules claires. |
| [domain-modeling](skills/domain-modeling/SKILL.md) | Clarifier les concepts et le vocabulaire métier. |
| [file-pr](skills/file-pr/SKILL.md) | Préparer une pull request concise. |
| [grilling](skills/grilling/SKILL.md) | Mettre à l’épreuve un plan ou une décision. |
| [prune-tests](skills/prune-tests/SKILL.md) | Repérer les tests fragiles ou sans comportement utile. |
| [receiving-code-review](skills/receiving-code-review/SKILL.md) | Évaluer les retours de revue avant de les appliquer. |
| [show-me](skills/show-me/SKILL.md) | Expliquer un sujet avec des schémas et représentations visuelles. |
| [systematic-debugging](skills/systematic-debugging/SKILL.md) | Rechercher méthodiquement la cause d’un problème. |
| [babysit-pr](skills/babysit-pr/SKILL.md) | Suivre une pull request, ses vérifications et ses revues. |
| [karpathy-guidelines](skills/karpathy-guidelines/SKILL.md) | Guider l'écriture, la revue et la refactorisation de code avec des changements ciblés et vérifiables. |
| [leaving-pr-comments](skills/leaving-pr-comments/SKILL.md) | Rédiger des commentaires sur GitHub au nom de l’agent. |
| [modernize](skills/modernize/SKILL.md) | Mettre à jour une pull request ancienne, notamment par rebase. |
| [ponytail](skills/ponytail/SKILL.md) | Favoriser des solutions de code simples et ciblées. |
| [ponytail-audit](skills/ponytail-audit/SKILL.md) | Auditer la qualité et les risques d’un dépôt. |
| [ponytail-debt](skills/ponytail-debt/SKILL.md) | Recenser les raccourcis et la dette technique signalés. |
| [ponytail-gain](skills/ponytail-gain/SKILL.md) | Présenter les gains mesurés par Ponytail. |
| [ponytail-help](skills/ponytail-help/SKILL.md) | Consulter les commandes et niveaux de Ponytail. |
| [ponytail-review](skills/ponytail-review/SKILL.md) | Examiner la qualité et les risques d’un changement. |
| [security-audit](skills/security-audit/SKILL.md) | Auditer la sécurité du code et analyser les vulnérabilités. |
| [self-learning](skills/self-learning/SKILL.md) | Transformer une méthode ou une découverte issue d'une session en skill réutilisable. |
| [takeover](skills/takeover/SKILL.md) | Reprendre et mener à terme une pull request, une branche ou le travail d’un agent. |
| [write-swift](skills/write-swift/SKILL.md) | Écrire, relire ou moderniser du Swift, notamment sa concurrence. |
| [full-send](skills/full-send/SKILL.md) | Mener un changement jusqu’à une PR mergée, sans surveillance. |
| [full-stop](skills/full-stop/SKILL.md) | Mener un changement jusqu’à une PR prête à merger, sans la merger. |
| [sol-loop](skills/sol-loop/SKILL.md) | Faire relire un changement en boucle par un second modèle. |
| [council](skills/council/SKILL.md) | Faire relire un changement par trois modèles de fournisseurs différents. |
| [catch-up](skills/catch-up/SKILL.md) | Reprendre un ancien fil : abandonner le travail devenu inutile ou le remettre à jour. |

## Installation avec Skills CLI

Depuis un projet, listez les skills disponibles puis choisissez ceux à installer :

```bash
npx skills add FRFlo/skills --list
npx skills add FRFlo/skills --skill animate
```

Pour choisir parmi tous les skills, lancez `npx skills add FRFlo/skills`. Ajoutez `-g` pour une installation globale. Le CLI installe les copies présentes dans ce dépôt. Pour actualiser une installation existante, relancez la commande d’installation.

## Sources

- [emilkowalski/skills](https://github.com/emilkowalski/skills) : animate, animate-expo, animation-performance, animation-vocabulary, apple-design, ask-sonner, break-ui, choreograph, emil-design-eng, find-animation-opportunities, gestures, improve-animations, mobile-native, pick-ui-library, prototype, remove-animations, review-animations, write-swift et learn-taste.
- [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) : karpathy-guidelines.
- [kulaxyz/self-learning-skills](https://github.com/kulaxyz/self-learning-skills) : self-learning.
- [ali-kassir-phd/designing-data-visualizations](https://github.com/ali-kassir-phd/designing-data-visualizations) : designing-data-visualizations.
- [jakubkrehel/skills](https://github.com/jakubkrehel/skills) : better-accessibility, better-colors, better-layout, better-typography, better-writing, build-design, explain-interface, interface-review, state-machine, better-interface, better-motion et better-ui.
- [waffleflopper/ai-tools](https://github.com/waffleflopper/ai-tools) : codebase-design, domain-modeling, grilling, prune-tests et show-me.
- [obra/superpowers](https://github.com/obra/superpowers) : receiving-code-review et systematic-debugging.
- [index-how/vocabulary](https://github.com/index-how/vocabulary) : vocabulary.
- [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) : security-audit.
- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) : les six skills Ponytail, sans doublons OpenClaw.
- [Tsuzat/Edra](https://github.com/Tsuzat/Edra/tree/next/.agents/skills) : shadcn-svelte et tailwind-4-docs, branche `next`.
- [t3dotgg/tstack](https://github.com/t3dotgg/tstack) : babysit-pr, file-pr, leaving-pr-comments, modernize, takeover, full-send, full-stop, sol-loop, council et catch-up.
- [heydamir/unslop](https://github.com/heydamir/unslop) : unslop, créé par [Damir Sokolovsky](https://github.com/heydamir), sous licence [CC BY 4.0](skills/unslop/LICENSE).
- [tommy0103/better-readme-skill](https://github.com/tommy0103/better-readme-skill) : better-readme.

Les révisions importées sont consignées dans [skills-sources.lock.json](skills-sources.lock.json). Le workflow [Actualiser les skills](.github/workflows/update-skills.yml) vérifie les sources chaque lundi à 6 h UTC et ouvre ou actualise une pull request si nécessaire. Il peut aussi être lancé manuellement depuis GitHub Actions. L’ouverture de pull requests par GitHub Actions doit être autorisée dans les paramètres du dépôt. Les chemins des skills et les licences à copier sont définis dans ce fichier JSON.

La synchronisation remplace entièrement les dossiers des skills suivis par leur contenu amont ; les modifications locales dans ces dossiers doivent donc être proposées aux dépôts d'origine, sauf `file-pr`, qui embarque le contenu du skill `commit`. Son correctif [patches/file-pr.patch](patches/file-pr.patch) est généré par [build-file-pr-patch.sh](scripts/build-file-pr-patch.sh) : le workflow de synchronisation le reconstruit sur la version amont, et le workflow [Actualiser le patch de file-pr](.github/workflows/update-patches.yml) ouvre une pull request dès que `skills/commit/SKILL.md` change. Ne modifiez donc pas `file-pr` à la main : changez `commit`.

## Utilisation

Consultez le `SKILL.md` du skill adapté à votre tâche et ses éventuels fichiers complémentaires. Selon l'agent utilisé, vous pouvez aussi invoquer un skill disponible par son nom, par exemple `$animate`. Les skills marqués « invocation explicite » doivent être demandés directement.

Cette collection exclut les skills métier ainsi que les skills intégrés à Codex/OpenAI (`openai-docs`, `skill-creator` et `skill-installer`). Les conditions de licence propres à chaque skill restent applicables ; voir notamment les licences de [designing-data-visualizations](skills/designing-data-visualizations/README.md).

