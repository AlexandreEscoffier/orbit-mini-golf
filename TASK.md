# Tâche 3 — NetworkPolicies

## Objectif
Passer le namespace en interdiction par défaut, puis n'ouvrir que les flux
nécessaires. Aujourd'hui n'importe quel pod du cluster peut joindre
`postgres:5432`.

## Où
**Mixte.** Les manifestes s'écrivent et se relisent en local
(`kubectl kustomize k8s` valide la syntaxe sans cluster), mais la vérification
exige un CNI qui applique réellement les policies. DOKS utilise Cilium, donc
c'est appliqué. Attention : `kind` et Docker Desktop ignorent silencieusement
les NetworkPolicies avec leur CNI par défaut — un test local y serait un faux
positif.

## Dépendances
**Dépend de la tâche 1** pour la vérification. **À faire après la tâche 2** : la
règle qui autorise l'ingress controller référence le namespace
`ingress-nginx`, qui n'existe pas avant.

## Étapes

Créer `k8s/networkpolicy.yaml` avec 5 objets :

1. `default-deny` — `podSelector: {}`, `policyTypes: [Ingress, Egress]`, aucune
   règle. Tout est coupé, y compris le DNS : les 4 suivants rouvrent le strict
   nécessaire.

2. `allow-dns` — `podSelector: {}`, Egress vers le namespace `kube-system` sur
   le port 53 en UDP **et** TCP. Sans cette règle, `orbit` ne peut plus résoudre
   `postgres` et le pod ne démarre jamais.

3. `allow-ingress-to-app` — `podSelector: {app: orbit}`, Ingress depuis
   `namespaceSelector: {kubernetes.io/metadata.name: ingress-nginx}` sur le port
   8080.

4. `allow-app-to-db` — `podSelector: {app: orbit-db}`, Ingress depuis
   `podSelector: {app: orbit}` sur le port 5432. C'est la règle qui porte la
   démonstration.

5. `allow-app-egress-to-db` — `podSelector: {app: orbit}`, Egress vers
   `podSelector: {app: orbit-db}` sur le port 5432. Nécessaire car `default-deny`
   coupe aussi les sorties.

Puis ajouter le fichier à `resources` dans `k8s/kustomization.yaml` et
appliquer :
```sh
kubectl -n orbit-golf apply -k k8s
kubectl -n orbit-golf get netpol
```

## Validation

Le test qui compte — un pod tiers ne doit **pas** joindre la base :
```sh
kubectl -n orbit-golf run probe --rm -it --restart=Never --image=busybox -- \
  sh -c 'nc -zv -w3 postgres 5432'
# attendu : timeout / échec
```
L'application doit continuer à fonctionner :
```sh
curl -s https://golf.<domaine>/scores        # répond toujours
kubectl -n orbit-golf get pods               # tout Running/Ready
```

## Piège connu
Si les pods passent en `NotReady` juste après `default-deny`, les sondes du
kubelet sont bloquées. Ajouter une règle Ingress avec un `ipBlock` autorisant le
CIDR des nœuds (`kubectl get nodes -o wide`). Le noter dans le README si ça
arrive, c'est la question classique en soutenance.

## Fichiers touchés
`k8s/networkpolicy.yaml` (nouveau), `k8s/kustomization.yaml` (liste `resources`).

**Conflit attendu** avec la tâche 2 sur `k8s/kustomization.yaml`. Rebaser sur la
tâche 2 avant de merger.
