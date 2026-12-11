# Tâche 6 — Document deployment procedure

## Objectif
Réécrire la section déploiement du `README.md` pour qu'elle décrive l'état
**final** du projet, et y ajouter la commande de vérification de chacun des
9 critères évalués.

## Où
**100 % local.** Rédaction uniquement. Les commandes doivent avoir été exécutées
par les autres tâches, mais cette branche ne touche à aucune infrastructure.

## Dépendances
**Dépend de toutes les autres tâches, et doit être mergée en dernier.**
Impossible de documenter une procédure avant qu'elle existe.

## Pourquoi cette tâche existe
Le `README.md` actuel documente l'état d'avant les tâches 4 et 9. Il devient
**faux** dès qu'elles sont mergées :

| Ce que dit le README aujourd'hui | Pourquoi ce sera faux |
| --- | --- |
| « Ouvrez l'adresse EXTERNAL-IP en HTTP » | la tâche 4 passe le Service `orbit` en `ClusterIP` ; l'accès devient `https://golf.<domaine>` |
| `kubectl create secret generic orbit-postgres --from-literal=...` | la tâche 9 remplace ce Secret par une synchronisation depuis Vault |
| `kubectl -n orbit-golf get service orbit` pour trouver l'URL | il n'y a plus de Load Balancer sur ce Service |

Les `TASK.md` des autres branches documentent chacun leur bout, mais ils vivent
sur leur branche et disparaissent après merge. Sans cette tâche, personne ne
consolide et le livrable que l'évaluateur lit en premier est périmé.

## Étapes

1. Supprimer les `TASK.md` restants à la racine s'il en traîne après les merges.

2. Réécrire la section « Déployer sur DigitalOcean Kubernetes » du `README.md`
   dans l'ordre réel d'exécution :
   1. registry DOCR, build `--platform linux/amd64`, push
   2. création du cluster DOKS, `kubeconfig`, `cluster registry add`
   3. ingress-nginx, enregistrement DNS A
   4. cert-manager, ClusterIssuer
   5. création du namespace, Vault + ESO (ou Secret manuel en repli)
   6. `kubectl apply -k k8s`
   7. kube-prometheus-stack, ServiceMonitor

3. Ajouter une section « Vérifier le déploiement » : **une commande par critère,
   avec la sortie attendue.** C'est la partie qui fait gagner des points, parce
   qu'elle permet à l'évaluateur de tout rejouer sans te poser de question.

   | Critère | Commande | Attendu |
   | --- | --- | --- |
   | Managed Kubernetes | `doctl kubernetes cluster list` | le cluster `orbit` |
   | Kustomize | `kubectl kustomize k8s \| grep -c '^kind:'` | nombre d'objets |
   | PV/PVC | `kubectl -n orbit-golf get pvc` | `data-orbit-db-0` en `Bound` |
   | Ingress + TLS | `kubectl -n orbit-golf get certificate` | `READY=True` |
   | NetworkPolicies | `kubectl -n orbit-golf run probe --rm -it --image=busybox -- nc -zv -w3 postgres 5432` | échec |
   | Monitoring | cible `orbit-golf/orbit` `UP` dans Prometheus | capture d'écran |
   | Scan d'image | `trivy image --severity HIGH,CRITICAL --ignore-unfixed` | 0 vulnérabilité |
   | Secrets externes | `kubectl -n orbit-golf get secret orbit-postgres -o jsonpath={.metadata.ownerReferences[0].kind}` | `ExternalSecret` |

4. Ajouter une section « Coûts et démantèlement » : cluster, Load Balancer et
   volume sont facturés à l'heure. Donner la commande de suppression et préciser
   que `doctl kubernetes cluster delete orbit` ne détruit **ni** le volume **ni**
   le registry — ils continuent d'être facturés.

5. Ajouter une section « Limites connues », honnête et courte. Au minimum :
   Vault en mode `dev` perd son contenu au redémarrage de la Droplet ;
   PostgreSQL tourne en instance unique sans réplication ni sauvegarde
   automatique. Annoncer soi-même ses limites vaut mieux que de se les faire
   trouver.

## Validation
- Un lecteur qui ne connaît pas le projet doit pouvoir repartir de zéro et
  arriver à une application en HTTPS en suivant le README, sans jamais ouvrir
  une autre source. **À tester en vrai : faire relire par le coéquipier qui n'a
  pas écrit la section.**
- Les 9 critères ont chacun une commande de vérification associée.
- Aucune commande du README ne référence un objet supprimé par les tâches 4 ou 9.

## Fichiers touchés
`README.md`. Suppression des `TASK.md` résiduels.
Aucun conflit, puisque cette branche est mergée en dernier.
