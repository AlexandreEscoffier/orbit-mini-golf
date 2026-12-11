# Orbit Mini Golf

Mini-golf de 18 trous avec obstacles mobiles et classement au plus petit nombre de coups. Node.js sert le HTML, les modules JavaScript et l’API sur le port 8080. PostgreSQL conserve le meilleur total par pseudo. Le navigateur et le serveur utilisent la même simulation dans `public/course.js`.

## Démarrer avec Docker Compose

Créez un fichier local `.env` contenant `POSTGRES_PASSWORD=un-secret-long-a-remplacer`, puis exécutez `docker compose up --build -d`. Ouvrez http://localhost:8080. Le volume nommé `scores` conserve les résultats entre les redémarrages.

## Déployer sur DigitalOcean Kubernetes

Ces commandes utilisent un cluster DOKS existant, un registre DigitalOcean intégré au cluster et un contexte kubectl pointant vers ce cluster. Remplacez REGISTRE par votre registre dans les commandes et dans `k8s/kustomization.yaml`. Utilisez un tag différent pour chaque version.

```sh
doctl registry login
docker buildx build --platform linux/amd64 -t registry.digitalocean.com/REGISTRE/orbit-mini-golf:v1 --push .
kubectl create namespace orbit-golf
kubectl -n orbit-golf create secret generic orbit-postgres --from-literal=password='REMPLACER_PAR_UN_SECRET'
kubectl -n orbit-golf apply -k k8s
kubectl -n orbit-golf rollout status deployment/orbit
kubectl -n orbit-golf get service orbit
```

Ouvrez l’adresse EXTERNAL-IP en HTTP. Ce déploiement provisionne un Load Balancer et un volume DigitalOcean de 10 Gio facturables. Le StatefulSet monte le volume dans PostgreSQL. Le serveur crée la table au démarrage et le service public attend que la sonde `/ready` confirme la connexion à la base. Pour une nouvelle version, poussez l’image, changez son tag dans Kustomize et réappliquez les manifestes.

## Développement

Avec Node.js 24 et une base PostgreSQL accessible, lancez `npm ci`, configurez `DATABASE_URL` ou les variables standard `PGHOST`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, puis lancez `npm start`. `npm test` rejoue une partie complète et vérifie le rejet des cartes invalides.

## Reprise des scores existants

Une base neuve démarre avec un classement vide. Pour reprendre les scores de l’ancien site, exportez les colonnes handle, name, total et holes de la table D1 golf18. Importez-les dans la table PostgreSQL golf18 en convertissant holes du JSON en tableau integer[]. L’identifiant est généré par PostgreSQL. Les parties enregistrées dans le navigateur dépendent du domaine utilisé.
