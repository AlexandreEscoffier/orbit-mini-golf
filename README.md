# Orbit Mini Golf

Mini-golf web de 18 trous. Les trous 10 à 18 comportent des conteneurs mobiles. Le classement public retient le plus faible total par pseudo.

Pour jouer localement sans classement, ouvre dist/index.html dans ton navigateur.

Pour reconstruire et tester le serveur, exécute node build.cjs puis node test.mjs avec Node.js 24 ou supérieur. Le Worker utilise une base D1 liée sous le nom DB. Applique les migrations du dossier drizzle dans leur ordre avant le déploiement.
