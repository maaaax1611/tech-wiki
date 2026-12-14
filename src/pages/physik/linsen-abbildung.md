---
title: Linsen und Abbildung
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Geometrische Optik (2).
---

Linsen und gekrümmte Spiegel bilden Gegenstände ab: Strahlen, die von einem Gegenstandspunkt ausgehen, werden wieder in einem Bildpunkt vereinigt. Diese Seite baut auf der Brechung auf (siehe [Strahlenoptik](strahlenoptik.html)) und behandelt Linsen, Spiegel, die Abbildungsgesetze, Linsensysteme und Abbildungsfehler. Die Instrumente, die daraus entstehen, folgen auf der nächsten Seite.

## Linsen {#linsen group="Optische Elemente"}

Linsen gibt es in vielen Formen mit sehr unterschiedlichen Flächenkrümmungen. Zur Vereinfachung betrachtet man eine **dünne Linse**: Die seitliche Lage eines Strahls ändert sich innerhalb der Linse kaum. Für achsnahe (**paraxiale**) Strahlen, deren Abstand zur Achse klein gegen die Krümmungsradien ist, ergibt sich die **Linsenschleiferformel**:

$$
\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

<dl class="sym">
<dt>f</dt><dd>Brennweite: Parallele Strahlen treffen sich im Brennpunkt F im Abstand f</dd>
<dt>n</dt><dd>Brechungsindex des Linsenmaterials (Umgebung Luft)</dd>
<dt>R₁, R₂</dt><dd>Krümmungsradien der ersten und zweiten Fläche</dd>
</dl>

**Vorzeichen:** R > 0, wenn die Fläche zum Licht hin gewölbt ist (konvex), R < 0, wenn sie vom Licht weg gewölbt ist (konkav), R = ∞ für eine plane Fläche.

| | Bi-Linsen | Plan-Linsen | Menisken |
|---|---|---|---|
| Sammellinsen (f > 0) | bikonvex: R₁ > 0, R₂ < 0 | plankonvex: R₁ > 0, R₂ = ∞ | positiver Meniskus: R₂ > R₁ > 0 |
| Zerstreuungslinsen (f < 0) | bikonkav: R₁ < 0, R₂ > 0 | plankonkav: R₁ < 0, R₂ = ∞ | negativer Meniskus: R₂ < R₁ < 0 |

::: widget li-01-linsenformen

Für eine symmetrische Linse mit $R_1 = -R_2 = r$ wird daraus $f = \frac{r}{2(n-1)}$. Die Brennweite wird also kürzer, wenn man den Kugelradius verkleinert oder den Brechungsindex erhöht.

## Spiegel {#spiegel}

**Planspiegel:** Das Reflexionsgesetz auf ein Strahlenbündel angewandt ergibt ein **virtuelles Bild** Q′ hinter dem Spiegel, gleich weit entfernt wie die Quelle Q. Sichtbar wird es nur mit einem zusätzlichen optischen Element, beim Badezimmerspiegel mit dem Auge.

**Hohlspiegel:** Ein gekrümmter Spiegel bündelt Licht wie eine Linse. Für kleine Winkel (Strahlhöhe h ≪ r) gilt $\sin\alpha = h/r \approx \alpha$ und $\tan 2\alpha = h/f \approx 2\alpha$, also

$$
f = \frac{r}{2}
$$

Ein bekanntes, ungewolltes Beispiel ist das Londoner Hochhaus „Walkie-Talkie“: Seine konkave Glasfassade bündelte Sonnenlicht so stark, dass Autolack schmolz.

::: widget li-02-hohlspiegel

## Abbildung {#abbildung group="Abbildung"}

**Reelle Bilder** entstehen dort, wo sich die Strahlen tatsächlich schneiden; man kann sie auf einem Schirm auffangen. **Virtuelle Bilder** entstehen, wo sich nur die Rückverlängerungen schneiden; man sieht sie nur mit einem zweiten abbildenden System, etwa dem Auge.

Parallele Strahlen werden hinter einer dünnen Sammellinse in der **Brennebene** im Abstand f gebündelt. Fallen sie unter dem Winkel α zur Achse ein, treffen sie die Brennebene in der Höhe y mit (paraxial)

