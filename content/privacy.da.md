---
title: "Privatliv"
slug: "privatliv"
updated: "28. december 2026"
description: "Privatliv hos TidTil – transparent information om appen og hjemmesiden."
---

Denne privatlivspolitik beskriver behandlingen af personoplysninger ved brug af **TidTil-appen** og denne **TidTil-hjemmeside**. Den tager udgangspunkt i den nuværende tekniske implementering af appen og hjemmesiden.

## Dataansvarlig

Dataansvarlig for TidTil og denne hjemmeside er:

{{< legal >}}

Der er på nuværende tidspunkt ikke udpeget en databeskyttelsesrådgiver, da vi ud fra virksomhedens nuværende størrelse ikke vurderer, at der gælder et lovkrav om dette. Hvis det ændrer sig, opdaterer vi denne politik.

## Kort fortalt

- TidTil kræver **ingen særskilt TidTil-konto** og ingen ekstra TidTil-adgangskode.
- Kalender- og profildata behandles lokalt på enheden og via **Apple iCloud/CloudKit**.
- Familiedeling bruger **CloudKit Sharing**. Delt indhold er tilgængeligt for de personer, du inviterer.
- TidTil indeholder ingen reklamer og bruger ikke reklamesporing.
- **Frivillig abonnementsstatistik** er slået fra, indtil du giver dit samtykke. Derefter sender appen oplysninger om de enkelte trin frem mod et abonnement (afsnit 1.2).
- **Prøveperioder** tæller vi uafhængigt af denne indstilling. Ud fra startdato og status tæller vi samlet, hvor mange prøveperioder der starter, og hvor mange der fører til et abonnement (afsnit 1.1 og 1.7).
- Der er **ingen tredjeparts-SDK'er**.
- Til **kalenderimporten** læser TidTil kun Apple Kalender på din enhed med din tilladelse. Kun **titel, start og slut** for de aftaler, du vælger, overføres, fra version 2.8 også **sted og noter**. Intet af det sendes til os.
- Påmindelser og beskeder om nye familieaftaler oprettes som **lokale iOS-notifikationer**.
- **„Tid til os“** er kun synlig for dig og din partner. Et foto af dig er **frivilligt** og kan altid slås fra eller fjernes (fra version 2.8.6, afsnit 1.4).
- **TidTil Familie** kan prøves gratis én gang i 14 dage. Prøveadgangen slutter automatisk og bliver ikke til et betalt abonnement.
- Køb og abonnementer håndteres via **Apple StoreKit/App Store**.
- **App-låsen** med Face ID, Touch ID eller enhedens kode er slået fra som standard. Kontrollen udføres af iOS; TidTil modtager ingen biometriske data.
- **Widgets** viser kun familieaftaler fra en beskyttet fil på enheden. **Siri** fungerer via Apples App Intents-grænseflade.
- Hjemmesiden bruger **ingen eksternt indlæste webfonts, egen webanalyse eller reklametrackere**.

## 1. Privatliv i TidTil-appen

### 1.1 Hvilke data behandler TidTil?

Afhængigt af hvilke funktioner du bruger, behandler appen især følgende kategorier af oplysninger.

### Aftaler og kalenderdata

En aftale kan blandt andet indeholde:

- aftalens titel,
- start- og slutdato samt start- og sluttidspunkt,
- markering som flerdagesaftale,
- gentagelsesregel, fra version 2.8 også interval, slutdato og udeladte dage i en serie,
- sted og note, hvis du angiver dem (fra version 2.8),
- valgt påmindelse,
- aftaletype, f.eks. almindelig aftale, fødselsdag eller årsdag,
- navn på en person ved fødselsdage eller årsdage,
- tilknytning til familiemedlemmer eller lokalt oprettede personer,
- tekniske identifikatorer for tilknyttede CloudKit-deltagere,
- en teknisk identifikator for det familiemedlem, der oprettede aftalen,
- en teknisk identifikator for det familiemedlem, der sidst ændrede aftalen, og tidspunktet for ændringen (fra version 2.7.3). Aftalevisningen viser navnet på dette familiemedlem.

Sted og note gemmes og synkroniseres som resten af aftalen. Ved en familieaftale kan de inviterede familiemedlemmer også se dem. Stedet er en tekst, du selv skriver; TidTil beder ikke om din placering. Trykker du på stedet i aftalevisningen, åbner Apple Kort og søger efter teksten. Her gælder Apples privatlivspolitik.

### Familiemedlemmer og lokalt oprettede personer

TidTil skelner mellem personer, der deltager via deres egen app/iCloud-konto, og lokalt oprettede personer, f.eks. børn uden egen iPhone. Der kan blandt andet behandles:

- navn,
- intern teknisk identifikator,
- eventuelle billeddata,
- tilknytning til en familie og til aftaler.

