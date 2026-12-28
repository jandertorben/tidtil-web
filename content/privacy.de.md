---
title: "Datenschutz"
slug: "datenschutz"
updated: "28. Dezember 2026"
description: "Datenschutz bei TidTil: lokale Speicherung, iCloud/CloudKit, TidTil Familie, Käufe, Feedback und Website transparent erklärt."
---

Diese Datenschutzerklärung beschreibt die Verarbeitung personenbezogener Daten bei der Nutzung der **TidTil-App** sowie dieser **TidTil-Website**. Sie orientiert sich am derzeitigen technischen Stand der App und der Website.

## Verantwortlicher

Verantwortlich für TidTil und diese Website ist:

{{< legal >}}

Ein Datenschutzbeauftragter ist derzeit nicht benannt, da nach der aktuellen Unternehmensgröße keine entsprechende gesetzliche Pflicht angenommen wird. Sollte sich dies ändern, wird diese Erklärung angepasst.

## Kurzfassung

- TidTil benötigt **kein eigenes Benutzerkonto** und kein zusätzliches TidTil-Passwort.
- Kalender- und Profildaten werden lokal auf dem Gerät und über **Apple iCloud/CloudKit** verarbeitet.
- Für die Familienfreigabe verwendet TidTil **CloudKit Sharing**. Freigegebene Inhalte sind für die von dir eingeladenen Mitglieder zugänglich.
- TidTil enthält keine Werbung und kein Werbe-Tracking.
- Die **freiwillige Abo-Statistik** ist ausgeschaltet, bis du zustimmst. Dann meldet die App einzelne Schritte auf dem Weg zum Abo (Abschnitt 1.2).
- **Testzugänge** zählen wir unabhängig von dieser Einstellung. Aus Beginn und Status der Testzugänge ermitteln wir insgesamt, wie viele Tests starten und wie viele zu einem Abo führen (Abschnitte 1.1 und 1.7).
- Es gibt **keine Drittanbieter-SDKs**.
- Für den **Kalenderimport** liest TidTil nur mit deiner Erlaubnis den Apple Kalender auf deinem Gerät. Übernommen werden nur **Titel, Beginn und Ende** der Termine, die du auswählst, ab Version 2.8 auch **Ort und Notizen**. Nichts davon wird an uns übermittelt.
- Erinnerungen und Hinweise auf neue Familientermine werden als **lokale iOS-Mitteilungen** erzeugt.
- **„Zeit für uns“** ist nur für dich und deinen Partner sichtbar. Ein Foto von dir ist dort **freiwillig** und lässt sich jederzeit ausschalten oder entfernen (ab Version 2.8.6, Abschnitt 1.4).
- **TidTil Familie** kann einmalig 14 Tage kostenlos getestet werden. Der Testzugang endet automatisch und wird nicht kostenpflichtig verlängert.
- Käufe und Abonnements werden über **Apple StoreKit/App Store** abgewickelt.
- Die **App-Sperre** mit Face ID, Touch ID oder Gerätecode ist standardmäßig aus. Die Prüfung übernimmt iOS; TidTil erhält keine biometrischen Daten.
- **Widgets** zeigen nur Familientermine aus einer geschützten Datei auf dem Gerät. **Siri** arbeitet über Apples App-Intents-Schnittstelle.
- Die Website verwendet **keine extern geladenen Webfonts, keine Webanalyse und keine Werbetracker**.

## 1. Datenschutz in der TidTil-App

### 1.1 Welche Daten verarbeitet TidTil?

Je nachdem, welche Funktionen du nutzt, verarbeitet die App insbesondere folgende Daten.

### Termine und Kalenderdaten

Bei einem Termin können unter anderem gespeichert werden:

- Titel des Termins,
- Start- und Enddatum sowie Start- und Endzeit,
- Kennzeichnung als mehrtägiger Termin,
- Wiederholungsregel, ab Version 2.8 auch Abstand, Enddatum und ausgelassene Tage einer Serie,
- Ort und Notiz, wenn du sie einträgst (ab Version 2.8),
- gewählte Erinnerung,
- Terminart, z. B. normaler Termin, Geburtstag oder Jahrestag,
- Name einer Person bei Geburtstagen oder Jahrestagen,
- Zuordnung zu Familienmitgliedern oder lokal angelegten Personen,
- technische Kennungen der zugeordneten CloudKit-Teilnehmer,
- technische Kennung des Familienmitglieds, das einen Termin angelegt hat,
- technische Kennung des Familienmitglieds, das einen Termin zuletzt geändert hat, und der Zeitpunkt dieser Änderung (ab Version 2.7.3). Die Termin-Ansicht zeigt dazu den Namen dieses Familienmitglieds.

Ort und Notiz werden wie der übrige Termin gespeichert und synchronisiert. Bei einem Familientermin sehen sie auch die eingeladenen Familienmitglieder. Der Ort ist ein Text, den du selbst eingibst; TidTil fragt deinen Standort nicht ab. Tippst du in der Termin-Ansicht auf den Ort, öffnet sich Apple Karten mit diesem Text als Suche. Dafür gelten die Datenschutzbestimmungen von Apple.

### Familienmitglieder und lokal angelegte Personen

TidTil unterscheidet zwischen Personen mit eigener App-/iCloud-Teilnahme und lokal angelegten Personen, beispielsweise Kindern ohne eigenes iPhone. Dabei können insbesondere verarbeitet werden:

- Name,
- interne technische Kennung,
- optional vorhandene Bilddaten,
- Zuordnung zu einer Familie und zu Terminen.

Bei einer aktiven Familienfreigabe können Namen und Terminzuordnungen der zur Familie gehörenden Personen mit den eingeladenen Familienmitgliedern synchronisiert werden.

### Benutzerprofil

