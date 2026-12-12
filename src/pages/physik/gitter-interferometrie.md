---
title: Gitter, Interferometrie, Spektroskopie
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Wellenoptik (2).
---

Interferenz und Beugung (siehe [Wellen und Interferenz](wellen-interferenz.html) und [Beugung und Auflösung](beugung-aufloesung.html)) sind nicht nur Grenzen, sondern Werkzeuge. Gitter zerlegen Licht nach Wellenlängen, Interferometer messen Wege auf Bruchteile einer Wellenlänge genau, Spektrographen und Hyperspektralkameras machen daraus Messgeräte.

## Mehrfachspalt {#mehrfachspalt group="Gitter"}

Hinter N gleichen Spalten im Abstand a überlagern sich N Teilwellen. In Richtungen, in denen benachbarte Spalte einen Gangunterschied von ganzzahligen Wellenlängen haben, verstärken sich alle: **Hauptmaxima** bei

$$
a\sin\theta_m = m\lambda, \qquad m = 0, \pm1, \pm2, \dots
$$

Je mehr Spalte, desto schmaler und schärfer werden die Hauptmaxima, dazwischen liegen N − 2 schwache Nebenmaxima. Die Auflösung steigt also mit der Zahl der Spalte.

::: widget gi-01-mehrfachspalt

Da der Beugungswinkel von λ abhängt, zerlegt ein Mehrfachspalt weißes Licht: In der Mitte überlagern sich alle Farben zu einem weißen Streifen, außen entstehen Spektren, deren Breite mit der Wellenlänge wächst.

## Gitter {#gitter}

Ein **Gitter** ist eine regelmäßige Anordnung beugender Elemente, im Prinzip ein Mehrfachspalt mit sehr vielen Spalten. Es gilt dieselbe Gleichung wie beim Doppelspalt, nur sind die Maxima viel schärfer getrennt:

$$
\sin\theta_m = \frac{m\lambda}{a}, \qquad m_{max} = \frac{a}{\lambda}
$$

Man kennzeichnet Gitter durch die Linienzahl (Linien pro mm) oder die Gitterperiode a (µm). Nach der Bauart unterscheidet man:

| | Amplitudengitter | Phasengitter |
|---|---|---|
| Transmission | Mehrfachspalt | geritztes Glas |
| Reflexion | Spiegel mit Streifen | geritzter Spiegel |

Alltagsbeispiele für Reflexionsgitter sind CDs und DVDs.

::: widget gi-02-weisslicht

### Spektrales Auflösungsvermögen

Zwei Wellenlängen λ und λ + Δλ gelten als getrennt, wenn das Maximum der einen auf das erste Minimum der anderen fällt. Das Auflösungsvermögen eines Gitters ist:

$$
\frac{\lambda}{\Delta\lambda} = m\,N
$$

<dl class="sym">
<dt>m</dt><dd>Beugungsordnung</dd>
<dt>N</dt><dd>Zahl der kohärent beleuchteten Gitterlinien</dd>
</dl>

Höhere Ordnungen lösen besser auf, sind aber lichtschwächer. Deshalb hilft vor allem, viele Linien zu beleuchten. Weil $\theta_m$ nicht linear von λ abhängt, gibt man das Auflösungsvermögen für eine bestimmte Wellenlänge an.

::: widget gi-03-aufloesungsvermoegen

## Faser-Bragg- und Blaze-Gitter {#bragg toc="Bragg und Blaze"}

Ein **Faser-Bragg-Gitter** ist ein Interferenzfilter, eingeschrieben in den Kern einer Glasfaser: Der Brechungsindex ist periodisch moduliert. Nur Licht der Bragg-Wellenlänge wird reflektiert, alles andere läuft durch:

$$
\lambda_B = 2\,n\,\Lambda
$$

<dl class="sym">
<dt>Λ</dt><dd>Gitterperiode</dd>
<dt>n</dt><dd>Brechungsindex des Faserkerns</dd>
</dl>

Anwendungen sind Kanalfilter in der optischen Nachrichtentechnik, wellenlängenselektive Faserspiegel in fasergekoppelten Diodenlasern und Sensoren für Temperatur und Dehnung, die die Verschiebung von $\lambda_B$ auswerten.

::: widget gi-04-faser-bragg

Bei einem normalen Gitter landet der größte Teil der Energie in der 0. Ordnung, die keine spektrale Information trägt. **Blaze-Gitter** sind Reflexionsgitter mit sägezahnförmigen Furchen. Der Furchenwinkel φ ist so gewählt, dass die Reflexion an der Stufenfläche in dieselbe Richtung zeigt wie eine bestimmte Beugungsordnung m:

