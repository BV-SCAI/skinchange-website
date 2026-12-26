import { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';
import { Language } from '@/lib/i18n';

interface PageProps {
  params: { lang: Language };
}

const tcEnglish = `Last updated: 26 December 2026

## 1. The agreement and the parties

These terms apply to your use of the SKIND app. SKIND is provided by SkinChange.AI ApS:

- **Name:** SkinChange.AI ApS
- **CVR number:** 43156179
- **Address:** Hindbærhaven 48, 7120 Vejle Ø, Denmark
- **Email:** info@skinchange.ai
- **Phone:** +45 20 60 75 88
- **Website:** https://skinchange.dk/

You accept the terms when you sign up in the app. If you do not accept them, you cannot use the service. Please read the terms carefully before using SKIND.

You can read how we process your data in our [privacy policy](https://skinchange.dk/en/privacy-policy/). The privacy policy is information for you and not part of what you accept.

## 2. About the SKIND service

SKIND is a paid online clinic that gives you a medical assessment of your skin. To use SKIND, you must have a Danish CPR number (civil registration number) and MitID, and you must be in the EU or EEA when you submit a case.

When you submit a case, it is as a rule assessed by two doctors, and you will normally receive an answer within 48 hours. Based on the images, information and answers you provide in the app, the doctors make a diagnosis and advise you on further treatment. A responsible doctor has been appointed and reviews cases on an ongoing basis in accordance with applicable law.

The doctor decides whether the images and information are sufficient for a sound assessment. If they are not, the doctor may ask you for more information or advise you to be examined in person, e.g. by your own doctor. The doctors do not prescribe addictive medicines via SKIND.

SKIND is not a medical device. The app connects you with the doctors, and the diagnosis and advice are provided by authorised health professionals.

**SKIND is not suitable for emergencies.** Call your own doctor, the out-of-hours medical service (lægevagten) or 112 if it is urgent.

SKIND does not replace regular check-ups with your own doctor, and it is your own responsibility to follow up on the advice you receive.

You are responsible for ensuring that the images and information you provide in the app are correct and as complete as possible. The doctor's assessment is based on them.

When your case is completed, we ask whether we may send a summary of the doctor's assessment to your own doctor. If your insurance company pays for the case and the doctor recommends another treatment, we also ask whether we may send the case to the insurance company so it can find the next provider. We only send anything with your consent, and saying no does not affect the doctor's answer to you.

## 3. Who can use SKIND

To create and submit a case in your own name, you must be at least 18 years old and able to enter into a binding agreement. We verify your age via MitID when you log in.

**Cases on behalf of a child:** You can create and submit a case on behalf of a child under 18 if you have parental responsibility or are otherwise entitled to do so. You must make a declaration on your honour to this effect in the app. If the child is between 15 and 17, you must also confirm in the app that the young person agrees to the case being submitted.

## 4. Price and payment

The price of a case is clearly shown in the app, both along the way and on the button you press to submit the case. The price includes VAT and all fees. We reserve the right to correct obvious typographical and pricing errors.

You can pay by payment card (e.g. Visa and Mastercard), Apple Pay, Google Pay and MobilePay. Payments are handled by our payment provider, Stripe.

When you submit the case, the amount is reserved on your chosen payment method. The amount is only charged when the case is completed, and only if the doctor has been able to help you. If the doctor cannot help you, e.g. because the images or information are insufficient, the amount is not charged and the reservation is released.

Each case is paid for separately. There is no subscription and no automatic renewal.

**When your insurance company pays:** If your insurance company has issued a payment guarantee for your case, the insurance company pays the full price directly to us. You pay nothing, and no amount is reserved on your payment card. Before you submit the case, you must consent to us sending invoice details to the insurance company. Without this consent, the case cannot be submitted under your insurance.

**What the price covers:** The price covers the doctor's assessment of the skin problem you have described in the case. In some cases, the doctor may send you clarifying questions before completing the assessment. You cannot send questions to the doctor yourself after the case has been submitted. If you have questions about the answer or a new skin problem, you must create a new case.

You will receive a receipt in the app. If you have provided an email address, the receipt is also sent by email.

## 5. Refunds and right of withdrawal

**We offer a full refund, no questions asked.** If you are dissatisfied with your case for any reason, or if you regret your purchase, you can get your money back. Send an email to info@skinchange.ai within **30 days** of submitting the case and ask for a refund. You do not need to give a reason. We refund as soon as possible and no later than 14 days after receiving your request, to the payment method you used.

The refund goes further than the statutory right of withdrawal. As a consumer, you also have a statutory right of withdrawal of **14 days** under the Danish Consumer Contracts Act, counted from the time you submit the case. You can exercise the right of withdrawal by giving us a clear notice, e.g. an email to info@skinchange.ai, a call to +45 20 60 75 88 or the standard withdrawal form in the appendix.

**Consent to the assessment starting immediately:**

SKIND is designed to give you a quick answer. We therefore ask for your express consent for the doctors to start the assessment immediately, i.e. before the 14-day withdrawal period has expired. You give your consent when you press the button that submits and pays for the case.

Under the Danish Consumer Contracts Act, the right of withdrawal lapses when the service has been fully performed with your express prior consent and your acknowledgement that the right of withdrawal ends. Our voluntary refund still applies, however, so you can get your money back within 30 days, also after the assessment has been completed.

## 6. Security and processing of personal data

Data security is a high priority for us. We have technical and organisational security measures that protect your data against unauthorised access, loss and misuse, and we review them on an ongoing basis.

SkinChange.AI ApS is the data controller for the processing of your personal data and health data and complies with the General Data Protection Regulation (GDPR) and health legislation. You can read what data we process, how, and what rights you have in our [privacy policy](https://skinchange.dk/en/privacy-policy/).

**Statistics in the app:** We collect statistics on how the app is used, e.g. which screens are shown and where users drop off. The statistics are used to improve the app. The statistics are linked to a random ID for the app installation and not to your account. They show approximate location (city), derived from the IP address. We do not link them to your name, CPR number, email or health data. We keep them for 14 months. Read more in the privacy policy.

**Email messages are optional:** You can choose to receive an email when there is news in your case. The email contains no health data, only a notice that there is news in the app. You can also choose to receive news and offers about SKIND by email. This requires your separate consent, which you give by ticking a box in the app. It is not a condition for using SKIND. You can always withdraw your consent via the link in each email, in the app settings or by writing to info@skinchange.ai. If you turn off both options, we delete your email address.

You must keep your login details confidential. If you discover that your account has been misused, you must contact us as soon as possible.

## 7. Your rights in case of defects

If you experience errors or defects in the service, you have the rights that follow from the general rules of Danish law on defects in services. Contact us at info@skinchange.ai or +45 20 60 75 88 so we can look into the matter and find a solution.

## 8. Complaints

If you want to complain, please contact us first at info@skinchange.ai. We will do what we can to solve the problem quickly. If we cannot find a solution together, you can contact:

- **Complaints about consumer matters (e.g. payment, the agreement, delivery):** The Mediation Team for Consumer Complaints / the Consumer Complaints Board, Nævnenes Hus, Toldboden 2, 8800 Viborg, Denmark, [naevneneshus.dk](https://naevneneshus.dk).
- **Complaints about health care (e.g. the doctor's assessment or treatment):** The Danish Patient Complaints Board (Styrelsen for Patientklager), stpk@stpk.dk, [stpk.dk](https://stpk.dk).
- **Compensation for an injury in connection with treatment:** The Danish Patient Compensation Association (Patienterstatningen), [patienterstatningen.dk](https://patienterstatningen.dk).

SkinChange.AI ApS has taken out the statutory patient insurance with Tryg Forsikring.

## 9. Changes to the terms

We may change the terms if necessary due to:

- changes in legislation or the practice of authorities
- changes in the functions or content of the service
- technical or security matters
- changes in prices or business model.

If a change is significant for you, we will notify you **at least 30 days** before it takes effect. The notice is sent in the app and by email if you have provided an email address, and it explains what is changing and why.

If you cannot accept the changes, you can terminate the agreement and delete your account free of charge before they take effect. If you use SKIND after the changes have taken effect, you have accepted them.

We may make minor changes, e.g. clarifications or linguistic corrections, without separate notice. The current version is always available at https://skinchange.dk/en/terms-conditions/.

## 10. Termination and closing your account

You can delete your account and uninstall the app at any time. You delete the account in the app settings or by writing to info@skinchange.ai.

We may close your access to SKIND if you:

- materially breach the terms
- misuse the service or try to gain unauthorised access to other users' data
- provide false information, e.g. about parental responsibility.

Where possible, we will give you written notice and a reasonable deadline to remedy the matter, unless the breach is so serious that the account must be closed immediately.

If we close your account, we delete your personal data in accordance with the retention periods set out in the privacy policy. However, under health legislation we are obliged to keep the medical record for at least 10 years, also after the account has been closed.

## 11. Limitations and downtime

We aim for SKIND to be available around the clock, but there may be downtime due to maintenance, updates, security matters or technical problems. We announce planned downtime in advance where possible.

We may change or remove functions in SKIND if necessary for technical, legal or business reasons. Significant changes are announced in accordance with section 9.

## 12. Liability

SKIND connects you with the doctors and provides the technical platform. The medical content, including diagnosis and advice, is provided by the affiliated doctors, who have the professional responsibility under health legislation.

SkinChange.AI ApS is liable under the general rules of Danish law on damages. However, we are not liable for:

- indirect losses, including operating losses, loss of profit and loss of data
- losses due to circumstances beyond our reasonable control (force majeure), e.g. supplier outages, power failures, natural disasters or government intervention
- losses you could have avoided by following our instructions or using an updated version of the app.

Nothing in the terms limits our liability for:

- intent or gross negligence
- personal injury caused by us
- liability that cannot be excluded under mandatory legislation, including consumer and health legislation.

## 13. Copyright and right of use

SKIND and the content of the app, including text, graphics, design and source code, belong to SkinChange.AI ApS. You receive a personal, non-exclusive, non-transferable right to use the app for personal and non-commercial use, as long as you comply with the terms.

You may not copy, distribute, modify or otherwise exploit the content of the app commercially without our written consent.

## 14. Governing law and jurisdiction

The terms are governed by Danish law. Disputes that cannot be settled amicably or via the complaint bodies in section 8 are decided by the Danish courts, with the District Court of Kolding as the court of first instance. As a consumer, however, you always have the right to bring proceedings before the court where you live.

## 15. Contact

If you have questions, comments or want to complain, you are welcome to contact us:

- **Email:** info@skinchange.ai
- **Phone:** +45 20 60 75 88
- **Post:** SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Denmark

Do not send health data or other sensitive information by ordinary email. Use the app when communicating about your case.

In case of discrepancies between this English version and the Danish version, the Danish version prevails.

## Appendix – standard withdrawal form

*(Complete and return this form only if you wish to withdraw from the contract.)*

To: SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Denmark, info@skinchange.ai

I/We hereby give notice that I/we withdraw from my/our contract for the provision of the following service:

Ordered on:

Name of consumer(s):

Address of consumer(s):

Signature of consumer(s) *(only if this form is notified on paper)*:

Date:`;
const tcDanish = `Sidst opdateret: 26. december 2026

## 1. Aftalen og parterne

Disse vilkår gælder for din brug af appen SKIND. SKIND udbydes af SkinChange.AI ApS:

- **Navn:** SkinChange.AI ApS
- **CVR-nummer:** 43156179
- **Adresse:** Hindbærhaven 48, 7120 Vejle Ø, Danmark
- **E-mail:** info@skinchange.ai
- **Telefon:** +45 20 60 75 88
- **Hjemmeside:** https://skinchange.dk/

Du accepterer vilkårene, når du opretter dig i appen. Hvis du ikke accepterer dem, kan du ikke bruge tjenesten. Læs vilkårene grundigt, inden du bruger SKIND.

Hvordan vi behandler dine oplysninger, kan du læse i vores [privatlivspolitik](https://skinchange.dk/da/privacy-policy/). Privatlivspolitikken er information til dig og ikke en del af det, du accepterer.

## 2. Om tjenesten SKIND

SKIND er en betalt onlineklinik, som giver dig en lægelig vurdering af din hud. For at bruge SKIND skal du have et dansk CPR-nummer og MitID, og du skal opholde dig i EU eller EØS, når du indsender en sag.

Når du indsender en sag, vurderes den som udgangspunkt af to læger, og du får normalt svar inden 48 timer. På baggrund af de billeder, oplysninger og svar, du giver i appen, stiller lægerne en diagnose og rådgiver om din videre behandling. En ansvarlig læge er udpeget og gennemgår løbende sagerne efter gældende lovgivning.

Lægen vurderer selv, om billederne og oplysningerne er tilstrækkelige til en forsvarlig vurdering. Er de ikke det, kan lægen bede dig om flere oplysninger eller vejlede dig om at blive undersøgt fysisk, fx hos din egen læge. Lægerne udskriver ikke afhængighedsskabende medicin via SKIND.

SKIND er ikke medicinsk udstyr. Appen formidler kontakten mellem dig og lægerne, og selve diagnosen og rådgivningen leveres af autoriserede sundhedspersoner.

**SKIND er ikke egnet til akutte tilfælde.** Ring til din egen læge, lægevagten eller 112, hvis det haster.

SKIND erstatter ikke regelmæssige kontroller hos din egen læge, og det er dit eget ansvar at følge op på den rådgivning, du får.

Du er ansvarlig for, at de billeder og oplysninger, du giver i appen, er korrekte og så fyldestgørende som muligt. Lægens vurdering bygger på dem.

Når sagen afsluttes, spørger vi, om vi må sende et resumé af lægens vurdering til din egen læge. Er sagen betalt af dit forsikringsselskab, og anbefaler lægen en anden behandling, spørger vi også, om vi må sende sagen til forsikringsselskabet, så det kan finde den næste behandler. Vi sender kun noget med dit samtykke, og et nej har ingen betydning for lægens svar til dig.

## 3. Hvem kan bruge SKIND

For at oprette og indsende en sag i eget navn skal du være fyldt 18 år og kunne indgå en bindende aftale. Vi kontrollerer din alder via MitID, når du logger ind.

**Sager på vegne af et barn:** Du kan oprette og indsende en sag på vegne af et barn under 18 år, hvis du har forældremyndigheden eller på anden måde har ret til det. Du skal afgive en tro og love-erklæring om det i appen. Er barnet mellem 15 og 17 år, skal du også bekræfte i appen, at den unge er indforstået med, at sagen indsendes.

## 4. Pris og betaling

Prisen for en sag står tydeligt i appen, både undervejs og på den knap, du trykker på for at indsende sagen. Prisen er inklusive moms og alle gebyrer. Vi tager forbehold for åbenlyse tryk- og prisfejl.

Du kan betale med betalingskort (fx Visa og Mastercard), Apple Pay, Google Pay og MobilePay. Betalingen håndteres af vores betalingsudbyder, Stripe.

Når du indsender sagen, reserveres beløbet på din valgte betalingsmetode. Beløbet trækkes først, når sagen er afsluttet, og kun hvis lægen har kunnet hjælpe dig. Kan lægen ikke hjælpe dig, fx fordi billederne eller oplysningerne ikke er tilstrækkelige, trækkes beløbet ikke, og reservationen frigives.

Hver sag betales for sig. Der er intet abonnement og ingen automatisk fornyelse.

**Når dit forsikringsselskab betaler:** Har dit forsikringsselskab givet en betalingsgaranti for din sag, betaler forsikringsselskabet hele prisen direkte til os. Du betaler intet, og der reserveres intet beløb på dit betalingskort. Før du sender sagen ind, skal du give samtykke til, at vi sender fakturaoplysninger til forsikringsselskabet. Uden samtykket kan sagen ikke sendes ind på forsikringen.

**Hvad prisen dækker:** Prisen dækker lægens vurdering af det hudproblem, du har beskrevet i sagen. Lægen kan i nogle tilfælde sende dig afklarende spørgsmål, før vurderingen afsluttes. Du kan ikke selv sende spørgsmål til lægen, efter at sagen er indsendt. Har du spørgsmål til svaret eller et nyt hudproblem, skal du oprette en ny sag.

Du får en kvittering i appen. Har du oplyst en e-mailadresse, sendes kvitteringen også på e-mail.

## 5. Refusion og fortrydelsesret

**Vi tilbyder fuld refusion uden spørgsmål.** Er du af en hvilken som helst grund utilfreds med din sag, eller fortryder du købet, kan du få pengene tilbage. Send en e-mail til info@skinchange.ai inden for **30 dage** efter, at du har indsendt sagen, og bed om refusion. Du behøver ikke begrunde det. Vi refunderer hurtigst muligt og senest 14 dage efter, at vi har modtaget din anmodning, til den betalingsmetode, du brugte.

Refusionen går længere end den lovbestemte fortrydelsesret. Som forbruger har du også en lovbestemt fortrydelsesret på **14 dage** efter forbrugeraftaleloven, regnet fra det tidspunkt, hvor du indsender sagen. Du kan bruge fortrydelsesretten ved at give os en tydelig besked, fx en e-mail til info@skinchange.ai, et opkald på +45 20 60 75 88 eller standardfortrydelsesformularen i bilaget.

**Samtykke til, at vurderingen begynder med det samme:**

SKIND er lavet til at give dig et hurtigt svar. Derfor beder vi om dit udtrykkelige samtykke til, at lægerne begynder vurderingen med det samme, altså før de 14 dages fortrydelsesfrist er udløbet. Du giver samtykket, når du trykker på knappen, der indsender og betaler sagen.

Efter forbrugeraftaleloven bortfalder fortrydelsesretten, når tjenesteydelsen er fuldt udført med dit udtrykkelige forudgående samtykke og din anerkendelse af, at fortrydelsesretten ophører. Vores frivillige refusion gælder dog stadig, så du kan få pengene tilbage inden for 30 dage, også efter at vurderingen er afsluttet.

## 6. Sikkerhed og behandling af persondata

Datasikkerhed har høj prioritet for os. Vi har tekniske og organisatoriske sikkerhedsforanstaltninger, der beskytter dine oplysninger mod uvedkommende adgang, tab og misbrug, og vi gennemgår dem løbende.

SkinChange.AI ApS er dataansvarlig for behandlingen af dine personoplysninger og helbredsoplysninger og overholder databeskyttelsesforordningen (GDPR) og sundhedslovgivningen. Hvilke oplysninger vi behandler, hvordan og hvilke rettigheder du har, kan du læse i vores [privatlivspolitik](https://skinchange.dk/da/privacy-policy/).

**Statistik i appen:** Vi indsamler statistik om, hvordan appen bruges, fx hvilke skærme der vises, og hvor brugere falder fra. Statistikken bruges til at forbedre appen. Statistikken er knyttet til et tilfældigt ID for app-installationen og ikke til din konto. Den viser omtrentlig placering (by), som udledes af IP-adressen. Vi kobler den ikke sammen med dit navn, CPR-nummer, din e-mail eller dine helbredsoplysninger. Vi opbevarer den i 14 måneder. Læs mere i privatlivspolitikken.

**Beskeder på e-mail er frivillige:** Du kan vælge at få en e-mail, når der er nyt i din sag. E-mailen indeholder ingen helbredsoplysninger, kun besked om, at der er nyt i appen. Du kan også vælge at få nyheder og tilbud om SKIND på e-mail. Det kræver dit særskilte samtykke, som du giver ved at sætte flueben i appen. Det er ikke en betingelse for at bruge SKIND. Du kan altid trække samtykket tilbage via linket i hver e-mail, i appens indstillinger eller ved at skrive til info@skinchange.ai. Slår du begge valg fra, sletter vi din e-mailadresse.

Du skal selv holde dine login-oplysninger fortrolige. Opdager du, at din konto er blevet misbrugt, skal du kontakte os hurtigst muligt.

## 7. Dine rettigheder ved mangler

Oplever du fejl eller mangler ved tjenesten, har du de rettigheder, der følger af dansk rets almindelige regler om mangler ved tjenesteydelser. Kontakt os på info@skinchange.ai eller +45 20 60 75 88, så vi kan undersøge sagen og finde en løsning.

## 8. Klagemuligheder

Vil du klage, så kontakt os først på info@skinchange.ai. Vi gør, hvad vi kan, for at løse problemet hurtigt. Kan vi ikke finde en løsning sammen, kan du henvende dig her:

- **Klage over det forbrugerretlige (fx betaling, aftalen, levering):** Mæglingsteamet for Forbrugerklager / Forbrugerklagenævnet, Nævnenes Hus, Toldboden 2, 8800 Viborg, [naevneneshus.dk](https://naevneneshus.dk).
- **Klage over det sundhedsfaglige (fx lægens vurdering eller behandling):** Styrelsen for Patientklager, stpk@stpk.dk, [stpk.dk](https://stpk.dk).
- **Erstatning for en skade i forbindelse med behandlingen:** Patienterstatningen, [patienterstatningen.dk](https://patienterstatningen.dk).

SkinChange.AI ApS har tegnet den lovpligtige patientforsikring hos Tryg Forsikring.

## 9. Ændringer af vilkårene

Vi kan ændre vilkårene, hvis det er nødvendigt på grund af:

- ændringer i lovgivning eller myndighedspraksis
- ændringer i tjenestens funktioner eller indhold
- tekniske eller sikkerhedsmæssige forhold
- ændringer i priser eller forretningsmodel.

Er en ændring væsentlig for dig, giver vi dig besked **mindst 30 dage** før, den træder i kraft. Beskeden sendes i appen og på e-mail, hvis du har oplyst en e-mailadresse, og den forklarer, hvad der ændres og hvorfor.

Kan du ikke acceptere ændringerne, kan du opsige aftalen og slette din konto gratis, før de træder i kraft. Bruger du SKIND, efter at ændringerne er trådt i kraft, har du accepteret dem.

Mindre ændringer, fx præciseringer eller sproglige rettelser, kan vi lave uden særskilt varsel. Den gældende version findes altid på https://skinchange.dk/da/terms-conditions/.

## 10. Opsigelse og lukning af konto

Du kan til enhver tid slette din konto og afinstallere appen. Du sletter kontoen i appens indstillinger eller ved at skrive til info@skinchange.ai.

Vi kan lukke din adgang til SKIND, hvis du:

- væsentligt misligholder vilkårene
- misbruger tjenesten eller forsøger at få uautoriseret adgang til andre brugeres data
- giver urigtige oplysninger, fx om forældremyndighed.

Vi giver dig så vidt muligt skriftligt varsel og en rimelig frist til at rette forholdet, medmindre misligholdelsen er så alvorlig, at kontoen må lukkes med det samme.

Lukker vi din konto, sletter vi dine personoplysninger efter de opbevaringsperioder, der står i privatlivspolitikken. Vi er dog efter sundhedslovgivningen forpligtet til at opbevare journalen i mindst 10 år, også efter at kontoen er lukket.

## 11. Begrænsninger og nedetid

Vi tilstræber, at SKIND er tilgængelig døgnet rundt, men der kan være nedetid ved vedligeholdelse, opdateringer, sikkerhedsforhold eller tekniske problemer. Planlagt nedetid varsler vi på forhånd, når det er muligt.

Vi kan ændre eller fjerne funktioner i SKIND, hvis det er nødvendigt af tekniske, juridiske eller forretningsmæssige grunde. Væsentlige ændringer varsles efter punkt 9.

## 12. Ansvar

SKIND formidler kontakten mellem dig og lægerne og leverer den tekniske platform. Det sundhedsfaglige indhold, herunder diagnose og rådgivning, leveres af de tilknyttede læger, som har det sundhedsfaglige ansvar efter sundhedslovgivningen.

SkinChange.AI ApS er ansvarlig efter dansk rets almindelige erstatningsregler. Vi er dog ikke ansvarlige for:

- indirekte tab, herunder driftstab, avancetab og tab af data
- tab på grund af forhold uden for vores rimelige kontrol (force majeure), fx nedbrud hos leverandører, strømsvigt, naturkatastrofer eller offentlige indgreb
- tab, du kunne have undgået ved at følge vores anvisninger eller bruge en opdateret version af appen.

Intet i vilkårene begrænser vores ansvar ved:

- forsæt eller grov uagtsomhed
- personskade forvoldt af os
- ansvar, der ikke kan fraskrives efter ufravigelig lovgivning, herunder forbruger- og sundhedslovgivningen.

## 13. Ophavsret og brugsret

SKIND og indholdet i appen, herunder tekst, grafik, design og kildekode, tilhører SkinChange.AI ApS. Du får en personlig, ikke-eksklusiv brugsret til appen, som ikke kan overdrages, til personlig og ikke-kommerciel brug, så længe du overholder vilkårene.

Du må ikke kopiere, distribuere, ændre eller på anden måde udnytte indholdet i appen kommercielt uden vores skriftlige samtykke.

## 14. Lovvalg og værneting

Vilkårene er underlagt dansk ret. Tvister, der ikke kan løses i mindelighed eller via klageorganerne i punkt 8, afgøres ved de danske domstole med Retten i Kolding som første instans. Som forbruger har du dog altid ret til at anlægge sag ved retten, hvor du bor.

## 15. Kontakt

Har du spørgsmål, kommentarer, eller vil du klage, er du velkommen til at kontakte os:

- **E-mail:** info@skinchange.ai
- **Telefon:** +45 20 60 75 88
- **Post:** SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Danmark

Send ikke helbredsoplysninger eller andre følsomme oplysninger med almindelig e-mail. Brug appen, når du kommunikerer om din sag.

## Bilag – standardfortrydelsesformular

*(Formularen udfyldes og returneres kun, hvis du vil bruge fortrydelsesretten.)*

Til: SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Danmark, info@skinchange.ai

Jeg/vi meddeler herved, at jeg/vi ønsker at gøre fortrydelsesretten gældende i forbindelse med min/vores aftale om følgende tjenesteydelse:

Bestilt den:

Forbrugerens navn:

Forbrugerens adresse:

Forbrugerens underskrift *(kun hvis formularen sendes på papir)*:

Dato:`;


export async function generateMetadata({ params }: { params: { lang: Language } }): Promise<Metadata> {
  const isDa = params.lang === 'da';
  return {
    title: isDa ? 'Vilkår & Betingelser | SKIND' : 'Terms & Conditions | SKIND',
    description: isDa
      ? 'Læs vores vilkår og betingelser for brug af SKIND platformen.'
      : 'Read our terms and conditions for using the SKIND platform.',
  };
}

export default function TermsPage({ params: { lang } }: PageProps) {
  const isDa = lang === 'da';

  return (
    <LegalDocument
      lang={lang}
      current="terms"
      title={isDa ? 'Vilkår & Betingelser' : 'Terms & Conditions'}
      updated={isDa ? 'Sidst opdateret: 26. december 2026' : 'Last updated: 26 December 2026'}
      markdown={isDa ? tcDanish : tcEnglish}
    />
  );
}