Im eigenen Profil können folgende Daten gespeichert werden:

- Name,
- frei gewählter Text für die Startkarte,
- optionales Profilfoto,
- optionales eigenes Foto für „Zeit für uns“ (ab Version 2.8.6, siehe 1.4).

Versionen vor 2.4 konnten im Profil auch eine Telefonnummer und eine E-Mail-Adresse speichern. Ab Version 2.6 leert TidTil diese beiden Felder beim Start der App; die Leerung wird auch über iCloud synchronisiert.

Diese Profildaten werden grundsätzlich dem privaten CloudKit-Bereich des jeweiligen Nutzers zugeordnet. Wenn du einen gemeinsamen Familienkalender verwendest, wird dein **Profilname zusätzlich im gemeinsamen Familienbereich veröffentlicht**, damit andere Familienmitglieder dich in der Teilnehmerliste erkennen können. Profilfoto und Startkartentext werden durch diese Namensveröffentlichung nicht automatisch für Familienmitglieder freigegeben. Das eigene Foto für „Zeit für uns“ sieht nur dein Partner, und nur, wenn du es teilst.

### CloudKit-Teilnehmerdaten

Für Einladungen und die Verwaltung eines gemeinsamen Kalenders stellt Apple über CloudKit technische Teilnehmerinformationen bereit. Abhängig vom Einladungs- und Annahmestatus können dazu gehören:

- CloudKit-Benutzer-/Datensatzkennung,
- Anzeigename bzw. Namensbestandteile,
- Status der Einladung,
- Rolle als Besitzer oder Teilnehmer,
- bei noch nicht angenommenen Einladungen gegebenenfalls die von Apple bereitgestellte E-Mail-Adresse oder Telefonnummer.

TidTil verwendet diese Angaben ausschließlich, um Einladungen, Teilnehmerlisten und die Zuordnung von Terminen innerhalb des gemeinsamen Kalenders zu ermöglichen. Solche Angaben können außerdem Bestandteil einer internen stabilen Teilnehmerkennung sein, solange Apple noch keine dauerhafte CloudKit-Datensatzkennung bereitstellt.

### Testzugang und technische Berechtigungsdaten

Für den einmaligen 14-tägigen Testzugang zu **TidTil Familie** verarbeitet die App technische Berechtigungsdaten. Dazu gehören insbesondere:

- Beginn und Ende des Testzeitraums,
- der aktuelle Status des Testzugangs,
- die Information, ob der Testzugang bereits verwendet wurde,
- eine gehashte iCloud-Kennung.

Diese Angaben werden in der öffentlichen Datenbank unseres iCloud-Containers gespeichert; andere Nutzer können den Datensatz nicht lesen. Für den kostenlosen Testzeitraum wird die gehashte iCloud-Kennung in CloudKit gespeichert. Die Angaben können auf dem Gerät zwischengespeichert werden. Sie enthalten keine Kalenderinhalte. Wir verwenden sie, um den Testzugang bereitzustellen, die verbleibende Testdauer zu bestimmen und eine mehrfache Nutzung zu verhindern. Außerdem werten wir Beginn und Status dieser Datensätze in der Summe aus, um zu zählen, wie viele Tests gestartet und in ein Abo umgewandelt wurden – ohne Namen, Apple-ID oder Kalenderinhalte und nicht für Werbung oder Tracking. Diese Zählung in der Summe ist von der freiwilligen Abo-Statistik getrennt, die weiterhin nur mit deiner Zustimmung erfolgt.

### 1.2 Lokale Speicherung und iCloud/CloudKit

TidTil verwendet **Core Data** für die lokale Datenhaltung und **Apple CloudKit** für die Synchronisierung. Die App arbeitet mit einem privaten CloudKit-Bereich für eigene Daten und einem geteilten CloudKit-Bereich für Daten, die andere mit dir teilen.

Die lokale Datenbank wird mit dem iOS-Dateischutz `CompleteUntilFirstUserAuthentication` geschützt. Das bedeutet, dass die Daten nach einem Neustart des Geräts erst nach der ersten Entsperrung verfügbar werden; danach kann iOS die Daten im erforderlichen Umfang auch für Hintergrund-Synchronisierung verwenden.

Für CloudKit gelten zusätzlich die Datenschutz- und Sicherheitsbestimmungen von Apple. TidTil betreibt keinen eigenen Anwendungsserver, an den deine privaten Kalenderinhalte zu Analyse- oder Werbezwecken übertragen werden.

Es gibt kein Tracking zu Werbezwecken und keine Drittanbieter-SDKs. Für den kostenlosen Testzeitraum wird eine gehashte iCloud-Kennung in CloudKit gespeichert.

### Abo-Statistik (freiwillig, standardmäßig aus)

In der App findest du unter „Datenschutz & Daten“ den Schalter **„Abo-Statistik teilen“**. Er ist standardmäßig **aus**. Nur wenn du ihn einschaltest, sendet die App zu den folgenden vier Ereignissen kurze Einträge an die öffentliche Datenbank unseres iCloud-Containers. Dasselbe Ereignis mit denselben Angaben meldet sie höchstens einmal pro Kalendertag. Unterscheiden sich die Angaben, etwa weil du die Abo-Seite von zwei verschiedenen Stellen aus öffnest, kann es mehrere Meldungen am selben Tag geben.

- die Abo-Seite wurde geöffnet (mit der Angabe, von wo aus),
- der kostenlose Test wurde gestartet,
- der Test ist abgelaufen,
- ein Abo wurde abgeschlossen (mit der Angabe, ob vorher getestet wurde).

