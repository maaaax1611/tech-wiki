---
title: Polarisation
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Polarisation.
---

Licht ist eine transversale elektromagnetische Welle (siehe [Wellen und Interferenz](wellen-interferenz.html#em)). Die **Polarisation** beschreibt, in welche Richtung der elektrische Feldvektor schwingt. Betrachtet wird nur $\vec E$, denn $\vec B$ steht immer senkrecht dazu. Alles hier gilt für elektromagnetische Wellen von Röntgen- bis Radiowellen, „Licht“ steht stellvertretend.

## Polarisationszustände {#zustaende group="Grundlagen"}

Für eine Welle in z-Richtung zerlegt man das Feld in zwei senkrechte Teilwellen:

$$
\vec E = \vec e_x\,E_{0x}\cos(kz - \omega t) + \vec e_y\,E_{0y}\cos(kz - \omega t + \Delta\varphi)
$$

Je nach Amplituden und Phasendifferenz Δφ ergeben sich verschiedene Zustände:

- **Linear:** Δφ = 0, ±2π, … (Feld schwingt im 1. und 3. Quadranten) oder Δφ = ±π, ±3π, … (2. und 4. Quadrant). Der Feldvektor schwingt in einer festen Ebene.
- **Zirkular:** gleiche Amplituden und Δφ = ±π/2 + 2mπ. Der Feldvektor rotiert mit konstanter Länge. Für Δφ = +π/2 ist das Licht **linkszirkular** (Drehung gegen den Uhrzeigersinn), für Δφ = −π/2 **rechtszirkular** (im Uhrzeigersinn), jeweils mit Blick gegen die Ausbreitungsrichtung.
- **Elliptisch:** beliebige Amplituden und Phasendifferenz, aber eine feste Phasenbeziehung. Linear und zirkular sind Spezialfälle davon. Elliptisches Licht entsteht auch, wenn man zirkular und linear polarisiertes Licht überlagert.
- **Unpolarisiert:** Viele angeregte Elektronen senden zu zufälligen Zeitpunkten Photonen mit zufällig orientiertem Feldvektor aus. In der Summe ändert sich die Richtung ständig und unvorhersagbar.

::: widget po-01-zustaende

## Polarisiertes Licht erzeugen {#erzeugung toc="Erzeugung"}

Aus unpolarisiertem Licht erhält man polarisiertes, indem man eine lineare Komponente absorbiert oder reflektiert. Da Licht eine elektromagnetische Welle ist, gelingt das mit passenden „Antennen“.

**Drahtgitterpolarisator:** Die Feldkomponente parallel zu den Drähten treibt Wechselströme an und wird reflektiert oder in Wärme umgewandelt. Durch kommt die Komponente senkrecht zu den Drähten. Hinter einem idealen Polarisator bleibt von unpolarisiertem Licht die Hälfte der Intensität. Trifft linear polarisiertes Licht unter dem Winkel θ auf die Durchlassrichtung, gilt das **Gesetz von Malus**:

$$
I = I_0\cos^2\theta
$$

::: widget po-02-polarisatoren

### Polarisation durch Streuung

An kleinen, optisch isotropen Molekülen gestreutes Licht (Rayleigh-Streuung) ist teilweise polarisiert, unter 90° zur Einfallsrichtung sogar vollständig. Deshalb wirkt ein Polarisationsfilter am Himmel.

::: widget po-06-streuung

### Polarisation durch Reflexion

Die Fresnel-Gleichungen geben den Reflexionsgrad einer Oberfläche abhängig von Einfallswinkel $\theta_E$ und Polarisation an ($\theta_T$: Brechungswinkel):

$$
R_\parallel = \frac{\tan^2(\theta_E - \theta_T)}{\tan^2(\theta_E + \theta_T)}, \qquad R_\perp = \frac{\sin^2(\theta_E - \theta_T)}{\sin^2(\theta_E + \theta_T)}, \qquad R_{ges} = \tfrac{1}{2}(R_\perp + R_\parallel)
$$

$R_\parallel$ wird beim **Brewster-Winkel** $\tan\theta_B = n_2/n_1$ null, das reflektierte Licht schwingt dann nur noch senkrecht zur Einfallsebene. Bei Reflexionen an Wasser oder Glas ist das Licht also überwiegend horizontal polarisiert.

::: widget po-03-fresnel-brewster

> [!note]
> Umfrage aus der Vorlesung: Ein Polfilter dämpft die Spiegelung auf einer Wasseroberfläche. Wie steht seine Durchlassrichtung? Antwort: vertikal. Das reflektierte Licht ist vorwiegend horizontal polarisiert und wird gedämpft, wenn die Durchlassrichtung senkrecht dazu steht. Anwendung: Polfilter in der Fotografie, Sonnenbrillen mit Polfilter.

## Flüssigkristallanzeigen {#lcd group="Anwendungen" toc="LCD"}

**LCDs** beruhen auf Flüssigkristallen: Sie sind doppelbrechend wie Kristalle, aber zähflüssig wie Flüssigkeiten. Ohne äußeren Einfluss richten sich die Moleküle selbst aus, in einem elektrischen Feld richten sie sich nach dem Feld. Die Molekülachse ist dabei die optische Achse.

Heute verbreitet sind **Twisted-Nematic-Zellen** wegen ihres höheren Kontrasts („nematisch“ bezeichnet die typische Ausrichtung). Die Kristalle werden an zwei Glasplatten verankert, die obere Platte ist um 90° gedreht. Zwischen gekreuzten Polarisatoren lässt sich Licht so schalten. Flüssigkristall, zwei Polarisationsfilter, ein Farbfilter (RGB) und eine Lichtquelle bilden zusammen ein Subpixel.

::: widget po-04-lcd

> [!note]
> TFT-Displays sind ebenfalls LCDs, TFT (Dünnschichttransistor) bezeichnet nur die Ansteuerung der Pixel. Auch bei LED-Fernsehern meint LED nur die Hintergrundbeleuchtung. In LCD-Projektoren teilen dichroitische Spiegel das Lampenlicht in Rot, Grün und Blau, jede Farbe läuft durch ein eigenes LCD, und ein dichroitisches Prisma setzt das Bild wieder zusammen. Polarisiertes Licht für eigene Versuche liefert praktisch jedes Handy- oder Monitor-Display.

## Verzögerungsplatten {#wellenplatte toc="λ/4-Platte"}

Eine doppelbrechende Platte verzögert die Komponente entlang ihrer langsamen Achse gegenüber der schnellen. Eine **λ/4-Platte** verzögert um eine Viertelwellenlänge und wandelt linear polarisiertes Licht unter 45° in zirkular polarisiertes um, eine zweite wandelt es wieder zurück.

Das nutzen 3D-Kinos mit zirkularer Polarisation (z. B. RealD): Der Projektor sendet die Bilder für linkes und rechtes Auge mit entgegengesetzt zirkularer Polarisation, die Brillengläser enthalten je eine λ/4-Platte und einen Polarisator. Anders als bei linearer Polarisation bleibt die Trennung erhalten, wenn man den Kopf neigt, und Geisterbilder werden unterdrückt.

::: widget po-05-wellenplatte