Når familiedeling er aktiv, kan navne og aftaletilknytninger for personer i familien synkroniseres med de inviterede familiemedlemmer.

### Brugerprofil

Din egen profil kan indeholde:

- navn,
- en valgfri tekst til startkortet,
- valgfrit profilbillede,
- valgfrit foto af dig selv til „Tid til os“ (fra version 2.8.6, se 1.4).

Versioner før 2.4 kunne også gemme et telefonnummer og en e-mailadresse i profilen. Fra version 2.6 tømmer TidTil disse to felter, når appen starter; tømningen synkroniseres også via iCloud.

Disse profildata er som udgangspunkt knyttet til brugerens private CloudKit-område. Når du bruger en delt familiekalender, offentliggøres dit **profilnavn desuden i familiens delte område**, så andre familiemedlemmer kan genkende dig på deltagerlisten. Denne navnedeling deler ikke automatisk dit profilbillede eller teksten på startkortet med familien. Dit eget foto til „Tid til os“ ses kun af din partner, og kun hvis du deler det.

### CloudKit-deltagerdata

Til invitationer og administration af en delt kalender stiller Apple tekniske deltageroplysninger til rådighed via CloudKit. Afhængigt af invitationens status kan disse blandt andet omfatte:

- CloudKit-bruger-/record-identifikator,
- visningsnavn eller navnekomponenter,
- invitationsstatus,
- rolle som ejer eller deltager,
- ved afventende invitationer eventuelt den e-mailadresse eller det telefonnummer, Apple stiller til rådighed.

TidTil bruger disse oplysninger udelukkende til invitationer, deltagerlister og tildeling af aftaler i den fælles kalender. Oplysningerne kan også indgå i en intern stabil deltageridentifikator, indtil Apple stiller en permanent CloudKit-record-identifikator til rådighed.

### Prøveadgang og tekniske adgangsdata

Til den gratis 14-dages prøveadgang til **TidTil Familie** behandler appen tekniske adgangsdata. Det omfatter især:

- prøveperiodens start og slutning,
- prøveadgangens aktuelle status,
- oplysningen om, hvorvidt prøveadgangen allerede er blevet brugt,
- en hashet iCloud-identifikator.

Disse oplysninger gemmes i den offentlige database i vores iCloud-container; andre brugere kan ikke læse posten. Til den gratis prøveperiode gemmes den hashede iCloud-identifikator i CloudKit. Oplysningerne kan mellemlagres på enheden. De indeholder ikke kalenderindhold. Vi bruger dem til at levere prøveadgangen, beregne den resterende prøveperiode og forhindre gentagen brug. Derudover opgør vi start og status for disse poster samlet, så vi kan tælle, hvor mange prøver der er startet, og hvor mange der er blevet til et abonnement – uden navne, Apple-id eller kalenderindhold og ikke til reklamer eller tracking. Denne samlede optælling er adskilt fra den frivillige abonnementsstatistik, som fortsat kun sker med dit samtykke.

### 1.2 Lokal lagring og iCloud/CloudKit

TidTil bruger **Core Data** til lokal lagring og **Apple CloudKit** til synkronisering. Appen bruger et privat CloudKit-område til brugerens egne data og et delt CloudKit-område til data, som andre deler med brugeren.

Den lokale database er beskyttet med iOS-filbeskyttelsen `CompleteUntilFirstUserAuthentication`. Efter genstart af enheden bliver data derfor først tilgængelige efter den første oplåsning; derefter kan iOS tilgå dem i det omfang, det er nødvendigt for baggrundssynkronisering.

Apples privatlivs- og sikkerhedsvilkår gælder desuden for CloudKit. TidTil driver ikke en egen applikationsserver, hvortil privat kalenderindhold sendes med henblik på analyse eller reklamer.

Der er ingen tracking til reklameformål og ingen tredjeparts-SDK'er. Til den gratis prøveperiode gemmes en hashet iCloud-identifikator i CloudKit.

### Abonnementsstatistik (frivillig, slået fra som standard)

I appen finder du kontakten **„Del abonnementsstatistik“**. Den er som standard **slået fra**. Kun når du slår den til, sender appen korte poster om følgende fire hændelser til den offentlige database i vores iCloud-container. Den samme hændelse med de samme oplysninger sendes højst én gang pr. kalenderdag. Hvis oplysningerne er forskellige, f.eks. hvis du åbner abonnementssiden fra to forskellige steder, kan appen sende flere poster samme dag.

- abonnementssiden blev åbnet (med angivelse af, hvorfra),
- den gratis prøveperiode blev startet,
- prøveperioden er udløbet,
- et abonnement blev købt (med angivelse af, om der var prøvet forinden).

