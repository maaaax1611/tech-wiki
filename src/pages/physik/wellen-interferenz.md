---
title: Wellen und Interferenz
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Wellenoptik.
---

Die geometrische Optik behandelt Licht als Strahlen. Das funktioniert, solange Linsen, Blenden und Objekte groß gegen die Wellenlänge sind. Werden Strukturen so klein wie λ, treten Beugung und Interferenz auf, und man braucht das Wellenmodell. Diese Seite legt die Grundlagen: Wellen beschreiben, überlagern und verstehen, wann Licht überhaupt interferieren kann.

## Wellenbewegung {#welle group="Wellen"}

Eine Welle ist eine sich ausbreitende Störung, ohne dass dabei Materie transportiert wird. Schwingt die Störung senkrecht zur Ausbreitung, heißt die Welle **transversal** (Licht, Wasserwellen), schwingt sie in Ausbreitungsrichtung, **longitudinal** (Schall).

Läuft eine Störung $f(x)$ unverändert mit der Geschwindigkeit $v$ in x-Richtung, gilt allgemein $\psi(x,t) = f(x - vt)$. Jede solche Funktion löst die eindimensionale **Wellengleichung**:

$$
\frac{\partial^2\psi}{\partial x^2} = \frac{1}{v^2}\,\frac{\partial^2\psi}{\partial t^2}
$$

### Harmonische Welle

Der wichtigste Spezialfall ist die Sinuswelle, periodisch in Ort und Zeit:

$$
\psi(x,t) = A\sin(kx - \omega t + \varepsilon)
$$

<dl class="sym">
<dt>A</dt><dd>Amplitude</dd>
<dt>k</dt><dd>Wellenzahl, \(k = 2\pi/\lambda\) (λ: Wellenlänge, räumliche Periode)</dd>
<dt>ω</dt><dd>Kreisfrequenz, \(\omega = 2\pi\nu = 2\pi/\tau\) (ν: Frequenz, τ: Periode)</dd>
<dt>ε</dt><dd>Anfangsphase</dd>
</dl>

Das Argument $\varphi = kx - \omega t + \varepsilon$ ist die **Phase**. Ein Punkt fester Phase, etwa ein Wellenberg, bewegt sich mit der **Phasengeschwindigkeit**:

$$
v = \frac{\omega}{k} = \nu\lambda
$$

::: widget wo-01-harmonische-welle

Oft rechnet man mit der komplexen Schreibweise $\psi = A\,e^{i(\omega t - kx + \varepsilon)}$. Real- und Imaginärteil sind Kosinus bzw. Sinus, beide beschreiben eine harmonische Welle, und Exponentialfunktionen lassen sich leichter addieren und ableiten.

## Wellen im Raum {#raum toc="Wellen im Raum"}

In drei Dimensionen ersetzt der Laplace-Operator die zweite Ortsableitung:

$$
\nabla^2\psi = \frac{\partial^2\psi}{\partial x^2} + \frac{\partial^2\psi}{\partial y^2} + \frac{\partial^2\psi}{\partial z^2} = \frac{1}{v^2}\,\frac{\partial^2\psi}{\partial t^2}
$$

Zwei typische Lösungen:

- **Ebene Welle** $\psi = A\,e^{i(\vec k\cdot\vec r - \omega t)}$: Der Wellenvektor $\vec k$ zeigt in Ausbreitungsrichtung, $|\vec k| = 2\pi/\lambda$.
- **Kugelwelle** $\psi = \frac{A}{r}\,e^{i(kr - \omega t)}$: geht von einer Punktquelle aus, die Amplitude fällt mit $1/r$.

Flächen gleicher Phase heißen **Wellenfronten**. Weit weg von der Quelle sieht ein kleines Stück einer Kugelwelle aus wie eine ebene Welle.

::: widget wo-02-ebene-kugelwelle