$$
\tan\alpha = \frac{y}{f}
$$

### Bildkonstruktion

Ein Bildpunkt lässt sich mit drei Strahlen konstruieren, zwei genügen:

1. Der **Parallelstrahl** läuft hinter der Linse durch den Brennpunkt F′.
2. Der **Mittelpunktstrahl** durch die Linsenmitte bleibt unabgelenkt.
3. Der **Brennpunktstrahl** durch den vorderen Brennpunkt F läuft hinter der Linse parallel zur Achse.

::: widget li-03-abbildung

### Herleitung der Abbildungsgleichung

Die Abbildungsgleichung folgt aus zwei Paaren ähnlicher Dreiecke. Beide Paare haben einen gemeinsamen Scheitel, an dem sich zwei Geraden kreuzen; das ist genau die Situation des Strahlensatzes. G und B sind hier Beträge; dass das Bild auf dem Kopf steht, drückt später das Minus in β = −b/g aus.

**Paar 1, am Mittelpunktstrahl.** Der Strahl von der Pfeilspitze durch die Linsenmitte O läuft geradeaus bis zur Bildspitze. Vor der Linse bilden Gegenstand, Achse und Strahl ein rechtwinkliges Dreieck mit den Katheten g (auf der Achse) und G. Hinter der Linse bilden Bild, Achse und Strahl eines mit b und B. Der Scheitel beider Dreiecke ist O, also:

$$
\frac{B}{G} = \frac{b}{g}
$$

**Paar 2, am Parallelstrahl.** Der Strahl läuft parallel zur Achse in der Höhe G zur Linse und dann durch F′ zur Bildspitze. Zwischen Linse und F′ bildet er mit Linse und Achse ein Dreieck mit den Katheten G (an der Linse) und f. Hinter F′ bildet er mit Achse und Bild eines mit b − f und B. Der Scheitel beider Dreiecke ist F′, also:

$$
\frac{B}{G} = \frac{b-f}{f} = \frac{b}{f} - 1
$$

::: widget li-08-strahlensatz

**Gleichsetzen.** Beide Ausdrücke beschreiben dasselbe Verhältnis B/G:

$$
\frac{b}{g} = \frac{b}{f} - 1 \quad \Big| : b \qquad \Rightarrow \qquad \frac{1}{g} = \frac{1}{f} - \frac{1}{b}
$$

Umgestellt ergibt das die **Abbildungsgleichung**:

$$
\frac{1}{f} = \frac{1}{g} + \frac{1}{b}
$$

<dl class="sym">
<dt>g, G</dt><dd>Gegenstandsweite und Gegenstandsgröße</dd>
<dt>b, B</dt><dd>Bildweite und Bildgröße</dd>
</dl>

Misst man die Abstände x und x′ von den Brennpunkten statt von der Linse, folgt aus $\frac{G}{B} = \frac{x}{f} = \frac{f}{x'}$ die **Newtonsche Abbildungsgleichung**:

$$
x\,x' = f^2
$$


### Brechkraft

Die **Brechkraft** einer Linse ist der Kehrwert der Brennweite, gemessen in Dioptrien:

$$
D = \frac{1}{f}, \qquad [D] = \frac{1}{\mathrm{m}} = 1\ \mathrm{dpt}
$$

Für mehrere dünne Linsen dicht hintereinander addieren sich die Brechkräfte:

$$
D_{ges} = D_1 + D_2 + \dots + D_n \qquad \Leftrightarrow \qquad \frac{1}{f_{ges}} = \frac{1}{f_1} + \frac{1}{f_2} + \dots + \frac{1}{f_n}
$$

## Linsensysteme {#systeme}

Den Strahlengang durch zwei Linsen findet man schrittweise: Zuerst konstruiert man das **Zwischenbild** der ersten Linse, es dient dann als Gegenstand für die zweite. Ersetzt man das System durch eine einzige Linse mit derselben Wirkung auf parallele Strahlen, erhält man für zwei dünne Linsen im Abstand d die effektive Brennweite

$$
\frac{1}{f_s} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}
$$