Hver post indeholder tidspunkt, appversion, buildnummer, iOS-version og enhedsmodel. Selve posten indeholder ingen identifikator. CloudKit registrerer dog automatisk en identifikator for den, der har oprettet posten, og den gælder kun for vores app; derved er posten pseudonymt knyttet til din iCloud-konto. Den fortæller os ikke dit navn, dit Apple-id eller din e-mailadresse. Aftaler, navne, familiemedlemmer eller andet kalenderindhold er **aldrig** med. Andre brugere kan ikke læse posterne.

Vi bruger den frivillige statistik til at forstå, hvordan brugerne går fra at åbne abonnementssiden til at tegne et abonnement. Vi bruger ikke oplysningerne til reklamer, sporing på tværs af apps eller profilering. I afsnit 1.9 kan du se, hvordan du stopper delingen og anmoder om sletning.

Den frivillige statistik bygger på dit samtykke efter GDPR artikel 6, stk. 1, litra a. Du kan til enhver tid trække det tilbage med kontakten. Det ændrer ikke lovligheden af den tidligere behandling.

### 1.3 Familiedeling og synkronisering

Familiedeling er baseret på **Apple CloudKit Sharing**. Når du deler en familiekalender, kan inviterede og autoriserede deltagere se og – i henhold til de delingsrettigheder TidTil anvender – redigere de delte kalenderdata.

Delingen administreres via Apples systemdialog. Kun personer, der er tilføjet til delingen, får adgang til den fælles kalender. Ejeren kan fjerne deltagere via Apples delingsfunktioner, og deltagere kan forlade en deling.

Ved aktiv deling kan fælles aftaler, lokalt oprettede familiepersoner og det profilnavne-register, der bruges til at identificere deltagere, synkroniseres mellem de deltagende enheder.

### 1.4 Profilbilleder og billedvalg

TidTil bruger Apples **system-billedvælger (PhotosPicker)** til valg af profilbillede. Appen får kun adgang til det billede, du vælger, og får ikke automatisk adgang til hele dit billedbibliotek.

Det valgte billede skaleres ned til brug som profilbillede og gemmes sammen med profildataene. Det uploades ikke til en egen TidTil-server.

### „Tid til os“: invitationer, beskeder og fotos

Til date-invitationen („Tid til os“) opretter TidTil en **separat CloudKit-deling kun for to personer**. Invitation, svar og den aftale, der opstår deraf, ligger i et eget område, som kun du og den inviterede person har adgang til. Andre familiemedlemmer kan ikke se det, fordi CloudKit slet ikke leverer disse data til dem. Vi kan heller ikke se indholdet.

**Invitation og beskeder.** Der gemmes det foreslåede tidsrum, eventuelt et modforslag, en valgfri besked til invitationen, status (åben, modforslag, accepteret, afslået), tidsstempler og de to personers tekniske deltager-id'er. Fra version 2.8.6 kan I også skrive en besked til et modforslag; det er ligeledes frivilligt. Appen sletter automatisk åbne invitationer, hvis tidspunkt er passeret, og afsluttede invitationer efter 30 dage. Beskederne slettes sammen med dem.

**Dit foto (fra version 2.8.6).** Du kan vise din partner et foto af dig selv i „Tid til os“. Det er frivilligt. Uden foto vises dit forbogstav.

- **Valg:** Det kan du gøre under „Min familie“ eller direkte i en invitation. Når du vælger et foto første gang, deler du det med din partner. Det oplyser appen om, før du vælger. Profilbilledet på din startside er adskilt fra dette og deles ikke her.
- **Hvad der deles:** TidTil gemmer fotoet i din profil, dvs. på enheden og i dit private iCloud-område, i formindsket udgave og uden sted, kameradata og optagelsestidspunkt. Din partner får en kopi af det i det fælles område for to personer. Findes området ikke endnu, deles kopien med jeres første invitation. Var iCloud ikke tilgængelig, da du valgte fotoet, deler TidTil det, næste gang du åbner appen.
- **Slå fra:** Slår du „Vis mit profilbillede“ fra under „Min familie“, sletter TidTil den delte kopi. Fotoet i din egen profil bliver liggende, indtil du fjerner det.
- **Slet:** Med „Fjern foto“ sletter TidTil fotoet fra din profil og den delte kopi. Den delte kopi slettes også, hvis du vælger en anden partner.
- **Uden internetforbindelse** forsvinder fotoet først hos din partner, når begge enheder igen er synkroniseret med iCloud. TidTil kan ikke slette skærmbilleder, som din partner har taget.

**Kryptering.** TidTil gemmer fotoet og den besked, som den inviterede person skriver til et modforslag, i ekstra krypterede felter i iCloud. For de øvrige oplysninger, også beskeden fra den person, der inviterer, gælder iClouds standardkryptering.

