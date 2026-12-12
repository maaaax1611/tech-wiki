---
title: Laser
eyebrow: Physik · Optik
toc_intro: Überblick
footer: Alle Abbildungen sind didaktische Modelle. Inhalt nach der Vorlesung Photonik (FAU, Lehrstuhl für Photonische Technologien), Kapitel Lichtquellen.
---

Der Laser ist die wichtigste Lichtquelle der Photonik: schmalbandig, gerichtet und hochkohärent (siehe [Kohärenz](wellen-interferenz.html#kohaerenz)). Diese Seite erklärt das Laserprinzip, stellt die wichtigsten Lasertypen vor und zeigt, wie man kurze Pulse und neue Wellenlängen erzeugt.

## Absorption und Emission {#emission group="Laserprinzip"}

Licht tauscht mit Atomen oder Molekülen Energie in Portionen aus, die zur Differenz zweier Energieniveaus passen:

$$
h\nu = W_2 - W_1
$$

- **Absorption:** Ein Photon mit passender Energie wird aufgenommen, das Atom ist danach angeregt.
- **Spontane Emission:** Ein angeregtes Atom fällt von selbst in einen niedrigeren Zustand und gibt die freie Energie als Photon ab, in zufällige Richtung und mit zufälliger Phase.
- **Stimulierte (induzierte) Emission:** Trifft ein Photon mit der Resonanzenergie auf ein angeregtes Atom, sendet dieses ein zweites Photon aus, mit derselben Richtung, Energie, Phase und Polarisation.

::: widget ls-01-emission

## Laserresonator {#resonator}

Ein Laser besteht aus einem **aktiven Medium**, einer **Energiequelle**, die es anregt (Pumpen), und zwei Spiegeln, von denen einer teildurchlässig ist. Spontan emittierte Photonen entlang der Achse laufen zwischen den Spiegeln hin und her, lösen stimulierte Emission aus und werden so immer mehr. Durch den teildurchlässigen Spiegel tritt der Laserstrahl aus. Das funktioniert nur, wenn die Verstärkung pro Umlauf die Verluste übersteigt, also oberhalb der **Laserschwelle**.

::: widget ls-03-resonator

## Besetzungsinversion {#inversion}

Im thermischen Gleichgewicht sind die Niveaus nach Boltzmann besetzt, höhere Energien seltener:

$$
n = n_0\,e^{-E/kT}
$$

Ein Photon wird dann öfter absorbiert als dass es stimulierte Emission auslöst. Verstärkung gibt es erst bei **Besetzungsinversion**: Das obere Laserniveau j ist stärker besetzt als das untere i, $n_j - n_i > 0$. Das erreicht man nur durch Pumpen und ein geeignetes Niveauschema:

- **Zwei-Niveau-System:** Pump- und Laserniveau sind identisch. Ein emittiertes Photon würde sofort wieder absorbiert, eine Inversion ist unmöglich.
- **Drei-Niveau-System:** Gepumpt wird in ein kurzlebiges Niveau W₂, das schnell ins langlebige obere Laserniveau W₁ zerfällt. Dort sammeln sich die Atome. Weil das untere Laserniveau der Grundzustand ist, muss mehr als die Hälfte aller Atome angeregt werden.
- **Vier-Niveau-System:** Zusätzlich ist das untere Laserniveau W₁ kurzlebig und leert sich schnell in den Grundzustand. Schon wenige angeregte Atome ergeben Inversion.

::: widget ls-02-niveausysteme

## Lasertypen {#typen group="Lasertypen"}

Nach dem aktiven Medium unterscheidet man vier Hauptgruppen: **Gaslaser**, **Festkörperlaser**, **Laserdioden** (Halbleiter) und **Farbstofflaser**.

| Laser | Wellenlänge | Typische Anwendung |
|---|---|---|
| HeNe | 633 nm | Justage, Interferometrie |
| Excimer (ArF) | 193 nm | Augenchirurgie |
| Rubin | 694 nm | erster Laser (Maiman 1960) |
| Nd:YAG | 1064 nm | Materialbearbeitung, bis 10 kW |
| Er:YAG | 2940 nm | Dermatologie, Zahnmedizin |
| Alexandrit | 755 nm | Haarentfernung |
| Laserdiode | ca. 400–3000 nm | Pumpquelle, Photokoagulation |

### Laserdiode

Eine Laserdiode ist ein pn-Übergang. Bei kleiner Spannung in Durchlassrichtung rekombinieren Elektronen und Löcher spontan, die Diode leuchtet schwach wie eine LED. Bei höherer Spannung wird die aktive Zone invertiert, die polierten Endflächen des Chips bilden den Resonator: Laserbetrieb.

Laserdioden gibt es für etwa 400 bis 3000 nm. Sie sind billig, kompakt und effizient (über 50 % möglich) und liefern als Einzelemitter bis in den Watt-Bereich, als Arrays mehr. Anwendungen: Pumpen anderer Laser, Photokoagulation, endovenöse Lasertherapie (Krampfadern), Haarentfernung.

::: widget ls-04-laserdiode

### Gaslaser

Beispiele sind der **HeNe-Laser** (rot, 633 nm) und der **Excimer-Laser**, der gepulstes UV-Licht liefert.

### Festkörperlaser

Festkörperlaser sind die Arbeitspferde der Lasertechnik. Der erste Laser überhaupt war 1960 Maimans Rubinlaser.

Der **Nd:YAG-Laser** ist einer der meistgenutzten. Aktiv sind Nd³⁺-Ionen in einem YAG-Wirtskristall (Y₃Al₅O₁₂) mit guten mechanischen und thermischen Eigenschaften. Er hat viele Übergänge im Infraroten, meist genutzt wird 1064 nm, und eignet sich für Dauerstrich- wie Pulsbetrieb. Industrielle Systeme erreichen bis 10 kW.

Gepumpt wird entweder mit Blitzlampen (Xenon, Krypton), die breitbandig anregen und daher wenig effizient sind, oder mit GaAlAs-Laserdioden bei 805 bis 808 nm, genau auf einer Absorptionslinie, mit hohem Wirkungsgrad.

Beim **Er:YAG-Laser** (2940 nm) ist Er³⁺ das aktive Medium. Diese Wellenlänge wird stark von Wasser absorbiert. Medizinische Systeme haben einige Watt bei Pulsfrequenzen von wenigen Hertz, meist blitzlampengepumpt; Hauptanwendungen sind Dermatologie und Zahnmedizin.

### Thermische Linse

Die Pumpwärme wird über die Staboberfläche ins Kühlwasser abgeführt, innen ist der Stab heißer. Da der Brechungsindex temperaturabhängig ist, ist der optische Weg in der Mitte länger. Der Stab wirkt wie eine Linse und verändert die Resonatorparameter, abhängig von der Pumpleistung.

::: widget ls-05-thermische-linse

### Faserlaser

Beim Faserlaser ist das aktive Medium der dotierte Kern einer Glasfaser. Laserdioden werden in einen umgebenden Pumpkern eingekoppelt, das Pumplicht tritt auf der ganzen Länge in den aktiven Kern über. Die Leistung skaliert mit der Faserlänge, Single-Mode-Faserlaser gibt es mit mehreren Kilowatt.

## Gepulste Laser {#pulse group="Pulse und Wellenlängen"}

- **Dauerstrichlaser (cw):** kontinuierliches Pumpen und Emittieren.
- **Gepulst gepumpt:** Pumpen mit Blitzlampen, Pulsdauern im ms- bis µs-Bereich.
- **Güteschaltung (Q-Switch):** Solange der Güteschalter hohe Verluste erzeugt, setzt keine Laseremission ein und die Inversion baut sich auf. Wird er geöffnet, entlädt sich die gespeicherte Energie in einem energiereichen Puls von typisch 1 bis 500 ns.

::: widget ls-06-gueteschaltung

### Modenkopplung

Mit **Modenkopplung** erzeugt man extrem kurze Pulse. Viele Resonatormoden mit leicht unterschiedlichen Frequenzen schwingen mit fester Phasenbeziehung und addieren sich periodisch zu kurzen Pulsen. Möglich sind wenige Femtosekunden (1 fs = 10⁻¹⁵ s), üblich 100 fs bis 10 ps.

::: widget ls-07-modenkopplung

Kurze Pulse ermöglichen hohe Intensitäten. Manche Laser können gepulst und kontinuierlich laufen (Nd:YAG, CO₂), andere nur gepulst (Excimer). Meist ist ein System aber für eine der beiden Betriebsarten optimiert.

| Gepulster medizinischer Laser | Anwendung |
|---|---|
| Excimer, meist ArF 193 nm | Augenchirurgie |
| Alexandrit 755 nm | Haarentfernung |
| Er:YAG 2940 nm | Hautverjüngung (stark von Wasser absorbiert) |
| Femtosekundenlaser | Hornhautschnitte ohne Klinge |

## Frequenzkonversion {#konversion}

Licht breitet sich in Materie aus, indem es Dipolschwingungen anregt. Ist das rückstellende Potential parabelförmig, schwingen die Dipole harmonisch. Bei großen Auslenkungen wirken die Nachbaratome, die Schwingung wird anharmonisch und enthält höhere Harmonische. Dieser nichtlineare Effekt wächst mit $I^2$.

Bei der **Frequenzverdopplung** (Second Harmonic Generation) verschmelzen zwei Photonen zu einem mit doppelter Energie, also halber Wellenlänge:

$$
E_{IR} + E_{IR} = \frac{hc}{1064\ \mathrm{nm}} + \frac{hc}{1064\ \mathrm{nm}} = \frac{hc}{532\ \mathrm{nm}} = E_{grün}
$$

Der Wirkungsgrad kann 60 bis 70 % erreichen, es gibt kontinuierliche und gepulste frequenzverdoppelte Laser. Ein Beispiel ist der grüne Laserpointer.

Zweimal hintereinander verdoppelt erhält man die **Frequenzvervierfachung**: Vier IR-Photonen bei 1064 nm werden zu zwei grünen bei 532 nm und dann zu einem UV-Photon bei 266 nm. So lässt sich UV aus IR erzeugen; frequenzvervierfachte Laser sind gepulst. Analog erzeugt man in Hochleistungs-Festkörperlasern auch die dritte Harmonische.

::: widget ls-08-frequenzverdopplung
