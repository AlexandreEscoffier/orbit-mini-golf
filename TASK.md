# Tâche 7 — Application and cluster monitoring

## Objectif
Exposer des métriques applicatives dans `server.js`, et les faire scraper par un
Prometheus qui surveille aussi le cluster.

## Où
**Mixte, et c'est la seule tâche vraiment découpable en deux.**
- Partie A (endpoint `/metrics`) : **100 % local**, testable avec
  `docker compose up` seul.
- Partie B (kube-prometheus-stack + ServiceMonitor) : **DigitalOcean**, il faut
  le cluster.

Faire la partie A d'abord, elle n'attend personne.

## Dépendances
Partie A : aucune. Partie B : **dépend de la tâche 1**.
Aucun lien avec les tâches 4 et 5.

## Partie A — endpoint `/metrics` (local)

Dans `server.js`, ajouter un compteur en mémoire et une route. Pas de
dépendance npm : le format texte Prometheus est trivial à produire à la main et
`prom-client` serait disproportionné ici.

1. Une `Map` de compteurs, incrémentée à chaque réponse avec les labels
   `route`, `method`, `status`.
2. Une route `GET /metrics` renvoyant
   `Content-Type: text/plain; version=0.0.4` et, pour chaque compteur, une ligne
   `orbit_http_requests_total{route="...",method="...",status="..."} <n>`,
   précédée des lignes `# HELP` et `# TYPE ... counter`.
3. Ajouter un gauge `orbit_uptime_seconds`.

Important : placer la route `/metrics` **avant** le bloc qui sert les fichiers
statiques, sinon elle tombe dans le `404` de la branche `path !== "/scores"`.

Validation locale :
```sh
docker compose up -d --build
curl -s localhost:8080/scores
curl -s localhost:8080/metrics   # les compteurs doivent refléter les appels
```
Le port 8080 peut être déjà pris sur ta machine (`netstat -ano | findstr :8080`).
La tâche 10 rend le port configurable ; en attendant, changer la ligne
`ports: ["8080:8080"]` de `compose.yaml` localement sans la committer.

## Partie B — stack Prometheus (cluster)

```sh
kubectl create namespace monitoring
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring
```
Cela couvre le volet « cluster » : node-exporter, kube-state-metrics, les
dashboards Grafana nœuds/pods sont fournis.

Pour le volet « application », créer `k8s/servicemonitor.yaml` :
`kind: ServiceMonitor` (groupe `monitoring.coreos.com/v1`), label
`release: monitoring` — il doit matcher le `serviceMonitorSelector` du chart,
sinon la cible est ignorée sans aucune erreur —, `selector.matchLabels:
{app: orbit}`, endpoint sur le port 8080, `path: /metrics`, `interval: 30s`.

Le Service `orbit` n'a pas de nom de port aujourd'hui : soit nommer le port
`http` dans `k8s/golf.yaml` et y référer, soit utiliser `targetPort: 8080` dans
le ServiceMonitor.

Appliquer (hors kustomize si la CRD n'est pas encore installée au moment du
`apply -k`) :
```sh
kubectl apply -f k8s/servicemonitor.yaml
```

## Validation
```sh
kubectl -n monitoring port-forward svc/monitoring-kube-prometheus-prometheus 9090:9090
# Status > Targets : la cible orbit-golf/orbit doit être UP

kubectl -n monitoring port-forward svc/monitoring-grafana 3000:80
# mot de passe : kubectl -n monitoring get secret monitoring-grafana \
#   -o jsonpath='{.data.admin-password}' | base64 -d
```
Requête de démonstration :
`rate(orbit_http_requests_total{status="400"}[5m])` — le taux de parties
rejetées par l'anti-triche.

Si la tâche 5 est déjà mergée, ajouter une NetworkPolicy autorisant l'Ingress
depuis le namespace `monitoring` vers `app: orbit` sur 8080, sinon le scrape est
bloqué.

## Fichiers touchés
`server.js`, `k8s/servicemonitor.yaml` (nouveau), éventuellement `k8s/golf.yaml`
(nom du port) et `k8s/kustomization.yaml`.

**Conflit attendu** avec la tâche 10 sur `server.js` et `k8s/golf.yaml`. Merger la
tâche 10 en premier, elle est plus courte.