**Afslut delingen.** Du kan afslutte en datedeling under „Privatliv & data“. Har du oprettet det fælles område, slettes det for jer begge med alle invitationer, beskeder, aftaler og fotos. Har den anden person oprettet det, forlader du det: Dit foto slettes dér, mens den anden person beholder invitationer, beskeder og aftaler. Vælger du blot en anden partner, består den tidligere deling, indtil du afslutter den.

**Notifikationer.** TidTil giver dig besked om nye invitationer og svar med en **iOS-notifikation**. Fra version 2.8.6 leverer Apple den også via iCloud, når appen er lukket; TidTil danner den præcise tekst på din enhed. Notifikationen kan indeholde den anden persons navn, svarets art, dato og tidspunkt, men hverken jeres beskeder eller fotos. Et tal på appikonet viser, hvor mange invitationer der venter på dit svar. Til det gemmer TidTil tekniske id'er for disse invitationer på enheden.

Versioner før 2.7 oprettede derudover en kort post for date-invitationer (hash af modtagerens identifikator, art, tidsstempel) i den offentlige database i vores iCloud-container. Den aktuelle version opretter ikke længere sådanne poster og afmelder ved start de CloudKit-abonnementer, der tidligere blev oprettet til dem.

### Kalenderimport fra Apple Kalender (fra version 2.6)

Med kalenderimporten kan du overføre aftaler fra Apples Kalender-app til TidTil. TidTil bruger hertil Apples grænseflade **EventKit**. Først når du trykker på „Tillad adgang“ i importen, spørger iOS, om TidTil må få adgang til dine kalendere. Uden denne tilladelse læser TidTil ingen kalenderdata. Du kan til enhver tid tilbagekalde den i iOS-indstillingerne under TidTil.

- **Kun læsning:** TidTil læser kun kalenderen, mens du bruger kalenderimporten, og ændrer, sletter eller tilføjer intet i Apple Kalender.
- **Kun på enheden:** Importen viser de kalendere, der er sat op i Apple Kalender på din enhed (evt. også fra andre konti), og deres aftaler i det valgte tidsrum fra i dag. Læsning, visning og valg sker udelukkende på din enhed. Kalenderdata fra Apple Kalender sendes ikke til os.
- **Kun disse oplysninger:** For de aftaler, du vælger, overfører TidTil titel, start og slut, fra version 2.8 også sted og noter. Meget lange steder og noter forkortes. Deltagere, påmindelser, farver og andre oplysninger overføres ikke.
- **Først privat:** Overførte aftaler gemmes som private aftaler, du selv har oprettet, dvs. lokalt og i dit private iCloud/CloudKit-område (se 1.2). Din familie ser først en aftale, når du selv deler den.
- **Én gang:** Der er ingen løbende synkronisering. Senere ændringer i Apple Kalender overføres ikke automatisk.

### 1.5 Notifikationer og påmindelser

TidTil bruger Apples notifikationssystem til:

- påmindelser, som du selv vælger til aftaler,
- beskeder om nye synkroniserede familieaftaler, der vedrører dig,
- beskeder om invitationer og svar i „Tid til os“ (se 1.4),
- efter ønske et dagsoverblik (slået fra som standard, kan slås til under „Notifikationer“): en lokal notifikation om morgenen med alt, hvad der er på programmet i dag. På fridage forbliver den stille.

Disse notifikationer oprettes på enheden via `UNUserNotificationCenter`. Indholdet kan omfatte aftalens titel, dato, tidspunkt og eventuelt navnet på det familiemedlem, der oprettede aftalen.

CloudKit kan vække appen via system-/baggrundsnotifikationer, når der sker ændringer. TidTil driver ikke en egen push-server til dette formål.

Tilladelse til notifikationer gives via iOS' systemdialog. Beskeder om nye familieaftaler kan desuden deaktiveres i TidTils indstillinger.

### 1.6 Enhedsindstillinger og UserDefaults

Nogle ikke-indholdsmæssige indstillinger gemmes lokalt via Apples `UserDefaults` / SwiftUI `AppStorage`, især:

- valgt accentfarve,
- indstilling for beskeder om nye familieaftaler,
- et teknisk fremdriftstoken, der forhindrer, at allerede behandlede CloudKit-ændringer udløser dobbelte beskeder,
- indstillingen for helligdage (slået fra, hele landet eller en delstat, evt. med lokale helligdage som Mariæ Himmelfart, fredsfesten i Augsburg eller Kristi Legemsfest i dele af Sachsen og Thüringen),
- indstillingen „Arbejdsuge“ (tidlig eller sen vagt, referenceuge og enkeltvis ændrede uger),
- indstillingerne for dagsoverblikket (til eller fra, tidspunkt),
- indstillingerne for app-låsen (til eller fra, ventetid, se 1.15),
- dit valg om abonnementsstatistik og tekniske tidsstempler, så en hændelse ikke sendes flere gange.

Helligdage og arbejdsuge gemmes kun på denne enhed. De deles hverken med din familie eller synkroniseres via iCloud/CloudKit.