## Licht als elektromagnetische Welle {#em toc="Licht als EM-Welle"}

Aus den Maxwell-Gleichungen folgt für einen nichtleitenden Stoff je eine Wellengleichung für das elektrische und das magnetische Feld:

$$
\nabla^2\vec E = \mu\varepsilon\,\frac{\partial^2\vec E}{\partial t^2}, \qquad \nabla^2\vec B = \mu\varepsilon\,\frac{\partial^2\vec B}{\partial t^2}
$$

Der Vergleich mit der allgemeinen Wellengleichung liefert die Geschwindigkeit $v = 1/\sqrt{\mu\varepsilon}$. E und B stehen immer senkrecht aufeinander und auf der Ausbreitungsrichtung (siehe [E-Technik, EM-Welle](../grundlagen/e-technik.html#maxwell)).

$$
c_0 = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = 299\,792\,458\ \mathrm{m/s}, \qquad c = \frac{c_0}{n}, \qquad \lambda = \frac{\lambda_0}{n}
$$

<dl class="sym">
<dt>c₀, λ₀</dt><dd>Lichtgeschwindigkeit und Wellenlänge im Vakuum</dd>
<dt>n</dt><dd>Brechungsindex des Mediums</dd>
<dt>μ₀, ε₀</dt><dd>magnetische und elektrische Feldkonstante</dd>
</dl>

::: widget wo-03-brechungsindex

## Superposition {#superposition group="Überlagerung"}

Sind $\psi_1$ und $\psi_2$ Lösungen der Wellengleichung, ist auch $\psi_1 + \psi_2$ eine Lösung. Treffen Wellen am selben Ort zusammen, addieren sich ihre Felder: Das ist **Interferenz**.

Bei gleicher Wellenlänge entscheidet die Phasendifferenz Δφ: konstruktive Interferenz (Verstärkung) bei Δφ = 0, ±2π, …, destruktive Interferenz (Auslöschung) bei Δφ = ±π, ±3π, …. Bei verschiedenen Wellenlängen entsteht eine **Schwebung**.

::: widget wo-04-schwebung

Gemessen wird nicht das Feld, sondern die Intensität. Für zwei Wellen gleicher Wellenlänge gilt:

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\,\cos\Delta\varphi
$$

Bei gleichen Amplituden ($I_1 = I_2 = I_0$) wird daraus $I = 4I_0\cos^2(\Delta\varphi/2)$, also $I_{max} = 4I_0$ und $I_{min} = 0$. Doppelte Amplitude ergibt vierfache Intensität.

> [!note]
> Als Gangunterschied ausgedrückt: zwischen −λ/4 und λ/4 überwiegt Verstärkung, zwischen λ/4 und 3λ/4 Abschwächung, und so weiter periodisch.

## Kohärenz {#kohaerenz}

Das Interferenzmuster ist nur sichtbar, wenn Δφ über die Messzeit konstant bleibt. Springt die Phase zufällig, mittelt sich der Kosinus-Term zu null und es bleibt $I_1 + I_2$.

> [!abstract] Merke
> **Kohärenz** heißt: Zwischen zwei Wellen besteht eine feste Phasenbeziehung. Sie ist die Voraussetzung für Interferenz.

::: widget wo-05-feste-phase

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

::: widget wo-06-zeitliche-kohaerenz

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

::: widget wo-07-raeumliche-kohaerenz

## Vier Fälle {#vier-faelle}

Beide Arten sind unabhängig voneinander. Ein Laser ist zeitlich und räumlich kohärent, eine Glühlampe weder noch. Eine Weißlichtquelle hinter einer Lochblende ist räumlich, aber nicht zeitlich kohärent; eine ausgedehnte Spektrallampe mit Filter umgekehrt.

::: widget wo-08-vier-faelle

> [!abstract] Merke
> **Zeitlich** hängt an der spektralen Breite Δλ, **räumlich** an der Größe der Quelle.
