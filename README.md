# ITSM AI SLA Suite - Version finale améliorée

Projet PFE de gestion des incidents ITSM avec suivi SLA, rôles séparés et assistant IA de traitement des incidents.

## Fonctionnalités principales

- Authentification par rôle : Admin, Helpdesk, Client, Technicien.
- Création et affectation des incidents aux équipes DBA, DevOps, Network et Security.
- Consultation des incidents par client et par équipe technique.
- Modification de statut : ouvert, affecté, en charge, résolu, clôturé, refusé, force close.
- Suivi SLA automatique avec détection des tickets hors délai.
- Assistant IA capable de traiter un incident et de proposer : diagnostic, cause probable, solution proposée, équipe recommandée et priorité recommandée.
- Bouton **Traiter avec IA** dans les interfaces Helpdesk/Admin et Technicien.
- Bouton **Supprimer** disponible uniquement pour l’administrateur.

## Comptes de test

- Admin : admin@itsm.local / Admin123!
- Helpdesk : helpdesk@itsm.local / Helpdesk123!
- Client : client@itsm.local / Client123!
- DBA : dba@itsm.local / Team123!
- DevOps : devops@itsm.local / Team123!
- Network : network@itsm.local / Team123!
- Security : security@itsm.local / Team123!

## Lancement backend

```bash
cd backend
mvn spring-boot:run
```

Backend : http://localhost:8080

## Lancement frontend

```bash
cd frontend
npm install
npx ng serve --port 4200
```

Frontend : http://localhost:4200

## Base de données

MongoDB local : mongodb://localhost:27017/itsm_ai_sla_db

Les utilisateurs et tickets de test sont créés automatiquement au premier lancement si la base est vide.