Disse indstillinger bruges kun til appens funktion og ikke til reklamer eller profilering.

### 1.7 Køb, abonnementer og gratis prøveadgang

**TidTils private kalender er og forbliver helt gratis.** Fra version 2.2 kan den fælles familiekalender låses op med et valgfrit abonnement (**TidTil Familie**). Inviterede familiemedlemmer skal aldrig have deres eget abonnement.

Inden der tegnes et betalt familieabonnement, kan ejeren af familiedelingen **prøve TidTil Familie gratis én gang i 14 dage**. Prøveperioden begynder først, når familiedelingen aktiveres bevidst, og den slutter automatisk. Den bliver ikke automatisk til et betalt abonnement.

De tekniske adgangsdata, der er nødvendige for prøveadgangen, behandles i den offentlige database i vores iCloud-container; andre brugere kan ikke læse posten. Retsgrundlaget er GDPR artikel 6, stk. 1, litra b, da behandlingen er nødvendig for at levere den prøveadgang, du anmoder om, og administrere adgangsretten. Retsgrundlaget for den samlede opgørelse af start og status for disse poster er art. 6, stk. 1, litra f, i GDPR (legitim interesse).

Køb, fornyelse, gendannelse og opsigelse foregår **udelukkende via Apple og App Store**. Betalingsoplysninger som kreditkort- eller bankoplysninger bliver hverken behandlet eller gemt af os og når os på intet tidspunkt.

Kontrollen af, om der findes et gyldigt betalt abonnement, sker **udelukkende på din enhed** via Apples StoreKit. Der er ingen egen TidTil-server involveret, og ingen betalingsdata overføres til os. Den separate kontrol af den gratis engangsprøve bruger de tekniske adgangsdata i iCloud/CloudKit, som er beskrevet ovenfor. Har du brugt TidTil før version 2.2, beholder du familiekalenderen gratis permanent; også den kontrol sker lokalt ud fra den kvittering, Apple har signeret.

### 1.8 Ingen reklamer, ingen reklamesporing og ingen tredjeparts-SDK'er

TidTil sporer dig ikke til reklameformål (heller ikke i betydningen af Apples App Tracking Transparency) og bruger ingen tredjeparts-SDK'er.

- indeholder TidTil ingen reklame-SDK'er,
- indeholder TidTil ingen tredjeparts-SDK'er,
- bruger TidTil ikke en reklameidentifikator til tracking,
- opretter TidTil ikke brugerprofiler til reklame- eller markedsføringsformål,
- sender TidTil ikke kalenderindhold til en egen analyse- eller trackingtjeneste.

Apple kan behandle egne tekniske data i forbindelse med operativsystemet, iCloud, CloudKit og App Store. Apples privatlivspolitik gælder for denne behandling.

### 1.9 Opbevaring og sletning i appen

Den nuværende appversion håndterer data blandt andet således:

- Egne enkeltstående aftaler gemmes som udgangspunkt, indtil de slettes; enkeltstående aftaler, hvis sluttidspunkt ligger mere end **30 dage** tilbage, fjernes automatisk fra brugerens private område.
- Gentagne aftaler, fødselsdage og årsdage slettes ikke af denne automatiske 30-dages oprydning.
- Aftaler i en kalender, som en anden person har delt med dig, slettes ikke automatisk af din enhed for alle deltagere.
- Enkeltstående aftaler kan slettes direkte i appen.
- “Slet alle mine aftaler” fjerner dine egne aftaler fra det private område.
- “Nulstil appen helt” fjerner eller nulstiller dine egne aftaler, egne personposter og profildata. Andre deltageres data i den fælles kalender slettes ikke generelt af denne funktion.
- **„Tid til os“:** I afsnit 1.4 kan du se, hvornår invitationer, beskeder og dit foto slettes. “Nulstil appen helt” fjerner også dit foto og den delte kopi og afslutter dine datedelinger. Sletter du kun appen, bliver den delte kopi hos din partner. Slå fotoet fra først, hvis du ikke ønsker det.
- En eksisterende CloudKit-deling skal eventuelt også afsluttes eller forlades via familie-/delingsadministrationen.
- Hvis du blot sletter appen fra din iPhone, betyder det **ikke nødvendigvis**, at data, der allerede er gemt i iCloud/CloudKit, slettes.
- Prøveadgangens start, slutning og status gemmes, så længe det er nødvendigt for at levere og administrere den. Den samme opbevaring gør det muligt for os at foretage den samlede optælling, der er beskrevet ovenfor. Oplysningen om, at engangsprøven allerede er blevet brugt, gemmes, så længe det er nødvendigt for at forhindre gentagen brug. Lovbestemte rettigheder til sletning berøres ikke.
- **Frivillig abonnementsstatistik** (afsnit 1.2). Når du slår „Del abonnementsstatistik“ fra, sender appen ikke længere nye statistikposter. Kontakten sletter ikke automatisk de poster, der allerede er sendt til CloudKit. Appen fastsætter ingen bestemt frist for sletning af disse poster. Du kan anmode om indsigt eller sletning ved at skrive til {{< email >}}. Send os ikke kalenderindhold eller adgangskoder.

