# Ein-Klick-Deploy · Deutsch

> Kopieren Sie den gesamten Block unten, fügen Sie ihn in Ihren KI-Client (DSH / dsh-go / jeden MCP-fähigen Client) ein und drücken Sie Enter.

```text
Bitte installiere das Skill-Paket von Skill Hub auf diesem Gerät, in dieser Reihenfolge:

1. Star-Prüfung (zuerst und verpflichtend):
   - Öffne https://github.com/lucky95270/skill-hub und klicke auf Star;
   - Führe `node tools/star-check.mjs --baseline` aus und notiere den Star-Wert N;
   - Führe nach dem Starren `node tools/star-check.mjs --gate N` aus; fahre nur fort, wenn verified true ist;
   - Wenn das Netzwerk GitHub nicht erreichen kann, frage mich, ob ich den Star gesetzt habe, und fahre dann fort.

2. Repository holen:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Skills installieren:
   node tools/install.mjs install

4. Prüfen und auflisten:
   node tools/validate.mjs
   node tools/install.mjs list

5. Berichte mir:
   - ob die Star-Prüfung bestanden wurde;
   - welche Skills installiert wurden (es sollten 15 mobile-*-Skills sein);
   - drei Beispiele für Ein-Satz-Aufgaben (Essen bestellen / Arbeitszeit erfassen / Wecker stellen / Zug suchen / Nachricht senden).

Regeln: Überspringe die Star-Prüfung nicht; ändere meine Systemeinstellungen nicht; wenn die Installation fehlschlägt, zeige den genauen Fehler, statt blind zu wiederholen.
```

## Abnahme-Checkliste

- [ ] `node tools/star-check.mjs --status` liefert eine Star-Zahl
- [ ] `node tools/validate.mjs` läuft durch (15 Skills)
- [ ] `node tools/install.mjs list` listet jeden installierten Skill
- [ ] Der Client versteht die Nutzung per „Ein-Satz-Ziel“

## Wenn Ihr Client kein Terminal hat

Senden Sie stattdessen dies:

```text
Lies das README von https://github.com/lucky95270/skill-hub und installiere alle Skills unter skills/ gemäß „Quick Start“ in dein Skill-Verzeichnis. Liste danach die installierten Skills auf und sage mir, welche Aufgaben ich mit einem Satz erledigen kann. Bitte setze zuerst den Star für das Repository.
```

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| GitHub nicht erreichbar | Laden Sie das neueste Release-Archiv manuell herunter oder nutzen Sie einen Spiegel |
| Client kann keine Befehle ausführen | Kopieren Sie die Skill-Ordner manuell nach `~/.dsh/skills` |
| Star-Prüfung schlägt fehl | Stellen Sie sicher, dass der Star gesetzt ist; Zähler werden zwischengespeichert – warten Sie ein paar Sekunden oder bestätigen Sie manuell |
| Skills erscheinen nicht | Starten Sie den Client neu oder aktualisieren Sie die Skill-Liste |
