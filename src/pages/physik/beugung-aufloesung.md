---
title: Beugung und Auflösung
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Wellenoptik.
---

Trifft Licht auf eine Blende oder Kante, läuft es nicht einfach geradeaus weiter, sondern auch in den Schattenraum hinein: **Beugung**. Sie folgt direkt aus der Interferenz vieler Teilwellen (siehe [Wellen und Interferenz](wellen-interferenz.html)) und setzt jeder optischen Abbildung eine Grenze. Diese Seite geht vom Huygens-Prinzip über Beugungsmuster bis zur Auflösung des Mikroskops.

## Huygens-Fresnel-Prinzip {#huygens group="Beugung"}

> [!abstract] Huygens-Fresnel
> Jeder ungestörte Punkt einer Wellenfront ist Quelle einer Elementarwelle mit derselben Frequenz. Das Feld an einem späteren Ort ist die Überlagerung aller Elementarwellen, mit ihren Amplituden und Phasen.

Damit lassen sich Ausbreitung, Brechung, Reflexion und Beugung mit einem einzigen Bild erklären.

::: widget bg-01-huygens

### Brechung und Reflexion

Trifft eine ebene Welle schräg auf eine Grenzfläche, starten die Elementarwellen nacheinander. Im zweiten Medium sind sie langsamer und haben die kürzere Wellenlänge $\lambda = \lambda_0/n$. Ihre Einhüllende, die neue Wellenfront, ist deshalb abgeknickt. Legt man m Wellenfronten auf dieselbe Strecke $\overline{AB}$ der Grenzfläche, gilt $m\lambda_1 = \overline{AB}\sin\alpha_1$ und $m\lambda_2 = \overline{AB}\sin\alpha_2$, also das **Snelliussche Brechungsgesetz**:

$$
\frac{\sin\alpha_1}{\sin\alpha_2} = \frac{\lambda_1}{\lambda_2} = \frac{n_2}{n_1}
$$

Bei der Reflexion laufen die Elementarwellen im selben Medium zurück, gleiche Wellenlänge bedeutet Einfallswinkel gleich Ausfallswinkel.

## Beugung an Blenden {#blende}

Wie stark eine Blende beugt, hängt vom Verhältnis Öffnung zu Wellenlänge ab:

- **Öffnung ≲ λ:** Der Gangunterschied zwischen den Rändern ist kleiner als λ, alle Elementarwellen interferieren überall konstruktiv. Das Licht breitet sich in einen großen Winkelbereich aus, fast wie eine Kugelwelle.
- **Öffnung ≫ λ:** Konstruktive Interferenz nur in einem engen Winkelbereich geradeaus, daneben teils destruktiv. Es entsteht ein **Beugungsmuster** aus hellen und dunklen Bereichen.

Die Form des Musters hängt von der Geometrie der Blende ab: Eine runde Blende gibt Ringe, eine quadratische ein Kreuzmuster.

## Fresnel-Zonen {#zonen}

Wie trägt die Blendenfläche zum Feld in einem Punkt P im Abstand R hinter ihr bei? Man teilt sie in Ringe, an deren Grenzen der Weg nach P jeweils um λ/2 länger wird: Bereiche mit $r < R + \lambda/4$ addieren sich zum Feld, zwischen $R + \lambda/4$ und $R + 3\lambda/4$ ziehen sie ab, dann wieder dazu, und so fort. Nach außen werden die Zonen schmaler und heben sich paarweise auf, das Feld in P bestimmen vor allem die inneren Zonen.

Eine **Fresnel-Zonenplatte** lässt nur Zonen mit gleichem Vorzeichen durch und blockiert die anderen. Die Beiträge addieren sich, die Platte fokussiert wie eine Linse. Ihre Brennweite gilt nur für eine Wellenlänge (starke chromatische Aberration). Man nutzt sie zum Beispiel für Röntgenstrahlung, weil es dafür keine Materialien mit passendem Brechungsindex gibt.

::: widget bg-02-fresnel-zonen

## Fresnel- und Fraunhofer-Beugung {#fresnel-fraunhofer toc="Nah- und Fernfeld"}

Zwei Grenzfälle, die sich aus Näherungen des Beugungsintegrals ergeben:

- **Fresnel-Beugung (Nahfeld):** Schirm nah an der Blende oder Blende sehr klein. Die Krümmung der Wellenfronten ist nicht vernachlässigbar. Das Bild der Öffnung ist noch erkennbar, überlagert von Streifen.
- **Fraunhofer-Beugung (Fernfeld):** Quelle und Schirm weit weg. Das Muster ähnelt der Öffnung nicht mehr und wird mit wachsendem Abstand nur noch größer, ohne seine Form zu ändern.

Faustregel für Fraunhofer-Beugung, mit b dem Durchmesser der Öffnung und R dem kleineren der beiden Abstände Quelle–Blende und Blende–Schirm:

$$
R > \frac{b^2}{\lambda}
$$

::: widget bg-03-nah-fernfeld

### Airy-Scheibchen

Bei Fraunhofer-Beugung an einer runden Blende beschreibt eine Besselfunktion das Muster. Das zentrale Maximum heißt **Airy-Scheibchen**, sein Radius bis zum ersten Minimum ist:

