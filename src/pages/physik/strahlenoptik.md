---
title: Strahlenoptik
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Geometrische Optik.
---

In der Strahlenoptik (geometrischen Optik) beschreibt man die Ausbreitung von Licht näherungsweise durch Lichtstrahlen. Das funktioniert, solange alle Strukturen groß gegen die Wellenlänge sind; sonst braucht man das Wellenmodell (siehe [Wellen und Interferenz](wellen-interferenz.html)). Diese Seite behandelt die Grundphänomene: Ausbreitung, Reflexion, Brechung, Totalreflexion und Dispersion. Linsen und Abbildung folgen auf der nächsten Seite.

## Ausbreitung des Lichts {#ausbreitung group="Grundlagen"}

Eine Lichtquelle sendet ein **Lichtbündel** aus, das sich in einem Raumwinkel ΔΩ ausbreitet. Ein **Lichtstrahl** ist der Grenzfall eines unendlich schmalen Bündels:

$$
\text{Lichtstrahl} = \lim_{\Delta\Omega \to 0} \text{Lichtbündel}
$$

In einem homogenen Medium breitet sich Licht geradlinig aus. Deshalb lassen sich Schatten mit Strahlen konstruieren.

::: widget so-01-schatten

## Reflexion und Brechung {#brechung}

Trifft ein Strahl auf die ebene Grenzfläche zweier Medien, wird er teils reflektiert, teils gebrochen. Einfallender, reflektierter und gebrochener Strahl liegen in einer Ebene, der **Einfallsebene**. Alle Winkel werden zum **Lot** gemessen.

**Reflexionsgesetz:** Einfallswinkel gleich Reflexionswinkel,

$$
\alpha_1 = \alpha_3
$$

**Brechungsgesetz nach Snellius:**

$$
\frac{\sin\alpha_1}{\sin\alpha_2} = \frac{n_2}{n_1} \qquad \text{bzw.} \qquad n_1\sin\alpha_1 = n_2\sin\alpha_2
$$

Ist Medium 1 Vakuum ($n_1 = 1$), gilt $\sin\alpha_1/\sin\alpha_2 = n_2$. Beim Übergang ins optisch dichtere Medium ($n_2 > n_1$) wird der Strahl **zum Lot hin** gebrochen, ins dünnere **vom Lot weg**.

::: widget so-02-brechung

Eine Folge davon: Gegenstände unter Wasser erscheinen höher, als sie liegen. Das Licht wird beim Austritt vom Lot weg gebrochen, das Auge verlängert den Strahl aber geradlinig zurück.

::: widget so-03-fisch

### Anwendungen der Reflexion

**Retroreflektoren** (Tripelspiegel) werfen Licht unabhängig vom Einfallswinkel genau in die Richtung zurück, aus der es kam: Katzenaugen, Laserentfernungsmessung zum Mond.

::: widget so-04-retroreflektor

**LIDAR** misst Abstände über die Laufzeit, ähnlich wie Radar: Ein Laserpuls wird ausgesandt, am Objekt reflektiert und wieder detektiert. Aus der Laufzeit Δt folgt der Abstand

$$
d = \frac{c_0\,\Delta t}{2n}
$$

<dl class="sym">
<dt>c₀</dt><dd>Lichtgeschwindigkeit im Vakuum</dd>
<dt>n</dt><dd>Brechungsindex des Mediums, durch das das Licht läuft</dd>
</dl>

Der Faktor 2 steht für Hin- und Rückweg. Scannende LIDAR-Systeme erfassen so 2D- oder 3D-Abstandsbilder, etwa für die Klimaforschung oder die Automatisierung.

## Totalreflexion {#totalreflexion}

Totalreflexion tritt beim Übergang vom optisch dichteren ins optisch dünnere Medium auf ($n_2 > n_1$, Licht kommt aus Medium 2). Der Strahl wird vom Lot weg gebrochen; ab einem bestimmten Einfallswinkel müsste der Austrittswinkel 90° überschreiten, das Licht kann das dichtere Medium nicht mehr verlassen. Für den **Grenzwinkel** $\alpha_T$ ist der Austrittswinkel genau 90°:

