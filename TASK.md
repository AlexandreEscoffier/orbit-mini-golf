# Tâche 1 — Managed Kubernetes cluster

## Objectif
Créer le registry et le cluster managé DigitalOcean, y pousser l'image et
déployer l'application telle qu'elle est aujourd'hui.

Cette branche porte trois critères de la grille à elle seule : **Managed
Kubernetes cluster**, et la démonstration de **Helm or Kustomize deployed
manually** et **Persistent storage (PV/PVC)** — le code de ces deux derniers est
déjà sur `main` (`k8s/kustomization.yaml` et le StatefulSet avec
`volumeClaimTemplates`), il ne reste qu'à les exécuter et les prouver.

## Où
**DigitalOcean obligatoire.** Rien n'est vérifiable en local : la tâche consiste
précisément à créer les ressources managées.

## Ce que DigitalOcean gère, ce qui reste à ta charge

Critère évalué : « Utilisez un cluster géré par un fournisseur de cloud.
Expliquez ce que le fournisseur gère et ce qui reste à votre charge. »

Kubernetes a deux moitiés : le **control plane** (API server, etcd, scheduler,
controller-manager) décide, les **nœuds worker** exécutent. Un cluster managé,
c'est le fournisseur qui prend la première moitié entièrement en charge.

| DigitalOcean gère | Tu gères |
| --- | --- |
| API server, etcd, scheduler, controller-manager | Deployments, StatefulSets, images, versions applicatives |
| Sauvegarde et haute disponibilité d'etcd | Sauvegarde de **tes** données — le volume PostgreSQL n'est pas sauvegardé automatiquement |
| Mises à jour du control plane, rotation des certificats internes | Choix de la version, fenêtre de maintenance |
| CNI Cilium, CoreDNS, kube-proxy | Les NetworkPolicies : le CNI sait les appliquer, mais aucune n'existe par défaut, tout est ouvert (tâche 5) |
| Driver CSI `do-block-storage` qui provisionne les PV | Les PVC, leur taille, leur `reclaimPolicy` |
| cloud-controller-manager qui crée un vrai Load Balancer | L'ingress controller : DOKS n'en installe aucun (tâche 4) |
| Remplacement automatique d'un nœud défaillant | Dimensionnement du pool, requests/limits, autoscaling |
| Chiffrement d'etcd au repos | Gestion externe des secrets, car les Secrets restent en base64 dans etcd (tâche 9) |
| — | TLS (tâche 4), monitoring (tâche 7), scan d'images (tâche 8), sécurité des pods, coûts |

Formule à retenir : **le fournisseur garantit que Kubernetes fonctionne, il ne
garantit rien sur ce que tu y déploies.** Les 9 critères de la grille tombent
presque tous dans la colonne de droite.

### Les deux commandes qui prouvent que le cluster est managé

```sh
kubectl get nodes
```
Seuls les workers apparaissent. Le control plane est absent de la liste parce
qu'il n'appartient pas au client. Sur un cluster auto-géré (k3s sur une
Droplet), les nœuds master seraient listés ici et leur mise à jour, la
sauvegarde d'etcd et leur disponibilité seraient à ta charge.

```sh
kubectl get pods -n kube-system
```
On y trouve `cilium`, `coredns`, `csi-do-node`, `do-node-agent` : des composants
jamais installés et jamais maintenus par le client.

## Dépendances
Aucune. **Cette branche bloque les tâches 4, 7 (moitié cluster) et 9.**
À faire en premier.

## Étapes

1. Registry (une seule fois) :
   ```sh
   doctl registry create orbit --region fra1
   doctl registry login
   ```

2. Cluster managé :
   ```sh
   doctl kubernetes cluster create orbit \
     --region fra1 --version latest \
     --node-pool "name=pool;size=s-2vcpu-4gb;count=2"
   doctl kubernetes cluster kubeconfig save orbit
   kubectl get nodes
   ```

3. Autoriser le cluster à tirer les images du registry :
   ```sh
   doctl kubernetes cluster registry add orbit
   ```

4. Remplacer `REGISTRE` par le nom du registry dans `k8s/kustomization.yaml`.

5. Build et push. `--platform linux/amd64` est obligatoire : les nœuds DOKS sont
   en amd64, un build sur Mac ARM produit une image que le cluster refuse.
   ```sh
   docker buildx build --platform linux/amd64 \
     -t registry.digitalocean.com/<registry>/orbit-mini-golf:v1 --push .
   ```

6. Déployer :
   ```sh
   kubectl create namespace orbit-golf
   kubectl -n orbit-golf create secret generic orbit-postgres \
     --from-literal=password="$(openssl rand -base64 24 | tr -d '/+=')"
   kubectl -n orbit-golf apply -k k8s
   kubectl -n orbit-golf rollout status deployment/orbit
   ```

   Le mot de passe est filtré de `/`, `+` et `=` : `server.js` le passe à
   PostgreSQL via `PGPASSWORD`, mais la tâche 9 le réinjectera dans une URL de
   connexion où ces caractères cassent le parsing.

## Validation
```sh
kubectl -n orbit-golf get pods,pvc,statefulset,svc
kubectl -n orbit-golf get svc orbit          # EXTERNAL-IP attribuée
curl -s http://<EXTERNAL-IP>/scores          # -> []
```
Le PVC `data-orbit-db-0` doit être `Bound`. Preuve de persistance :
```sh
kubectl -n orbit-golf delete pod orbit-db-0
# attendre le redémarrage, puis les scores doivent être intacts
curl -s http://<EXTERNAL-IP>/scores
```

## Fichiers touchés
`k8s/kustomization.yaml` (le champ `newName`). Aucun conflit avec les autres
branches.

## Coût
Cluster 2 nœuds ~24 €/mois + Load Balancer ~12 €/mois + volume 10 Gio ~1 €/mois.
Supprimer après la soutenance : `doctl kubernetes cluster delete orbit` (détruit
aussi le Load Balancer, **pas** le volume ni le registry).

## Résumé du travail réalisé
- Cluster DOKS `projet-orbit-golf` (`lon1`, v1.37.2-do.1, 1 nœud) et registry DOCR `registry.digitalocean.com/orbit-golf` créés ; image `orbit-mini-golf:v1` (63,6 Mo) poussée, pull secret synchronisé automatiquement par DigitalOcean.
- Application déployée par `kubectl -n orbit-golf apply -k k8s` : pods `orbit` et `orbit-db-0` en `Running`, PVC `data-orbit-db-0` en `Bound` sur 10 Gio `do-block-storage`, exposée sur `http://157.245.28.200` où `GET /scores` répond `200`.
- Frontière managé/client vérifiée sur le terrain : `kubectl get nodes` ne montre aucun nœud `control-plane`, et le quota fournisseur a refusé le `Service type: LoadBalancer` via le webhook du cloud-controller-manager (`429`, limite de 5) — Kubernetes acceptait la déclaration, DigitalOcean l'a rejetée.