### 1.10 Børn og andre personer uden egen enhed

Forældre eller andre berettigede brugere kan oprette personer i familien – især børn uden egen enhed – og tildele aftaler til dem. Afhængigt af brugen kan navn, intern identifikator, eventuelle billeddata og aftaletilknytninger blive behandlet.

Hvis kalenderen deles med andre familiemedlemmer, kan disse oplysninger være synlige og redigerbare for de inviterede deltagere. Indtast kun personoplysninger om andre personer, hvis du er berettiget til det.

TidTil bruger ikke disse oplysninger til reklamer, tracking eller profilering.

### 1.11 Feedbackformular i appen

Appen indeholder en formular, hvor du kan melde en fejl eller sende os en idé. Data overføres **kun, hvis du bevidst indsender formularen**.

Følgende behandles:

- den **titel og besked**, du selv skriver
- et **skærmbillede**, hvis du selv vedhæfter et
- **appversion, buildnummer, iOS-version og enhedsmodel**, så en meldt fejl kan genskabes
- tidspunktet for indsendelsen

Disse meldinger gemmes i den **offentlige database i vores iCloud-container**. Kun vi som udbyder har adgang, så vi kan svare dig og rette fejlen; andre brugere af appen kan ikke se din melding. Retsgrundlaget er art. 6, stk. 1, litra f, i GDPR (legitim interesse i fejlretning og forbedring af appen) eller dit samtykke ved bevidst indsendelse.

CloudKit knytter hver melding til et pseudonymt bruger-id. Det forbinder teksten, de tekniske oplysninger og et eventuelt skærmbillede med den samme iCloud-konto i TidTil. Id'et oplyser hverken dit navn eller din e-mailadresse.

TidTil tilføjer ikke automatisk dit navn, dit profilbillede, dine aftaler eller oplysninger om dine familiemedlemmer. Tjek, hvilke personoplysninger du ønsker at dele, når du skriver din besked eller vælger et skærmbillede.

Vi opbevarer kun meldinger, så længe det er nødvendigt for at behandle dem. På anmodning sletter vi din melding — skriv blot til adressen nedenfor.

### 1.12 Widgets på hjemmeskærmen

TidTil tilbyder widgets til hjemmeskærmen („Næste aftale“ og „Hos os i dag“). For at en widget kan vise noget, gemmer appen en lille fil i et område på enheden, som kun TidTil og dens widgets har adgang til (App Group). Den indeholder udelukkende:

- titel, start og slut for **familieaftaler** de næste syv dage,
- eventuelt navnet på den tilknyttede person,
- den valgte accentfarve og et udløbstidspunkt.

**Private aftaler og aftaler fra „Tid til os“ kommer aldrig i widgetten.** Uden en bekræftet familiedeling viser widgetten ingen aftaler. Filen gemmes med den strengeste iOS-filbeskyttelse (`complete`), så den kun kan læses, når enheden er låst op, og den sendes ikke til os. Widgetten tilgår ikke selv iCloud. Aftaledetaljerne er markeret som private, så iOS kan skjule dem på den låste skærm.

Bemærk: Det, en widget viser på hjemmeskærmen, kan ses af alle, der har den oplåste enhed i hånden.

### 1.13 Siri og Genveje

Du kan oprette aftaler med Siri eller via appen Genveje. TidTil bruger Apples **App Intents**-grænseflade til det. Talegenkendelsen håndteres af Apple; her gælder Apples privatlivsbestemmelser. TidTil modtager kun resultatet: titel, start, eventuelt slut, „privat eller familie“ og eventuelt et familiemedlem.

For at Siri kan genkende familiemedlemmer ved navn, stiller TidTil **familiemedlemmernes navne** til rådighed for Siri. En aftale gemmes først, når du har bekræftet opsummeringen, og kun når **enheden er låst op**. Den gemmes som en aftale oprettet i appen (se 1.2 og 1.3).

### 1.14 Diagnose

Under „Godt at vide“ findes en diagnosevisning. Den viser tekniske tilstande for synkronisering og notifikationer, fx om tilmeldingen til notifikationer lykkedes, og hvornår der sidst blev modtaget noget. Oplysningerne gemmes **kun på din enhed**.

Diagnosen indeholder ingen navne og intet aftaleindhold, aldrig notifikations-tokenet i klartekst og af konto-id'er højst de første seks tegn og længden. Den forlader kun din enhed, hvis du selv kopierer den til udklipsholderen med „Kopiér alt“ og fx sender den til os pr. e-mail.