Ein Sonderfall: Eine Sammel- und eine Zerstreuungslinse mit gleichem Betrag f im Abstand 0 < d < f ergeben

$$
\frac{1}{f_s} = \frac{1}{f} - \frac{1}{f} + \frac{d}{f^2} = \frac{d}{f^2} > 0
$$

also immer eine Sammellinse.

::: widget li-04-linsensystem

## Abbildungsfehler {#fehler group="Abbildungsfehler"}

Reale Linsen bilden nicht perfekt ab. Man unterscheidet:

- **Monochromatische Fehler**, bei einfarbigem Licht:
  - Fehler der Bildschärfe: **sphärische Aberration**, **Koma**, **Astigmatismus**
  - Fehler der Bildgeometrie: **Verzeichnung**, **Bildfeldwölbung**
- **Chromatische Aberration**, weil Licht nicht einfarbig ist

Ursachen sind Strahlen weit außerhalb der Achse, schräg oder asymmetrisch einfallende Bündel und mehrere Wellenlängen.

### Sphärische Aberration

Kugelförmige Flächen haben keinen perfekten Brennpunkt, nicht einmal für achsparallele Strahlen: Randstrahlen werden stärker gebrochen als achsnahe und schneiden die Achse früher. Der Fehler δf ist geometrisch bedingt und lässt sich nicht durch ein anderes Material beseitigen.

Abhilfe:

- **Blenden**, die Randstrahlen ausblenden (weniger Bildhelligkeit)
- **Kombinationen** aus Sammel- und Zerstreuungslinsen
- **asphärische Linsen**, etwa aus gegossenem Kunststoff (Acrylglas)

::: widget li-05-sphaerische-aberration

### Weitere Fehler

- **Koma:** sphärische Aberration bei schrägem Einfall; der Lichtfleck wird kometenförmig.
- **Astigmatismus:** unterschiedliche Brechkraft in x- und y-Richtung. Im Extremfall, einer Zylinderlinse, ist die Brennweite in einer Richtung f, senkrecht dazu ∞; ein Punkt wird zur Linie. Zylinderlinsen dienen umgekehrt als Korrekturgläser für astigmatische Systeme. Auch eine perfekte Kugellinse zeigt Astigmatismus, wenn die Einfallswinkel in x und y stark verschieden sind.
- **Bildfeldwölbung:** Durch die sphärische Aberration wird eine Ebene auf eine gekrümmte Fläche abgebildet. Auf einem ebenen Sensor ist das Bild in der Mitte scharf und zum Rand hin unscharf; Abblenden hilft.
- **Verzeichnung:** Der Abbildungsmaßstab hängt vom Abstand zur Bildmitte ab, das Bild ist tonnen- oder kissenförmig verzerrt.

::: widget li-07-abbildungsfehler

### Chromatische Aberration

Wegen der Dispersion n(λ) des Linsenmaterials hat jede Farbe eine eigene Brennweite, es gibt keinen gemeinsamen Brennpunkt. Ein **Achromat** behebt das weitgehend: eine gekittete Kombination aus Sammel- und Zerstreuungslinse mit unterschiedlichen Brechungsindizes und Dispersionen, sodass sich die Farbfehler gegenseitig ausgleichen.

::: widget li-06-chromatische-aberration

## Formeln auf einen Blick {#formeln group="Übersicht" toc="Formeln"}

| Größe | Formel |
|---|---|
| Linsenschleiferformel | $\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ |
| symmetrische Linse | $f = \frac{r}{2(n-1)}$ |
| Hohlspiegel | $f = r/2$ |
| Abbildungsgleichung | $\frac{1}{f} = \frac{1}{g} + \frac{1}{b}$ |
| Abbildungsmaßstab | $\beta = \frac{B}{G} = -\frac{b}{g}$ |
| Newton | $x\,x' = f^2$ |
| Brechkraft | $D = 1/f$, dicht hintereinander $D_{ges} = \sum D_i$ |
| zwei Linsen im Abstand d | $\frac{1}{f_s} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}$ |