$$
\varphi = \tfrac{1}{2}\arcsin\frac{m\lambda}{a}
$$

So geht der Großteil des Lichts in diese Ordnung. Einsatz: Monochromatoren und Spektrometer.

## Interferometrie {#interferometrie group="Messtechnik"}

Für Interferenz braucht man zwei kohärente Wellen. Man gewinnt sie aus einer Quelle auf zwei Arten:

- **Wellenfrontteilung:** Verschiedene Teile derselben Wellenfront werden genutzt, etwa am Doppelspalt.
- **Amplitudenteilung:** Ein Strahlteiler spaltet den Strahl in zwei kohärente Teilstrahlen.

### Michelson-Interferometer

Ein Strahlteiler schickt den Laserstrahl in einen Referenzarm mit festem Spiegel und einen Messarm mit verschiebbarem Spiegel, danach werden beide wieder überlagert. Verschiebt man den Messspiegel um λ/4, wird der optische Weg um λ/2 länger, und das Signal wechselt von hell nach dunkel. Mit einem HeNe-Laser (633 nm) sind das 158 nm. Das Michelson-Interferometer misst so Verschiebungen und Abstände hochgenau.

Kippt man den Referenzspiegel leicht, entstehen auf dem Schirm parallele Streifen, die je nach Bewegungsrichtung nach links oder rechts wandern. Zwei passend versetzte Detektoren erkennen so auch die Richtung (**bidirektionales Streifenzählen**).

::: widget gi-05-michelson

Fehlerquellen:

- Die Laserwellenlänge ist der Maßstab. Laserstabilität, Temperatur, Luftfeuchte und Druck ändern sie, deshalb misst und korrigiert man die Umgebungsbedingungen.
- Der Messspiegel ist sehr kippempfindlich, der reflektierte Strahl ändert seinen Winkel doppelt so stark. Abhilfe ist ein Retroreflektor (Tripelprisma).

> [!note]
> Mit einer einzigen Wellenlänge misst ein Interferometer nur relative Bewegungen. Positionen, die sich um ein Vielfaches von λ/2 unterscheiden, liefern dasselbe Signal, eine absolute Abstandsmessung ist damit mehrdeutig.

## Spektrographen und Monochromatoren {#spektrograph toc="Spektrographen"}

Ein **Spektrograph** trennt Licht räumlich nach Wellenlängen und bildet das Spektrum auf einen Zeilen- oder Flächensensor ab. Ein **Monochromator** lässt durch einen Austrittsspalt nur ein schmales Wellenlängenintervall auf einen einzelnen Detektor.

- **Prismenspektrograph:** nutzt die Dispersion $n(\lambda)$. Vorteile: kompakt, eindeutige Zuordnung der Wellenlänge. Nachteil: geringe Dispersion und spektrale Auflösung.
- **Gitterspektrograph:** nutzt die wellenlängenabhängige Beugung am Gitter. Hohe Auflösung, aber mehrere Ordnungen.

::: widget gi-06-spektrograph

## Hyperspektrale Bildgebung {#hsi toc="Hyperspektral"}

**Hyperspektral-Imaging (HSI)** verbindet Bild und Spektrum: Zu jedem Bildpunkt wird ein Spektrum aufgenommen. Typisch scannt man die Szene zeilen- oder spaltenweise und bildet das Spektrum jeder Zeile auf einen Sensor ab. Das Ergebnis ist ein dreidimensionaler **Datenwürfel** (x, y, λ).

Anwendungen: Recycling (Sortieren von Kunststoffen), Pharmaindustrie (fehlende Tabletten, Wirkstoffe unterscheiden, Beschichtungsfehler), Lebensmittelprüfung, Agrarforschung, Medizin (Tumorerkennung, Operationsunterstützung, Gewebeanalyse) und Materialbearbeitung.

::: widget gi-07-hyperspektral

### Temperaturmessung

Heiße Körper strahlen ungefähr wie ein schwarzer Strahler, die Form ihres Spektrums hängt nur von der Temperatur ab (Planck). Nimmt man das Spektrum über einen breiten Bereich auf, lässt sich die Temperatur bestimmen, zum Beispiel beim Laserschweißen: Ist der Prozess stabil, bleibt das Spektrum gleich, und die Temperatur des Schmelzbads lässt sich ablesen. In der Vorlesung wird dafür eine kamerabasierte Lösung aus Fotokomponenten und Hochgeschwindigkeitskamera gezeigt.

::: widget gi-08-planck
