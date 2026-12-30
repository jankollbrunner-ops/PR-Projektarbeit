# Projektdokumentation – TokRecipe

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | TokRecipe - TikTok-Rezept-Manager |
| Verfasser/in | Jan Kollbrunner, BISVZB |
| GitHub-Repository | [jankollbrunner-ops/PR-Projektarbeit](https://github.com/jankollbrunner-ops/PR-Projektarbeit) |
| Aktuelle App | [TokRecipe auf Netlify](https://tokrecipe.netlify.app/) |
| Getestete Version | [TokRecipe auf Netlify](https://tokrecipe.netlify.app/) (Git-Commit: `0742cec`, Testdatum: 16.12.2026) |
| Testzugänge | Registrierung mit eigenen Testdaten möglich. Das Admin-Passwort zum Testen der Löschfunktion wird separat über Moodle bereitgestellt. |
| Ursprüngliches Mockup | [Rezept-Manager in Figma](https://www.figma.com/proto/8hAzFUaj6PIxLZ8Yh4tYLs/Rezept-Manager?node-id=0-1&t=3nkpRtnEPffGPvk9-1) |
| Überarbeitetes Mockup (Figma Make, KI) | [TokRecipe Recipe Manager](https://www.figma.com/make/Bx2pNObWdH60wCJHXJLxu2/TokRecipe-Recipe-Manager?fullscreen=1&t=nlKcPK5rSBOiUjvu-1) |
| Weitere Artefakte | [PO Skizze.jpg](./docs/vorbereitungsaufgaben/PO%20Skizze.jpg), [PO crazy8.jpg](./docs/vorbereitungsaufgaben/PO%20crazy8.jpg), [Übung 9 Personas und User Journey.pdf](./docs/vorbereitungsaufgaben/%C3%9Cbung%209%20Personas%20und%20User%20Journey.pdf) |

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen](#4-erweiterungen)
5. [Projektorganisation](#5-projektorganisation)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang](#7-anhang)

## 1. Ausgangslage
- **Problem:** Gespeicherte TikTok-Kochvideos sind in App-Listen schwer wiederzufinden, beim Kochen oft zu schnell geschnitten und enthalten nicht immer klare Zutatenlisten oder Mengenangaben.
- **Ziele:** TikTok-Rezepte zentral speichern, nach Kategorien und Suchbegriffen wiederfinden und als strukturierte Schritt-für-Schritt-Anleitung nachkochen.
- **Primäre Zielgruppe:** Social-Media-affine Personen und Hobbyköche.


## 2. Lösungsidee
- **Kernfunktionalität:** Rezepte mit Zutaten, optionaler Zubereitung und TikTok-Link erfassen, auf dem Dashboard kategorisiert suchen, Details ansehen, bearbeiten und löschen. Nach dem Kochen können weitere Bewertungen abgegeben werden; angezeigt wird der Durchschnitt aller Bewertungen. Benutzer können sich mit einem eindeutigen Benutzernamen und Passwort anmelden, Rezepte speichern und auf einer persönlichen Seite als bereits gekocht markieren.
- **Annahmen:** Eine strukturierte, schnell durchsuchbare Rezeptsammlung erleichtert das Wiederfinden und Nachkochen gespeicherter Kurzvideos.
- **Abgrenzung:** Einbindung anderer Videoplattformen, eigene Videos/Bilder sowie automatisches Auslesen von Rezepten und Zutaten aus TikTok-Videobeschreibungen.

## 3. Vorgehen & Artefakte

### 3.1 Understand & Define
- **Zielgruppenverständnis:** Die drei Proto-Personas konkretisieren unterschiedliche Nutzungssituationen: Lisa, die spontane Studentin, sucht abends schnelle Kochinspiration in ihrer WG; Kevin, der strukturierte Meal-Prepper, möchte Rezepte und Einkäufe planen; Sarah, die experimentierfreudige WG-Köchin, kocht für mehrere Personen und möchte eigene Anpassungen festhalten. Personas und User Journey sind in [Übung 9 Personas und User Journey.pdf](./docs/vorbereitungsaufgaben/%C3%9Cbung%209%20Personas%20und%20User%20Journey.pdf) dokumentiert.
- **Wesentliche Erkenntnisse:** Gespeicherte Videos sind in App-Listen schwer wiederzufinden, zum parallelen Kochen oft zu schnell und enthalten nicht immer genaue Zutaten oder Mengen. Die How-Might-We-Fragen fokussieren darauf, Video-Rezepte dauerhaft und strukturiert zu speichern und den Kochprozess mit ihnen stressfreier zu gestalten. Gewünscht sind ausserdem gut lesbare Mengen und Schritte, die beim Kochen ohne ständiges Pausieren nutzbar sind.

### 3.2 Sketch
- **Variantenüberblick:** In der Crazy 8 wurden mehrere Varianten für Dashboard, Rezeptübersicht und Detailansicht skizziert. Die Varianten sind in [PO crazy8.jpg](./docs/vorbereitungsaufgaben/PO%20crazy8.jpg) festgehalten.
- **Wesentliche Unterschiede:**
  - Die Rezeptübersicht war entweder als kompakte Liste oder mit stärker hervorgehobenen Rezeptkarten gedacht.
  - Kategorien erschienen je nach Entwurf als horizontale Filterleiste oder als getrennte Kategorien-Sektionen.
  - In der Detailansicht stand das Video teils prominent im oberen Bereich, teils neben Zutaten und Anleitung.
  - Die Varianten unterschieden sich zudem zwischen einer dichten Desktop-Ansicht und grösseren, mobil leichter bedienbaren Flächen.
- **Skizze:** Die anschliessende [PO Skizze.jpg](./docs/vorbereitungsaufgaben/PO%20Skizze.jpg) zeigt Wireframes für das kategorisierte Dashboard mit Rezeptkarten, die Rezept-Erfassung sowie Rezeptlisten und -details. Die Erfassung umfasst Name, Zutaten, Rezepttext und Link; die Detailansicht kombiniert Video, Zutaten und Kochanleitung.

### 3.3 Decide
- **Auswahlkriterien:**
  - **Schnelles Wiederfinden:** Kategorien und Suche sollen Rezepte schneller auffindbar machen als eine ungegliederte Liste.
  - **Lesbarkeit beim Kochen:** Zutaten und Anleitung müssen auf dem Smartphone übersichtlich und gut bedienbar sein.
  - **Geringer Erfassungsaufwand:** Wenige Pflichtangaben sollen das Speichern neuer Rezepte vereinfachen.
  - **Umsetzbarkeit:** Die Gestaltung muss im verfügbaren Zeitrahmen als funktionsfähiger Prototyp realisierbar sein.
- **Gewählte Variante & Begründung:** Das ursprüngliche Figma-Mockup wurde mit Figma Make KI-unterstützt überarbeitet. Die gewählte Variante verbindet Navigation und Suche mit kategorisierten Rezeptkarten und einem Zufallsrezept. Das unterstützt das schnelle Wiederfinden; eine klar gegliederte Detailansicht und gut lesbare Rezeptangaben helfen beim Kochen auf dem Smartphone. Wenige Pflichtfelder reduzieren den Erfassungsaufwand. Die klar abgegrenzten Ansichten und bestehenden SvelteKit-Formular-Workflows liessen sich im verfügbaren Zeitrahmen umsetzen. Die überarbeitete Variante erfüllte diese Kriterien am besten und diente als Referenz für den Prototyp.
- **End-to-End-Ablauf:** Die User Journey Map beschreibt vier Phasen: TikTok-Rezept entdecken, Link und Rezeptangaben speichern, Rezepte in der Übersicht auswählen und beim Kochen die Detailansicht mit Video nutzen. Als Risiken sind unter anderem verlorene oder nicht auflösbare Links, eine unübersichtliche Sammlung und ein nicht verfügbares Video festgehalten.
- **Mockups:** Links zu beiden Versionen siehe [Projektübersicht](#projektübersicht--zugänge). Personas und User Journey Map sind in [Übung 9 Personas und User Journey.pdf](./docs/vorbereitungsaufgaben/%C3%9Cbung%209%20Personas%20und%20User%20Journey.pdf) dokumentiert.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:** Die gemeinsame Navigation enthält Home, Rezept hinzufügen, eine Rezeptsuche, eine Anmeldung über das Benutzersymbol sowie den Link «Meine gespeicherten Rezepte». Das Dashboard zeigt kategorisierte Rezeptkarten und ein Zufallsrezept; Erfassungsformular und Detailseite unterstützen das Speichern, Bearbeiten und Löschen. Angemeldete Benutzer verwalten ihre persönliche Liste auf einer eigenen Seite und können dort Rezepte als «Bereits gekocht» markieren.
- **User Interface Design:** Helles, warmes Dashboard mit korallroten Aktionen, salbeigrüner Hero-Fläche und TikTok-Player-Vorschauen in den Rezeptkarten. Die Detailseite bindet den Player ebenfalls ein und bietet einen externen TikTok-Link als Ausweichmöglichkeit. Besonderes Augenmerk lag auf der mobilen Rezeptdetailansicht: Zutaten, Zubereitung, Bewertungen und Video sollen auf einem Handy übersichtlich angeordnet und gut bedienbar sein. Das Login-/Registrierungsfenster öffnet sich beim Benutzersymbol, beim Zugriff auf die persönliche Liste und beim Speichern eines Rezepts; angemeldete Benutzer sehen dort nur ihren Benutzernamen und den Abmeldebutton.
- **Designentscheidungen:** Klare Typografie und sichtbare Aktionen unterstützen die spontane Nutzung. Zutaten, optionale schriftliche Kochschritte und optionale Portionenzahl sind getrennt und schnell erfassbar; wenn eine schriftliche Anleitung fehlt, hilft das eingebettete Video beim Nachkochen. Bewertungen können nach jedem erneuten Kochen ergänzt werden; Karten und Detailansicht zeigen den Durchschnitt sowie die Anzahl der Bewertungen. Anmeldung und Registrierung erfordern ein Passwort mit mindestens sechs Zeichen.
- **Screenshots des Prototyps:** Die Screenshots zeigen die wichtigsten Ansichten.

  **Dashboard** – Navigation, Kategorien, Rezeptkarten mit TikTok-Vorschauen und Zufallsrezept-Schaltfläche:
  ![TokRecipe-Dashboard mit Rezeptkategorien, Video-Vorschauen und Zufallsrezept](./docs/screenshots/dashboard.jpeg)

  **Rezept hinzufügen** – Erfassungsformular mit Pflichtfeldern und optionalen Angaben:
  ![Formular zum Hinzufügen eines Rezepts](./docs/screenshots/recipe-form.jpeg)

  **Rezeptdetail** – Zutaten, Zubereitung, Bewertung, gespeicherter Zustand und Originalvideo:
  ![Rezeptdetail mit Bewertung, Zutaten, Anleitung und TikTok-Player](./docs/screenshots/recipe-detail.jpeg)

  **Rezept bearbeiten** – Geöffnetes Bearbeitungsformular auf der Detailseite:
  ![Geöffnetes Bearbeitungsformular](./docs/screenshots/recipe-edit.jpeg)

  **Smartphoneansichten** – Für kleinere Displays angepasste Übersichten und Formulare:
  ![TokRecipe-Dashboard auf einem Smartphone](./docs/screenshots/dashboard-phone.jpeg)

  ![Rezeptformular auf einem Smartphone](./docs/screenshots/recipe-form-phone.jpeg)

  ![Rezeptdetail auf einem Smartphone](./docs/screenshots/recipe-detail-phone.jpeg)

  ![Gespeicherte Rezepte auf einem Smartphone](./docs/screenshots/saved-recipe-phone.jpeg)

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack (lokal installierte Versionen, Stand 26.11.2026):** SvelteKit 3.4.0, Svelte 5.58.0, Vite 8.3.8, `@sveltejs/adapter-netlify` 7.0.1, `@sveltejs/vite-plugin-svelte` 7.3.1, MongoDB Node.js Driver 6.22.0, Node.js 24.21.0 und npm 11.19.0. Für die automatisierten Unit-Tests wird Vitest verwendet (siehe Kapitel 4.2.3). Die Versionen der JavaScript-Pakete stammen aus der installierten Projektumgebung; Node.js und npm sind die auf dem Entwicklungsrechner verwendeten Versionen.
- **Tooling:** Visual Studio Code, Git 2.56.0.windows.4, MongoDB Compass und MongoDB Atlas. KI-Unterstützung ist in Kap. 6 dokumentiert.
- **Vorgehen bei der Implementierung:** Dashboard-Oberfläche, Formular- und Detail-Workflows sowie die serverseitige MongoDB-Anbindung wurden iterativ umgesetzt. Die MongoDB-Atlas-Verbindung wurde eingerichtet und manuell getestet. Das Löschen eines Rezepts erfordert ein serverseitig geprüftes Admin-Passwort aus `ADMIN_DELETE_PASSWORD`. TikTok-Videos werden über den offiziellen Embed Player eingebunden; für noch nicht auflösbare Kurzlinks wird die Video-ID über TikToks oEmbed-Schnittstelle ermittelt.
- **Struktur & Komponenten:** Die Anwendung und ihre Dateien liegen direkt im Repository-Stammverzeichnis. `src/routes/+page.svelte` und `+page.server.js` zeigen und suchen Rezepte. `/recipes/new` erfasst ein Rezept; `/recipes/[id]` zeigt, bearbeitet und löscht es. `src/lib/server/mongodb.js` kapselt den Datenbankzugriff; `recipe-form.js` validiert Formulareingaben. Das gemeinsame Layout und die Routenseiten sind Svelte-Komponenten.
- **Daten & Schnittstellen:** Rezepte werden serverseitig in der MongoDB-Datenbank `tokrecipe`, Collection `recipes`, gespeichert und von dort geladen. Einzelbewertungen werden als Liste gespeichert; der angezeigte Bewertungswert ist ihr Durchschnitt. Benutzer werden über eindeutige Benutzernamen in der Collection `users` verwaltet; Passwörter werden mit Salt und scrypt-Hash gespeichert. Sitzungen werden in `sessions` gespeichert und persönliche Rezeptzuordnungen sowie deren Kochstatus in `savedRecipes`. Die Verbindungsdaten liegen lokal in `.env` und werden nicht versioniert. Die Datenbank und Collections entstehen mit den ersten gespeicherten Daten.
- **Deployment:** Die App ist auf Netlify veröffentlicht; der Usability-Test wurde am 16.12.2026 mit dem Deploy auf [tokrecipe.netlify.app](https://tokrecipe.netlify.app/) zum Git-Commit `0742cec` durchgeführt. Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Der Prototyp trennt den verbindlichen Rezeptmanager vom optionalen Benutzersystem: Rezepte können auch ohne Anmeldung angesehen und erstellt werden. Die personalisierten Funktionen werden zusätzlich in Kapitel 4.1 dokumentiert.
- **Erfüllung des Mindestumfangs:** Abgedeckt sind ein funktionsfähiges SvelteKit-Dashboard mit Suche und Kategorien, die Erfassung eines Rezepts mit Zutaten und Link, die Detailansicht, das Bearbeiten und Löschen sowie die funktionsfähige MongoDB-Anbindung. SvelteKit-Routing und serverseitige Form Actions bilden die interaktive Anwendung; Eingabevalidierung, Fehlermeldungen und Erfolgsfeedback sind vorhanden. Die Oberfläche ist für Desktop und kleinere Bildschirmgrössen responsiv umgesetzt. Die App ist unter [tokrecipe.netlify.app](https://tokrecipe.netlify.app/) veröffentlicht. End-to-End-Tests werden fortlaufend manuell durchgeführt. Der Usability-Test, seine Resultate und Nachweise sind in Kapitel 3.5 sowie im [Testprotokoll](./docs/usability-evaluation-protokoll.md) dokumentiert. Der nach der Evaluation behobene Fehler beim Speichern nach der Registrierung wurde auf Commit `969a742` manuell erfolgreich nachgetestet.

### 3.5 Validate

#### 1. Rahmenbedingungen & Methodik

- **Getestete Version:** [https://tokrecipe.netlify.app/](https://tokrecipe.netlify.app/) (Git-Commit: `0742cec`)
- **Testdatum:** 16.12.2026
- **Ziele der Prüfung (Fragestellungen):**

  1. Finden sich Erstnutzende auf der Startseite sofort zurecht und erkennen sie, wie bestehende Rezepte eingesehen und neue erfasst werden?
  2. Ist der Ablauf zum Erstellen eines neuen Rezepts (inkl. Einbindung eines TikTok-Links) ohne Anleitung verständlich?
  3. Verstehen Testpersonen, wie ein gespeichertes Rezept geöffnet, bewertet oder bearbeitet wird?
  4. Sind Formularfelder, Validierungsmeldungen und Bezeichnungen selbsterklärend oder entstehen Unklarheiten?

- **Vorgehen:** Moderierter Usability-Test vor Ort (*on-site* im Unterricht) mit der Methode **Thinking Aloud** und anschliessendem Kurz-Interview.

- *Zeitrahmen pro Test:* ca. 10–12 Minuten (1 Min. Briefing, 6–8 Min. Aufgabenbearbeitung, 2–3 Min. Abschlussdiskussion).
- *Setup:* Laptop mit geöffneter Web-App (mit 3–4 vorbefüllten Beispielrezepten in MongoDB); Aufgabenstellungen schriftlich auf einem zweiten Gerät bereitgestellt.
- **Stichprobe:** 2 Testpersonen (`P1`, `P2`, anonymisiert), Mitstudierende ohne Vorkenntnisse des Prototyps (Profil: Studierende/Privatpersonen, die Rezepte digital sammeln und nachkochen).

#### 2. Szenario-basierte Testaufgaben

**Ausgangslage**

> Sie kochen gerne abwechslungsreich, entdecken oft Rezeptideen auf Social Media (z. B. TikTok) und möchten Ihre Rezepte übersichtlich an einem Ort sammeln und verwalten.

- **Aufgabe 1 – Einstieg: Rezept in der Sammlung finden:** Sie möchten heute Abend etwas kochen und schauen nach, welche Rezepte bereits in Ihrer Sammlung vorhanden sind. Verschaffen Sie sich einen Überblick und öffnen Sie ein Gericht, das Sie anspricht.
- **Aufgabe 2 – Neues Rezept inklusive Video-Quelle festhalten:** Sie haben auf TikTok ein interessantes neues Rezept entdeckt *(Test-Link: [https://www.tiktok.com/@kikifoodieskitchen/video/7700692020226034957?_r=1&_t=ZN-9CHAe0dPLwE](https://www.tiktok.com/@kikifoodieskitchen/video/7700692020226034957?_r=1&_t=ZN-9CHAe0dPLwE))* und möchten dieses Gericht mit den wichtigsten Angaben und dem Link zum Video auf der Website speichern.
- **Aufgabe 3 – Rezept bewerten und anpassen:** Sie haben das soeben gespeicherte Gericht inzwischen nachgekocht. Es hat Ihnen sehr gut geschmeckt, allerdings würden Sie beim nächsten Mal etwas weniger Salz verwenden. Halten Sie Ihre Bewertung sowie diese Anpassung beim entsprechenden Rezept fest.
- **Aufgabe 4 – Persönliches Konto anlegen und Rezept sichern:** Sie möchten Ihre Rezeptideen künftig dauerhaft unter Ihrem eigenen Zugang verwalten, damit Sie jederzeit und von verschiedenen Geräten aus darauf zugreifen können. Richten Sie sich dafür einen eigenen Zugang ein und speichern Sie anschliessend ein neues Rezept *(z. B. «Pasta al Limone»)* in Ihrer Sammlung.

#### 3. Kennzahlen & Beobachtungen

| Aufgabe | Erfolgsquote im ersten Ablauf | Zeitbedarf (ca.) | Beobachtungen (P1 & P2) |
| --- | --- | --- | --- |
| **Aufgabe 1:** Rezept finden | 2 / 2 (100 %) | 1 Min. | Beide fanden sich sofort zurecht und öffneten ein Rezept problemlos. |
| **Aufgabe 2:** Neues Rezept + TikTok | 2 / 2 (100 %) | 4 Min. | Probleme / hoher Aufwand beim manuellen Kopieren der Daten aus TikTok. |
| **Aufgabe 3:** Bewerten & Bearbeiten | 2 / 2 (100 %) | 30 Sek. | Schnell und intuitiv gelöst; keine Probleme aufgetreten. |
| **Aufgabe 4:** Account anlegen & Rezept speichern | 1 / 2 (50 %) | 2 Min. | **P1:** Klickte auf «Speichern» → Registrierungsfenster öffnete sich → Account erstellt, aber das Rezept wurde nicht automatisch gespeichert; erneutes Speichern war erforderlich. **P2:** Erstellte *zuerst* den Account und klickte dann auf «Speichern» – alles funktionierte. |

##### Zusammengefasstes Feedback Grid

| + Was hat gut funktioniert? Was hat gefallen? | − Was hat nicht/schlecht funktioniert? Was hat gestört? |
| --- | --- |
| • `P1`: Schlichtes Design<br>• `P2`: Design und allgemeine Usability | • `P1`: Beschreibung der Kategorien am falschen Ort<br>• Daten müssen manuell eingetragen werden |

| ! Was hat gefehlt (Funktionen, Infos)? Neue Ideen? | ? Was war unklar (Abfolge, Begriffe, Texte)? Fragen? |
| --- | --- |
| • `P1`: KI-Anbindung, um Daten automatisch aus TikTok auszulesen<br>• `P2`: Halbe Sterne bei der Bewertung | • `P1` und `P2` wählten bei Aufgabe 4 unterschiedliche Abläufe: einer funktionierte fehlerfrei, der andere führte zu einem Fehler beim Speichern. |

#### 4. Issue Map & Priorisierung

Bewertung nach der Schweregrad-Skala (`0` = kein Problem, `1` = kosmetisches Problem, `2` = kleines Problem, `3` = grosses Problem, `4` = Usability-Katastrophe):

| ID | Bereich / Aufgabe | Problem / Beobachtung | Mögliche Ursache & Lösungsvorschlag | Schweregrad (0–4) | Priorität / Status |
| --- | --- | --- | --- | --- | --- |
| **#1** | Aufgabe 4: Konto & Rezept speichern | Das Rezept wurde nach dem Öffnen des Anmelde-/Registrierungsfensters nicht automatisch gespeichert; erneutes Speichern war erforderlich. | Der Speichervorgang wurde beim Öffnen der Anmeldung unterbrochen. Nach erfolgreicher Anmeldung oder Registrierung wird das Rezept nun automatisch gespeichert und die Detailseite wieder geöffnet. Der Ablauf wurde auf Commit `969a742` manuell erfolgreich nachgetestet. | **3** | **Hohe Priorität** – *behoben und nachgetestet* |
| **#2** | Aufgabe 2: Neues Rezept erfassen | Erstellen von Rezepten ist aufwendig, da Daten manuell aus TikTok kopiert werden müssen. | Keine automatische Auslesung vorhanden. Vorschlag (nicht umgesetzt): Möglichkeiten einer KI-Anbindung prüfen. | **1** | **Tiefe Priorität** – *wird nicht umgesetzt; KI-Anbindung ist nicht eingeplant und für die Verwendung nicht notwendig* |
| **#3** | Aufgabe 3: Bewertung | Dezimalwerte beim Bewertungsdurchschnitt werden in der Sterneanzeige auf ganze Sterne gerundet; `P2` wünschte halbe Sterne. | Die Anzeige rundet den Durchschnitt nun auf den nächsten halben Stern auf. Bei der Eingabe bleiben Bewertungen auf ganze Sterne beschränkt. | **1** | **Tiefe Priorität** – *behoben* |
| **#4** | Startseite / Kategorien | Beschreibung der Kategorien befindet sich laut `P1` am falschen Ort. | Vorschlag (nicht umgesetzt): Alternative Platzierung der Kategorie-Beschreibung prüfen. | **1** | **Tiefe Priorität** – *wird nicht umgesetzt* |

#### 5. Nachweise

- [Anonymisierte Testprotokolle, Zeitmessungen und Feedback Grid der Tests mit `P1` und `P2` vom 16.12.2026](./docs/usability-evaluation-protokoll.md)

#### 6. Zusammenfassung der Resultate

Beide Testpersonen bewerteten das schlichte Design sowie die generelle Usability positiv. P2 schloss alle vier Aufgaben ab; P1 erreichte das Ziel von Aufgabe 4 im ersten Ablauf nicht, weil das Rezept nach der Registrierung nicht automatisch gespeichert wurde und ein erneutes Speichern erforderlich war. Das Finden, Bewerten und Bearbeiten von Rezepten gelang schnell und ohne Hürden. Bei Aufgabe 4 trat ein gravierendes Usability-Problem (Issue Map #1) auf: Wenn Nutzende zuerst auf «Speichern» klickten und sich erst danach registrierten, wurde das Rezept nicht automatisch gespeichert. Der Fehler wurde behoben und der Ablauf auf Commit `969a742` manuell erfolgreich nachgetestet. Das Grundkonzept von TokRecipe funktioniert somit gut und erfordert keine grundsätzliche Umstellung, sondern gezielte Detailverbesserungen.

#### 7. Abgeleitete Massnahmen (Priorisiert)

1. **Speichervorgang bei Registrierung absichern (Issue Map #1 – behoben):**
   - *Begründung:* Verhindert Frustration und doppelte Arbeit, wenn Nutzende erst beim Speichern merken, dass ein Account benötigt wird.
   - *Umsetzung:* Die Rezept-ID wird beim Öffnen des Login-/Registrierungsfensters mitgeführt. Nach erfolgreicher Anmeldung oder Registrierung wird das Rezept serverseitig gespeichert und die Detailseite erneut geöffnet.

2. **Halbe Sterne in der Bewertungsanzeige ergänzen (Issue Map #3 – behoben):**
   - *Begründung:* Halbe Sterne bilden Dezimalwerte des Durchschnitts besser ab. Die Auswahl der einzelnen Bewertungen bleibt wie bisher auf ganze Sterne beschränkt; die Anzeige rundet auf den nächsten halben Stern auf.

3. **Kategorie-Beschreibung nicht verschieben (Issue Map #4 – nicht umgesetzt):**
   - *Begründung:* Die Beobachtung wurde dokumentiert; eine Anpassung der Platzierung ist für diesen Prototyp nicht vorgesehen.

4. **KI-gestütztes Auslesen von TikTok-Links nicht umsetzen (Issue Map #2 – nicht umgesetzt):**
   - *Begründung:* Die Funktion könnte den Zeitbedarf bei Aufgabe 2 (~4 Min.) senken, ist für den aktuellen Prototyp jedoch nicht notwendig und wird nicht weiterverfolgt.

## 4. Erweiterungen

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 Benutzeranmeldung und Registrierung
- **Beschreibung & Nutzen:** Benutzer können sich mit einem eindeutigen Benutzernamen und einem Passwort mit mindestens sechs Zeichen anmelden oder registrieren. Bei bereits vergebenen Namen werden eine Fehlermeldung und ein freier Vorschlag wie «Name2» angezeigt; bei fehlendem oder falschem Passwort wird eine entsprechende Fehlermeldung ausgegeben.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt keine Benutzerkonten oder Authentifizierung. Die Anmeldung geht deshalb über das rezeptorientierte CRUD hinaus.
- **Umsetzung:** Das gemeinsame Login-/Registrierungsfenster liegt in `src/routes/+layout.svelte`. Die Anmeldung wird serverseitig in `src/routes/+page.server.js` verarbeitet. Wird das Speichern eines Rezepts als nicht angemeldete Person gestartet, wird die Rezept-ID bis zur erfolgreichen Anmeldung oder Registrierung mitgeführt; das Rezept wird anschliessend gespeichert und die Detailseite geöffnet. Benutzerdaten und Sitzungen verwaltet `src/lib/server/auth.js` in den MongoDB-Collections `users` und `sessions`; Passwörter werden gesalzen und mit scrypt gehasht, die Sitzung wird als HttpOnly-Cookie geführt. Konten, die vor der Passwortpflicht angelegt wurden, können sich nicht mit ihrem bisherigen Benutzernamen anmelden und benötigen ein neues Konto.
- **Nachweise:**
  - **Anmeldefenster:** zeigt das Passwortfeld bei der Anmeldung.

    ![TokRecipe-Anmeldefenster mit Passwortfeld](./docs/screenshots/user-login-interface.jpeg)
  - **Angemeldeter Zustand:** zeigt den Benutzernamen und den Abmeldebutton.

    ![TokRecipe angemeldet mit Benutzeraktionen](./docs/screenshots/user-logged-in.jpeg)
  - **Bereits vergebener Benutzername:** zeigt die Fehlermeldung und den freien Vorschlag «Jan1».

    ![Fehlermeldung und Namensvorschlag bei doppelter Registrierung](./docs/screenshots/registration-duplicate-error.png)
  - **Passwort bei der Registrierung nicht ausgefüllt:** zeigt die Pflichtfeld-Fehlermeldung.

    ![Pflichtfeld-Fehlermeldung für ein fehlendes Passwort bei der Registrierung](./docs/screenshots/fehlendes-passwort-registrierung.png)
  - **Passwort zu kurz:** zeigt die Mindestlängen-Fehlermeldung bei weniger als sechs Zeichen.

    ![Mindestlängen-Fehlermeldung für ein zu kurzes Registrierungspasswort](./docs/screenshots/zukurzespasswort-registrierung.png)
  Relevante Codestellen: [`src/routes/+layout.svelte`](./src/routes/+layout.svelte) (Login-/Registrierungsfenster), [`src/routes/+page.server.js`](./src/routes/+page.server.js) (Actions `register`, `login`, `logout`), [`src/lib/server/auth.js`](./src/lib/server/auth.js) (`validateUsername`, `validatePassword`, `hashPassword`, `verifyPassword`, `createSession`, `getSessionUser`, `deleteSession`).
- **Bezug zur Evaluation:** Der automatische Speichervorgang nach erfolgreicher Anmeldung oder Registrierung behebt Issue Map #1 aus der Evaluation. Der Fix wurde auf Commit `969a742` manuell erfolgreich nachgetestet.

#### 4.1.2 Persönliche gespeicherte Rezepte und Kochstatus
- **Beschreibung & Nutzen:** Angemeldete Benutzer können Rezepte auf der Detailseite speichern und auf der persönlichen Seite «Meine gespeicherten Rezepte» verwalten. Rezepte können als «Bereits gekocht» markiert, wieder geöffnet oder aus der Liste entfernt werden.
- **Abgrenzung zum Mindestumfang:** Eine personalisierte Rezeptliste, der Kochstatus und Login-Abhängigkeit sind für den verbindlichen Rezeptmanager nicht gefordert.
- **Umsetzung:** Die Seite und ihre Aktionen liegen in `src/routes/saved/+page.svelte` und `src/routes/saved/+page.server.js`. Zuordnungen und Kochstatus werden in der MongoDB-Collection `savedRecipes` gespeichert. Auf der Detailseite befinden sich die Aktionen zum Speichern und Entfernen in `src/routes/recipes/[id]/+page.svelte` und `src/routes/recipes/[id]/+page.server.js`.
- **Nachweise:** Der Desktop-Screenshot zeigt offene und bereits gekochte Rezepte sowie die Aktionen «Bereits gekocht», «Zurück zu offen» und «Entfernen»:

  ![Gespeicherte Rezepte und Kochstatus auf dem Desktop](./docs/screenshots/saved_recipe.jpeg)

  Die [Smartphoneansicht](./docs/screenshots/saved-recipe-phone.jpeg), der gespeicherte Zustand auf der Detailseite und die Bestätigung nach dem Speichern sind ebenfalls dokumentiert:

  ![Rezept gespeichert mit sichtbarer Erfolgsmeldung](./docs/screenshots/recipe-saved-feedback.jpeg)

  Relevante Codestellen: [`src/routes/saved/+page.svelte`](./src/routes/saved/+page.svelte), [`src/routes/saved/+page.server.js`](./src/routes/saved/+page.server.js) (`load`, Actions `toggleCooked`, `remove`), [`src/routes/recipes/[id]/+page.server.js`](<./src/routes/recipes/[id]/+page.server.js>) (Actions `save`, `unsave`).
- **Bezug zur Evaluation:** Nein

#### 4.1.3 Wiederholte Bewertungen und Durchschnittsanzeige
- **Beschreibung & Nutzen:** Ein Rezept kann nach erneutem Kochen nochmals mit ganzen Sternen bewertet werden. Dashboard und Detailansicht zeigen den Durchschnitt aller abgegebenen Bewertungen; die Detailansicht nennt zusätzlich die Anzahl der Bewertungen. Die Sterneanzeige stellt halbe Sterne dar und rundet den Durchschnitt immer auf den nächsten halben Stern auf.
- **Abgrenzung zum Mindestumfang:** Mehrfachbewertung und Durchschnittsberechnung gehen über eine einmalige oder rein statische Bewertung hinaus.
- **Umsetzung:** Die Bewertungsaktion liegt in `src/routes/recipes/[id]/+page.server.js`, die Berechnung in `src/lib/server/recipe-rating.js`. Einzelbewertungen werden in der Liste `ratings` gespeichert. Bestehende Einzelbewertungen älterer Rezepte werden unterstützt und auf der Detailseite sowie auf dem Dashboard angezeigt. `src/lib/rating-display.js` rundet den Anzeigewert auf den nächsten halben Stern auf; auswählbar bleiben ausschliesslich ganze Sterne.
- **Nachweise:** Das [Rezeptdetail](./docs/screenshots/recipe-detail.jpeg) zeigt das Bewertungsformular sowie den Durchschnitt und die Anzahl der Bewertungen. Das [Dashboard](./docs/screenshots/dashboard.jpeg) zeigt Bewertungen auf Rezeptkarten. Die Vorher-/Nachher-Screenshots dokumentieren die Änderung der Sterneanzeige; der weitere Screenshot zeigt das Erfolgsfeedback nach dem Bewerten sowie den aktualisierten Durchschnitt.

  **Vorher:** Durchschnittswerte wurden nur mit ganzen Sternen dargestellt.

  ![Bewertungsanzeige vor der Anpassung mit ganzen Sternen](./docs/screenshots/bewertung_vorher_ganzeSterne.jpeg)

  **Nachher:** Halbe Sterne werden angezeigt; die Darstellung rundet auf den nächsten halben Stern auf.

  ![Bewertungsanzeige nach der Anpassung mit halben Sternen](./docs/screenshots/bewertung_nachher_halbeSterne.jpeg)

  **Bewertung erfolgreich gespeichert:**

  ![Erfolgreich gespeicherte Bewertung mit aktualisiertem Durchschnitt](./docs/screenshots/recipe-rating-success.jpeg)

  Relevante Codestellen: [`src/routes/recipes/[id]/+page.svelte`](<./src/routes/recipes/[id]/+page.svelte>), [`src/routes/+page.svelte`](./src/routes/+page.svelte), [`src/routes/+page.server.js`](./src/routes/+page.server.js) (`load`), [`src/routes/recipes/[id]/+page.server.js`](<./src/routes/recipes/[id]/+page.server.js>) (`load`, Action `rate`), [`src/lib/server/recipe-rating.js`](./src/lib/server/recipe-rating.js) (`getRecipeRatingSummary`, `appendRecipeRating`), [`src/lib/rating-display.js`](./src/lib/rating-display.js) (`roundRatingUpToHalfStar`).
- **Bezug zur Evaluation:** Die Evaluation ergab bei `P2` (Issue Map #3), dass halbe Sterne gewünscht waren. Zudem wurde ein Durchschnitt von 4,5 bisher als fünf volle Sterne angezeigt. Aufgrund dieser Beobachtung wurde die Bewertungsanzeige auf halbe Sterne umgestellt; die Auswahl einzelner Bewertungen bleibt wie bisher auf ganze Sterne beschränkt.

#### 4.1.4 Eingebettete TikTok-Videos und Vorschauen
- **Beschreibung & Nutzen:** Gespeicherte TikTok-Beiträge können direkt auf der Rezeptdetailseite abgespielt und auf dem Dashboard als lazy-geladene Vorschau angezeigt werden.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt einen TikTok-Link, aber keine eingebettete Playeranzeige oder Dashboard-Vorschau.
- **Umsetzung:** Die Video-ID wird durch `parseTikTokVideoId` aus dem Link extrahiert oder mit `resolveTikTokVideoId` über TikToks oEmbed-Schnittstelle aufgelöst. Die Einbettung liegt in `src/routes/+page.svelte` und `src/routes/recipes/[id]/+page.svelte`.
- **Nachweise:** Die [Dashboard-Ansicht](./docs/screenshots/dashboard.jpeg) zeigt eingebettete TikTok-Vorschauen in den Rezeptkarten; der [Rezeptdetail-Screenshot](./docs/screenshots/recipe-detail.jpeg) zeigt den Player beim vollständigen Rezept. Relevante Codestellen: [`src/lib/server/tiktok.js`](./src/lib/server/tiktok.js) (`parseTikTokVideoId`, `resolveTikTokVideoId`), [`src/routes/+page.server.js`](./src/routes/+page.server.js) (`load`), [`src/routes/recipes/[id]/+page.server.js`](<./src/routes/recipes/[id]/+page.server.js>) (`load`, `update`) sowie die Player-Ansichten in [`src/routes/+page.svelte`](./src/routes/+page.svelte) und [`src/routes/recipes/[id]/+page.svelte`](<./src/routes/recipes/[id]/+page.svelte>). Originallinks werden pro Rezept gespeichert.
- **Bezug zur Evaluation:** Nein

#### 4.1.5 Passwortgeschütztes Löschen und erweiterte Erfassung
- **Beschreibung & Nutzen:** Das Löschen eines Rezepts ist über einen sichtbaren Button und eine Admin-Passwortabfrage geschützt. Die Erfassung bietet zusätzlich optional wählbare Portionen, optionalen Zubereitungstext und die Kategorien Mexican und Frühstück.
- **Abgrenzung zum Mindestumfang:** Die Grundfunktion «Rezept löschen» ist verbindlich; der zusätzliche Adminschutz geht darüber hinaus. Portionen, optionaler Zubereitungstext und zusätzliche Kategorien sind ebenfalls Erweiterungen.
- **Umsetzung:** Die Löschprüfung erfolgt in `src/routes/recipes/[id]/+page.server.js` über die Action `remove` und `ADMIN_DELETE_PASSWORD`. Die Eingabemaske liegt in `src/routes/recipes/[id]/+page.svelte`. Die Action `create` in `src/routes/recipes/new/+page.server.js` verwendet `readRecipeForm` aus `src/lib/server/recipe-form.js` zur Validierung.
- **Nachweise:** Der Schutzdialog ist unten dargestellt; ein Passwort ist nicht sichtbar. Die optionalen Portionen und Zubereitungsangaben sind im Erfassungsformular in Kapitel 3.4.1 dargestellt. Der Screenshot zeigt die native Browser-Validierung des Pflichtfelds «Kategorie» im um Mexican und Frühstück erweiterten Erfassungsformular; ohne Auswahl erscheint die Meldung «Füllen Sie dieses Feld aus.»

  ![Passwortabfrage zum Löschen eines Rezepts](./docs/screenshots/recipe-delete.jpeg)

  ![Browser-Validierung eines nicht ausgefüllten Pflichtfelds im Rezeptformular](./docs/screenshots/recipe-form-validation.png)

  Relevante Codestellen: [`src/routes/recipes/[id]/+page.svelte`](<./src/routes/recipes/[id]/+page.svelte>), [`src/routes/recipes/[id]/+page.server.js`](<./src/routes/recipes/[id]/+page.server.js>) (Action `remove`), [`src/routes/recipes/new/+page.svelte`](./src/routes/recipes/new/+page.svelte), [`src/routes/recipes/new/+page.server.js`](./src/routes/recipes/new/+page.server.js) (Action `create`), [`src/lib/server/recipe-form.js`](./src/lib/server/recipe-form.js) (`readRecipeForm`).
- **Bezug zur Evaluation:** Nein

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 Anforderungskatalog mit MoSCoW-Priorisierung
- **Beschreibung & Nutzen:** Die Anforderungen an TokRecipe sind nach MoSCoW priorisiert. Dadurch werden der dokumentierte Mindestumfang, wichtige Qualitätsziele, optionale Erweiterungen und bewusst ausgeklammerte Funktionen transparent voneinander abgegrenzt.
- **Abgrenzung zum Mindestumfang:** Die Priorisierung ist ein zusätzliches Requirements-Engineering-Artefakt und ergänzt den dokumentierten Mindestumfang, ohne die verbindlichen Aufgabenstellungen aus den Übungen zu ersetzen.
- **Umsetzung:** Die Anforderungen wurden anhand der Projektvorgaben und des umgesetzten Funktionsumfangs geordnet:

  | MoSCoW | Einordnung für TokRecipe |
  | --- | --- |
  | **Must** | Im Projekt als Mindestumfang dokumentiert: Rezepte erfassen, anzeigen, bearbeiten und löschen; Rezepte mit Zutaten und TikTok-Link speichern; Rezepte suchen und nach Kategorien anzeigen; Daten in MongoDB persistieren; App online bereitstellen; zentrale Formulare validieren und Rückmeldungen anzeigen; die Hauptansichten für kleine Bildschirme anpassen. |
  | **Should** | Wichtige Qualitätsziele und Erweiterungen über den dokumentierten Mindestumfang hinaus: Benutzerkonten, persönliche gespeicherte Rezepte und Kochstatus, wiederholte Bewertungen, automatisches Speichern nach erfolgreicher Anmeldung (Issue Map #1) sowie Bewertungsdurchschnitte mit halben Sternen (Issue Map #3). |
  | **Could** | Zusätzliche Komfortfunktionen: eingebettete TikTok-Vorschauen, optionale Portionen und Zubereitungstexte, passwortgeschütztes Löschen sowie zusätzliche Rezeptkategorien. |
  | **Won't (für diesen Prototyp)** | Automatisches KI-gestütztes Auslesen von Zutaten und Rezeptangaben aus TikTok-Videos (Issue Map #2), eine Verschiebung der Kategorienbeschreibung (Issue Map #4), eigene Videos oder Bilder sowie die Einbindung weiterer Videoplattformen. |

- **Nachweise:** Die priorisierte Anforderungstabelle ist oben in diesem Eintrag dokumentiert. Ein separater Screenshot ist nicht erforderlich, da die Tabelle direkt in diesem Abschnitt enthalten ist.
- **Bezug zur Evaluation:** Teilweise – die Grundstruktur ordnet den Projektumfang unabhängig ein; die Evaluationsergebnisse (Issue Map #1–#4) flossen in die Priorisierung von Should und Won't ein.

#### 4.2.2 Datenmodell und SvelteKit-Architektur
- **Beschreibung & Nutzen:** Das Diagramm macht die Datenhaltung und den Weg einer Anfrage durch TokRecipe nachvollziehbar. Es zeigt, wie die SvelteKit-Oberfläche über serverseitige Loads und Actions auf MongoDB und den TikTok-oEmbed-Dienst zugreift.
- **Abgrenzung zum Mindestumfang:** Die strukturierte Visualisierung des Datenmodells und des technischen Datenflusses ist ein zusätzliches Architekturartefakt; sie ändert weder die Anwendungsfunktionen noch das Datenbankschema.
- **Umsetzung:** Das Diagramm bildet die tatsächlichen Collections ab. Bewertungen werden als `ratings`-Array direkt im jeweiligen Rezeptdokument der `recipes`-Collection gespeichert; es gibt keine separate `ratings`-Collection. Persönliche Rezeptzuordnungen liegen in `savedRecipes`.

  ```mermaid
  flowchart LR
      browser["Browser"]
      ui["Svelte-Komponenten<br/>+page.svelte"]
      routes["SvelteKit-Routen<br/>load und Form Actions"]
      server["Servermodule<br/>auth, recipe-form,<br/>recipe-rating, tiktok"]
      db["mongodb.js"]

      subgraph mongo["MongoDB"]
          recipes[("recipes<br/>Rezeptdaten und ratings[]")]
          users[("users")]
          sessions[("sessions")]
          saved[("savedRecipes<br/>userId und recipeId")]
      end

      tiktok["TikTok oEmbed"]
      embed["TikTok Embed Player"]

      browser --> ui --> routes --> server --> db
      db --> recipes
      db --> users
      db --> sessions
      db --> saved
      server -->|"Kurzlink auflösen"| tiktok
      ui -->|"Video einbetten"| embed
  ```

- **Nachweise:** Das Mermaid-Diagramm oben zeigt Datenfluss und Collections; ein separater Screenshot ist nicht erforderlich, da GitHub das Diagramm direkt rendert. Die technische Umsetzung ist in [`src/routes/`](./src/routes/), [`src/lib/server/mongodb.js`](./src/lib/server/mongodb.js), [`src/lib/server/auth.js`](./src/lib/server/auth.js), [`src/lib/server/recipe-rating.js`](./src/lib/server/recipe-rating.js) und [`src/lib/server/tiktok.js`](./src/lib/server/tiktok.js) nachvollziehbar. Gespeicherte Rezeptverknüpfungen enthalten die Benutzer-ID als `ObjectId` und die Rezept-ID als Zeichenkette.
- **Bezug zur Evaluation:** Nein. Das Diagramm dokumentiert die bestehende technische Architektur.

#### 4.2.3 Automatisierte Unit-Tests mit Vitest
- **Beschreibung & Nutzen:** Automatisierte Unit-Tests prüfen die reine Rezeptformular-, Bewertungs- und TikTok-Link-Logik. Sie helfen, Regressionen bei Eingabevalidierung, Durchschnittsberechnung, älteren Einzelbewertungen und der Auflösung von Video-IDs früh zu erkennen.
- **Abgrenzung zum Mindestumfang:** Die automatisierten Tests und der dafür eingerichtete Test-Runner ergänzen die manuelle Prüfung der Anwendung; sie ersetzen weder die Usability-Evaluation noch manuelle End-to-End-Tests.
- **Umsetzung:** Vitest ist als Entwicklungsabhängigkeit eingerichtet. Die Tests liegen in `tests/recipe-form.test.js`, `tests/recipe-rating.test.js` und `tests/tiktok.test.js`; Netzwerkantworten der TikTok-oEmbed-Abfrage werden im Test simuliert. Der Testlauf wird im Repository-Stammverzeichnis mit `npm test` ausgeführt.
- **Nachweise:** Der Screenshot zeigt den erfolgreichen Lauf von `npm test` mit **12 bestandenen Tests in 3 Testdateien**. Die Testdateien sind [`tests/recipe-form.test.js`](./tests/recipe-form.test.js), [`tests/recipe-rating.test.js`](./tests/recipe-rating.test.js) und [`tests/tiktok.test.js`](./tests/tiktok.test.js); die getestete Logik liegt in [`src/lib/server/recipe-form.js`](./src/lib/server/recipe-form.js), [`src/lib/server/recipe-rating.js`](./src/lib/server/recipe-rating.js) und [`src/lib/server/tiktok.js`](./src/lib/server/tiktok.js).

  ![Vitest-Testlauf mit 12 bestandenen Tests in 3 Testdateien](./docs/screenshots/vitest-tests.png)

- **Bezug zur Evaluation:** Nein. Die Unit-Tests sind eine zusätzliche technische Qualitätssicherung und bilden nicht die moderierte Usability-Evaluation ab.

#### 4.2.4 Anpassung des KI-Agenten-Workflows
- **Beschreibung & Nutzen:** Projektspezifische Copilot-Instructions stellen relevanten Architektur- und Arbeitskontext direkt in VS Code bereit. Das fördert konsistente Änderungen und verweist auf Sicherheits-, Validierungs- und Dokumentationskonventionen.
- **Abgrenzung zum Mindestumfang:** Die Anpassung des KI-Agenten-Workflows ist eine zusätzliche Verbesserung des Entwicklungsprozesses und keine Funktion der Web-App.
- **Umsetzung:** Die Repository-Datei `.github/copilot-instructions.md` fasst Projektbefehle, Architektur, Datenmodell, Konventionen und Hinweise für Änderungen zusammen. Sie enthält auch den inzwischen verfügbaren Testbefehl `npm test`.
- **Nachweise:** Die [Copilot-Instructions](./.github/copilot-instructions.md) sind der direkt einsehbare Nachweis. Beispiel: «Keep recipe parsing and validation in `readRecipeForm` rather than duplicating it in create/edit actions.» Ein Screenshot ist nicht nötig, da die Anpassung als Textdatei direkt verlinkt ist.
- **Bezug zur Evaluation:** Nein. Die projektbezogenen Instructions dienen der Entwicklungsunterstützung und wurden nicht aus einem einzelnen Evaluationsergebnis abgeleitet.

#### 4.2.5 Strukturierte Projektorganisation und Issue-Management
- **Beschreibung & Nutzen:** GitHub-Issues hielten ausgewählte Usability-Probleme und deren Behebung nachvollziehbar fest. Dadurch sind Beobachtung, Bearbeitung und Abschluss der Änderungen transparent.
- **Abgrenzung zum Mindestumfang:** Issue-Management und die strukturierte Nachverfolgung von Verbesserungen ergänzen die Entwicklung der eigentlichen Rezeptverwaltungsfunktionen.
- **Umsetzung:** Für die Evaluationsergebnisse zum Speichern nach der Registrierung und zur Sterneanzeige wurden GitHub-Issues eröffnet und nach der jeweiligen Behebung geschlossen. Kapitel 5 beschreibt zusätzlich die Commit- und Push-Praxis.
- **Nachweise:** Die [GitHub-Issue-Seite zum Speichern nach der Anmeldung (GitHub-Issue #2)](https://github.com/jankollbrunner-ops/PR-Projektarbeit/issues/2) und die [GitHub-Issue-Seite zu halben Sternen (GitHub-Issue #3)](https://github.com/jankollbrunner-ops/PR-Projektarbeit/issues/3) zeigen die dokumentierten und geschlossenen Issues. Ein zusätzlicher Screenshot ist nicht erforderlich, da die verlinkten Issue-Seiten Inhalt und Abschlussstatus direkt belegen.
- **Bezug zur Evaluation:** Ja. GitHub-Issue #2 wurde aus Issue Map #1 (Speichern nach Anmeldung) und GitHub-Issue #3 aus Issue Map #3 (halbe Sterne) der Usability-Evaluation abgeleitet.

## 5. Projektorganisation

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Die Anwendung liegt direkt im Repository-Stammverzeichnis; `src/routes/` enthält die Routen und `src/lib/server/` die serverseitigen Hilfsmodule.
- **Vorgehen:** Die Seite wurde schrittweise anhand des Mockups aufgebaut. Zuerst wurden die Grundfunktionen und Hauptworkflows umgesetzt; anschliessend kamen spontan entstandene Ideen und Ergänzungen dazu. Nach jeder neuen Funktion wurde der zugehörige Workflow getestet, um Probleme und Bugs zu finden. Erkannte Fehler wurden fortlaufend zu beheben versucht.
- **Issue-Management:** Für ausgewählte, in der Evaluation festgestellte Probleme wurden GitHub-Issues erstellt. Issues zu Problemen, die direkt behoben wurden, wurden nach dem Fix wieder geschlossen.
- **Commit- und Push-Praxis:** Nach grösseren Änderungen, Korrekturen und Feature-Ergänzungen wurden Commits erstellt und zum GitHub-Repository gepusht. Bei längeren Pausen erfolgten teilweise auch Zwischenstands-Pushes, damit der Arbeitsstand nicht nur lokal gespeichert war.

## 6. KI-Deklaration

### 6.1 KI-Tools
- **Eingesetzte Tools**: Google Gemini, einschliesslich Gemini Notebook/NotebookLM auf Basis der Modulunterlagen; GitHub Copilot in Visual Studio Code; Figma Make.
- **Modelle und Versionen:**
  - Gemini Pro 3.1
  - Gemini Neon (4)
  - Gemini Notebook/NotebookLM mit Vorlesungsmaterial als Grundlage; bearbeitet mit Gemini Pro und Neon
  - GitHub Copilot in VS Code; das Modell wurde automatisch ausgewählt
  - Figma Make
- **Zweck & Umfang**: Google Gemini unterstützte die Ideenfindung, die Problemraumanalyse, die Nutzerzentrierung, die Konzeption, die technische Machbarkeitseinschätzung, die Projektreflexion und die Qualitätssicherung. Figma Make wurde zur KI-unterstützten Überarbeitung des ursprünglichen Mockups verwendet. GitHub Copilot unterstützte die Umsetzung des SvelteKit-Prototyps, die MongoDB-Anbindung, Formularvalidierung, Gestaltung und Dokumentation.
- **Eigene Leistung (Abgrenzung):** Projektidee, Problemraumanalyse, Personas, Papier-Skizze und ursprüngliches klickbares Figma-Mockup stammen vom Studierenden. Die von Google Gemini vorgeschlagenen Formulierungen, HMW-Fragen, Personas, Workflows und technischen Optionen sowie die Vorschläge von GitHub Copilot und Figma Make wurden kritisch geprüft, auf die eigenen Anforderungen und Modulvorgaben angepasst und selbstständig weiterverarbeitet. Sämtliche Architekturentscheide, Code-Anpassungen, Tests, Dokumentation und rechtlichen Prüfungen wurden eigenverantwortlich durchgeführt und validiert.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Google Gemini wurde über mehrere Projektphasen eingesetzt. Bei der Ideenfindung und Problemraumanalyse unterstützte es mit Brainstorming, Zielgruppenformulierungen und *How Might We*-Fragen. Für Nutzerzentrierung und Konzeption wurden die Personas Lisa, Kevin und Sarah sowie eine User Journey Map für den SOLL-Zustand zu Entdecken, Speichern, Auswählen und Nachkochen strukturiert. Eine Handskizze diente als Grundlage für einen Prompt zur Strukturierung der drei Hauptansichten Dashboard, Erfassungsformular und Detailansicht. Das ursprüngliche klickbare Figma-Mockup wurde gemäss Übungsvorgabe manuell erstellt und anschliessend mit Figma Make KI-unterstützt überarbeitet. Copilot wurde danach schrittweise für Implementierung und Dokumentation eingesetzt.
- **Prompt-Vorgehen & Kontext:** Anforderungen, Zielgruppen, Workflows, Handskizzen, Mockup-Links und Modulvorgaben wurden als Kontext bereitgestellt. Gemini wurde für strukturiertes Brainstorming, technische Machbarkeitseinschätzungen und einen einheitlichen VS-Code-Kontext-Prompt verwendet. Die Vorschläge wurden schrittweise auf den vereinbarten Umfang begrenzt und auf die eigenen Anforderungen zugeschnitten.
- **Konfiguration & Werkzeuge:** Google Gemini und Gemini Notebook/NotebookLM wurden auf Basis der Modulunterlagen eingesetzt. Figma Make unterstützte die Mockup-Überarbeitung. MongoDB-Verbindungsparameter werden lokal über die ignorierte `.env`-Datei bereitgestellt; tatsächliche Zugangsdaten gehören nicht ins Repository. Für GitHub Copilot liegt `.github/copilot-instructions.md` im Repository-Stammverzeichnis. Sie beschreibt Projektstruktur, verfügbare Befehle, Architektur, Repository-Konventionen und wichtige Sicherheits- und Dokumentationshinweise. Zudem wurde festgelegt, die `README.md` bei Codeanpassungen bei Bedarf zu ergänzen.
- **Prüfung & Überarbeitung:** Bei der technischen Konzeption wurde die Machbarkeit unter anderem für Routing, `load`-Funktionen, Form Actions und MongoDB-Anbindung geprüft. Es wurde bewusst auf automatisches TikTok-Web-Scraping verzichtet und stattdessen der offizielle Embed Player beziehungsweise ein externes Öffnen des Originalvideos verwendet. Der Produktions-Build wurde ausgeführt; die MongoDB-Atlas-Verbindung funktioniert. Die zentralen Workflows wurden mehrfach manuell durchgespielt: Rezepte ansehen, hinzufügen und bearbeiten, das Zufallsrezept aufrufen, Bewertungen abgeben, Rezepte passwortgeschützt löschen sowie Anmeldung und Verwaltung gespeicherter Rezepte. Bei der Registrierung mit einem bereits verwendeten Benutzernamen wurden die Fehlermeldung und der Vorschlag eines freien Namens geprüft. Fehlende Eingaben wurden ebenfalls getestet; für Pflichtfelder zeigt das Formular Fehlermeldungen an.

  Beim Testen wurde ein Fehler im Anmeldefenster entdeckt: Auch nach erfolgreicher Anmeldung öffnete ein Klick auf das Login-Symbol erneut die Anmeldemaske. Dieses Verhalten wurde korrigiert, sodass das Fenster im angemeldeten Zustand die Benutzeraktionen anzeigt. Bei der Sterneanzeige wurde festgestellt, dass Dezimalwerte des Durchschnitts auf ganze Sterne gerundet wurden. Die Anzeige stellt nun halbe Sterne dar und rundet weiterhin auf; die auswählbaren Einzelbewertungen bleiben ganze Sterne. Beim Rezeptformular wurde entschieden, nur die wesentlichen Rezeptangaben verpflichtend zu machen. Angaben wie Zubereitungszeit, Portionen und schriftliche Anleitung sind optional; fehlt eine Anleitung, verweist die Detailseite auf das eingebettete TikTok-Video als Kochhilfe. Das erleichtert das Erfassen, ohne die Pflichtangaben für ein speicherbares Rezept aufzugeben. Manuelle End-to-End-Tests werden fortlaufend durchgeführt. Die Player-Anzeige hängt zusätzlich von TikTok und der Verfügbarkeit des jeweiligen Videos ab. KI-Ergebnisse wurden kritisch geprüft und bei Bedarf angepasst.

### 6.3 Reflexion
- **Nutzen:** Google Gemini half insbesondere beim schnellen Strukturieren von Problemraum, Zielgruppen, HMW-Fragen, Personas, Workflows und technischen Alternativen. NotebookLM ermöglichte den thematischen Abgleich mit den Modulunterlagen. Figma Make beschleunigte die Überarbeitung des visuellen Konzepts, GitHub Copilot unterstützte repetitive Implementierungs-, Validierungs- und Dokumentationsaufgaben.
- **Grenzen:** Generierte Inhalte waren nicht automatisch inhaltlich, technisch oder rechtlich korrekt. Beispielsweise mussten vorgeschlagene Textformulierungen, Persona-Annahmen, Schnittstellen, Datenstrukturen und UI-Lösungen mit dem eigenen Projekt, den Modulanforderungen und der tatsächlich verfügbaren Technik abgeglichen werden. Der Passwortschutz des Prototyps verwendet eine kurze Mindestlänge von sechs Zeichen und ist daher nicht als produktionsreife Authentifizierung gedacht.
- **Risiken/Qualitätssicherung:** Risiken lagen in inhaltlichen Halluzinationen, veralteten API-Vorschlägen, unvollständigen Tests, fehlenden Nachweisen, Urheberrechtsfragen und einer zu breiten oder unsicheren Implementierung. Ein konkreter UI-Fehler zeigte den Wert wiederholter Workflow-Tests: Nach erfolgreicher Anmeldung öffnete ein Klick auf das Login-Symbol weiterhin die Anmeldemaske statt der Benutzeraktionen. Der Fehler wurde beim manuellen Durchspielen entdeckt, korrigiert und erneut geprüft. Dadurch wurde nicht nur die Anmeldung selbst, sondern auch der Zustand der Oberfläche danach überprüft. Weitere Qualitätssicherungsmassnahmen waren die Einbettung über die offizielle TikTok-Schnittstelle, serverseitige Validierung, private Umgebungsvariablen, der Abgleich mit den Bewertungskriterien und Produktions-Build-Prüfungen.
- **Verantwortung:** Sämtliche Architekturentscheidungen, Code-Anpassungen, MongoDB-Konfigurationen, Tests, Dokumentation und rechtliche Prüfungen wurden eigenverantwortlich durchgeführt und validiert. Alle KI-generierten Vorschläge blieben Vorschläge und wurden nicht ungeprüft übernommen.

## 7. Anhang

- **Quellen:** Die TikTok-Videos werden über den [offiziellen TikTok Embed Player](https://developers.tiktok.com/docs/en/embed-player) eingebettet und nicht lokal kopiert. Der Original-Link bleibt pro Rezept gespeichert und ist auf der jeweiligen Detailseite erreichbar. Nutzungsbedingungen der Plattform und Rechte der Urheber sind zu beachten. Verwendete Videos im Prototyp:
  - Account `@i.am.never.full`: [TikTok-Video](https://www.tiktok.com/@i.am.never.full/video/7662799832536354078)
  - Account `@nicoceps`: [TikTok-Video](https://www.tiktok.com/@nicoceps/video/7684698525644508438)
  - Account `@jalalsamfit`: [TikTok-Video](https://www.tiktok.com/@jalalsamfit/video/7205991424486051077)
  - Account `@gtastykitchen`: [TikTok-Video](https://www.tiktok.com/@gtastykitchen/video/7683902054661770528)
  - Account `@maxxpane`: [TikTok-Video](https://www.tiktok.com/@maxxpane/video/7225564550144314630)
  - Account `@alexcookjoy`: [TikTok-Video](https://www.tiktok.com/@alexcookjoy/video/7564411827162025248)
  - Account `@the.coombs.cook`: [TikTok-Video](https://www.tiktok.com/@the.coombs.cook/video/7676508172982422815)
  - Account `@herr.ye`: [TikTok-Video als Beispiel im Demo-Video der Abgabe](https://www.tiktok.com/@herr.ye/video/7708332031704419616)
- **Testskript & Materialien:** Die Usability-Evaluation wurde mit folgendem Szenario-Testskript durchgeführt:

  1. **Einstieg – Rezept finden:** Verschaffen Sie sich einen Überblick über die vorhandenen Rezepte und öffnen Sie ein Gericht, das Sie anspricht.
  2. **Neues Rezept erfassen:** Erfassen Sie das folgende Gericht mit den wichtigsten Angaben und dem Link zum Video: [TikTok-Rezept «Kiki Foodies Kitchen»](https://www.tiktok.com/@kikifoodieskitchen/video/7700692020226034957?_r=1&_t=ZN-9CHAe0dPLwE).
  3. **Bewertung und Anpassung:** Bewerten Sie das gespeicherte Gericht und notieren Sie, dass beim nächsten Mal etwas weniger Salz verwendet werden soll.
  4. **Konto und persönliches Speichern:** Legen Sie einen eigenen Zugang an und speichern Sie anschliessend ein neues Rezept, beispielsweise «Pasta al Limone», in Ihrer Sammlung.

  Die Testpersonen wurden gebeten, ihre Überlegungen laut zu äussern. Anschliessend wurde ein kurzes Abschlussinterview geführt. Anonymisierte Beobachtungen und Feedbacks sind im [Usability-Testprotokoll](./docs/usability-evaluation-protokoll.md) dokumentiert.

