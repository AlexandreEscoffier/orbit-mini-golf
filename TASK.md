# Tâche 5 — Scan de vulnérabilités d'image

## Objectif
Scanner l'image avant publication et prouver qu'aucune CVE critique corrigeable
ne passe.

## Où
**100 % local.** Trivy scanne une image construite localement, sans cluster ni
compte DigitalOcean. Seule l'étape 3 (optionnelle) touche au cluster.

## Dépendances
**Aucune.** C'est la tâche la plus indépendante : elle peut démarrer tout de
suite, en parallèle de la tâche 1, et se merger à n'importe quel moment.

## Étapes

1. Installer Trivy et scanner :
   ```sh
   docker build -t orbit-mini-golf:scan .
   docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
     aquasec/trivy:latest image --severity HIGH,CRITICAL \
     --ignore-unfixed --exit-code 1 orbit-mini-golf:scan
   ```
   `--ignore-unfixed` évite de bloquer sur des CVE sans correctif publié, sur
   lesquelles on ne peut rien. `--exit-code 1` fait échouer la commande, c'est
   ce qui rend le garde-fou utile en CI.

2. Figer le garde-fou dans une CI. Créer
   `.github/workflows/scan.yml` : sur `push` et `pull_request`, build de l'image
   puis `aquasecurity/trivy-action` avec `severity: HIGH,CRITICAL`,
   `ignore-unfixed: true`, `exit-code: '1'`.

   Si des CVE non corrigeables bloquent, créer un `.trivyignore` avec **un
   commentaire par CVE expliquant pourquoi elle est acceptée**. Une liste
   d'identifiants sans justification est un point perdu, pas gagné.

3. (Optionnel, cluster — dépend alors de la tâche 1) Scan continu des images qui
   tournent réellement :
   ```sh
   helm repo add aqua https://aquasecurity.github.io/helm-charts && helm repo update
   helm install trivy-operator aqua/trivy-operator \
     -n trivy-system --create-namespace --set trivy.ignoreUnfixed=true
   kubectl get vulnerabilityreports -A
   ```

4. Noter dans le README que DOCR scanne aussi à chaque push
   (`doctl registry repository list-tags orbit-mini-golf`) : c'est gratuit et
   ça ne coûte qu'une ligne de documentation.

## Validation
```sh
# doit sortir 0 : aucune CVE HIGH/CRITICAL corrigeable
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
  aquasec/trivy:latest image --severity HIGH,CRITICAL --ignore-unfixed \
  --exit-code 1 orbit-mini-golf:scan && echo "image propre"
```
Conserver la sortie complète du scan (`--format table`) pour la soutenance.

Scanner aussi `postgres:17-alpine`, qui tourne en production au même titre que
l'app et sort en général plus de CVE que l'image Node.

## Fichiers touchés
`.github/workflows/scan.yml` (nouveau), `.trivyignore` (si nécessaire),
`README.md` (une section courte).
Aucun conflit avec les autres branches.
