import { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';
import { Language } from '@/lib/i18n';

interface PageProps {
  params: { lang: Language };
}

const ppEnglish = `Last updated: 26 December 2026

## 1. Introduction

This privacy policy describes how SkinChange.AI ApS processes your personal data when you use the SKIND app. We process your data in accordance with the General Data Protection Regulation (GDPR), the Danish Data Protection Act, the Danish Health Act, the Danish Authorisation Act and the Danish Executive Order on Medical Records.

SKIND is an online dermatology clinic. Much of the data we process is health data, and we protect it accordingly.

## 2. Data controller

**SkinChange.AI ApS** is the data controller for the processing of your personal data.

- **Name:** SkinChange.AI ApS
- **CVR number:** 43156179
- **Address:** Hindbærhaven 48, 7120 Vejle Ø, Denmark
- **Email:** info@skinchange.ai
- **Phone:** +45 20 60 75 88
- **Website:** https://skinchange.dk/

If you have questions about how we process your personal data, you can contact us by email or phone. Do not send health data or other sensitive information by ordinary email. Use the app instead when you write about your case.

## 3. Geographical scope

To use SKIND, you must have a Danish CPR number (civil registration number) and MitID.

## 4. What data we process and why

We only process the data necessary to provide SKIND as a safe and lawful health service. Below you can see what data we process, for what purpose, on what legal basis and for how long.

### 4.1 Identity and contact details

**What data:** Name, date of birth, CPR number, address, login details and, optionally, phone number and email address.

**Where it comes from:** You log in with MitID. When you log in, we receive your name, date of birth and CPR number from our MitID broker. You enter your address and any contact details yourself.

**Purpose:** To confirm your identity and age, create your account, perform our agreement with you, identify you correctly in the medical record and contact you about your case.

**Legal basis:** GDPR Article 6(1)(b) (contract) and (c) (legal obligation under the Danish Health Act, the Authorisation Act and the Executive Order on Medical Records to identify the patient). The CPR number is processed under section 11(2)(1) of the Danish Data Protection Act, because the Executive Order on Medical Records requires the patient to be identified by CPR number, and section 11(2)(4), cf. section 7(3), because it is necessary to treat you and keep your medical record.

**Retention:** In the medical record for at least 10 years from the latest entry, cf. section 15(1) of the Executive Order on Medical Records.

Name, date of birth, CPR number and address are required to create a case, because health legislation requires that the patient can be identified. Email and phone number are optional. Without an email address, we only communicate with you in the app. If your insurance company referred you, we use the email address we received from the insurance company to contact you about creating your case. The CPR number is stored encrypted.

### 4.2 Health data and images

**What data:** Images of your skin that you take and upload yourself, descriptions of symptoms, health information you provide in the app, and the doctors' assessment, diagnosis, any prescriptions and advice. You decide which images you upload and what is visible in them.

**Purpose:** To enable the doctors to assess your skin, make a diagnosis, give advice and, if relevant, prescribe medicine, and to keep medical records as required by law.

**Legal basis:** GDPR Article 9(2)(h) (health care, including medical diagnosis and treatment), cf. chapter 9 of the Danish Health Act and chapter 6 of the Authorisation Act.

**Retention:** In the medical record for at least 10 years from the latest entry, cf. section 15(1) of the Executive Order on Medical Records. This also applies if you delete your account, and the period may be extended if a complaint, supervision or compensation case arises.

The doctors may write their notes in English. The note is automatically translated into Danish by a translation service in the EU, and the Danish text is stored in the medical record. The doctor is responsible for the content.

### 4.3 Prescriptions

Before prescribing medicine, the doctor looks up your current medication in the Shared Medication Record (FMK). The prescription is then registered in FMK, as required by law.

The legal basis is GDPR Article 9(2)(h), cf. the rules of the Danish Health Act on the Shared Medication Record.

### 4.4 When your insurance company pays

If your insurance company has referred you to SKIND, we receive a payment guarantee from the insurance company. It contains your name, CPR number, contact details and the payment guarantee number. We use the data to contact you by email about how to create your case and to link the payment to your case.

The legal basis is GDPR Article 6(1)(b) (steps prior to entering into the agreement with you) and, for the CPR number, section 11(2)(4), cf. section 7(3), of the Danish Data Protection Act. The payment guarantee is an accounting record and is kept for 5 years from the end of the financial year, cf. the Danish Bookkeeping Act. If you do not create a case, we delete your contact details no later than 6 months after we received the guarantee.

When your insurance company pays, we only disclose data to it with your consent:

- **Invoice:** your name, CPR number, the payment guarantee number, the date and the service. You give this consent by ticking a box before you submit the case. Without this consent, the case cannot be submitted under your insurance.
- **Complaints and adverse events:** notice to the insurance company if you complain about the treatment or if an adverse event occurs. This is part of the same consent.
- **Case summary:** if the doctor recommends another treatment, we ask you when the case is completed whether we may send the doctor's assessment, recommendation and a summary. No images.

The legal basis for the disclosure is your consent, cf. Article 6(1)(a) and Article 9(2)(a) of the GDPR, section 11(2)(4) of the Danish Data Protection Act (CPR number) and section 43(1) of the Danish Health Act (health data).

You can withdraw your consent at any time by contacting us at info@skinchange.ai. The withdrawal takes effect from the time we receive it and does not affect the lawfulness of any disclosure that has already taken place.

### 4.5 Payment and transaction data

**What data:** Amount, date, payment method and transaction ID. We do **not** store your card details. They are handled directly by our payment provider, Stripe.

**Purpose:** To process payments, send receipts, handle refunds and comply with bookkeeping obligations.

**Legal basis:** GDPR Article 6(1)(b) (contract) and (c) (the Danish Bookkeeping Act).

**Retention:** 5 years from the end of the financial year, cf. the Danish Bookkeeping Act.

### 4.6 Support communication

**What data:** The content of your communication with us, e.g. by email or through the app's support function.

**Purpose:** To answer your enquiries, handle complaints and document our communication.

**Legal basis:** GDPR Article 6(1)(b) (contract) and (f) (our legitimate interest in being able to document the communication in case of a dispute).

**Retention:** Up to 3 years after the case is closed. If the communication forms part of the medical record, the retention period in section 4.2 applies.

### 4.7 Technical data and statistics

**What data:** Device type, operating system and version, app version, language, IP address and error reports, as well as statistics on how the app is used, e.g. which screens are shown. The statistics are linked to a random ID for the app installation and not to your account. They show approximate location (city), derived from the IP address. We do not link them to your name, CPR number, email or health data.

**Purpose:** To operate, troubleshoot and improve the app and ensure its stability and security. The statistics are only used in aggregate.

**Legal basis:** GDPR Article 6(1)(f) (our legitimate interest in operating and improving the service). You can object, cf. section 11.

**Retention:** Statistics for up to 14 months. Technical logs and error reports for up to 90 days.

### 4.8 Marketing

**What data:** Email address (if you have provided it) and your marketing choices.

**Purpose:** To send you newsletters and information about SKIND if you have given your consent.

**Legal basis:** GDPR Article 6(1)(a) (consent), cf. section 10 of the Danish Marketing Practices Act.

**Retention:** Until you withdraw your consent. You can always unsubscribe via the link in each email, in the app settings or by writing to info@skinchange.ai.

Our marketing emails contain no information about your case or your health.

### 4.9 Summary to your own doctor (discharge summary)

When your case is completed, we ask whether we may send a summary to the general practitioner you are registered with. If you say yes, we send it via MedCom, the Danish health service's secure system.

We send your name and CPR number, the doctor's assessment and any diagnosis, treatment or prescription, and the doctor's recommendations. No images. The legal basis is your consent, cf. section 41(1) of the Danish Health Act and GDPR Article 9(2)(h).

If you say no, we send nothing. You can show the doctor's answer in the app to your own doctor yourself.

## 5. Automated decisions and profiling

Even though our company name is SkinChange.AI, **all medical assessments and diagnoses are made by doctors**. No automated decisions or profiling covered by GDPR Article 22 take place.

## 6. Data processors and recipients

We do not sell your personal data and do not disclose it for marketing. Your health data is only disclosed when necessary for your treatment, when you have given consent, or when we are obliged to do so.

### 6.1 Data processors

We use a number of data processors that process data on our behalf under a written data processing agreement (GDPR Article 28):

| Data processor | Task |
| --- | --- |
| The doctors | Doctors who assess your case. They have independent professional responsibility under the Danish Authorisation Act. |
| Google (Firebase and Google Cloud) | Hosting, database, image storage, login, push notifications, statistics and translation of the doctors' notes |
| Microsoft (Microsoft 365) | Email and documents |
| ActiveCampaign | Sending emails, including newsletters and notifications |
| Stripe | Payment |

A full and up-to-date list of our data processors is available on request at info@skinchange.ai.

### 6.2 Independent data controllers and recipients

- **MitID broker (Idura):** When you log in with MitID, our MitID broker handles the login and provides us with your identity data. The broker is an independent data controller for that processing under the MitID legislation.
- **Insurance company:** With your consent, see section 4.4.
- **The Shared Medication Record (FMK):** The doctors look up your current medication in FMK, and prescriptions are registered there, see section 4.3.
- **Your own doctor:** With your consent, see section 4.9.
- **Authorities:** We disclose data when we are obliged to, e.g. to the Danish Patient Complaints Board in a complaint case, to the Danish Patient Safety Authority during supervision, to the police by court order, or to other authorities where the law provides for it.
- **Relatives:** We only disclose information about your health to your relatives if you have given your consent, cf. section 43 of the Danish Health Act. If you have died, we may disclose certain information to your closest relatives, your own doctor and the doctor who treated you, cf. section 45 of the Danish Health Act.

## 7. Transfers to countries outside the EU/EEA

Your health data, images and medical record are stored on servers in the EU. However, some of our data processors process data in countries outside the EU/EEA:

| Processing | Country | Basis |
| --- | --- | --- |
| Login (Firebase Authentication, Google) | USA | EU-US Data Privacy Framework |
| Push notifications and statistics (Firebase, Google) | USA | EU-US Data Privacy Framework |
| Emails (ActiveCampaign) | USA | EU Commission Standard Contractual Clauses |
| Payment (Stripe, via sub-processors) | USA | EU-US Data Privacy Framework and Standard Contractual Clauses |

You can obtain a copy of the transfer basis by writing to info@skinchange.ai.

## 8. Cookies and statistics

**On the website** skinchange.dk we do not use cookies.

**In the app** we use Firebase Analytics for statistics on how the app is used, as described in section 4.7. The statistics contain no health data and are only used in aggregate. You can object to them, cf. section 11.

## 9. Security

We protect your data against unauthorised access, alteration, loss and disclosure with technical and organisational measures:

- **Encryption:** All communication between the app and our servers is encrypted (TLS/HTTPS). Health data and images are encrypted both in transit and at rest. CPR numbers are stored encrypted. Data we exchange with insurance companies is sent encrypted.
- **Access control:** Only the doctors who assess your case, and employees and consultants who need it for their work, have access to your data. Access is logged and monitored.
- **Two-factor authentication:** Everyone with access to systems containing personal data uses two-factor authentication.
- **Backup:** We take regular backups and test that data can be restored.
- **Agreements and review:** Our data processing agreements and security measures are reviewed regularly.

## 10. Personal data breaches

If a personal data breach occurs, we report it to **the Danish Data Protection Agency within 72 hours** where feasible, cf. GDPR Article 33. If the breach is likely to result in a high risk to you, we notify you **without undue delay**, cf. GDPR Article 34, with a description of the breach, the likely consequences and what we have done.

## 11. Your rights under the GDPR

- **Right of access** (Article 15): You can find out what data we process about you and get a copy.
- **Right to rectification** (Article 16): You can have inaccurate data corrected.
- **Right to erasure** (Article 17): You can ask us to delete your data. For data in the medical record, this right is limited, because the record must be kept for at least 10 years. If you delete your profile, the medical record is therefore kept.
- **Right to restriction** (Article 18): In certain cases, you can ask us to restrict the processing.
- **Right to object** (Article 21): You can object to processing based on our legitimate interest, e.g. statistics, and you can always opt out of marketing.
- **Right to data portability** (Article 20): Data we process on the basis of consent or contract can be provided to you in a structured, commonly used and machine-readable format.
- **Right to withdraw consent** (Article 7): You can withdraw consent at any time. This does not affect the lawfulness of processing carried out before the withdrawal.

To exercise your rights, write to info@skinchange.ai or call +45 20 60 75 88. We respond without undue delay and within one month at the latest. We may ask you to verify your identity before disclosing any data.

## 12. Your rights under the Danish Health Act

- **Access to your medical record** (sections 37–39 of the Danish Health Act): You have the right to see your medical record.
- **Information on access to your record** (section 42 a of the Danish Health Act): You can find out which health professionals have looked at your record.
- **Duty of confidentiality:** Health professionals have a duty of confidentiality under section 40 of the Danish Health Act.

Requests for access to your record can be sent to info@skinchange.ai.

## 13. Children and cases on behalf of children

SKIND is generally for people aged 18 and over. We verify your age from the data we receive when you log in with MitID.

You can create a case for a child under 18 if you have parental responsibility or are otherwise authorised to do so. You confirm this on your honour in the app when you create the case. If the young person is between 15 and 17, you also confirm that the young person agrees to the case being created.

When a case is created for a child, the child's data is processed on the same basis as in sections 4.1 and 4.2. The holder of parental responsibility gives consent to the processing on the child's behalf in accordance with the Danish Health Act. The child's medical record is kept under the same rules as other medical records.

## 14. Complaints

If you are dissatisfied with how we process your personal data, please contact us first so we can try to resolve it. You can complain to:

**The Danish Data Protection Agency (Datatilsynet)**, Carl Jacobsens Vej 35, 2500 Valby, Denmark, phone +45 33 19 32 00, email dt@datatilsynet.dk, www.datatilsynet.dk

Complaints about the health care provided, e.g. the doctor's assessment, can be sent to **the Danish Patient Complaints Board (Styrelsen for Patientklager)**, stpk@stpk.dk, www.stpk.dk.

## 15. Changes to this privacy policy

We update this privacy policy when we change the service or our data processors, or when the law changes. In case of significant changes, we notify you in the app and, if you have provided an email address, also by email. The current version is always available at https://skinchange.dk/en/privacy-policy/, and the date of the latest update is shown at the top. If a change requires your consent, we will ask for it.

In case of discrepancies between this English version and the Danish version, the Danish version prevails.

## 16. Contact

Questions about this privacy policy or our processing of your personal data can be sent to:

- **Email:** info@skinchange.ai
- **Phone:** +45 20 60 75 88
- **Post:** SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Denmark

Do not send sensitive information by ordinary email. Use the app instead when you write about your case.`;
const ppDanish = `Sidst opdateret: 26. december 2026

## 1. Introduktion

Denne privatlivspolitik beskriver, hvordan SkinChange.AI ApS behandler dine personoplysninger, når du bruger appen SKIND. Vi behandler dine oplysninger efter databeskyttelsesforordningen (GDPR), databeskyttelsesloven, sundhedsloven, autorisationsloven og journalføringsbekendtgørelsen.

SKIND er en dermatologisk onlineklinik. En stor del af de oplysninger, vi behandler, er helbredsoplysninger, og vi beskytter dem derefter.

## 2. Dataansvarlig

**SkinChange.AI ApS** er dataansvarlig for behandlingen af dine personoplysninger.

- **Navn:** SkinChange.AI ApS
- **CVR-nummer:** 43156179
- **Adresse:** Hindbærhaven 48, 7120 Vejle Ø, Danmark
- **E-mail:** info@skinchange.ai
- **Telefon:** +45 20 60 75 88
- **Hjemmeside:** https://skinchange.dk/

Har du spørgsmål om vores behandling af dine personoplysninger, kan du kontakte os på e-mail eller telefon. Send ikke helbredsoplysninger eller andre følsomme oplysninger med almindelig e-mail. Brug i stedet appen, når du skriver om din sag.

## 3. Geografisk omfang

For at bruge SKIND skal du have et dansk CPR-nummer og MitID.

## 4. Hvilke oplysninger vi behandler og hvorfor

Vi behandler kun de oplysninger, der er nødvendige for at levere SKIND som en sikker og lovlig sundhedsydelse. Nedenfor kan du se, hvilke oplysninger vi behandler, til hvad, på hvilket grundlag og hvor længe.

### 4.1 Identitets- og kontaktoplysninger

**Hvilke oplysninger:** Navn, fødselsdato, CPR-nummer, adresse, login-oplysninger samt eventuelt telefonnummer og e-mailadresse.

**Hvor de kommer fra:** Du logger ind med MitID. Når du logger ind, modtager vi dit navn, din fødselsdato og dit CPR-nummer fra vores MitID-broker. Adressen og eventuelle kontaktoplysninger indtaster du selv.

**Formål:** At bekræfte din identitet og alder, oprette din konto, opfylde aftalen med dig, identificere dig korrekt i patientjournalen og kontakte dig om din sag.

**Retsgrundlag:** GDPR art. 6, stk. 1, litra b (aftale) og litra c (retlig forpligtelse efter sundhedsloven, autorisationsloven og journalføringsbekendtgørelsen om identifikation af patienten). CPR-nummeret behandles efter databeskyttelseslovens § 11, stk. 2, nr. 1, fordi journalføringsbekendtgørelsen kræver, at patienten identificeres med CPR-nummer, og nr. 4, jf. § 7, stk. 3, fordi det er nødvendigt for at behandle dig og føre din journal.

**Opbevaring:** I patientjournalen i mindst 10 år fra seneste optegnelse, jf. journalføringsbekendtgørelsens § 15, stk. 1.

Navn, fødselsdato, CPR-nummer og adresse er nødvendige for at oprette en sag, fordi sundhedslovgivningen kræver, at patienten kan identificeres. E-mail og telefonnummer er frivillige. Uden e-mail kommunikerer vi kun med dig i appen. Har dit forsikringsselskab henvist dig, bruger vi den e-mailadresse, vi har fået fra forsikringsselskabet, til at kontakte dig om at oprette din sag. CPR-nummeret opbevares krypteret.

### 4.2 Helbredsoplysninger og billeder

**Hvilke oplysninger:** Billeder af din hud, som du selv tager og uploader, beskrivelser af symptomer, helbredsoplysninger du selv giver i appen, samt lægernes vurdering, diagnose, eventuelle recepter og rådgivning. Du bestemmer selv, hvilke billeder du uploader, og hvad der er synligt på dem.

**Formål:** At lægerne kan vurdere din hud, stille en diagnose, give rådgivning og eventuelt udskrive medicin, og at vi kan føre patientjournal efter lovgivningen.

**Retsgrundlag:** GDPR art. 9, stk. 2, litra h (sundhedspleje, herunder medicinsk diagnose og behandling), jf. sundhedslovens kapitel 9 og autorisationslovens kapitel 6.

**Opbevaring:** I patientjournalen i mindst 10 år fra seneste optegnelse, jf. journalføringsbekendtgørelsens § 15, stk. 1. Det gælder også, hvis du sletter din konto, og perioden kan forlænges, hvis der opstår en klage-, tilsyns- eller erstatningssag.

Lægerne kan skrive deres notater på engelsk. Notatet oversættes automatisk til dansk af en oversættelsestjeneste i EU, og den danske tekst gemmes i journalen. Lægen er ansvarlig for indholdet.

### 4.3 Recept

Før lægen udskriver medicin, slår lægen din aktuelle medicin op i Det Fælles Medicinkort (FMK). Recepten registreres derefter i FMK, som lovgivningen kræver.

Retsgrundlaget er GDPR art. 9, stk. 2, litra h, jf. sundhedslovens regler om Det Fælles Medicinkort.

### 4.4 Når dit forsikringsselskab betaler

Hvis dit forsikringsselskab har henvist dig til SKIND, modtager vi en betalingsgaranti fra forsikringsselskabet. Den indeholder dit navn, CPR-nummer, dine kontaktoplysninger og betalingsgarantinummeret. Vi bruger oplysningerne til at kontakte dig på e-mail om, hvordan du opretter din sag, og til at knytte betalingen til din sag.

Retsgrundlaget er GDPR art. 6, stk. 1, litra b (foranstaltninger forud for aftalen med dig) og for CPR-nummeret databeskyttelseslovens § 11, stk. 2, nr. 4, jf. § 7, stk. 3. Betalingsgarantien er et regnskabsbilag og opbevares i 5 år efter regnskabsårets udløb, jf. bogføringsloven. Opretter du ikke en sag, sletter vi dine kontaktoplysninger senest 6 måneder efter, at vi modtog garantien.

Når dit forsikringsselskab betaler, videregiver vi kun oplysninger til det med dit samtykke:

- **Faktura:** dit navn, CPR-nummer, betalingsgarantinummer, dato og ydelse. Du giver samtykket ved en afkrydsning, før du sender sagen ind. Uden samtykket kan sagen ikke sendes ind på forsikringen.
- **Klager og utilsigtede hændelser:** besked til forsikringsselskabet, hvis du klager over behandlingen, eller hvis der sker en utilsigtet hændelse. Det er en del af samme samtykke.
- **Sagsresumé:** anbefaler lægen en anden behandling, spørger vi dig ved sagens afslutning, om vi må sende lægens vurdering, anbefaling og et resumé. Ingen billeder.

Retsgrundlaget for videregivelsen er dit samtykke, jf. GDPR art. 6, stk. 1, litra a, og art. 9, stk. 2, litra a, databeskyttelseslovens § 11, stk. 2, nr. 4 (CPR-nummer) og sundhedslovens § 43, stk. 1 (helbredsoplysninger).

Du kan til enhver tid tilbagekalde dit samtykke ved at kontakte os på info@skinchange.ai. Tilbagekaldelsen har virkning fra det tidspunkt, hvor vi modtager den, og påvirker ikke lovligheden af en videregivelse, der allerede er sket.

### 4.5 Betalings- og transaktionsoplysninger

**Hvilke oplysninger:** Beløb, dato, betalingsmetode og transaktions-ID. Vi opbevarer **ikke** dine kortoplysninger. De håndteres direkte af vores betalingsudbyder, Stripe.

**Formål:** At gennemføre betalinger, sende kvitteringer, håndtere refusioner og opfylde bogføringspligten.

**Retsgrundlag:** GDPR art. 6, stk. 1, litra b (aftale) og litra c (bogføringsloven).

**Opbevaring:** 5 år efter regnskabsårets udløb, jf. bogføringsloven.

### 4.6 Supportkommunikation

**Hvilke oplysninger:** Indholdet af din kommunikation med os, fx via e-mail eller appens supportfunktion.

**Formål:** At besvare dine henvendelser, behandle klager og dokumentere vores kommunikation.

**Retsgrundlag:** GDPR art. 6, stk. 1, litra b (aftale) og litra f (vores legitime interesse i at kunne dokumentere kommunikationen ved en eventuel tvist).

**Opbevaring:** Op til 3 år efter sagens afslutning. Indgår kommunikationen i patientjournalen, gælder opbevaringsperioden i afsnit 4.2.

### 4.7 Tekniske oplysninger og statistik

**Hvilke oplysninger:** Enhedstype, styresystem og version, app-version, sprog, IP-adresse og fejlrapporter samt statistik om, hvordan appen bruges, fx hvilke skærme der vises. Statistikken er knyttet til et tilfældigt ID for app-installationen og ikke til din konto. Den viser omtrentlig placering (by), som udledes af IP-adressen. Vi kobler den ikke sammen med dit navn, CPR-nummer, din e-mail eller dine helbredsoplysninger.

**Formål:** At drifte, fejlfinde og forbedre appen og sikre dens stabilitet og sikkerhed. Statistikken bruges kun samlet.

**Retsgrundlag:** GDPR art. 6, stk. 1, litra f (vores legitime interesse i at drifte og forbedre tjenesten). Du kan gøre indsigelse, jf. afsnit 11.

**Opbevaring:** Statistik i op til 14 måneder. Tekniske logs og fejlrapporter i op til 90 dage.

### 4.8 Markedsføring

**Hvilke oplysninger:** E-mailadresse (hvis du har givet den) og dine markedsføringsvalg.

**Formål:** At sende dig nyhedsbreve og information om SKIND, hvis du har givet samtykke.

**Retsgrundlag:** GDPR art. 6, stk. 1, litra a (samtykke), jf. markedsføringslovens § 10.

**Opbevaring:** Indtil du trækker samtykket tilbage. Du kan altid afmelde dig via linket i hver e-mail, i appens indstillinger eller ved at skrive til info@skinchange.ai.

Vores markedsførings-e-mails indeholder ingen oplysninger om din sag eller dit helbred.

### 4.9 Resumé til din egen læge (epikrise)

Når sagen afsluttes, spørger vi, om vi må sende et resumé til den praktiserende læge, du er tilmeldt. Siger du ja, sender vi det via MedCom, sundhedsvæsenets sikre system.

Vi sender dit navn og CPR-nummer, lægens vurdering og eventuelle diagnose, behandling eller recept og lægens anbefalinger. Ingen billeder. Retsgrundlaget er dit samtykke, jf. sundhedslovens § 41, stk. 1, og GDPR art. 9, stk. 2, litra h.

Siger du nej, sender vi intet. Du kan selv vise lægens svar i appen til din læge.

## 5. Automatiserede afgørelser og profilering

Selv om vores firmanavn er SkinChange.AI, **træffes alle medicinske vurderinger og diagnoser af læger**. Der sker ingen automatiserede afgørelser eller profilering omfattet af GDPR art. 22.

## 6. Databehandlere og modtagere

Vi sælger ikke dine personoplysninger og videregiver dem ikke til markedsføring. Dine helbredsoplysninger videregives kun, når det er nødvendigt for din behandling, når du har givet samtykke, eller når vi har pligt til det.

### 6.1 Databehandlere

Vi bruger en række databehandlere, som behandler oplysninger på vores vegne efter en skriftlig databehandleraftale (GDPR art. 28):

| Databehandler | Opgave |
| --- | --- |
| Lægerne | Læger, som vurderer din sag. De har selvstændigt fagligt ansvar efter autorisationsloven. |
| Google (Firebase og Google Cloud) | Hosting, database, lagring af billeder, login, push-beskeder, statistik og oversættelse af lægernes notater |
| Microsoft (Microsoft 365) | E-mail og dokumenter |
| ActiveCampaign | Afsendelse af e-mails, herunder nyhedsbreve og varslinger |
| Stripe | Betaling |

En fuld og opdateret liste over vores databehandlere kan fås ved henvendelse til info@skinchange.ai.

### 6.2 Selvstændige dataansvarlige og modtagere

- **MitID-broker (Idura):** Når du logger ind med MitID, håndterer vores MitID-broker login og giver os dine identitetsoplysninger. Brokeren er selvstændig dataansvarlig for den behandling efter MitID-lovgivningen.
- **Forsikringsselskab:** Med dit samtykke, se afsnit 4.4.
- **Det Fælles Medicinkort (FMK):** Lægerne slår din aktuelle medicin op i FMK, og recepter registreres der, se afsnit 4.3.
- **Din egen læge:** Med dit samtykke, se afsnit 4.9.
- **Myndigheder:** Vi videregiver oplysninger, når vi har pligt til det, fx til Styrelsen for Patientklager i en klagesag, til Styrelsen for Patientsikkerhed ved tilsyn, til politiet efter retskendelse eller til andre myndigheder med hjemmel i loven.
- **Pårørende:** Vi videregiver kun oplysninger om dit helbred til dine pårørende, hvis du har givet samtykke, jf. sundhedslovens § 43. Er du død, kan vi videregive visse oplysninger til dine nærmeste pårørende, din egen læge og den læge, der havde dig i behandling, jf. sundhedslovens § 45.

## 7. Overførsel til lande uden for EU/EØS

Dine helbredsoplysninger, billeder og din patientjournal opbevares på servere i EU. Nogle af vores databehandlere behandler dog oplysninger i lande uden for EU/EØS:

| Behandling | Land | Grundlag |
| --- | --- | --- |
| Login (Firebase Authentication, Google) | USA | EU-US Data Privacy Framework |
| Push-beskeder og statistik (Firebase, Google) | USA | EU-US Data Privacy Framework |
| E-mails (ActiveCampaign) | USA | EU-Kommissionens standardkontraktbestemmelser |
| Betaling (Stripe, via underdatabehandlere) | USA | EU-US Data Privacy Framework og standardkontraktbestemmelser |

Du kan få en kopi af overførselsgrundlaget ved at skrive til info@skinchange.ai.

## 8. Cookies og statistik

**På hjemmesiden** skinchange.dk bruger vi ikke cookies.

**I appen** bruger vi Firebase Analytics til statistik om, hvordan appen bruges, som beskrevet i afsnit 4.7. Statistikken indeholder ingen helbredsoplysninger og bruges kun samlet. Du kan gøre indsigelse mod den, jf. afsnit 11.

## 9. Sikkerhed

Vi beskytter dine oplysninger mod uautoriseret adgang, ændring, tab og offentliggørelse med tekniske og organisatoriske foranstaltninger:

- **Kryptering:** Al kommunikation mellem appen og vores servere er krypteret (TLS/HTTPS). Helbredsoplysninger og billeder er krypteret både under overførsel og under lagring. CPR-numre opbevares krypteret. Oplysninger, vi udveksler med forsikringsselskaber, sendes krypteret.
- **Adgangskontrol:** Kun de læger, der vurderer din sag, og medarbejdere og konsulenter, der har brug for det i deres arbejde, har adgang til dine oplysninger. Adgang logges og kontrolleres.
- **To-faktor-godkendelse:** Alle, der har adgang til systemer med personoplysninger, bruger to-faktor-godkendelse.
- **Backup:** Vi tager løbende backup og tester, at data kan genskabes.
- **Aftaler og kontrol:** Vores databehandleraftaler og sikkerhedsforanstaltninger gennemgås regelmæssigt.

## 10. Brud på datasikkerheden

Sker der et brud på persondatasikkerheden, anmelder vi det til **Datatilsynet inden for 72 timer**, når det er muligt, jf. GDPR art. 33. Hvis bruddet sandsynligvis indebærer en høj risiko for dig, underretter vi dig **uden unødig forsinkelse**, jf. GDPR art. 34, med en beskrivelse af bruddet, de sandsynlige konsekvenser og det, vi har gjort.

## 11. Dine rettigheder efter GDPR

- **Ret til indsigt** (art. 15): Du kan få at vide, hvilke oplysninger vi behandler om dig, og få en kopi.
- **Ret til berigtigelse** (art. 16): Du kan få rettet urigtige oplysninger.
- **Ret til sletning** (art. 17): Du kan bede om at få dine oplysninger slettet. For oplysninger i patientjournalen er retten begrænset, fordi journalen skal opbevares i mindst 10 år. Sletter du din profil, bevares journalen derfor.
- **Ret til begrænsning** (art. 18): Du kan i visse tilfælde bede os begrænse behandlingen.
- **Ret til indsigelse** (art. 21): Du kan gøre indsigelse mod behandling, der bygger på vores legitime interesse, fx statistik, og du kan altid frabede dig markedsføring.
- **Ret til dataportabilitet** (art. 20): Oplysninger, vi behandler på grundlag af samtykke eller aftale, kan du få udleveret i et struktureret, almindeligt anvendt og maskinlæsbart format.
- **Ret til at trække samtykke tilbage** (art. 7): Du kan til enhver tid trække et samtykke tilbage. Det påvirker ikke lovligheden af den behandling, der er sket inden.

Vil du bruge dine rettigheder, så skriv til info@skinchange.ai eller ring på +45 20 60 75 88. Vi svarer uden unødig forsinkelse og senest inden for én måned. Vi kan bede dig dokumentere din identitet, før vi udleverer oplysninger.

## 12. Dine rettigheder efter sundhedsloven

- **Aktindsigt i journalen** (sundhedslovens §§ 37–39): Du har ret til at se din patientjournal.
- **Oplysning om opslag i journalen** (sundhedslovens § 42 a): Du kan få oplyst, hvilke sundhedspersoner der har set i din journal.
- **Tavshedspligt:** Sundhedspersoner har tavshedspligt efter sundhedslovens § 40.

Anmodning om aktindsigt kan sendes til info@skinchange.ai.

## 13. Børn og sager på vegne af børn

SKIND er som udgangspunkt for personer på 18 år og derover. Vi kontrollerer din alder ud fra de oplysninger, vi modtager, når du logger ind med MitID.

Du kan oprette en sag for et barn under 18 år, hvis du har forældremyndigheden eller på anden måde er bemyndiget til det. Du bekræfter det på tro og love i appen, når du opretter sagen. Er den unge mellem 15 og 17 år, bekræfter du også, at den unge er indforstået med, at sagen oprettes.

Når en sag oprettes for et barn, behandles barnets oplysninger på samme grundlag som i afsnit 4.1 og 4.2. Forældremyndighedsindehaveren giver samtykke til behandlingen på barnets vegne efter sundhedslovens regler. Barnets journal opbevares efter de samme regler som andre patientjournaler.

## 14. Klagemuligheder

Er du utilfreds med vores behandling af dine personoplysninger, så kontakt os gerne først, så vi kan forsøge at løse det. Du kan klage til:

**Datatilsynet**, Carl Jacobsens Vej 35, 2500 Valby, telefon +45 33 19 32 00, e-mail dt@datatilsynet.dk, www.datatilsynet.dk

Klager over den sundhedsfaglige behandling, fx lægens vurdering, kan sendes til **Styrelsen for Patientklager**, stpk@stpk.dk, www.stpk.dk.

## 15. Ændringer af privatlivspolitikken

Vi opdaterer privatlivspolitikken, når vi ændrer tjenesten eller vores databehandlere, eller når lovgivningen ændres. Ved væsentlige ændringer giver vi dig besked i appen og, hvis du har oplyst en e-mailadresse, også på e-mail. Den gældende version findes altid på https://skinchange.dk/da/privacy-policy/, og datoen for seneste opdatering står øverst. Kræver en ændring dit samtykke, beder vi om det.

## 16. Kontakt

Spørgsmål til privatlivspolitikken eller vores behandling af dine personoplysninger kan sendes til:

- **E-mail:** info@skinchange.ai
- **Telefon:** +45 20 60 75 88
- **Post:** SkinChange.AI ApS, Hindbærhaven 48, 7120 Vejle Ø, Danmark

Send ikke følsomme oplysninger med almindelig e-mail. Brug i stedet appen, når du skriver om din sag.`;

export async function generateMetadata({ params }: { params: { lang: Language } }): Promise<Metadata> {
  const isDa = params.lang === 'da';
  return {
    title: isDa ? 'Privatlivspolitik | SKIND' : 'Privacy Policy | SKIND',
    description: isDa
      ? 'Læs vores privatlivspolitik for at forstå, hvordan vi behandler dine personoplysninger.'
      : 'Read our privacy policy to understand how we process your personal data.',
  };
}

export default function PrivacyPage({ params: { lang } }: PageProps) {
  const isDa = lang === 'da';

  return (
    <LegalDocument
      lang={lang}
      current="privacy"
      title={isDa ? 'Privatlivspolitik' : 'Privacy Policy'}
      updated={isDa ? 'Sidst opdateret: 26. december 2026' : 'Last updated: 26 December 2026'}
      markdown={isDa ? ppDanish : ppEnglish}
    />
  );
}