Zu jedem Eintrag gehören Zeitpunkt, App-Version, Build-Nummer, iOS-Version und Gerätemodell. Der Eintrag selbst enthält keine Kennung. CloudKit vermerkt aber automatisch eine Kennung des Erstellers, die nur für unsere App gilt; dadurch ist der Eintrag pseudonym mit deinem iCloud-Konto verknüpft. Deinen Namen, deine Apple-ID oder E-Mail-Adresse erfahren wir dadurch nicht. **Nie dabei** sind Termine, Namen, Familienmitglieder oder andere Kalenderinhalte. Andere Nutzer können die Einträge nicht lesen.

Wir nutzen die freiwillige Statistik, um zu verstehen, wie der Weg vom Öffnen der Abo-Seite bis zum Abschluss verläuft. Wir verwenden die Einträge weder für Werbung noch zur Verfolgung deiner Aktivitäten in anderen Apps oder zur Profilbildung. Wie du die Übermittlung beendest und die Löschung anfordern kannst, steht in Abschnitt 1.9.

Rechtsgrundlage für diese freiwillige Abo-Statistik ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Du kannst sie jederzeit mit dem Schalter widerrufen. Der Widerruf ändert nichts an der Rechtmäßigkeit der vorherigen Verarbeitung.

### 1.3 Familienfreigabe und Synchronisierung

Die Familienfreigabe basiert auf **Apple CloudKit Sharing**. Wenn du einen Familienkalender freigibst, können die von dir eingeladenen und berechtigten Teilnehmer die freigegebenen Kalenderdaten sehen und – entsprechend der von TidTil verwendeten Freigabeberechtigung – bearbeiten.

Die Freigabe wird über Apples Systemdialog verwaltet. Nur Personen, die in die Freigabe aufgenommen wurden, erhalten Zugriff auf den gemeinsamen Kalender. Besitzer können Teilnehmer über die von Apple bereitgestellte Freigabeverwaltung entfernen; Teilnehmer können eine Freigabe verlassen.

Bei einer aktiven Freigabe können insbesondere gemeinsame Termine, lokal angelegte Familienpersonen und das für die Teilnehmeranzeige veröffentlichte Profilnamens-Verzeichnis zwischen den beteiligten Geräten synchronisiert werden.

### 1.4 Profilfoto und Fotoauswahl

Für die Auswahl eines Profilfotos verwendet TidTil Apples **System-Fotoauswahl (PhotosPicker)**. Die App erhält dabei nur Zugriff auf das von dir ausgewählte Bild und nicht automatisch auf deine gesamte Fotomediathek.

Das gewählte Bild wird für das Profil verkleinert und in den Profildaten gespeichert. Es wird nicht an einen eigenen TidTil-Server übertragen.

### „Zeit für uns“: Einladungen, Nachrichten und Fotos

Für die Date-Einladung („Zeit für uns“) legt TidTil eine **eigene CloudKit-Freigabe nur für zwei Personen** an. Einladung, Antwort und der daraus entstehende Termin liegen in einem eigenen Bereich, auf den ausschließlich du und die eingeladene Person Zugriff haben. Andere Familienmitglieder sehen ihn nicht, weil CloudKit ihnen diese Daten gar nicht ausliefert. Auch wir können die Inhalte nicht einsehen.

**Einladung und Nachrichten.** Gespeichert werden der vorgeschlagene Zeitraum, gegebenenfalls ein Gegenvorschlag, eine optionale Nachricht zur Einladung, der Status (offen, Gegenvorschlag, Zusage, Absage), Zeitstempel und die technischen Teilnehmerkennungen der beiden Personen. Ab Version 2.8.6 könnt ihr auch zu einem Gegenvorschlag eine Nachricht schreiben; auch sie ist freiwillig. Offene Einladungen, deren Zeitpunkt vorbei ist, löscht die App automatisch; abgeschlossene Einladungen nach 30 Tagen. Die Nachrichten werden jeweils mit gelöscht.

**Dein Foto (ab Version 2.8.6).** Du kannst deinem Partner bei „Zeit für uns“ ein Foto von dir zeigen. Das ist freiwillig. Ohne Foto steht dort dein Anfangsbuchstabe.

- **Auswahl:** Das geht unter „Meine Familie“ oder direkt in einer Einladung. Wählst du zum ersten Mal ein Foto aus, gibst du es damit für deinen Partner frei. Darauf weist die App vor der Auswahl hin. Das Profilfoto auf deiner Startseite ist davon getrennt und wird hier nicht geteilt.
- **Was geteilt wird:** TidTil speichert das Foto verkleinert und ohne Aufnahmeort, Kameradaten und Aufnahmezeit in deinem Profil, also auf dem Gerät und in deinem privaten iCloud-Bereich. Dein Partner bekommt eine Kopie davon im gemeinsamen Bereich für zwei Personen. Gibt es diesen Bereich noch nicht, wird sie mit eurer ersten Einladung geteilt. War iCloud beim Auswählen nicht erreichbar, holt TidTil das nach, wenn du die App wieder öffnest.
- **Ausschalten:** Schaltest du unter „Meine Familie“ den Schalter „Mein Profilbild zeigen“ aus, löscht TidTil die geteilte Kopie. Das Foto in deinem eigenen Profil bleibt, bis du es entfernst.
- **Löschen:** Mit „Foto entfernen“ löscht TidTil das Foto aus deinem Profil und die geteilte Kopie. Auch wenn du einen anderen Partner auswählst, wird die geteilte Kopie gelöscht.
- **Ohne Internetverbindung** verschwindet das Foto beim Partner erst, wenn sich beide Geräte wieder mit iCloud abgeglichen haben. Bildschirmfotos, die dein Partner gemacht hat, kann TidTil nicht löschen.

**Verschlüsselung.** Das Foto und die Nachricht, die die eingeladene Person zu einem Gegenvorschlag schreibt, legt TidTil in iCloud in zusätzlich verschlüsselten Feldern ab. Für die übrigen Angaben, auch für die Nachricht der einladenden Person, gilt die Standardverschlüsselung von iCloud.

