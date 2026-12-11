# Tâche 6 — Gestion externe des secrets

## Objectif
Supprimer le `kubectl create secret --from-literal` manuel. Le mot de passe
PostgreSQL vit dans un Vault **hors du cluster** ; External Secrets Operator le
synchronise dans le namespace.

## Où
**DigitalOcean obligatoire.** Vault tourne sur la Droplet déjà en service, ESO
dans le cluster DOKS. C'est précisément le fait que le coffre soit hors cluster
qui rend le critère « externe » vrai : un Vault déployé dans le même cluster se
fait contester en soutenance.

## Dépendances
**Dépend de la tâche 1.** Aucun lien avec 2, 3, 4, 5.
À merger en dernier : cette branche remplace le Secret créé par la tâche 1, donc
tout doit déjà tourner avant qu'on y touche.

## Étapes

### A. Vault sur la Droplet
```sh
docker run -d --name vault --restart unless-stopped -p 8200:8200 \
  --cap-add IPC_LOCK -e VAULT_DEV_ROOT_TOKEN_ID=<token-choisi> hashicorp/vault

export VAULT_ADDR=http://127.0.0.1:8200
export VAULT_TOKEN=<token-choisi>
vault secrets enable -path=secret kv-v2
vault kv put secret/orbit/db password=<mot-de-passe-fort>
vault kv get secret/orbit/db
```
Le mode `dev` garde tout en mémoire : un redémarrage de la Droplet vide le
coffre. Acceptable pour une démo, **à dire explicitement** en soutenance. Pour
faire propre : monter un volume et faire un `vault operator init` puis `unseal`.

### B. Exposer Vault aux seuls nœuds DOKS
```sh
doctl kubernetes cluster get orbit --format VPCUUID
doctl compute firewall create --name vault-doks \
  --inbound-rules "protocol:tcp,ports:8200,address:<CIDR_DES_NOEUDS>"
```
Ne jamais ouvrir 8200 sur `0.0.0.0/0` : le token `dev` donne les pleins droits
sur le coffre.

### C. ESO dans le cluster
```sh
helm repo add external-secrets https://charts.external-secrets.io
helm repo update
helm install external-secrets external-secrets/external-secrets \
  -n external-secrets --create-namespace
```

### D. Manifestes
Créer `k8s/externalsecret.yaml` avec deux objets (groupe
`external-secrets.io/v1`) :

1. `SecretStore` nommé `vault-droplet` — provider `vault`, `server:
   http://<IP_DROPLET>:8200`, `path: secret`, `version: v2`, authentification
   `tokenSecretRef` pointant sur un secret `vault-token` clé `token`.
2. `ExternalSecret` nommé `orbit-postgres` — `refreshInterval: 1h`,
   `secretStoreRef: vault-droplet`, `target.name: orbit-postgres` avec
   `creationPolicy: Owner`, et `data` mappant `secretKey: password` vers
   `remoteRef.key: orbit/db` + `property: password`.

Le `target.name` doit valoir exactement `orbit-postgres` : c'est le nom que
`k8s/golf.yaml` référence déjà dans ses deux `secretKeyRef`. Aucune modification
de `golf.yaml` n'est nécessaire.

### E. Bascule
```sh
kubectl -n orbit-golf create secret generic vault-token --from-literal=token=<token>
kubectl -n orbit-golf delete secret orbit-postgres
kubectl -n orbit-golf apply -f k8s/externalsecret.yaml
kubectl -n orbit-golf get externalsecret orbit-postgres
```
Attendu : `STATUS = SecretSynced`.

Le mot de passe stocké dans Vault doit être **celui que PostgreSQL connaît
déjà**, sinon il faut supprimer le PVC et laisser la base se réinitialiser :
`POSTGRES_PASSWORD` n'est lu qu'au premier démarrage, un volume existant garde
l'ancien mot de passe et l'application tombe en boucle sur une erreur
d'authentification. C'est le piège principal de cette tâche.

Puis redémarrer :
```sh
kubectl -n orbit-golf rollout restart deploy/orbit statefulset/orbit-db
```

## Validation
```sh
kubectl -n orbit-golf get externalsecret
kubectl -n orbit-golf get secret orbit-postgres \
  -o jsonpath={.metadata.ownerReferences[0].kind}
curl -s https://golf.<domaine>/scores
```
Le `jsonpath` doit renvoyer `ExternalSecret` : c'est la preuve que le Secret
n'est plus créé à la main.

Démonstration de bout en bout : changer la valeur dans Vault, forcer la
resynchronisation avec une annotation `force-sync`, et montrer le Secret
Kubernetes mis à jour sans intervention manuelle.

## Fichiers touchés
`k8s/externalsecret.yaml` (nouveau), `README.md`.
Pas de conflit, mais **à merger en dernier**.