$$
r_{Airy} = 1{,}22\,\frac{R\lambda}{D}
$$

<dl class="sym">
<dt>R</dt><dd>Abstand Blende–Beobachtungsebene</dd>
<dt>D</dt><dd>Durchmesser der Öffnung</dd>
</dl>

::: widget bg-04-airy

> [!note]
> Auch das elliptische Strahlprofil einer Laserdiode ist Beugung: Die aktive Zone ist in einer Richtung sehr schmal, also beugt sie dort stärker. Zylinderlinsen kollimieren den Strahl wieder.

## Wellenfrontfehler {#wellenfront}

Optische Elemente sollen eine Wellenfront gezielt formen, etwa eine ebene Welle in einen Punkt fokussieren. Formfehler der Oberfläche oder Brechzahlschwankungen (zum Beispiel in der Atmosphäre oder im Auge) verzerren die Wellenfront, und der Fokus wird unscharf.

Das verbreitetste Messverfahren ist der **Shack-Hartmann-Sensor**. Ein Mikrolinsen-Array teilt die Wellenfront in Teilaperturen, jede Linse setzt die lokale Neigung in eine seitliche Verschiebung ihres Brennflecks um. Daraus berechnet man die Wellenfront. Eingesetzt wird das etwa zur Prüfung von Smartphone-Objektiven: Wellenfrontfehler, Brennweite und Bildfeldwölbung messen und optische Systeme justieren.

::: widget bg-07-shack-hartmann

## Auflösungsgrenze {#aufloesung group="Auflösung"}

Auch eine perfekte Linse bildet einen Punkt nicht als Punkt ab. Die Linsenfassung wirkt wie eine Blende, im Bild entsteht ein Beugungsscheibchen mit dem Durchmesser $d_{Airy} = 2{,}44\,R\lambda/D$.

**Rayleigh-Kriterium:** Zwei Punkte gelten als getrennt, wenn der Abstand ihrer Hauptmaxima mindestens so groß ist wie der Abstand vom Maximum des einen Musters zu seinem ersten Minimum.

::: widget bg-05-rayleigh

Übertragen auf das Objekt eines Mikroskops ergibt das den kleinsten auflösbaren Abstand:

$$
\Delta x_{min} = 0{,}61\,\frac{\lambda}{NA}, \qquad NA = n\sin\sigma
$$

### Abbesche Theorie

Abbe betrachtet das Objekt als Gitter. Es beugt das Licht in Ordnungen, die im Objektiv wie ein Spektrum nebeneinanderliegen, analog zu Frequenzen eines Tons (siehe [Fourier](../grundlagen/fourier.html)). Die feinen Details stecken in den äußeren Ordnungen. Das Objektiv setzt das Bild nur aus den Ordnungen zusammen, die es einfängt.

> [!abstract] Merke
> Um zwei Strukturen zu unterscheiden, muss das Objektiv mindestens die 0. und die 1. Beugungsordnung erfassen. Auflösung verbessert man durch **größere NA** oder **kürzere Wellenlänge**.

::: widget bg-06-abbe

## Das Mikroskop {#mikroskop}

Die **numerische Apertur** beschreibt, wie viel Licht ein Objektiv vom Objekt einfangen kann:

$$
NA = n\sin\sigma
$$

<dl class="sym">
<dt>n</dt><dd>Brechungsindex des Mediums zwischen Deckglas und Frontlinse</dd>
<dt>σ</dt><dd>halber Öffnungswinkel des Objektivs</dd>
</dl>

Bei einem Trockenobjektiv werden steile Strahlen am Übergang Deckglas–Luft weggebrochen oder totalreflektiert. **Immersionsöl** hat fast denselben Brechungsindex wie Deckglas und Frontlinse, die Strahlen gelangen ungebrochen ins Objektiv, und NA > 1 wird möglich.

Was ein Mikroskop unterscheiden kann, bestimmt neben dem Kontrast nicht die Vergrößerung, sondern die Auflösung, also die NA. Mit wachsender NA steigt die Auflösung, Arbeitsabstand und Schärfentiefe sinken:

$$
\Delta x_{min} = \frac{\lambda}{NA} \ \text{(Abbe)}, \qquad \Delta z_{min} = \frac{\lambda}{2n\sin^2\sigma}
$$

| Objektiv | 2,5×/0,07 | 5×/0,12 | 10×/0,25 | 20×/0,40 | 40×/0,65 | 50×/0,85 |
|---|---|---|---|---|---|---|
| Auflösung Δx | 7,9 µm | 4,6 µm | 2,2 µm | 1,4 µm | 850 nm | 650 nm |
| Schärfentiefe Δz | 56 µm | 19 µm | 4,4 µm | 1,7 µm | 650 nm | 380 nm |

Werte für λ = 550 nm.

::: widget bg-08-numerische-apertur

> [!note]
> Objektivbeschriftung am Beispiel „A-Plan 40×/0,65 ∞/0,17“: Baureihe A-Plan (Routineobjektiv mit Bildfeldebnung), 40-fache Vergrößerung, NA 0,65, unendliche Tubuslänge, für 0,17 mm dicke Deckgläser.
