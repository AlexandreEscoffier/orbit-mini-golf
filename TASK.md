# Tâche 10 — Durcissement image et déploiement (hors grille)

## Objectif
Corriger les défauts du Dockerfile et du Deployment. Hors grille officielle,
mais ce sont les premières questions posées en soutenance.

## Où
**100 % local.** Tout se vérifie avec `docker build` et `kubectl kustomize k8s`.
Aucun cluster, aucun compte DigitalOcean.

## Dépendances
**Aucune.** Branche la plus courte et la plus sûre : **à merger en premier**,
avant les tâches 4, 5 et 7, pour que les autres partent d'une base saine.

## Étapes

### 1. Dockerfile multistage
Aujourd'hui un seul `FROM` : sources, cache npm et runtime partagent la même
couche. Découper en deux étapes :

```dockerfile
FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:24-alpine AS runtime
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY public ./public
COPY server.js validate.js schema.sql package.json ./
USER node
ENV NODE_ENV=production PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
```

Le gain de taille est modeste ici (pas d'étape de build à isoler), mais le
`HEALTHCHECK` manquait et c'est lui qui permet à Compose de distinguer un
conteneur vivant d'un conteneur sain.

### 2. Endpoint `/healthz` dans `server.js`
Renvoie `200 ok` **sans toucher à la base**. C'est la distinction qui compte :
`/ready` (déjà présent) interroge PostgreSQL et sert la readiness ; `/healthz`
ne teste que le processus et sert la liveness. Brancher la liveness sur `/ready`
ferait redémarrer l'application en boucle à chaque incident base, ce qui
transforme une panne de base en panne totale.

### 3. `k8s/golf.yaml`, Deployment `orbit`
- `livenessProbe` httpGet `/healthz` port 8080, `periodSeconds: 10`
- `resources` : requests `cpu: 50m` / `memory: 64Mi`, limits `cpu: 500m` /
  `memory: 256Mi`. Sans requests, le scheduler ne garantit rien et le pod est le
  premier évincé sous pression mémoire.
- `replicas: 2` — l'application est sans état, rien ne s'y oppose, et cela
  permet un rolling update sans coupure.
- `securityContext` du conteneur : `allowPrivilegeEscalation: false`,
  `readOnlyRootFilesystem: true`, `capabilities.drop: [ALL]`.
- `securityContext` du pod : `runAsNonRoot: true`, `runAsUser: 1000`,
  `seccompProfile.type: RuntimeDefault`.
- nommer le port `http` dans le conteneur et dans le Service `orbit` : la
  tâche 7 en a besoin pour son ServiceMonitor.

### 4. StatefulSet `orbit-db`
Ajouter `resources` (requests `cpu: 100m` / `memory: 256Mi`) et `fsGroup: 70`
dans le `securityContext` du pod.

### 5. `compose.yaml`
Rendre le port hôte configurable : `ports: ["${HTTP_PORT:-8080}:8080"]`.
Le port 8080 est déjà occupé sur certaines machines de l'équipe ; aujourd'hui il
faut modifier un fichier suivi par git pour pouvoir travailler.

## Validation
```sh
docker build -t orbit-mini-golf:hard .
docker image inspect orbit-mini-golf:hard --format {{.Config.User}}

HTTP_PORT=8081 docker compose up -d --build
docker compose ps
curl -s localhost:8081/healthz
curl -s localhost:8081/ready

docker compose stop postgres
curl -s localhost:8081/healthz
curl -s localhost:8081/ready
```
Attendu après l'arrêt de PostgreSQL : `/healthz` répond toujours `ok`, `/ready`
échoue. C'est la démonstration de la distinction liveness / readiness, et le
Deployment ne doit pas redémarrer le pod.

```sh
kubectl kustomize k8s | grep -A3 livenessProbe
```

## Fichiers touchés
`Dockerfile`, `server.js`, `k8s/golf.yaml`, `compose.yaml`.

**Conflit attendu** avec la tâche 7 sur `server.js` et `k8s/golf.yaml`.
Merger cette branche en premier et rebaser la tâche 7 dessus.
