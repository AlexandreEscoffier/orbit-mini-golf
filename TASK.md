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