$$
\sin\alpha_T = \frac{n_1}{n_2}
$$

Beispiel Glas–Luft: $\sin\alpha_T = 1/1{,}5 \approx 0{,}67$, also $\alpha_T \approx 41{,}8°$.

Anwendungen sind der **optische Regensensor** im Auto (eine Laserdiode koppelt Licht in die Frontscheibe ein, Tropfen stören die Totalreflexion, ein Detektor misst das nicht ausgekoppelte Licht) und vor allem der Lichtleiter.

### Lichtleiter

Lichtleiter (Glasfasern) sind dünne, flexible Fasern von etwa 100 bis 500 µm Durchmesser. Ihr Kern (etwa 5 bis 50 µm) hat einen höheren Brechungsindex als der umgebende **Mantel**, typisch $n_{Kern} = 1{,}48$ und $n_{Mantel} = 1{,}46$; außen schützt eine Kunststoffhülle. Licht, das flach genug im Kern läuft, wird an der Grenze zum Mantel immer wieder total reflektiert und so über weite Strecken geführt. Das nutzt die optische Nachrichtenübertragung.

Eingekoppelt werden kann nur Licht innerhalb des **Akzeptanzwinkels**. Aus Snellius am Eingang und dem Grenzwinkel an der Mantelgrenze folgt:

$$
\sin\theta_{max} = \sqrt{n_{Kern}^2 - n_{Mantel}^2}
$$

Biegt man die Faser zu stark, trifft das Licht steiler auf die Grenzfläche, die Totalreflexion versagt und Leistung geht in den Mantel verloren.

::: widget so-05-lichtleiter

## Dispersion {#dispersion}

**Dispersion** (lateinisch dispergere, „zerstreuen“) bezeichnet in der Optik die Abhängigkeit der Ausbreitungsgeschwindigkeit, also des Brechungsindex, von der Wellenlänge:

$$
n = n(\lambda), \qquad \sin\alpha_2 = \frac{n_1}{n_2(\lambda)}\sin\alpha_1
$$

Meist nimmt n mit wachsender Wellenlänge ab: Rotes Licht wird schwächer gebrochen als blaues, der Ablenkwinkel sinkt. Ein Prisma zerlegt weißes Licht so in seine Farben und wirkt als Spektrometer.

::: widget so-06-dispersion

Im **Prismenspektrometer** zerlegt man einfallendes Licht in seine Spektralanteile, bestimmt die Ablenkwinkel und daraus über den bekannten Brechungsindex die Wellenlängen. Damit kann man aus Spektrallinien auf die Zusammensetzung eines Mediums schließen oder umgekehrt den Brechungsindex eines Materials bei bekannter Wellenlänge messen (siehe auch [Spektrographen](gitter-interferometrie.html#spektrograph)).

### Regenbogen

Ein Regenbogen entsteht durch Brechung, Reflexion und Dispersion in Wassertropfen. Beim **Hauptbogen** wird das Licht im Tropfen einmal reflektiert, beim **Nebenbogen** zweimal. Der Nebenbogen ist schwächer, liegt weiter außen und zeigt die umgekehrte Farbfolge.

::: widget so-07-regenbogen

## Formeln auf einen Blick {#formeln group="Übersicht" toc="Formeln"}

| Größe | Formel |
|---|---|
| Reflexionsgesetz | $\alpha_1 = \alpha_3$ |
| Brechungsgesetz (Snellius) | $n_1\sin\alpha_1 = n_2\sin\alpha_2$ |
| Grenzwinkel der Totalreflexion | $\sin\alpha_T = n_{dünn}/n_{dicht}$ |
| Akzeptanzwinkel Lichtleiter | $\sin\theta_{max} = \sqrt{n_{Kern}^2 - n_{Mantel}^2}$ |
| LIDAR-Abstand | $d = c_0\,\Delta t/(2n)$ |
| Dispersion | $n = n(\lambda)$, meist fallend mit λ |