**Freigabe beenden.** Unter „Datenschutz & Daten“ kannst du eine Date-Freigabe beenden. Hast du den gemeinsamen Bereich angelegt, wird er mit allen Einladungen, Nachrichten, Terminen und Fotos für euch beide gelöscht. Hat ihn die andere Person angelegt, verlässt du ihn: Dein Foto wird dort gelöscht, Einladungen, Nachrichten und Termine behält die andere Person. Wählst du nur einen anderen Partner aus, bleibt die frühere Freigabe bestehen, bis du sie beendest.

**Mitteilungen.** Über neue Einladungen und Antworten informiert dich TidTil mit einer **iOS-Mitteilung**. Ab Version 2.8.6 stellt Apple sie über iCloud auch zu, wenn die App geschlossen ist; den genauen Text erstellt TidTil auf deinem Gerät. Die Mitteilung kann den Namen der anderen Person, die Art der Antwort, Datum und Uhrzeit enthalten, aber weder eure Nachrichten noch Fotos. Eine Zahl am App-Symbol zeigt, wie viele Einladungen auf deine Antwort warten. Dafür merkt sich TidTil auf dem Gerät technische Kennungen dieser Einladungen.

Versionen vor 2.7 haben für Date-Einladungen zusätzlich einen kurzen Datensatz (Hash der Empfänger-Kennung, Art, Zeitstempel) in der öffentlichen Datenbank unseres iCloud-Containers angelegt. Die aktuelle Version legt solche Datensätze nicht mehr an und meldet beim Start die dafür früher eingerichteten CloudKit-Abos ab.

### Kalenderimport aus Apple Kalender (ab Version 2.6)

Mit dem Kalenderimport kannst du Termine aus Apples Kalender-App in TidTil übernehmen. Dafür nutzt TidTil Apples Schnittstelle **EventKit**. Erst wenn du im Import auf „Zugriff erlauben“ tippst, fragt iOS, ob TidTil auf deine Kalender zugreifen darf. Ohne diese Erlaubnis liest TidTil keine Kalenderdaten. Du kannst sie jederzeit in den iOS-Einstellungen unter TidTil widerrufen.

- **Nur lesen:** TidTil liest den Kalender ausschließlich, während du den Kalenderimport verwendest, und ändert, löscht oder ergänzt in Apple Kalender nichts.
- **Nur auf dem Gerät:** Angezeigt werden die Kalender, die auf deinem Gerät in Apple Kalender eingebunden sind (gegebenenfalls auch von anderen Konten), und deren Termine im gewählten Zeitraum ab heute. Das Lesen, Anzeigen und Auswählen geschieht ausschließlich auf deinem Gerät. Kalenderdaten aus Apple Kalender werden nicht an uns übermittelt.
- **Nur diese Angaben:** Von den Terminen, die du auswählst, übernimmt TidTil Titel, Beginn und Ende, ab Version 2.8 auch Ort und Notizen. Sehr lange Orte und Notizen werden gekürzt. Teilnehmer, Erinnerungen, Farben und sonstige Angaben werden nicht übernommen.
- **Zuerst privat:** Übernommene Termine werden wie selbst angelegte private Termine gespeichert, also lokal und in deinem privaten iCloud/CloudKit-Bereich (siehe 1.2). Für deine Familie werden sie erst sichtbar, wenn du einen Termin selbst freigibst.
- **Einmalig:** Es gibt keinen laufenden Abgleich. Spätere Änderungen in Apple Kalender werden nicht automatisch übernommen.

### 1.5 Mitteilungen und Erinnerungen

TidTil verwendet Apples Benachrichtigungssystem für:

- selbst gewählte Erinnerungen an Termine,
- Hinweise auf neu synchronisierte Familientermine, die dich betreffen,
- Hinweise auf Einladungen und Antworten bei „Zeit für uns“ (siehe 1.4),
- auf Wunsch einen Tagesüberblick (standardmäßig aus, einschaltbar unter „Mitteilungen“): eine lokale Mitteilung am Morgen mit allem, was heute ansteht. An freien Tagen bleibt sie still.

Diese Mitteilungen werden auf dem Gerät über `UNUserNotificationCenter` erstellt. Inhalte können den Termintitel, Datum, Uhrzeit und gegebenenfalls den Namen des Familienmitglieds enthalten, das den Termin angelegt hat.

CloudKit kann die App über System- bzw. Hintergrundbenachrichtigungen über Änderungen informieren. TidTil betreibt dafür keinen eigenen Push-Server.

Die Berechtigung für Mitteilungen wird über den iOS-Systemdialog erteilt. Hinweise auf neue Familientermine können zusätzlich in den TidTil-Einstellungen deaktiviert werden.

### 1.6 Geräteeinstellungen und UserDefaults

Einige nicht-inhaltliche Einstellungen werden lokal über Apples `UserDefaults` bzw. SwiftUI `AppStorage` gespeichert, insbesondere:

- gewählte Akzentfarbe,
- Einstellung für Hinweise auf neue Familientermine,
- eine technische Fortschrittsmarke, damit bereits verarbeitete CloudKit-Änderungen nicht mehrfach gemeldet werden,
- die Feiertags-Einstellung (aus, bundesweit oder ein Bundesland, gegebenenfalls mit örtlichen Feiertagen wie Mariä Himmelfahrt, Augsburger Friedensfest oder Fronleichnam in Teilen von Sachsen und Thüringen),
- die Einstellung „Arbeitswoche“ (Früh- oder Spätschicht, Bezugswoche und einzeln geänderte Wochen),
- die Einstellungen für den Tagesüberblick (ein oder aus, Uhrzeit),
- die Einstellungen der App-Sperre (ein oder aus, Wartezeit, siehe 1.15),
- deine Entscheidung zur Abo-Statistik und technische Zeitstempel, damit ein Ereignis nicht mehrfach übermittelt wird.

