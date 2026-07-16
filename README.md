# 💳 PayConnect - Mobile Money Transfer Application

PayConnect est une application web moderne de transfert d'argent entre opérateurs mobiles. Elle permet aux utilisateurs de transférer rapidement et en toute sécurité de l'argent entre différents opérateurs mobiles (MTN, Airtel, Orange, Vodafone).

## 🌟 Caractéristiques

### Authentification & Comptes
- ✅ Connexion et création de compte sécurisées
- ✅ Stockage local des données (localStorage)
- ✅ Gestion des sessions utilisateur

### Portefeuille
- 💰 Affichage du solde total
- 📱 Visualisation des soldes par opérateur
- 🔄 Recharge du portefeuille
- 💸 Retrait de fonds

### Transferts d'Argent
- 🔁 Transfert entre opérateurs mobiles
- 👥 Support de bénéficiaires multiples
- 📊 Calcul automatique des frais (2%)
- 📝 Historique complet des transactions
- 🔍 Filtrage par date et opérateur

### Gestion des Bénéficiaires
- ➕ Ajout/suppression de bénéficiaires
- 📞 Sauvegarde des numéros fréquents
- ⚡ Transferts rapides aux bénéficiaires enregistrés

### Paramètres & Sécurité
- 🔐 Changement de mot de passe
- 🔑 Authentification à deux facteurs (2FA)
- 👤 Gestion du profil utilisateur

## 📋 Opérateurs Supportés

- 🟡 **MTN** - MTN Mobile Money
- 🔴 **Airtel** - Airtel Money
- 🔴 **Orange** - Orange Money
- 🟣 **Vodafone** - Vodafone Cash

## 💻 Technologies Utilisées

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Stockage**: LocalStorage (données côté client)
- **Design**: Responsive, Mobile-First
- **Architecture**: SPA (Single Page Application)

## 🚀 Installation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Pas de dépendances externes requises

### Étapes

1. Clonez le dépôt:
```bash
git clone https://github.com/doogh7/PayConnect.git
cd PayConnect
```

2. Ouvrez `index.html` dans votre navigateur:
```bash
open index.html
# ou
chrome index.html
```

3. Ou utilisez un serveur local:
```bash
python -m http.server 8000
# puis allez à http://localhost:8000
```

## 📖 Guide d'Utilisation

### 1. Créer un Compte
1. Cliquez sur "S'inscrire"
2. Remplissez vos informations:
   - Nom complet
   - Email
   - Numéro de téléphone
   - Mot de passe (min. 6 caractères)
3. Cliquez sur "S'inscrire"

### 2. Effectuer un Transfert
1. Allez à l'onglet "Envoyer"
2. Remplissez le formulaire:
   - Opérateur source
   - Opérateur destination
   - Numéro du bénéficiaire
   - Nom du bénéficiaire
   - Montant
3. Consultez les frais (2%)
4. Cliquez sur "Confirmer le Transfert"

### 3. Gérer les Bénéficiaires
1. Allez à l'onglet "Bénéficiaires"
2. Cliquez sur "Ajouter un Bénéficiaire"
3. Entrez les détails du bénéficiaire
4. Utilisez le bouton "Envoyer" pour transférer rapidement

## 📊 Structure du Projet

```
PayConnect/
├── index.html          # Structure HTML principale
├── styles.css          # Styles et design responsif
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🔐 Sécurité

**Note**: Ceci est une application de démonstration. Pour la production:

- ✅ Implémentez HTTPS obligatoire
- ✅ Utilisez une authentification JWT
- ✅ Chiffrez les données sensibles
- ✅ Validez les entrées côté serveur
- ✅ Implémentez des limites de taux (rate limiting)
- ✅ Utilisez une base de données sécurisée

## 💰 Frais de Transfert

- **Frais standard**: 2% du montant transféré
- **Montant minimum**: Variable selon l'opérateur
- **Montant maximum**: Variable selon l'opérateur

## 🎨 Design Responsif

- 📱 Mobile (< 480px)
- 📱 Tablet (480px - 768px)
- 💻 Desktop (> 768px)

## 🐛 Dépannage

### Les données disparaissent après actualisation
- Vérifiez que localStorage est activé dans votre navigateur
- Vérifiez la console du navigateur pour les erreurs

### Les transferts ne fonctionnent pas
- Assurez-vous que vous avez un solde suffisant
- Vérifiez que tous les champs sont remplis

## 🔄 Fonctionnalités Futures

- [ ] Intégration avec des API réelles d'opérateurs
- [ ] Système de notification en temps réel
- [ ] Support multi-devise amélioré
- [ ] QR code pour transferts rapides
- [ ] Biométrie (empreinte digitale, reconnaissance faciale)
- [ ] Rapports et statistiques détaillés
- [ ] Support de plusieurs langues
- [ ] Mode hors ligne

## 🤝 Contribution

Les contributions sont bienvenues! Pour contribuer:

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**doogh7** - Développeur

## 📧 Contact

Pour toute question ou suggestion, veuillez ouvrir une issue sur GitHub.

## 🙏 Remerciements

- Inspiré par les applications fintech modernes
- Conçu avec des pratiques UX/UI best-practices
- Optimisé pour l'expérience utilisateur

---

**Fait avec ❤️ par doogh7**