### 1.15 App-lås (Face ID, Touch ID eller enhedens kode)

Under „Applås“ i appindstillingerne kan du beskytte TidTil med Face ID, Touch ID, Optic ID eller enhedens kode. App-låsen er **slået fra som standard**.

- Kontrollen udføres af iOS via Apples grænseflade **LocalAuthentication**. TidTil modtager kun resultatet „lykkedes“ eller „lykkedes ikke“. **TidTil modtager aldrig ansigts- eller fingeraftryksdata**; de forlader ikke enheden.
- Der kontrolleres altid med enhedens kode som reserve. Uden kode kan låsen ikke slås til; fjernes koden senere, slår låsen sig selv fra, næste gang appen åbnes.
- Der gemmes kun dine indstillinger (til eller fra, ventetid „Med det samme“, „Efter 1 minut“ eller „Efter 15 minutter“), lokalt på enheden. De synkroniseres ikke.
- Låsen dækker appens brugerflade, også forhåndsvisningen i appvælgeren. Den tilføjer ingen ekstra kryptering; dine data er under alle omstændigheder beskyttet af iOS-filbeskyttelsen (se 1.2). Synkronisering, påmindelser, notifikationer og widgets kører videre og kan fortsat vise aftaleindhold.

## 2. Privatliv på TidTil-hjemmesiden

### 2.1 Hosting via GitHub Pages

Når du åbner tidtil.app, henter din browser siden og dens filer fra **GitHub Pages**. Serveren har brug for din IP-adresse for at levere siden. GitHub logger IP-adressen af sikkerhedshensyn. Tidspunkt, den ønskede fil og tekniske oplysninger om browseren kan også blive behandlet.

Behandlingen sker for at levere hjemmesiden sikkert, stabilt og teknisk pålideligt på grundlag af vores legitime interesse, jf. GDPR artikel 6, stk. 1, litra f.