Feiertage und Arbeitswoche werden nur auf diesem Gerät gespeichert. Sie werden weder mit deiner Familie geteilt noch über iCloud/CloudKit synchronisiert.

Diese Einstellungen dienen ausschließlich der App-Funktion und werden nicht für Werbung oder Profiling verwendet.

### 1.7 Käufe, Abonnements und kostenloser Testzugang

**Der private Kalender von TidTil ist und bleibt vollständig kostenlos.** Ab Version 2.2 lässt sich der gemeinsame Familienkalender über ein optionales Abonnement (**TidTil Familie**) freischalten. Eingeladene Familienmitglieder benötigen kein eigenes Abo.

Vor dem Abschluss eines kostenpflichtigen Familienabonnements kann der Inhaber der Familienfreigabe **TidTil Familie einmalig 14 Tage kostenlos testen**. Der Testzeitraum beginnt erst mit der bewussten Aktivierung der Familienfreigabe und endet automatisch. Es findet keine automatische kostenpflichtige Verlängerung statt.

Die für den Testzugang erforderlichen technischen Berechtigungsdaten werden in der öffentlichen Datenbank unseres iCloud-Containers verarbeitet; andere Nutzer können den Datensatz nicht lesen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, da die Verarbeitung zur Bereitstellung des von dir angeforderten Testzugangs und zur Verwaltung der Zugangsberechtigung erforderlich ist. Rechtsgrundlage für die Auswertung von Beginn und Status dieser Datensätze in der Summe ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).

Kauf, Verlängerung, Wiederherstellung und Kündigung laufen **ausschließlich über Apple bzw. den App Store**. Zahlungsdaten wie Kreditkarten- oder Bankverbindungen werden von uns weder verarbeitet noch gespeichert und erreichen uns zu keinem Zeitpunkt.

Die Prüfung, ob ein gültiges kostenpflichtiges Abo vorliegt, findet **ausschließlich auf deinem Gerät** über Apples StoreKit statt. Dafür gibt es keinen eigenen TidTil-Server und keine Übermittlung von Zahlungsdaten an uns. Die davon getrennte Prüfung des einmaligen Testzugangs verwendet die oben beschriebenen technischen Berechtigungsdaten in iCloud/CloudKit. Wer TidTil bereits vor Version 2.2 genutzt hat, behält den Familienkalender dauerhaft kostenlos; auch diese Prüfung erfolgt lokal anhand des von Apple signierten Kaufnachweises.

### 1.8 Keine Werbung, kein Werbe-Tracking und keine Drittanbieter-SDKs

TidTil betreibt kein Tracking zu Werbezwecken (auch nicht im Sinne von Apples App Tracking Transparency) und verwendet keine Drittanbieter-SDKs.

- enthält TidTil keine Werbe-SDKs,
- enthält TidTil keine Drittanbieter-SDKs,
- verwendet TidTil keine Werbe-ID zur Nachverfolgung,
- erstellt TidTil keine Nutzerprofile für Werbe- oder Marketingzwecke,
- sendet TidTil Kalenderinhalte nicht an einen eigenen Analyse- oder Trackingdienst.

Apple kann im Rahmen seiner Betriebssystem-, iCloud-, CloudKit- und App-Store-Dienste eigene technische Daten verarbeiten. Dafür gelten die Datenschutzbestimmungen von Apple.

### 1.9 Speicherdauer und Löschung in der App

Die aktuelle App-Version behandelt Daten insbesondere wie folgt:

- Eigene einmalige Termine werden grundsätzlich bis zur manuellen Löschung gespeichert; einmalige Termine, deren Ende mehr als **30 Tage** zurückliegt, werden von der App automatisch aus dem eigenen privaten Store entfernt.
- Wiederkehrende Termine, Geburtstage und Jahrestage werden nicht durch diese automatische 30-Tage-Bereinigung gelöscht.
- Termine aus einem von anderen Personen geteilten Kalender werden nicht von deinem Gerät automatisch für alle Beteiligten gelöscht.
- Einzelne Termine können direkt in der App gelöscht werden.
- „Alle meine Termine löschen“ entfernt die eigenen Termine aus dem privaten Bereich.
- „App vollständig zurücksetzen“ entfernt bzw. leert die eigenen Termine, eigenen Personen-Einträge und Profildaten. Daten anderer Teilnehmer im gemeinsamen Kalender werden dadurch nicht pauschal gelöscht.
- **„Zeit für uns“:** Wann Einladungen, Nachrichten und dein Foto gelöscht werden, steht in Abschnitt 1.4. „App vollständig zurücksetzen“ entfernt auch dein Foto samt geteilter Kopie und beendet deine Date-Freigaben. Löschst du nur die App, bleibt die geteilte Kopie bei deinem Partner. Schalte das Foto vorher aus, wenn du das nicht möchtest.
- Eine bestehende CloudKit-Freigabe muss gegebenenfalls zusätzlich über die Familien-/Freigabeverwaltung beendet oder verlassen werden.
- Das bloße Löschen der App vom iPhone bedeutet **nicht zwingend**, dass bereits in iCloud/CloudKit gespeicherte Daten gelöscht werden.
- Beginn, Ende und Status des Testzugangs werden so lange gespeichert, wie dies für seine Bereitstellung und Abwicklung erforderlich ist. Dieselbe Speicherung ermöglicht uns die oben beschriebene Zählung in der Summe. Die Information, dass der einmalige Testzugang bereits verwendet wurde, bleibt gespeichert, solange dies erforderlich ist, um eine erneute Nutzung zu verhindern. Gesetzliche Löschungsansprüche bleiben unberührt.
- **Freiwillige Abo-Statistik** (Abschnitt 1.2). Wenn du „Abo-Statistik teilen“ ausschaltest, sendet die App keine neuen Statistikmeldungen mehr. Der Schalter löscht bereits übermittelte Einträge in CloudKit nicht automatisch. Die App legt für diese Einträge keine feste Löschfrist fest. Für Auskunft oder Löschung kannst du uns direkt an {{< email >}} schreiben. Bitte sende uns dafür keine Kalenderinhalte und kein Passwort.

