# Tâche 4 — Ingress + TLS

## Objectif
Remplacer l'exposition actuelle (`Service type: LoadBalancer` en HTTP brut) par
un Ingress nginx avec un certificat Let's Encrypt renouvelé automatiquement.

## Où
**DigitalOcean obligatoire.** Let's Encrypt valide le challenge HTTP-01 en
appelant `http://<domaine>/.well-known/acme-challenge/...` depuis Internet :
impossible à tester sur un cluster local. Les manifestes s'écrivent en local,
mais la validation exige l'IP publique et un DNS résolvable.

## Dépendances
**Dépend de la tâche 1** (il faut le cluster). À merger avant la tâche 5, qui
autorise le trafic venant du namespace `ingress-nginx`.

## Prérequis
Un nom de domaine. Sans domaine, le TLS est impossible — Let's Encrypt n'émet
pas de certificat pour une IP. Si l'équipe n'en a pas : en acheter un (~10 €/an)
ou utiliser un sous-domaine d'un domaine existant.

## Étapes

1. Ingress controller :
   ```sh
   helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
   helm repo update
   helm install ingress-nginx ingress-nginx/ingress-nginx \
     -n ingress-nginx --create-namespace \
     --set controller.service.type=LoadBalancer
   kubectl -n ingress-nginx get svc -w        # noter l'EXTERNAL-IP
   ```

2. DNS — enregistrement A `golf.<domaine>` vers cette IP :
   ```sh
   doctl compute domain records create <domaine> \
     --record-type A --record-name golf --record-data <EXTERNAL-IP>
   dig +short golf.<domaine>                  # doit renvoyer l'IP
   ```
   Attendre que `dig` réponde avant l'étape 4, sinon le certificat échoue.

3. cert-manager :
   ```sh
   helm repo add jetstack https://charts.jetstack.io && helm repo update
   helm install cert-manager jetstack/cert-manager \
     -n cert-manager --create-namespace --set crds.enabled=true
   ```

4. Créer `k8s/clusterissuer.yaml` (objet cluster-scoped, hors namespace, donc
   **hors du kustomize** — à appliquer séparément) : `kind: ClusterIssuer`,
   `name: letsencrypt-prod`, serveur ACME
   `https://acme-v02.api.letsencrypt.org/directory`, un email valide,
   `privateKeySecretRef.name: letsencrypt-prod-account`, solver `http01` avec
   `ingress.ingressClassName: nginx`.

   Tester d'abord avec le serveur de staging
   (`https://acme-staging-v02.api.letsencrypt.org/directory`) : la production
   est limitée à 5 échecs par heure et par domaine.

5. Créer `k8s/ingress.yaml` : `ingressClassName: nginx`, annotation
   `cert-manager.io/cluster-issuer: letsencrypt-prod`, bloc `tls` avec
   `hosts: [golf.<domaine>]` et `secretName: orbit-tls`, règle `host` identique
   pointant sur le service `orbit` port 80.

6. Dans `k8s/golf.yaml`, passer le Service `orbit` de `type: LoadBalancer` à
   `type: ClusterIP` — sinon on paye deux Load Balancers et l'app reste
   joignable en HTTP sans chiffrement.

7. Ajouter `ingress.yaml` à `resources` dans `k8s/kustomization.yaml`, puis :
   ```sh
   kubectl apply -f k8s/clusterissuer.yaml
   kubectl -n orbit-golf apply -k k8s
   ```

## Validation
```sh
kubectl -n orbit-golf get certificate      # READY=True
kubectl -n orbit-golf describe certificate orbit-tls
curl -I https://golf.<domaine>/            # 200, certificat valide
curl -I http://golf.<domaine>/             # 308 vers HTTPS
```
`READY=False` pendant plusieurs minutes : lire les events avec
`kubectl -n orbit-golf describe challenge`.

## Fichiers touchés
`k8s/ingress.yaml` (nouveau), `k8s/clusterissuer.yaml` (nouveau),
`k8s/golf.yaml` (type du Service), `k8s/kustomization.yaml` (liste `resources`).

**Conflit attendu** avec la tâche 5 sur `k8s/kustomization.yaml` : les deux
ajoutent une ligne à `resources`. Merger cette branche en premier, puis rebaser
la tâche 5.
