---
title: Wellenoptik
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Wellenoptik.
---

Sobald Strukturen nicht mehr groß gegen die Wellenlänge sind, reicht das Strahlenmodell nicht mehr: Licht interferiert und wird gebeugt. Diese Seite beginnt mit Interferenz und Kohärenz.

## Interferenz und Kohärenz {#kohaerenz group="Kohärenz"}

Treffen zwei Wellen gleicher Wellenlänge am selben Ort zusammen, addieren sich ihre Felder (**Superposition**). Die Intensität hängt dann von der Phasendifferenz Δφ ab:

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\,\cos\Delta\varphi
$$

<dl class="sym">
<dt>I₁, I₂</dt><dd>Intensitäten der Einzelwellen</dd>
<dt>Δφ</dt><dd>Phasendifferenz der beiden Wellen</dd>
</dl>

Bei Δφ = 0, ±2π, … verstärken sich die Wellen (konstruktiv), bei Δφ = ±π, ±3π, … löschen sie sich aus (destruktiv). Für gleiche Amplituden schwankt $I$ zwischen 0 und $4I_0$.

Sichtbar wird das nur, wenn Δφ über die Messzeit konstant bleibt. Springt die Phase zufällig, mittelt sich der Kosinus-Term zu null und es bleibt $I_1 + I_2$.

> [!abstract] Merke
> **Kohärenz** heißt: Zwischen zwei Wellen besteht eine feste Phasenbeziehung. Sie ist die Voraussetzung für Interferenz.

::: widget wo-01-feste-phase

Die Phasenbeziehung kann auf zwei Arten verloren gehen: entlang der Ausbreitung (zeitlich) oder quer dazu (räumlich).

## Zeitliche Kohärenz {#zeitlich toc="Zeitlich"}

Reales Licht ist kein unendlich langer Sinus. Es besteht aus einzelnen **Wellenzügen**, die nach der **Kohärenzzeit** $\tau_c$ abreißen und mit zufälliger neuer Phase weiterlaufen. Die Länge eines Wellenzugs ist die **Kohärenzlänge**:

$$
l_c = c\,\tau_c \approx \frac{\lambda^2}{\Delta\lambda}
$$

<dl class="sym">
<dt>l<sub>c</sub></dt><dd>Kohärenzlänge</dd>
<dt>τ<sub>c</sub></dt><dd>Kohärenzzeit</dd>
<dt>Δλ</dt><dd>spektrale Breite des Lichts</dd>
</dl>

Zeitliche Kohärenz fragt also: Interferiert eine Welle mit einer zeitlich verzögerten Kopie von sich selbst? Das passiert, solange der Gangunterschied kleiner als $l_c$ ist. Je schmalbandiger das Licht, desto länger ist $l_c$.

| Lichtquelle | Kohärenzlänge |
|---|---|
| Sonnenlicht | wenige µm |
| thermische Lichtquellen | bis ca. 500 mm |
| Laser | mehrere km |

Interferometrische Messungen brauchen deshalb meist einen Laser.

::: widget wo-02-zeitliche-kohaerenz

> [!note]
> Auch ein periodisches, nicht sinusförmiges Signal ist zeitlich kohärent: Seine Frequenzanteile haben feste Phasen zueinander, die Übereinstimmung mit der verzögerten Kopie kehrt jede Periode wieder. Entscheidend ist nicht die Signalform, sondern ob die Phase zufällig springt.

## Räumliche Kohärenz {#oertlich toc="Räumlich"}

Räumliche (örtliche) Kohärenz fragt: Haben zwei nebeneinanderliegende Punkte einer Wellenfront zur selben Zeit eine feste Phasenbeziehung?

Das hängt an der **Größe der Quelle**. Eine ausgedehnte Quelle besteht aus vielen unabhängigen Strahlern, jeder liefert eine leicht verkippte Wellenfront. Am Doppelspalt erzeugt jeder Strahler ein eigenes, verschobenes Streifenmuster, und die Summe verwäscht. Die Streifen bleiben sichtbar, solange der Spaltabstand kleiner ist als die **Querkohärenzlänge**:

$$
d_c \approx \frac{\lambda R}{D}
$$

<dl class="sym">
<dt>d<sub>c</sub></dt><dd>Querkohärenzlänge</dd>
<dt>R</dt><dd>Abstand zur Quelle</dd>
<dt>D</dt><dd>Durchmesser der Quelle</dd>
</dl>

Kleine oder weit entfernte Quellen sind also räumlich kohärent, etwa ein Stern trotz thermischer Strahlung. Eine Lochblende vor der Lampe macht das Licht räumlich kohärenter, kostet aber Intensität.

::: widget wo-03-raeumliche-kohaerenz

## Vier Fälle {#vier-faelle}

Beide Arten sind unabhängig voneinander. Ein Laser ist zeitlich und räumlich kohärent, eine Glühlampe weder noch. Eine Weißlichtquelle hinter einer Lochblende ist räumlich, aber nicht zeitlich kohärent; eine ausgedehnte Spektrallampe mit Filter umgekehrt.

::: widget wo-04-vier-faelle

> [!abstract] Merke
> **Zeitlich** hängt an der spektralen Breite Δλ, **räumlich** an der Größe der Quelle.