### 1.10 Kinder und andere Personen ohne eigenes Gerät

Eltern oder andere berechtigte Nutzer können Personen – insbesondere Kinder ohne eigenes Gerät – innerhalb der Familie anlegen und ihnen Termine zuordnen. Dabei werden je nach Nutzung Name, interne Kennung, gegebenenfalls Bilddaten und Terminzuordnungen verarbeitet.

Wenn der Kalender mit anderen Familienmitgliedern geteilt wird, können diese Daten für die eingeladenen Teilnehmer sichtbar und bearbeitbar sein. Bitte trage personenbezogene Daten anderer Personen nur ein, wenn du hierzu berechtigt bist.

TidTil verwendet diese Angaben nicht für Werbung, Tracking oder Profiling.

### 1.11 Feedback-Formular in der App

Die App enthält ein Formular, über das du einen Fehler melden oder eine Idee schicken kannst. Die Übermittlung erfolgt **ausschließlich dann, wenn du das Formular bewusst absendest**.

Dabei werden verarbeitet:

- **Titel und Nachricht**, die du selbst verfasst
- ein **Screenshot**, sofern du selbst einen anhängst
- **App-Version, Build-Nummer, iOS-Version und Gerätemodell**, damit sich ein gemeldeter Fehler nachstellen lässt
- der Zeitpunkt der Übermittlung

Diese Meldungen werden in der **öffentlichen Datenbank unseres iCloud-Containers** gespeichert. Zugriff darauf haben ausschließlich wir als Anbieter, um dir zu antworten und den Fehler zu beheben; andere Nutzer der App können deine Meldung nicht einsehen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Fehlerbehebung und Verbesserung der App) bzw. deine Einwilligung durch das bewusste Absenden.

CloudKit ordnet jede Meldung einer pseudonymen Erstellerkennung zu. Dadurch lassen sich Text, technische Angaben und ein angehängter Screenshot demselben iCloud-Konto innerhalb von TidTil zuordnen. Aus der Kennung erhalten wir weder deinen Namen noch deine E-Mail-Adresse.

TidTil fügt deinen Namen, dein Profilfoto, deine Termine und Angaben zu Familienmitgliedern nicht automatisch hinzu. Achte beim Schreiben und bei der Auswahl eines Screenshots darauf, welche persönlichen Angaben du mit uns teilst.

Wir speichern die Meldungen nur so lange, wie es zur Bearbeitung erforderlich ist. Auf Wunsch löschen wir deine Meldung – schreib uns dazu einfach an die unten genannte Adresse.

### 1.12 Widgets auf dem Home-Bildschirm

TidTil bietet Widgets für den Home-Bildschirm („Als Nächstes“ und „Heute bei uns“). Damit ein Widget etwas anzeigen kann, legt die App eine kleine Datei in einem nur für TidTil und seine Widgets zugänglichen Bereich auf dem Gerät ab (App Group). Darin stehen ausschließlich:

- Titel, Beginn und Ende von **Familienterminen** der nächsten sieben Tage,
- gegebenenfalls der Name der zugeordneten Person,
- die gewählte Akzentfarbe und ein Ablaufzeitpunkt.

**Private Termine und Termine aus „Zeit für uns“ landen nie im Widget.** Ohne bestätigte Familienfreigabe zeigt das Widget keine Termine. Die Datei wird mit dem strengsten iOS-Dateischutz (`complete`) gespeichert, ist also nur bei entsperrtem Gerät lesbar, und wird nicht an uns übermittelt. Das Widget greift nicht selbst auf iCloud zu. Die Termindetails sind als privat gekennzeichnet, sodass iOS sie auf dem gesperrten Bildschirm ausblenden kann.

Bitte beachte: Was ein Widget anzeigt, ist auf dem Home-Bildschirm für jeden sichtbar, der das entsperrte Gerät in der Hand hat.

### 1.13 Siri und Kurzbefehle

Du kannst Termine per Siri oder über die Kurzbefehle-App eintragen. Dafür nutzt TidTil Apples **App-Intents**-Schnittstelle. Die Spracherkennung übernimmt Apple; dafür gelten die Datenschutzbestimmungen von Apple. TidTil selbst erhält nur das Ergebnis: Titel, Beginn, gegebenenfalls Ende, „Privat oder Familie“ und gegebenenfalls ein Familienmitglied.

Damit Siri Familienmitglieder beim Namen erkennt, stellt TidTil Siri die **Namen der Familienmitglieder** zur Verfügung. Gespeichert wird ein Termin erst, nachdem du die Zusammenfassung bestätigt hast, und nur bei **entsperrtem Gerät**. Der Termin wird wie ein in der App angelegter Termin gespeichert (siehe 1.2 und 1.3).

### 1.14 Diagnose

Unter „Gut zu wissen“ gibt es eine Diagnose-Ansicht. Sie zeigt technische Zustände der Synchronisierung und der Mitteilungen, zum Beispiel ob die Anmeldung für Mitteilungen geklappt hat und wann zuletzt etwas empfangen wurde. Diese Angaben werden **nur auf deinem Gerät** gespeichert.

