# Usability-Testprotokolle – TokRecipe

* **Getestete Version:** `https://tokrecipe.netlify.app/` (Commit: `0742cec`)
* **Testdatum:** 16.12.2026
* **Methode:** Moderierter Usability-Test (*on-site*), Thinking Aloud & kurzes Abschlussinterview
* **Moderation:** Jan Kollbrunner
* **Stichprobe:** 2 Mitstudierende ohne Vorkenntnisse des Prototyps (`P1`, `P2`; Profil: Studierende/Privatpersonen, die Rezepte digital sammeln und nachkochen)

---

## Testprotokoll – Testperson 1 (`P1`)

* **Kürzel:** `P1` *(anonymisiert)*
* **Datum:** 16.12.2026
* **Getestete Version:** `https://tokrecipe.netlify.app/` (`0742cec`)
* **Dauer:** ca. 8–10 Minuten (inkl. Briefing und Kurz-Interview)

### Aufgabenübersicht & Beobachtungen (`P1`)

| Aufgabe | Erfolgreich gelöst? | Zeit (ca.) | Beobachtungen (Thinking Aloud, Umwege, Hürden) |
| :--- | :--- | :--- | :--- |
| **1. Rezept finden** | Ja | ~1 Min. | Fand sich auf der Startseite zurecht und öffnete ein Rezept problemlos. |
| **2. Neues Rezept + TikTok** | Ja | ~4 Min. | Probleme / hoher Aufwand beim manuellen Kopieren der Rezeptdaten aus TikTok. |
| **3. Bewerten & Bearbeiten** | Ja | ~30 Sek. | Schnell und ohne Rückfragen gelöst. |
| **4. Account anlegen & Rezept speichern** | Nein (im ersten Ablauf) | ~2 Min. | Drückte zuerst auf «Speichern», worauf sich das Registrierungsfenster öffnete. Nach der Account-Erstellung wurde das Rezept **nicht automatisch** gespeichert; ein erneuter Klick auf «Speichern» war erforderlich. |

### Feedback Grid (`P1`)

| **+ Was hat gut funktioniert? Was hat gefallen?** | **− Was hat nicht/schlecht funktioniert? Was hat gestört?** |
| :--- | :--- |
| • Schlichtes Design | • Beschreibung der Kategorien befindet sich am falschen Ort<br>• Rezeptdaten müssen manuell eingetragen werden |
| **! Was hat gefehlt? Neue Ideen?** | **? Was war unklar? Offene Fragen?** |
| • KI-Anbindung, um Rezeptdaten automatisch aus TikTok auszulesen | • Warum wird das Rezept nach dem Öffnen des Registrierungsfensters und dem Erstellen des Accounts nicht direkt gespeichert? |

---

## Testprotokoll – Testperson 2 (`P2`)

* **Kürzel:** `P2` *(anonymisiert)*
* **Datum:** 16.12.2026
* **Getestete Version:** `https://tokrecipe.netlify.app/` (`0742cec`)
* **Dauer:** ca. 8–10 Minuten (inkl. Briefing und Kurz-Interview)

### Aufgabenübersicht & Beobachtungen (`P2`)

| Aufgabe | Erfolgreich gelöst? | Zeit (ca.) | Beobachtungen (Thinking Aloud, Umwege, Hürden) |
| :--- | :--- | :--- | :--- |
| **1. Rezept finden** | Ja | ~1 Min. | Fand sich auf der Startseite zurecht und öffnete ein Rezept problemlos. |
| **2. Neues Rezept + TikTok** | Ja | ~4 Min. | Manuelles Übertragen der Rezeptdaten aus TikTok nahm am meisten Zeit in Anspruch. |
| **3. Bewerten & Bearbeiten** | Ja | ~30 Sek. | Intuitiv und schnell erledigt. |
| **4. Account anlegen & Rezept speichern** | Ja | ~2 Min. | Erstellte **zuerst** den Account und klickte anschliessend auf «Speichern» – der Vorgang funktionierte fehlerfrei. |

### Feedback Grid (`P2`)

| **+ Was hat gut funktioniert? Was hat gefallen?** | **− Was hat nicht/schlecht funktioniert? Was hat gestört?** |
| :--- | :--- |
| • Design und allgemeine Usability | • Rezeptdaten müssen manuell eingetragen werden |
| **! Was hat gefehlt? Neue Ideen?** | **? Was war unklar? Offene Fragen?** |
| • Halbe Sterne bei der Bewertung (feinere Abstufung) | • Keine wesentlichen Unklarheiten beim gewählten Ablauf (erst Account, dann speichern) |

---

## Vergleich & abgeleitete Issues

* **Auffälligkeit bei Aufgabe 4:** `P1` und `P2` wählten unterschiedliche Reihenfolgen (erst speichern vs. erst registrieren). Nur der Ablauf von `P2` funktionierte fehlerfrei, bei `P1` ging der Speichervorgang durch das Registrierungsfenster verloren.
* **Issue-Übersicht:**

| ID | Problem / Beobachtung | Schweregrad (0–4) | Priorität / Status |
| :--- | :--- | :--- | :--- |
| **#1** | Rezept wurde nach Klick auf «Speichern» und anschliessender Registrierung nicht automatisch gespeichert | **3** (Grosses Problem) | Hohe Priorität – *behoben und nachgetestet: nach erfolgreicher Anmeldung/Registrierung wird es automatisch gespeichert* |
| **#2** | Erstellen von Rezepten mit KI vereinfachen (automatisches Auslesen aus TikTok) | **1** (Kosmetisch / Komfort) | Tiefe Priorität – *wird nicht umgesetzt; KI-Anbindung wird nicht weiterverfolgt* |
| **#3** | Durchschnittswerte auch mit halben Sternen anzeigen; Einzelbewertungen bleiben auf ganze Sterne beschränkt | **1** (Kosmetisch) | Tiefe Priorität – *behoben: Anzeige rundet auf den nächsten halben Stern auf* |
| **#4** | Beschreibung der Kategorien befindet sich laut `P1` am falschen Ort | **1** (Kosmetisch) | Tiefe Priorität – *wird nicht umgesetzt; keine Anpassung für diesen Prototyp vorgesehen* |