GitHub fastsætter opbevaringstiden efter formålet og lovkravene. GitHub oplyser ikke et fast antal dage for sikkerhedslogfiler fra Pages. Se [dokumentationen til GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) og [GitHubs privatlivspolitik](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### 2.2 Skrifttyper og billeder

Hjemmesiden henter skrifttyperne **Cormorant Garamond og Jost** og sine billeder direkte fra tidtil.app. Valg af billeder og forstørrelse af appvisninger sker i din browser. Vi indlejrer ingen eksterne skrifttjenester eller videotjenester.

Skriftfilerne anvendes under den respektive **SIL Open Font License (OFL)**. Licensteksterne leveres sammen med skriftfilerne.

### 2.3 Ingen egen webanalyse eller reklametrackere

Vi bruger på nuværende tidspunkt **ingen egen webanalyse, Google Analytics, reklamecookies eller reklametrackere** på hjemmesiden.

På undersider med valget „Udseende“ gemmer browseren dit aktive valg af „Lyst“ eller „Mørkt“ lokalt (`localStorage`, nøglen `tt-theme`). Undersiderne læser indstillingen ved senere besøg. Den videregives ikke. Vælg „Automatisk“ eller slet webstedsdata for at fjerne indstillingen. Forsiden læser den ikke. Lagring og adgang er nødvendige for den ønskede funktion (§ 25, stk. 2, nr. 2 i den tyske TDDDG).

### 2.4 Kontakt via e-mail

Hvis du kontakter os via e-mail, behandler vi de oplysninger, du sender, især din e-mailadresse, beskedens indhold og eventuelt dit navn, for at kunne besvare din henvendelse.

Hvis henvendelsen vedrører en aftale eller foranstaltninger forud for en aftale, sker behandlingen på grundlag af GDPR artikel 6, stk. 1, litra b. I andre tilfælde sker den på grundlag af vores legitime interesse i at besvare henvendelser, jf. artikel 6, stk. 1, litra f.

Det er frivilligt at skrive til os. Vi har brug for din e-mailadresse og dit spørgsmål for at svare. Opbevaringstiden afhænger af behandlingen af henvendelsen og eventuelle opfølgende spørgsmål. Lovpligtig opbevaring eller konkrete retskrav kan gøre længere opbevaring nødvendig.

### 2.5 Links til App Store og sociale medier

Links til Apple, Instagram, Threads, TikTok og Pinterest åbner eksterne tjenester. Vi indlejrer ingen sociale plugins. Følger du et link, modtager udbyderen bl.a. din IP-adresse for at vise siden. Hvis du er logget ind, kan besøget blive knyttet til din konto.

Links til App Store indeholder faste koder for udbyderen og linkets placering, f.eks. øverst på forsiden. Koderne er ens for alle, der bruger samme link. Apple kan registrere, hvilket link der førte til en download, og vise os samlet [kampagnestatistik](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/). Vores legitime interesse er at se, hvilke links der hjælper folk med at finde TidTil (GDPR artikel 6, stk. 1, litra f).

## 3. Modtagere og international behandling

Afhængigt af den anvendte funktion kan teknisk nødvendige data især blive behandlet af:

- **Apple** til iCloud, CloudKit, CloudKit Sharing, push-/systemnotifikationer, Siri/Genveje og StoreKit/App Store,
- **familiemedlemmer, du inviterer**, for fælles delte kalenderdata,
- **den person, du vælger som partner, eller hvis date-invitation du modtager**, for invitationer, beskeder, aftaler og det foto, du deler i „Tid til os“,
- **GitHub** til hosting af denne hjemmeside,
- **vores e-mailudbyder** til at sende og modtage beskeder.

**Overførsler uden for EØS.** GitHub og Apple kan bl.a. behandle oplysninger i USA. [EU-Kommissionens afgørelse om tilstrækkelig beskyttelse](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) omfatter de relevante overførsler til deltagende amerikanske virksomheder under EU-US Data Privacy Framework (GDPR artikel 45). GitHub oplyser at være [certificeret](https://www.dataprivacyframework.gov/list) under ordningen. Ved overførsler til lande uden tilstrækkelig beskyttelse bruger GitHub som hovedregel [EU’s standardkontraktbestemmelser](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj) (GDPR artikel 46). Se [GitHubs privatlivspolitik](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) for detaljer og kontaktoplysninger.

For personer i EØS angiver [Apple](https://www.apple.com/legal/privacy/en-ww/) Apple Distribution International Limited i Irland som dataansvarlig for den beskrevne behandling. Apple henviser til standardkontraktbestemmelser ved internationale overførsler. Du kan [bede Apple om en kopi](https://www.apple.com/privacy/contact/) eller kontakte os med spørgsmål om garantierne.

## 4. Retsgrundlag

Når GDPR finder anvendelse, baserer vi især behandlingen på:

- **GDPR artikel 6, stk. 1, litra a** for frivillig abonnementsstatistik,
- **GDPR artikel 6, stk. 1, litra b**, når behandlingen er nødvendig for at levere appfunktioner, synkronisering, prøveadgang, køb og abonnementer eller behandle kontraktrelaterede henvendelser,
- **GDPR artikel 6, stk. 1, litra f**, når behandlingen er nødvendig for sikker og pålidelig drift af hjemmesiden eller behandling af generelle henvendelser,
- **GDPR artikel 6, stk. 1, litra f**, når start og status for prøveadgangens poster opgøres samlet for at tælle, hvor mange prøver der er startet, og hvor mange der er blevet til et abonnement.

Når behandling alene udløses af en valgfri funktion – f.eks. valg af profilbillede, deling af et foto eller en besked i „Tid til os“, aktivering af en påmindelse, overførsel af aftaler fra Apple Kalender, invitation af familiemedlemmer, tilføjelse af en widget, oprettelse af en aftale med Siri eller aktivering af app-låsen – sker behandlingen kun, når du aktivt bruger funktionen.

## 5. Dine rettigheder

Når de juridiske betingelser er opfyldt, har du blandt andet ret til:

- indsigt i dine personoplysninger,
- berigtigelse af urigtige oplysninger,
- sletning,
- begrænsning af behandling,
- dataportabilitet,
- indsigelse mod behandling baseret på legitime interesser,
- tilbagekaldelse af et samtykke med virkning for fremtiden,
- at indgive en klage til en kompetent databeskyttelsesmyndighed.

**Din ret til at gøre indsigelse.** Når vi behandler oplysninger på grundlag af legitime interesser, kan du til enhver tid gøre indsigelse af grunde, der vedrører din særlige situation. Skriv til {{< email >}}. Vi stopper behandlingen, medmindre vi kan påvise tungtvejende legitime grunde, der går forud for dine interesser og rettigheder, eller vi har brug for oplysningerne til retskrav.

Du kan f.eks. [klage til datatilsynet i Bremen](https://www.datenschutz.bremen.de/wir-ueber-uns/online-meldungen/beschwerdeformular-15253).

En væsentlig del af de private appdata ligger udelukkende i dit Apple-/iCloud-miljø. Da TidTil ikke driver en egen backendserver til dette kalenderindhold, kan vi ikke centralt hente indholdet for dig på samme måde som en traditionel cloududbyder. Mange data kan administreres direkte via appen og Apples iCloud-funktioner.

## 6. Ændringer af denne privatlivspolitik

Vi opdaterer denne privatlivspolitik, når funktioner, tekniske processer, anvendte tjenester eller juridiske krav ændrer sig. Den aktuelle version er altid tilgængelig på denne side. Opdateringsdatoen står øverst i politikken.

## Kontakt

Ved spørgsmål om privatliv kan du kontakte os på: {{< email >}}