Die Diagnose enthält keine Namen und keine Termininhalte, das Mitteilungs-Token nie im Klartext und von Konto-Kennungen höchstens die ersten sechs Zeichen und die Länge. Sie verlässt dein Gerät nur, wenn du sie selbst mit „Alles kopieren“ in die Zwischenablage legst und zum Beispiel per E-Mail an uns schickst.

### 1.15 App-Sperre (Face ID, Touch ID oder Gerätecode)

Unter „App-Sperre“ in den App-Einstellungen kannst du TidTil mit Face ID, Touch ID, Optic ID oder dem Gerätecode schützen. Die App-Sperre ist **standardmäßig aus**.

- Die Prüfung übernimmt iOS über Apples Schnittstelle **LocalAuthentication**. TidTil erhält nur das Ergebnis „erfolgreich“ oder „nicht erfolgreich“. **Gesichts- oder Fingerabdruckdaten erhält TidTil nie**; sie verlassen das Gerät nicht.
- Es wird immer mit Rückfall auf den Gerätecode geprüft. Ohne Gerätecode lässt sich die Sperre nicht einschalten; wird der Code später entfernt, schaltet sie sich beim nächsten Öffnen aus.
- Gespeichert werden nur deine Einstellungen (ein oder aus, Wartezeit „Sofort“, „Nach 1 Minute“ oder „Nach 15 Minuten“), lokal auf dem Gerät. Sie werden nicht synchronisiert.
- Die Sperre verdeckt die Oberfläche der App, auch die Vorschau im App-Umschalter. Sie verschlüsselt nichts zusätzlich; deine Daten sind unabhängig davon durch den iOS-Dateischutz geschützt (siehe 1.2). Synchronisierung, Erinnerungen, Mitteilungen und Widgets laufen weiter und können Termininhalte weiterhin anzeigen.

## 2. Datenschutz auf der TidTil-Website

### 2.1 Hosting über GitHub Pages

Wenn du tidtil.app öffnest, ruft dein Browser die Seite und die zugehörigen Dateien bei **GitHub Pages** ab. Dafür benötigt der Server deine IP-Adresse. Ohne diese Verbindung kann er die Seite nicht ausliefern. GitHub protokolliert die IP-Adresse für Sicherheitszwecke. Auch Zeitpunkt, angeforderte Datei sowie technische Angaben zum Browser können verarbeitet werden.

Die Verarbeitung erfolgt zur sicheren, stabilen und technisch zuverlässigen Bereitstellung der Website auf Grundlage unseres berechtigten Interesses gemäß Art. 6 Abs. 1 lit. f DSGVO.

GitHub legt die Speicherdauer nach dem jeweiligen Zweck und gesetzlichen Pflichten fest. Für die Sicherheitsprotokolle von Pages nennt GitHub keine feste Zahl von Tagen. Einzelheiten stehen in der [Dokumentation zu GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) und in der [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### 2.2 Schriftarten und Bilder

Die Website lädt die Schriftarten **Cormorant Garamond und Jost** sowie ihre Bilder direkt von tidtil.app. Die Bildauswahl und die vergrößerten App-Ansichten funktionieren im Browser. Es werden keine externen Schrift- oder Videodienste eingebunden.

Die Schriftdateien werden unter der jeweiligen **SIL Open Font License (OFL)** verwendet. Die Lizenztexte werden zusammen mit den Schriftdateien bereitgestellt.

### 2.3 Keine eigene Webanalyse und keine Werbetracker

Nach dem derzeitigen Stand der Website verwenden wir **keine eigene Webanalyse, kein Google Analytics, keine Werbe-Cookies und keine Werbetracker**.

Auf Unterseiten mit der Auswahl „Darstellung“ speichert dein Browser deine ausdrückliche Wahl „Hell“ oder „Dunkel“ im lokalen Speicher (`localStorage`, Schlüssel `tt-theme`). Die Unterseiten lesen diese Einstellung bei weiteren Besuchen. Sie wird nicht übermittelt. „Automatisch“ oder das Löschen der Websitedaten entfernt den Eintrag. Die Startseite greift darauf nicht zu. Die Speicherung und der Zugriff sind für die gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).

### 2.4 Kontaktaufnahme per E-Mail

Wenn du uns per E-Mail kontaktierst, verarbeiten wir die von dir übermittelten Angaben, insbesondere deine E-Mail-Adresse, den Nachrichteninhalt und gegebenenfalls deinen Namen, um deine Anfrage zu beantworten.

Soweit die Anfrage auf einen Vertrag oder vorvertragliche Maßnahmen gerichtet ist, erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. In anderen Fällen erfolgt sie auf Grundlage unseres berechtigten Interesses an der Bearbeitung von Anfragen gemäß Art. 6 Abs. 1 lit. f DSGVO.

Eine E-Mail ist freiwillig. Für eine Antwort brauchen wir deine Kontaktadresse und dein Anliegen. Maßgeblich für die Aufbewahrung sind die Bearbeitung deiner Anfrage und mögliche Rückfragen. Darüber hinaus können gesetzliche Aufbewahrungspflichten oder die Klärung konkreter Rechtsansprüche eine längere Speicherung erfordern.

### 2.5 Links zum App Store und zu sozialen Netzwerken

Die Links zu Apple, Instagram, Threads, TikTok und Pinterest öffnen externe Angebote. Wir binden keine Social-Media-Plugins ein. Wenn du einem Link folgst, erhält der jeweilige Anbieter für den Aufruf unter anderem deine IP-Adresse. Bist du dort angemeldet, kann er den Besuch deinem Konto zuordnen.

Die App-Store-Links enthalten feste Kennungen für den Anbieter und die Platzierung des Links, etwa oben auf der Startseite. Sie sind für alle Besucher an derselben Stelle gleich. Apple kann darüber Downloads zuordnen und uns zusammengefasste [Kampagnenstatistiken](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) anzeigen. Unser berechtigtes Interesse liegt darin, zu erkennen, über welche Links Menschen TidTil finden (Art. 6 Abs. 1 lit. f DSGVO).

