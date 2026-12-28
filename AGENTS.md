# Consignes pour les agents IA

## La stack

Stack : [AdonisJS](https://docs.adonisjs.com/) (architecture MVC), vues [Edge](https://edgejs.dev/docs/introduction), ORM [Lucid](https://lucid.adonisjs.com/docs/introduction), validation VineJS, PostgreSQL. NocoDB sert d'interface d'administration des données et Metabase de tableaux de bord. Le `README.md` décrit l'installation locale.

## Avant de modifier quoi que ce soit

1. **Reformule la demande et propose un plan** (fichiers touchés, approche) avant d'écrire du code. Attends une validation si la demande est ambiguë.
2. **Appuie-toi sur la documentation AdonisJS** et sur le code existant plutôt que d'inventer une structure. Cherche d'abord si un composant, un service ou un style existe déjà.
3. Pour un changement qui n'est pas trivial, **une issue GitHub devrait exister** : elle explique le problème et le contexte. Si elle manque, propose d'en rédiger une.

## Garder les changements petits

Une pull request doit être une unité de code relisable par un humain.

- **Un sujet par PR.** Pas de refactoring, de renommage ou de reformatage de code qui n'a pas été demandé.
- **Le moins de fichiers possible.** Si une PR dépasse une dizaine de fichiers modifiés, propose de la découper.
- **Pas de nouvelle dépendance npm** sans l'avoir proposée et justifiée au préalable.
- Pas de code mort, de fichiers d'exemple ou de commentaires qui paraphrasent le code.

## Conventions du code

- **Structure AdonisJS** : utilise les générateurs `node ace make:*` (controller, model, migration, validator, test…) plutôt que de créer les fichiers à la main.
- **Nommage métier en français** : les tables et modèles suivent le vocabulaire juridique du projet (`audiences`, `procedures`, `utilisateurs`…). Garde-le.
- **Base de données** : ne modifie jamais une migration existante, crée-en une nouvelle. NocoDB tronque silencieusement les noms de colonnes trop longs (voir PR #309) : garde des noms de colonnes courts.
- **Front** : vues Edge dans `resources/views`, composants réutilisables dans `resources/views/components`. Les règles de style sont dans la section suivante.
- **Accessibilité** : textes alternatifs sur les images, libellés sur les champs de formulaire, contrastes suffisants.
- Le formatage suit ESLint et Prettier, déjà configurés : ne les contourne pas.

## Styles, typographie et icônes

Le front repose sur **Bootstrap 5.3** (chargé par CDN dans `resources/views/partials/base_head.edge`), personnalisé par des tokens issus du Figma MSDE. AdonisJS ne fournit aucun style. La page `/dev/design` présente le design system en local : consulte-la avant de créer un style.

**Couleurs**

- Toutes les couleurs sont des variables CSS définies dans `resources/css/colors.css` (`--relx-*`, `--msde-*`). N'écris jamais de couleur en dur (hexadécimal, `rgb()`) dans le CSS ou dans un attribut `style`.
- `resources/css/bs_override.css` branche ces tokens sur les variables de Bootstrap (`--bs-primary` → `--msde-green`…) et définit les classes utilitaires maison (`.text-bg-accent`, `.bg-beige`, `.text-purple`…). Utilise ces classes ou celles de Bootstrap avant d'écrire du CSS.
- La palette contient déjà plusieurs verts quasi identiques. Réutilise un token existant. N'en crée pas de nouveau sans l'avoir proposé, et ne fusionne pas ceux qui existent sans qu'on te le demande.

**Typographie**

- Il n'y a pas d'échelle typographique propre au projet : les tailles et graisses viennent de Bootstrap (`h1` à `h6`, `fs-*`, `fw-*`). N'écris pas de `font-size` en dur ; si une taille manque, passe par les variables `--bs-*` dans `bs_override.css`.
- Polices : Poppins (texte courant, police par défaut, fichiers dans `resources/fonts`) et Gelica (titres, police commerciale chargée depuis un service externe dans `resources/css/fonts.css`). N'ajoute aucune police et ne committe jamais de fichier Gelica.

**Icônes**

- Les icônes d'interface viennent de [Phosphor](https://phosphoricons.com) via `edge-iconify` (enregistrées dans `start/view.ts`). Dans une vue Edge : `@svg('ph:nom-de-l-icone', { width: 24, height: 24 })`, avec le nom tel qu'il apparaît sur le site de Phosphor (variantes `-fill`, `-bold`… comprises).
- Une icône Phosphor prend la couleur du texte qui l'entoure (`currentColor`) : pour la changer, change la couleur du texte avec un token, pas l'icône.
- N'ajoute pas d'autre bibliothèque d'icônes et n'importe pas de fichier SVG pour une icône que Phosphor propose déjà.
- Les visuels de marque (`msde_icon.svg`, `cta_arrow.svg`…) et les illustrations sont des fichiers dans `resources/images`. Leur couleur est figée dans le fichier : une autre couleur demande une variante du fichier.

## Vérifier avant de proposer une PR

- **Vérifie les types** avec `npm run typecheck`.
- **Lance le lint** avec `npm run lint` et `npx prettier --check .`.
- **Lance les tests** avec `node ace test` (Docker démarré, `npx playwright install` exécuté une première fois). Si tu modifies un parcours couvert par `tests/browser/`, mets le test à jour.
- **Vérifie le rendu dans un navigateur** pour tout changement visuel.
- **Vérifie que la CI n'échoue pas** une fois la PR ouverte (`gh pr checks`), et corrige si besoin.

Ne contourne jamais le hook git (Husky) avec `--no-verify`.

## Fichiers générés

`.adonisjs/server/routes.d.ts` (régénéré au lancement de `npm run dev`) et `database/schema.ts` (régénéré par `node ace migration:run`) apparaissent souvent comme modifiés sans que tu y aies touché. Ne les ajoute à un commit que si ta modification touche les routes ou le schéma de la base (nouvelle route, nouvelle migration).

## Git et pull requests

- Ne pousse jamais directement sur `main` : passe par une branche et une pull request.
- **Pas de commit de merge dans une branche de PR.** Pour la mettre à jour : `git fetch origin`, `git rebase origin/main`, puis `git push --force-with-lease` (jamais `--force`), uniquement sur la branche de ta PR. N'utilise pas `git pull` sans `--rebase`.
- **En cas d'écart, préviens avant de pousser** : si une demande implique un merge, ou si la branche contient déjà un commit de merge, dis que ce n'est pas la convention du projet et propose le rebase.
- Messages de commit et titres de PR au format [Conventional Commits](https://www.conventionalcommits.org/fr/), en anglais, comme l'historique : `feat: …`, `fix: …`, `chore: …`, `docs: …`, avec une portée optionnelle (`feat(audience): …`).
- Description de PR en français : ce qui change, pourquoi, comment le tester. Lie l'issue avec `Closes #numéro`.

## Données et sécurité

- Ne committe jamais le fichier `.env` ni aucun secret (tokens, mots de passe, clés).
- Demande avant toute commande destructrice : `node ace db:wipe`, `node ace migration:reset`, `docker compose down -v`.