## 3. Empfänger und Drittlandverarbeitung

Technisch erforderliche Daten können – abhängig von der genutzten Funktion – insbesondere von folgenden Empfängern verarbeitet werden:

- **Apple** für iCloud, CloudKit, CloudKit Sharing, Push-/Systembenachrichtigungen, Siri/Kurzbefehle und StoreKit/App Store,
- **von dir eingeladene Familienmitglieder** für gemeinsam freigegebene Kalenderdaten,
- **die Person, die du als Partner auswählst oder deren Date-Einladung du erhältst**, für Einladungen, Nachrichten, Termine und dein freigegebenes Foto bei „Zeit für uns“,
- **GitHub** für das Hosting dieser Website,
- **unser E-Mail-Anbieter** für den Versand und Empfang von Nachrichten.

**Übermittlungen außerhalb des EWR.** GitHub und Apple können Daten unter anderem in den USA verarbeiten. Für Übermittlungen an teilnehmende US-Unternehmen im Geltungsbereich des EU-US Data Privacy Framework gilt der [Angemessenheitsbeschluss der EU-Kommission](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) (Art. 45 DSGVO). GitHub gibt an, für dieses Programm [zertifiziert](https://www.dataprivacyframework.gov/list) zu sein. Für Übermittlungen in Länder ohne angemessenes Schutzniveau verwendet GitHub nach eigenen Angaben grundsätzlich die [EU-Standardvertragsklauseln](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj) (Art. 46 DSGVO). Weitere Angaben und Kontaktmöglichkeiten findest du in der [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

Für Personen im EWR nennt [Apple](https://www.apple.com/de/legal/privacy/de-ww/) Apple Distribution International Limited in Irland als Verantwortliche für die dort beschriebenen Verarbeitungen. Für internationale Übermittlungen verweist Apple auf die Standardvertragsklauseln. Eine Kopie kannst du [bei Apple anfordern](https://www.apple.com/privacy/contact/). Bei Fragen zu den Garantien kannst du auch uns kontaktieren.

## 4. Rechtsgrundlagen

Soweit die DSGVO anwendbar ist, stützen wir die Verarbeitung insbesondere auf:

- **Art. 6 Abs. 1 lit. a DSGVO** für die freiwillige Abo-Statistik,
- **Art. 6 Abs. 1 lit. b DSGVO**, soweit die Verarbeitung zur Bereitstellung von App-Funktionen, Synchronisierung, Testzugängen, Käufen und Abonnements oder zur Bearbeitung vertragsbezogener Anfragen erforderlich ist,
- **Art. 6 Abs. 1 lit. f DSGVO**, soweit die Verarbeitung zur sicheren und zuverlässigen Bereitstellung der Website oder zur Bearbeitung allgemeiner Anfragen erforderlich ist,
- **Art. 6 Abs. 1 lit. f DSGVO**, soweit Beginn und Status der Datensätze zum Testzugang in der Summe ausgewertet werden, um zu zählen, wie viele Tests gestartet und in ein Abo umgewandelt wurden.

Soweit eine Verarbeitung ausschließlich durch eine freiwillige Funktion ausgelöst wird – etwa das Auswählen eines Profilfotos, das Teilen eines Fotos oder einer Nachricht bei „Zeit für uns“, das Aktivieren einer Erinnerung, das Übernehmen von Terminen aus Apple Kalender, das Einladen von Familienmitgliedern, das Hinzufügen eines Widgets, das Eintragen per Siri oder das Einschalten der App-Sperre – erfolgt die Verarbeitung nur, wenn du diese Funktion aktiv nutzt.

## 5. Deine Rechte

Soweit die gesetzlichen Voraussetzungen erfüllt sind, stehen dir insbesondere folgende Rechte zu:

- Auskunft über deine personenbezogenen Daten,
- Berichtigung unrichtiger Daten,
- Löschung,
- Einschränkung der Verarbeitung,
- Datenübertragbarkeit,
- Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen,
- Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft,
- Beschwerde bei einer zuständigen Datenschutzaufsichtsbehörde.

**Dein Widerspruchsrecht.** Wenn wir Daten aufgrund eines berechtigten Interesses verarbeiten, kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen. Schreibe uns dazu an {{< email >}}. Wir beenden dann die Verarbeitung. Ausnahmen gelten, wenn wir zwingende schutzwürdige Gründe nachweisen können, die deine Interessen, Rechte und Freiheiten überwiegen, oder wenn wir die Daten für die Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen.

Du kannst dich zum Beispiel [bei der Datenschutzaufsicht in Bremen beschweren](https://www.datenschutz.bremen.de/wir-ueber-uns/online-meldungen/beschwerdeformular-15253).

Ein wesentlicher Teil der privaten App-Daten liegt ausschließlich in deinem Apple-/iCloud-Bereich. Da TidTil keinen eigenen Backend-Server für diese Kalenderinhalte betreibt, können wir diese Daten nicht wie ein klassischer Cloudanbieter zentral für dich auslesen. Viele Daten können direkt über die App und die Apple-/iCloud-Funktionen verwaltet werden.

## 6. Änderungen dieser Datenschutzerklärung

Wir passen diese Datenschutzerklärung an, wenn sich Funktionen, technische Abläufe, eingesetzte Dienste oder rechtliche Anforderungen ändern. Die jeweils aktuelle Fassung ist auf dieser Seite verfügbar. Das Aktualisierungsdatum steht am Anfang der Erklärung.

## Kontakt

Bei Fragen zum Datenschutz erreichst du uns unter: {{< email >}}
