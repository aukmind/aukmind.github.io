window.TAX_STRINGS = {
  title: { en: `Georgian Buying Power`, nl: `Georgische koopkracht`, fr: `Pouvoir d'achat en Géorgie` },
  eyebrow: { en: `Georgia · income 2026 · employee`, nl: `Georgië · inkomen 2026 · werknemer`, fr: `Géorgie · revenus 2026 · salarié` },
  eyebrowMinister: { en: `Georgia · income 2026 · minister`, nl: `Georgië · inkomen 2026 · minister`, fr: `Géorgie · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on a Georgian salary in 2026, from what your employer pays to what you can buy. Income tax is the same 20% for almost everyone. There are no social security contributions. You and your employer each put 2% of your pay into your own pension savings account, and the state adds up to 2%.`,
    nl: `Alle belastingen op een Georgisch loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. De inkomstenbelasting is voor bijna iedereen dezelfde 20%. Sociale bijdragen zijn er niet. Jij en je werkgever storten elk 2% van je loon op je eigen pensioenspaarrekening, en de staat legt tot 2% bij.`,
    fr: `Tous les prélèvements sur un salaire géorgien en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. L'impôt sur le revenu est de 20% pour presque tout le monde. Il n'y a pas de cotisations de sécurité sociale. Vous et votre employeur versez chacun 2% de votre salaire sur votre propre compte d'épargne retraite, et l'État ajoute jusqu'à 2%.`,
  },
  'f.eyebrow': {
    en: `Georgia · income 2026 · freelancer`,
    nl: `Georgië · inkomen 2026 · zelfstandige`,
    fr: `Géorgie · revenus 2026 · indépendant`,
  },
  'f.lead': {
    en: `Every tax on a Georgian freelancer in 2026, from what your clients pay to what you can buy. With Small Business Status you pay 1% of your turnover. Without it, 20% income tax. There are no social security contributions either way.`,
    nl: `Alle belastingen voor een Georgische zelfstandige in 2026, van wat je klanten betalen tot wat je kunt kopen. Met het statuut van klein bedrijf betaal je 1% van je omzet. Zonder dat statuut 20% inkomstenbelasting. Sociale bijdragen zijn er in geen van beide gevallen.`,
    fr: `Tous les prélèvements sur un indépendant géorgien en 2026, de ce que paient vos clients à ce que vous pouvez acheter. Avec le statut de petite entreprise, vous payez 1% de votre chiffre d'affaires. Sans lui, 20% d'impôt sur le revenu. Dans les deux cas, il n'y a pas de cotisations sociales.`,
  },
  'rowDesc.full': {
    en: `income tax + VAT`,
    nl: `inkomstenbelasting + btw`,
    fr: `impôt sur le revenu + TVA`,
  },
  'rowDesc.work': {
    en: `income tax`,
    nl: `inkomstenbelasting`,
    fr: `impôt sur le revenu`,
  },
  'rowDesc.employee': {
    en: `income tax, as a share of gross pay`,
    nl: `inkomstenbelasting, als deel van het brutoloon`,
    fr: `impôt sur le revenu, en part du brut`,
  },
  'f.rowDesc.full': {
    en: `income tax + VAT`,
    nl: `inkomstenbelasting + btw`,
    fr: `impôt sur le revenu + TVA`,
  },
  'f.rowDesc.work': {
    en: `income tax`,
    nl: `inkomstenbelasting`,
    fr: `impôt sur le revenu`,
  },
  'chip.work': {
    en: `<b>Work tax</b>: of all the money your employer spends on you, the share taken by income tax before you are paid. Your pension savings don't count: they stay yours.`,
    nl: `<b>Belasting op arbeid</b>: van al het geld dat je werkgever aan jou uitgeeft, het deel dat naar inkomstenbelasting gaat voor je betaald wordt. Je pensioenspaargeld telt niet mee: dat blijft van jou.`,
    fr: `<b>Taxation du travail</b> : sur tout l'argent que votre employeur dépense pour vous, la part prise par l'impôt avant que vous soyez payé. Votre épargne retraite ne compte pas : elle reste à vous.`,
  },
  'chip.power': {
    en: vat => `<b>Buying power</b>: of all the money your employer spends on you, the share you can really spend on things${vat ? ' once VAT is paid' : ''}. Add ${vat ? 'Full' : 'Work'} tax and your pension savings to it and you get 100%.`,
    nl: vat => `<b>Koopkracht</b>: van al het geld dat je werkgever aan jou uitgeeft, het deel dat je echt kunt besteden${vat ? ' als de btw betaald is' : ''}. Tel er de ${vat ? 'totale belasting' : 'belasting op arbeid'} en je pensioenspaargeld bij en je komt op 100%.`,
    fr: vat => `<b>Pouvoir d'achat</b> : sur tout l'argent que votre employeur dépense pour vous, la part que vous pouvez vraiment dépenser${vat ? ' une fois la TVA payée' : ''}. Ajoutez-y la ${vat ? 'taxation totale' : 'taxation du travail'} et votre épargne retraite et vous obtenez 100 %.`,
  },
  'chip.employee': {
    en: `<b>Employee</b>: the share of your gross salary taken by income tax.`,
    nl: `<b>Werknemer</b>: het deel van je brutoloon dat naar inkomstenbelasting gaat.`,
    fr: `<b>Travailleur</b> : la part de votre salaire brut prise par l'impôt sur le revenu.`,
  },
  'rowTipM.full': {
    en: `Your income tax plus the VAT on what you buy, divided by the total employer cost. Pension savings aren't counted as tax.`,
    nl: `Je inkomstenbelasting plus de btw op je aankopen, gedeeld door de totale loonkost. Pensioenspaargeld telt niet als belasting.`,
    fr: `Votre impôt sur le revenu plus la TVA sur vos achats, divisé par le coût employeur total. L'épargne retraite n'est pas comptée comme un impôt.`,
  },
  'rowTip.work': {
    en: `Of all the money your employer spends on your job, the share that goes to income tax before you see any of it.`,
    nl: `Van al het geld dat je werkgever aan je job uitgeeft, het deel dat naar inkomstenbelasting gaat voor jij er iets van ziet.`,
    fr: `Sur tout l'argent que votre employeur dépense pour votre emploi, la part qui part en impôt avant que vous en voyiez la couleur.`,
  },
  'rowTipM.work': {
    en: `Your income tax divided by the total employer cost. Pension savings aren't counted as tax.`,
    nl: `Je inkomstenbelasting gedeeld door de totale loonkost. Pensioenspaargeld telt niet als belasting.`,
    fr: `Votre impôt sur le revenu divisé par le coût employeur total. L'épargne retraite n'est pas comptée comme un impôt.`,
  },
  'rowTip.employee': {
    en: `The share of your gross salary that goes to income tax.`,
    nl: `Het deel van je brutoloon dat naar inkomstenbelasting gaat.`,
    fr: `La part de votre salaire brut qui part en impôt.`,
  },
  'rowTipM.employee': {
    en: `Your income tax divided by your gross salary.`,
    nl: `Je inkomstenbelasting gedeeld door je brutoloon.`,
    fr: `Votre impôt sur le revenu divisé par votre salaire brut.`,
  },
  'f.chip.work': {
    en: `<b>Work tax</b>: of all the money your clients pay you, the share taken by income tax.`,
    nl: `<b>Belasting op arbeid</b>: van al het geld dat je klanten je betalen, het deel dat naar inkomstenbelasting gaat.`,
    fr: `<b>Taxation du travail</b> : sur tout l'argent que vos clients vous versent, la part prise par l'impôt sur le revenu.`,
  },
  'f.rowTipM.full': {
    en: `Your income tax and the VAT you pay when you spend the rest, as a share of your turnover.`,
    nl: `Je inkomstenbelasting en de btw die je betaalt als je de rest uitgeeft, als deel van je omzet.`,
    fr: `Votre impôt et la TVA que vous payez en dépensant le reste, en part de votre chiffre d'affaires.`,
  },
  'f.rowTipM.work': {
    en: `Your income tax, as a share of your turnover. No VAT.`,
    nl: `Je inkomstenbelasting, als deel van je omzet. Zonder btw.`,
    fr: `Votre impôt, en part de votre chiffre d'affaires. Sans TVA.`,
  },

  // Inputs panel
  coupleHint: {
    en: `Living together, married or not. In Georgia each person pays tax on their own pay. Your partner's salary doesn't change your tax.`,
    nl: `Samenwonend, gehuwd of niet. In Georgië betaalt elke persoon belasting op het eigen loon. Het loon van je partner verandert niets aan jouw belasting.`,
    fr: `En couple, marié ou non. En Géorgie, chacun paie l'impôt sur son propre salaire. Le salaire de votre conjoint ne change pas votre impôt.`,
  },
  region: { en: `Personal status`, nl: `Persoonlijke situatie`, fr: `Situation personnelle` },
  'region.std': { en: `Standard`, nl: `Standaard`, fr: `Standard` },
  'region.lone': { en: `Single parent (₾3,000 exempt)`, nl: `Alleenstaande ouder (₾ 3.000 vrijgesteld)`, fr: `Parent isolé (3 000 ₾ exonérés)` },
  'region.dis': { en: `Disability (₾6,000 exempt)`, nl: `Handicap (₾ 6.000 vrijgesteld)`, fr: `Handicap (6 000 ₾ exonérés)` },
  employerSize: { en: `Funded pension scheme`, nl: `Kapitaalgedekt pensioen`, fr: `Retraite par capitalisation` },
  'size.in': { en: `Member`, nl: `Aangesloten`, fr: `Affilié` },
  'size.out': {
    en: `Opted out (40+ in August 2018)`,
    nl: `Uitgestapt (40+ in augustus 2018)`,
    fr: `Sorti (40 ans ou plus en août 2018)`,
  },
  vatStandard: { en: `(Georgia's standard rate is 18%)`, nl: `(het Georgische normale tarief is 18%)`, fr: `(le taux normal géorgien est de 18%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'minRole.min': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.mp': { en: `MP`, nl: `Parlementslid`, fr: `Député` },
  'minRole.pres': { en: `President`, nl: `President`, fr: `Président` },
  ministerHint: {
    en: `Taxed like any other salary: 20% income tax, and 2% into the pension account like every employee.`,
    nl: `Belast zoals elk ander loon: 20% inkomstenbelasting, en 2% naar de pensioenrekening zoals elke werknemer.`,
    fr: `Imposé comme n'importe quel salaire : 20% d'impôt sur le revenu, et 2% sur le compte retraite comme tout salarié.`,
  },
  minSalaryHint: {
    en: `Yearly salary: the post's coefficient × the 2026 base amount of ₾1,600 × 12. Extras and bonuses aren't allowed for these posts.`,
    nl: `Jaarloon: de coëfficiënt van de functie × het basisbedrag 2026 van ₾ 1.600 × 12. Toeslagen en premies zijn voor deze functies niet toegestaan.`,
    fr: `Salaire annuel : le coefficient du poste × le montant de base 2026 de 1 600 ₾ × 12. Suppléments et primes sont interdits pour ces postes.`,
  },
  'tip.ministerRules': {
    en: `Public pay in Georgia is a base amount set in the budget (₾1,600 in 2026) times a coefficient for each post. The Prime Minister, the President and the Speaker of Parliament have 10, so ₾16,000 a month. A minister has 8.5 (₾13,600) and an MP 8 (₾12,800). The law bans extras and bonuses for them. All of it is taxed like a normal salary.`,
    nl: `Een overheidsloon in Georgië is een basisbedrag uit de begroting (₾ 1.600 in 2026) maal een coëfficiënt per functie. De premier, de president en de parlementsvoorzitter hebben 10, dus ₾ 16.000 per maand. Een minister heeft 8,5 (₾ 13.600) en een parlementslid 8 (₾ 12.800). De wet verbiedt hun toeslagen en premies. Alles wordt belast zoals een gewoon loon.`,
    fr: `En Géorgie, un salaire public est un montant de base fixé au budget (1 600 ₾ en 2026) multiplié par un coefficient propre à chaque poste. Le Premier ministre, le Président et le président du Parlement ont 10, soit 16 000 ₾ par mois. Un ministre a 8,5 (13 600 ₾) et un député 8 (12 800 ₾). La loi leur interdit suppléments et primes. Tout est imposé comme un salaire normal.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.pres': { en: `President`, nl: `President`, fr: `Président` },
  'stat.speaker': { en: `Speaker of Parliament`, nl: `Parlementsvoorzitter`, fr: `Président du Parlement` },
  'stat.min': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `MP`, nl: `Parlementslid`, fr: `Député` },
  'pol.stat.pm': {
    en: `10 × the ₾1,600 base amount`,
    nl: `10 × het basisbedrag van ₾ 1.600`,
    fr: `10 × le montant de base de 1 600 ₾`,
  },
  'pol.stat.pres': {
    en: `10 × the ₾1,600 base amount`,
    nl: `10 × het basisbedrag van ₾ 1.600`,
    fr: `10 × le montant de base de 1 600 ₾`,
  },
  'pol.stat.speaker': {
    en: `10 × the ₾1,600 base amount`,
    nl: `10 × het basisbedrag van ₾ 1.600`,
    fr: `10 × le montant de base de 1 600 ₾`,
  },
  'pol.stat.min': {
    en: `8.5 × the ₾1,600 base amount`,
    nl: `8,5 × het basisbedrag van ₾ 1.600`,
    fr: `8,5 × le montant de base de 1 600 ₾`,
  },
  'pol.stat.mp': {
    en: `8 × the ₾1,600 base amount`,
    nl: `8 × het basisbedrag van ₾ 1.600`,
    fr: `8 × le montant de base de 1 600 ₾`,
  },
  'polNote.stat': {
    en: `Taxed like any salary. The head is placed at their gross pay.`,
    nl: `Belast zoals elk loon. Het hoofdje staat bij hun brutoloon.`,
    fr: `Imposé comme tout salaire. La tête est placée à leur salaire brut.`,
  },
  'polTipNote.pm': {
    en: `₾16,000 a month in 2026, up from ₾14,600 in 2025. No extras or bonuses. Irakli Kobakhidze has held the post since February 2024.`,
    nl: `₾ 16.000 per maand in 2026, tegen ₾ 14.600 in 2025. Geen toeslagen of premies. Irakli Kobachidze bekleedt de functie sinds februari 2024.`,
    fr: `16 000 ₾ par mois en 2026, contre 14 600 ₾ en 2025. Ni suppléments ni primes. Irakli Kobakhidze occupe le poste depuis février 2024.`,
  },
  'polTipNote.pres': {
    en: `Paid the same as the Prime Minister: ₾16,000 a month. Mikheil Kavelashvili has held the post since December 2024. The opposition and the European Parliament don't accept his election.`,
    nl: `Zelfde loon als de premier: ₾ 16.000 per maand. Micheil Kavelasjvili bekleedt de functie sinds december 2024. De oppositie en het Europees Parlement erkennen zijn verkiezing niet.`,
    fr: `Payé comme le Premier ministre : 16 000 ₾ par mois. Mikheil Kavelachvili occupe le poste depuis décembre 2024. L'opposition et le Parlement européen ne reconnaissent pas son élection.`,
  },
  'polTipNote.speaker': {
    en: `Paid the same as the Prime Minister: ₾16,000 a month. Shalva Papuashvili has led Parliament since December 2021.`,
    nl: `Zelfde loon als de premier: ₾ 16.000 per maand. Sjalva Papoeasjvili leidt het parlement sinds december 2021.`,
    fr: `Payé comme le Premier ministre : 16 000 ₾ par mois. Chalva Papouachvili dirige le Parlement depuis décembre 2021.`,
  },
  'polTipNote.min': {
    en: `₾13,600 a month. A deputy minister has a coefficient of 7.25 and may also get extras and bonuses since June 2026.`,
    nl: `₾ 13.600 per maand. Een viceminister heeft coëfficiënt 7,25 en mag sinds juni 2026 ook toeslagen en premies krijgen.`,
    fr: `13 600 ₾ par mois. Un vice-ministre a un coefficient de 7,25 et peut aussi recevoir suppléments et primes depuis juin 2026.`,
  },
  'polTipNote.mp': {
    en: `₾12,800 a month. MPs who chair a committee have a coefficient of 8.6: ₾13,760.`,
    nl: `₾ 12.800 per maand. Parlementsleden die een commissie voorzitten, hebben coëfficiënt 8,6: ₾ 13.760.`,
    fr: `12 800 ₾ par mois. Les députés qui président une commission ont un coefficient de 8,6 : 13 760 ₾.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on them. Their yearly gross pay is shown on the chart as a monthly amount (yearly ÷ 12). Georgian politicians pay tax like employees, so each one sits at their own gross pay. Pay is a coefficient set by law times the base amount in the 2026 budget. Sources: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Hun jaarlijkse brutoloon staat op de grafiek als maandbedrag (jaarbedrag ÷ 12). Georgische politici betalen belasting zoals werknemers, dus elk staat bij het eigen brutoloon. Het loon is een wettelijke coëfficiënt maal het basisbedrag uit de begroting van 2026. Bronnen: ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer dessus. Leur salaire brut annuel est placé sur le graphique en montant mensuel (annuel ÷ 12). Les politiciens géorgiens paient l'impôt comme des salariés : chacun est placé à son propre brut. La paie est un coefficient fixé par la loi multiplié par le montant de base du budget 2026. Sources : ${links}.`,
  },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Tax components
  'comp.ir': { en: `Personal income tax`, nl: `Personenbelasting`, fr: `Impôt sur le revenu` },
  'comp.fund': { en: `Funded pension savings`, nl: `Kapitaalgedekt pensioensparen`, fr: `Épargne retraite par capitalisation` },
  'bd.fundEe': { en: `Your pension contribution (2%)`, nl: `Jouw pensioenbijdrage (2%)`, fr: `Votre cotisation retraite (2%)` },
  'bd.fundEr': { en: `Employer pension contribution (2%)`, nl: `Pensioenbijdrage van de werkgever (2%)`, fr: `Cotisation retraite de l'employeur (2%)` },
  'bd.ex': { en: `Yearly income tax exemption`, nl: `Jaarlijkse vrijstelling`, fr: `Exonération annuelle` },
  'bd.taxableGe': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'fl.small': {
    en: `Small business (1%)`,
    nl: `Klein bedrijf (1%)`,
    fr: `Petite entreprise (1%)`,
  },
  'fl.ie': {
    en: `Ordinary entrepreneur (20%)`,
    nl: `Gewone ondernemer (20%)`,
    fr: `Entrepreneur ordinaire (20%)`,
  },
  'flHint.small': {
    en: `For developers, designers, translators and the like. Not for consultants. Up to ₾500,000 a year.`,
    nl: `Voor ontwikkelaars, ontwerpers, vertalers en dergelijke. Niet voor consultants. Tot ₾ 500.000 per jaar.`,
    fr: `Pour développeurs, designers, traducteurs, etc. Pas pour les consultants. Jusqu'à 500 000 ₾ par an.`,
  },
  'flHint.ie': {
    en: `What a consultant pays: consulting is shut out of the 1% scheme. No business costs assumed.`,
    nl: `Wat een consultant betaalt: consultancy mag niet in het stelsel van 1%. Zonder beroepskosten.`,
    fr: `Ce que paie un consultant : le conseil est exclu du régime à 1%. Sans frais professionnels.`,
  },
  'flTip.small': {
    en: `You register as an individual entrepreneur and ask the tax office for Small Business Status. You then pay 1% of what you invoice, filed every month, and can't deduct costs. Writing software qualifies. Consulting doesn't: if your invoices or contract say "IT consulting", the tax office can cancel the status and charge 20% from January. Medical, legal, notary, audit and architecture work are shut out too.`,
    nl: `Je schrijft je in als individuele ondernemer en vraagt bij de belastingdienst het statuut van klein bedrijf aan. Daarna betaal je 1% van wat je factureert, met elke maand een aangifte, en je mag geen kosten aftrekken. Software schrijven mag. Consultancy niet: staat er "IT-consulting" op je facturen of contract, dan kan de belastingdienst het statuut schrappen en 20% rekenen vanaf januari. Ook medisch, juridisch, notarieel, audit- en architectenwerk zijn uitgesloten.`,
    fr: `Vous vous inscrivez comme entrepreneur individuel et demandez au fisc le statut de petite entreprise. Vous payez ensuite 1% de ce que vous facturez, déclaré chaque mois, sans pouvoir déduire de frais. Écrire des logiciels est admis. Le conseil ne l'est pas : si vos factures ou votre contrat parlent de « conseil informatique », le fisc peut annuler le statut et réclamer 20% depuis janvier. La médecine, le droit, le notariat, l'audit et l'architecture sont exclus aussi.`,
  },
  'flTip.ie': {
    en: `An individual entrepreneur without a special status. You pay 20% income tax on your turnover minus the business costs you can prove. There is no flat-rate deduction. This page assumes you have no costs, so the tax falls on all of your turnover.`,
    nl: `Een individuele ondernemer zonder bijzonder statuut. Je betaalt 20% inkomstenbelasting op je omzet min de beroepskosten die je kunt bewijzen. Er is geen forfaitaire aftrek. Deze pagina gaat ervan uit dat je geen kosten hebt, dus de belasting valt op je hele omzet.`,
    fr: `Un entrepreneur individuel sans statut spécial. Vous payez 20% d'impôt sur votre chiffre d'affaires moins les frais professionnels que vous pouvez prouver. Il n'y a pas d'abattement forfaitaire. Cette page suppose que vous n'avez pas de frais : l'impôt porte donc sur tout votre chiffre d'affaires.`,
  },
  'f.tip.ir': {
    en: small => small ? `1% of everything you invoice, up to ₾500,000 a year. You file and pay it every month. Costs change nothing.` : `20% of your turnover minus your real costs (none here) and minus your yearly tax-free amount if you have one.`,
    nl: small => small ? `1% van alles wat je factureert, tot ₾ 500.000 per jaar. Je doet elke maand aangifte en betaalt meteen. Kosten veranderen niets.` : `20% van je omzet min je echte kosten (hier geen) en min je belastingvrije bedrag per jaar als je dat hebt.`,
    fr: small => small ? `1% de tout ce que vous facturez, jusqu'à 500 000 ₾ par an. Vous déclarez et payez chaque mois. Les frais n'y changent rien.` : `20% de votre chiffre d'affaires moins vos frais réels (aucun ici) et moins votre montant exonéré annuel si vous y avez droit.`,
  },
  'f.tip.taxable': {
    en: small => small ? `Your whole turnover. The 1% scheme allows no deductions.` : `Your turnover minus your real costs (none here) and your yearly tax-free amount if you have one.`,
    nl: small => small ? `Je hele omzet. In het stelsel van 1% mag je niets aftrekken.` : `Je omzet min je echte kosten (hier geen) en je belastingvrije bedrag per jaar als je dat hebt.`,
    fr: small => small ? `Tout votre chiffre d'affaires. Le régime à 1% n'admet aucune déduction.` : `Votre chiffre d'affaires moins vos frais réels (aucun ici) et votre montant exonéré annuel si vous y avez droit.`,
  },
  'f.tip.net': {
    en: `Your turnover minus income tax. Nothing goes to a pension: joining the pension savings scheme is a choice for freelancers and costs 4% of your income. Set money aside yourself.`,
    nl: `Je omzet min inkomstenbelasting. Er gaat niets naar een pensioen: meedoen aan het pensioenspaarstelsel is voor zelfstandigen een keuze en kost 4% van je inkomen. Leg zelf geld opzij.`,
    fr: `Votre chiffre d'affaires moins l'impôt sur le revenu. Rien ne va à la retraite : adhérer à l'épargne retraite est un choix pour les indépendants et coûte 4% de votre revenu. Mettez vous-même de l'argent de côté.`,
  },
  'f.tip.yoursVat': {
    en: `What you keep, minus the VAT hidden in the price of everything you buy with it.`,
    nl: `Wat je overhoudt, min de btw die verstopt zit in de prijs van alles wat je ermee koopt.`,
    fr: `Ce que vous gardez, moins la TVA cachée dans le prix de tout ce que vous achetez avec.`,
  },
  'f.tip.yoursNoVat': {
    en: `What you keep after tax.`,
    nl: `Wat je overhoudt na belasting.`,
    fr: `Ce que vous gardez après impôt.`,
  },
  'zone.taxStart': {
    en: `Tax starts`,
    nl: `Belasting begint`,
    fr: `L'impôt commence`,
  },
  'zoneTitle.taxStart': {
    en: z => `Why does tax start at ${z.from}?`,
    nl: z => `Waarom begint de belasting bij ${z.from}?`,
    fr: z => `Pourquoi l'impôt commence-t-il à ${z.from} ?`,
  },
  'zoneBody.taxStart': {
    en: (z, ex) => `Your personal status makes the first ${ex} of taxable income a year free of tax. Past that, every extra lari is taxed at the normal flat rate, and it stays that way however much you earn.`,
    nl: (z, ex) => `Door je persoonlijke situatie is de eerste ${ex} belastbaar inkomen per jaar belastingvrij. Daarboven wordt elke extra lari belast tegen het gewone vlakke tarief, en dat blijft zo hoeveel je ook verdient.`,
    fr: (z, ex) => `Votre situation personnelle rend les premiers ${ex} de revenu imposable par an libres d'impôt. Au-delà, chaque lari en plus est imposé au taux unique normal, et cela ne change plus, quel que soit votre revenu.`,
  },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the usual setup in Georgia. Bonuses are taxed like normal pay.`,
    nl: `12 maandlonen, zoals gebruikelijk in Georgië. Premies worden belast zoals gewoon loon.`,
    fr: `12 salaires mensuels, comme d'habitude en Géorgie. Les primes sont imposées comme un salaire normal.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `In Georgia each person is taxed on their own. Couples can't file together, and there is no tax break for a partner or for children.`,
    nl: `In Georgië wordt elke persoon apart belast. Koppels kunnen geen gezamenlijke aangifte doen, en er is geen belastingvoordeel voor een partner of voor kinderen.`,
    fr: `En Géorgie, chacun est imposé seul. Un couple ne peut pas déclarer ensemble, et il n'y a aucun avantage fiscal pour un conjoint ou des enfants.`,
  },
  'tip.reg': {
    en: (lone, dis) => `A few groups pay no income tax on the first part of their taxable income each year. ${lone} for a single parent, an adoptive parent (for one year) or foster parent, war and military veterans, and women given the "Kartvlis Deda" (Mother of Georgia) honour. ${dis} for someone disabled since childhood or with a severe or significant disability. Everyone else pays tax from the first lari.`,
    nl: (lone, dis) => `Enkele groepen betalen elk jaar geen inkomstenbelasting op het eerste deel van hun belastbaar inkomen. ${lone} voor een alleenstaande ouder, een adoptieouder (één jaar lang) of pleegouder, oorlogs- en militaire veteranen, en vrouwen met de eretitel "Kartvlis Deda" (Moeder van Georgië). ${dis} voor wie een handicap heeft sinds de kindertijd of een zware of aanzienlijke handicap. Alle anderen betalen belasting vanaf de eerste lari.`,
    fr: (lone, dis) => `Quelques groupes ne paient pas d'impôt sur la première part de leur revenu imposable chaque année. ${lone} pour un parent isolé, un parent adoptif (pendant un an) ou d'accueil, les anciens combattants et militaires, et les femmes honorées du titre « Kartvlis Deda » (Mère de Géorgie). ${dis} pour une personne handicapée depuis l'enfance ou avec un handicap lourd ou important. Tous les autres paient l'impôt dès le premier lari.`,
  },
  'tip.size': {
    en: `This pension savings scheme started on 1 January 2019. Employees must join. People who had turned 40 before the law came out in August 2018 could choose to leave, and can come back later. For women who were 55 and men who were 60 by then, joining is a choice. If you're not in the scheme, nobody pays the 2% and the state adds nothing.`,
    nl: `Dit pensioenspaarstelsel startte op 1 januari 2019. Werknemers moeten meedoen. Wie 40 was voor de wet in augustus 2018 verscheen, kon eruit stappen en kan later terugkomen. Voor vrouwen die toen 55 waren en mannen die 60 waren, is meedoen een keuze. Zit je niet in het stelsel, dan betaalt niemand de 2% en legt de staat niets bij.`,
    fr: `Ce régime d'épargne retraite a démarré le 1er janvier 2019. Les salariés doivent y adhérer. Ceux qui avaient déjà 40 ans à la parution de la loi, en août 2018, pouvaient en sortir et peuvent y revenir plus tard. Pour les femmes de 55 ans et les hommes de 60 ans à cette date, l'adhésion est un choix. Hors du régime, personne ne paie les 2% et l'État ne verse rien.`,
  },
  'tip.costShort': { en: `Gross salary + the 2% your employer puts into your pension.`, nl: `Brutoloon + de 2% die je werkgever in je pensioen stort.`, fr: `Salaire brut + les 2% que votre employeur verse pour votre retraite.` },
  'tip.fund': {
    en: (lo, hi) => `The only compulsory payment on wages in Georgia. You pay 2% and your employer pays 2%, on all of your pay, into your own account at the Pension Agency. The state adds 2% of your yearly pay up to ${lo}, and 1% of the part between ${lo} and ${hi}. This money stays yours, so the tax rates on this page leave it out.`,
    nl: (lo, hi) => `De enige verplichte betaling op lonen in Georgië. Jij betaalt 2% en je werkgever 2%, op je hele loon, op je eigen rekening bij het Pensioenagentschap. De staat legt 2% van je jaarloon bij tot ${lo}, en 1% van het deel tussen ${lo} en ${hi}. Dit geld blijft van jou, dus de belastingtarieven op deze pagina laten het weg.`,
    fr: (lo, hi) => `Le seul versement obligatoire sur les salaires en Géorgie. Vous payez 2% et votre employeur 2%, sur tout votre salaire, sur votre propre compte à l'Agence des pensions. L'État ajoute 2% de votre salaire annuel jusqu'à ${lo}, et 1% de la part entre ${lo} et ${hi}. Cet argent reste à vous : les taux d'imposition de cette page n'en tiennent pas compte.`,
  },
  'tip.fundEe': {
    en: `Taken from your pay and put into your own pension account. You pay no income tax on it, so the 20% only applies to the rest.`,
    nl: `Afgehouden van je loon en op je eigen pensioenrekening gezet. Je betaalt er geen inkomstenbelasting op, dus de 20% geldt enkel op de rest.`,
    fr: `Prélevée sur votre salaire et placée sur votre propre compte retraite. Vous ne payez pas d'impôt dessus : les 20% ne portent que sur le reste.`,
  },
  'tip.fundEr': {
    en: `Paid by your employer on top of your gross pay, into your own pension account. In Georgia it's the only extra cost an employer pays on wages.`,
    nl: `Betaald door je werkgever bovenop je brutoloon, op je eigen pensioenrekening. In Georgië is het de enige extra kost die een werkgever op lonen betaalt.`,
    fr: `Payée par votre employeur en plus de votre salaire brut, sur votre propre compte retraite. En Géorgie, c'est le seul coût en plus qu'un employeur paie sur les salaires.`,
  },
  'tip.fundState': { en: `State top-up`, nl: `Bijdrage van de staat`, fr: `Abondement de l'État` },
  'tip.fundPot': { en: `Into your account this year`, nl: `Dit jaar naar je rekening`, fr: `Versé sur votre compte cette année` },
  'tip.taxable': {
    en: calc => `The part of your pay that is taxed: gross pay − your 2% pension contribution − your yearly tax-free amount if you have one${calc}. Employees can't deduct anything else.`,
    nl: calc => `Het deel van je loon dat belast wordt: brutoloon − je pensioenbijdrage van 2% − je belastingvrij bedrag per jaar als je dat hebt${calc}. Werknemers kunnen niets anders aftrekken.`,
    fr: calc => `La part de votre salaire qui est imposée : salaire brut − votre cotisation retraite de 2% − votre montant exonéré annuel si vous y avez droit${calc}. Les salariés ne peuvent rien déduire d'autre.`,
  },
  'tip.ir': {
    en: `Everyone pays the same 20% on all their pay, whatever they earn. There is no tax-free first slice, except for the few groups under "Personal status". Your employer takes it from your pay every month.`,
    nl: `Iedereen betaalt dezelfde 20% op het hele loon, hoeveel je ook verdient. Er is geen belastingvrij eerste deel, behalve voor de enkele groepen onder "Persoonlijke situatie". Je werkgever houdt het elke maand af van je loon.`,
    fr: `Tout le monde paie les mêmes 20% sur tout son salaire, quel que soit le montant. Il n'y a pas de première tranche exonérée, sauf pour les quelques groupes de « Situation personnelle ». Votre employeur le prélève chaque mois sur votre paie.`,
  },
  'tip.vatM': {
    en: `Health care, education and some financial services have no VAT, so the real amount is likely a bit lower.`,
    nl: `Op gezondheidszorg, onderwijs en sommige financiële diensten zit geen btw, dus het echte bedrag ligt wellicht wat lager.`,
    fr: `Les soins de santé, l'enseignement et certains services financiers n'ont pas de TVA : le vrai montant est sans doute un peu plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − 2% for your pension − 20% income tax on the rest. For most people that leaves 78.4% of gross.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − 2% voor je pensioen − 20% inkomstenbelasting op de rest. Voor de meeste mensen blijft zo 78,4% van het bruto over.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − 2% pour votre retraite − 20% d'impôt sur le reste. Pour la plupart des gens, il reste 78,4% du brut.`,
  },

  // Rules used
  refEyebrow: { en: `Rules used · income 2026`, nl: `Gebruikte regels · inkomen 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.ir': {
    en: { h: `1 · Personal income tax`, li: [`<span class="num">20%</span> on all pay, the same for everyone (Tax Code art. 81). No tax-free first slice, and employees can't deduct anything.`] },
    nl: { h: `1 · Personenbelasting`, li: [`<span class="num">20%</span> op het hele loon, voor iedereen hetzelfde (Belastingwetboek art. 81). Geen belastingvrij eerste deel, en werknemers kunnen niets aftrekken.`] },
    fr: { h: `1 · Impôt sur le revenu`, li: [`<span class="num">20%</span> sur tout le salaire, le même pour tous (Code des impôts art. 81). Pas de première tranche exonérée, et les salariés ne peuvent rien déduire.`] },
  },
  'ref.fund': {
    en: { h: `2 · Funded pension`, li: [
      `You pay <span class="num">2%</span>, with no income tax on it. Your employer pays <span class="num">2%</span>. Both apply to all of your pay.`,
      `The state adds <span class="num">2%</span> of yearly pay up to ₾24,000, <span class="num">1%</span> of the part from ₾24,000 to ₾60,000, and nothing above.`,
      `All of it goes into your own account, so it is shown but not counted as tax. People who were 40 or older in August 2018 could choose to leave.`,
    ] },
    nl: { h: `2 · Kapitaalgedekt pensioen`, li: [
      `Jij betaalt <span class="num">2%</span>, zonder inkomstenbelasting erop. Je werkgever betaalt <span class="num">2%</span>. Allebei op je hele loon.`,
      `De staat legt <span class="num">2%</span> van het jaarloon bij tot ₾ 24.000, <span class="num">1%</span> van het deel van ₾ 24.000 tot ₾ 60.000, en daarboven niets.`,
      `Alles gaat naar je eigen rekening, dus het wordt getoond maar niet als belasting geteld. Wie in augustus 2018 40 of ouder was, mocht uitstappen.`,
    ] },
    fr: { h: `2 · Retraite par capitalisation`, li: [
      `Vous payez <span class="num">2%</span>, sans impôt dessus. Votre employeur paie <span class="num">2%</span>. Les deux portent sur tout votre salaire.`,
      `L'État ajoute <span class="num">2%</span> du salaire annuel jusqu'à 24 000 ₾, <span class="num">1%</span> de la part entre 24 000 et 60 000 ₾, et rien au-delà.`,
      `Tout va sur votre propre compte : c'est affiché, mais pas compté comme un impôt. Les personnes de 40 ans ou plus en août 2018 pouvaient choisir d'en sortir.`,
    ] },
  },
  'ref.ex': {
    en: { h: `3 · Yearly exemptions`, li: [`<span class="num">₾3,000</span> a year tax-free for single parents, adoptive and foster parents, and veterans. <span class="num">₾6,000</span> for people disabled since childhood or with a severe or significant disability (Tax Code art. 82(2)).`] },
    nl: { h: `3 · Jaarlijkse vrijstellingen`, li: [`<span class="num">₾ 3.000</span> per jaar belastingvrij voor alleenstaande ouders, adoptie- en pleegouders, en veteranen. <span class="num">₾ 6.000</span> voor wie een handicap heeft sinds de kindertijd of een zware of aanzienlijke handicap (Belastingwetboek art. 82(2)).`] },
    fr: { h: `3 · Exonérations annuelles`, li: [`<span class="num">3 000 ₾</span> par an sans impôt pour les parents isolés, adoptifs ou d'accueil, et les anciens combattants. <span class="num">6 000 ₾</span> pour les personnes handicapées depuis l'enfance ou avec un handicap lourd ou important (Code des impôts art. 82(2)).`] },
  },
  'ref.fl': {
    en: { h: `4 · Freelancers`, li: [
      `Small Business Status: <span class="num">1%</span> of turnover, no costs deducted (Tax Code art. 90). From the month your turnover for the year passes ₾500,000, <span class="num">3%</span> until December. Pass it two years in a row and you lose the status.`,
      `Not open to consulting, medical, architecture, law, notary and audit work, licensed activities, currency exchange, gambling, staffing or excise goods (Government Decree 415).`,
      `Without the status: <span class="num">20%</span> on turnover minus real costs. No social contributions in either case.`,
    ] },
    nl: { h: `4 · Zelfstandigen`, li: [
      `Statuut van klein bedrijf: <span class="num">1%</span> van de omzet, zonder kosten af te trekken (Belastingwetboek art. 90). Vanaf de maand waarin je jaaromzet boven ₾ 500.000 komt, <span class="num">3%</span> tot december. Ga je er twee jaar na elkaar over, dan verlies je het statuut.`,
      `Niet voor consultancy, medisch werk, architectuur, advocatuur, notariaat en audit, activiteiten met een vergunning, wisselkantoren, gokken, uitzendwerk of accijnsgoederen (regeringsbesluit 415).`,
      `Zonder het statuut: <span class="num">20%</span> op de omzet min echte kosten. In geen van beide gevallen sociale bijdragen.`,
    ] },
    fr: { h: `4 · Indépendants`, li: [
      `Statut de petite entreprise : <span class="num">1%</span> du chiffre d'affaires, sans déduire de frais (Code des impôts art. 90). Dès le mois où le chiffre d'affaires de l'année dépasse 500 000 ₾, <span class="num">3%</span> jusqu'en décembre. Si vous dépassez deux années de suite, vous perdez le statut.`,
      `Fermé au conseil, à la médecine, à l'architecture, aux avocats, notaires et auditeurs, aux activités sous licence, au change, aux jeux d'argent, à la mise à disposition de personnel et aux produits soumis à accise (décret 415).`,
      `Sans le statut : <span class="num">20%</span> sur le chiffre d'affaires moins les frais réels. Pas de cotisations sociales dans les deux cas.`,
    ] },
  },
  'ref.vat': {
    en: { h: `5 · VAT on spending`, li: [
      `Standard rate <span class="num">18%</span>, counted as if you spent all of your net pay.`,
      `The VAT hidden in a price = price × r / (100 + r). At 18% that's 18 / 118 = <span class="num">15.25%</span> of what you pay at the till.`,
    ] },
    nl: { h: `5 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">18%</span>, gerekend alsof je je hele nettoloon uitgeeft.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 18% is dat 18 / 118 = <span class="num">15,25%</span> van wat je aan de kassa betaalt.`,
    ] },
    fr: { h: `5 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">18%</span>, compté comme si vous dépensiez tout votre salaire net.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 18%, cela fait 18 / 118 = <span class="num">15,25%</span> de ce que vous payez en caisse.`,
    ] },
  },
  'ref.minister': {
    en: { h: `6 · Government and Parliament`, li: [
      `Pay = the post's coefficient × a base amount, ₾1,600 a month in 2026. Prime Minister, President and Speaker <span class="num">₾16,000</span> a month, ministers <span class="num">₾13,600</span>, MPs <span class="num">₾12,800</span>. No extras or bonuses.`,
      `Taxed like any salary.`,
    ] },
    nl: { h: `6 · Regering en parlement`, li: [
      `Loon = de coëfficiënt van de functie × een basisbedrag, ₾ 1.600 per maand in 2026. Premier, president en parlementsvoorzitter <span class="num">₾ 16.000</span> per maand, ministers <span class="num">₾ 13.600</span>, parlementsleden <span class="num">₾ 12.800</span>. Geen toeslagen of premies.`,
      `Belast zoals elk loon.`,
    ] },
    fr: { h: `6 · Gouvernement et Parlement`, li: [
      `Paie = le coefficient du poste × un montant de base, 1 600 ₾ par mois en 2026. Premier ministre, Président et président du Parlement <span class="num">16 000 ₾</span> par mois, ministres <span class="num">13 600 ₾</span>, députés <span class="num">12 800 ₾</span>. Ni suppléments ni primes.`,
      `Imposés comme tout salaire.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Bigger tax-free amounts for people living in high-mountain villages. Micro business status: 0% tax up to ₾30,000 of sales a year, without staff. Social help for poor households and other aid that depends on income.`,
      `Extra pension savings you choose to make (tax-free up to ₾6,000 a year) and private health insurance paid by an employer. The figures are the tax for the whole year, assuming the same pay every month from one employer.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Grotere belastingvrije bedragen voor wie in een hooggebergtedorp woont. Het statuut van microbedrijf: 0% belasting tot ₾ 30.000 omzet per jaar, zonder personeel. Bijstand voor arme gezinnen en andere steun die van het inkomen afhangt.`,
      `Extra pensioensparen dat je zelf kiest (belastingvrij tot ₾ 6.000 per jaar) en private ziekteverzekering betaald door een werkgever. De bedragen zijn de belasting voor het hele jaar, met elke maand hetzelfde loon bij één werkgever.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les montants exonérés plus élevés pour les habitants des villages de haute montagne. Le statut de micro-entreprise : 0% d'impôt jusqu'à 30 000 ₾ de chiffre d'affaires par an, sans salarié. L'aide sociale aux foyers pauvres et les autres aides qui dépendent du revenu.`,
      `L'épargne retraite en plus que vous choisissez de faire (sans impôt jusqu'à 6 000 ₾ par an) et l'assurance santé privée payée par un employeur. Les montants sont l'impôt de toute l'année, avec le même salaire chaque mois chez un seul employeur.`,
    ] },
  },

  inheritLink: {
    en: `What an heir pays on an inheritance, by relationship →`,
    nl: `Wat een erfgenaam betaalt op een erfenis, volgens verwantschap →`,
    fr: `Ce que paie un héritier sur une succession, selon le lien →`,
  },
  disclaimer: {
    en: `This is an estimate to give you an idea. Your payslip and the Revenue Service of Georgia have the final word.`,
    nl: `Dit is een schatting om je een idee te geven. Je loonstrook en de Georgische belastingdienst hebben het laatste woord.`,
    fr: `Ceci est une estimation pour vous donner une idée. Votre fiche de paie et le Service des recettes de Géorgie ont le dernier mot.`,
  },

  'src.pit': { en: `Tax Code of Georgia (Matsne)`, nl: `Belastingwetboek van Georgië (Matsne)`, fr: `Code des impôts de Géorgie (Matsne)` },
  'src.pwc': { en: `PwC: Georgia, personal income tax`, nl: `PwC: Georgië, personenbelasting`, fr: `PwC : Géorgie, impôt sur le revenu` },
  'src.fund': { en: `Law on Funded Pensions (Matsne)`, nl: `Wet op het kapitaalgedekt pensioen (Matsne)`, fr: `Loi sur la retraite par capitalisation (Matsne)` },
  'src.other': { en: `PwC: Georgia, other taxes`, nl: `PwC: Georgië, andere belastingen`, fr: `PwC : Géorgie, autres impôts` },
  'src.pay': {
    en: `Law on pay in public institutions (Matsne)`,
    nl: `Wet op de lonen in openbare instellingen (Matsne)`,
    fr: `Loi sur la rémunération dans les institutions publiques (Matsne)`,
  },
  'src.payNow': {
    en: `Georgia Today: officials' pay, base amount 2026 and 2027`,
    nl: `Georgia Today: lonen van politici, basisbedrag 2026 en 2027`,
    fr: `Georgia Today : paie des dirigeants, montant de base 2026 et 2027`,
  },
  'src.d415': {
    en: `Government Decree 415: activities shut out of the 1% scheme (Matsne)`,
    nl: `Regeringsbesluit 415: activiteiten uitgesloten van het stelsel van 1% (Matsne)`,
    fr: `Décret 415 : activités exclues du régime à 1% (Matsne)`,
  },
  'src.flGuide': {
    en: `ExpatDen: Small Business Status for freelancers`,
    nl: `ExpatDen: statuut van klein bedrijf voor zelfstandigen`,
    fr: `ExpatDen : statut de petite entreprise pour indépendants`,
  },
  'src.wageQ3': {
    en: `Georgia Today: average pay, third quarter of 2026`,
    nl: `Georgia Today: gemiddeld loon, derde kwartaal van 2026`,
    fr: `Georgia Today : salaire moyen, 3e trimestre 2026`,
  },
  'src.wageMed': {
    en: `Madloba: average and median pay in 2025 (Geostat)`,
    nl: `Madloba: gemiddeld en mediaan loon in 2025 (Geostat)`,
    fr: `Madloba : salaires moyen et médian en 2025 (Geostat)`,
  },
  'src.wages': { en: `Geostat: wages`, nl: `Geostat: lonen`, fr: `Geostat : salaires` },
  'gap.pensionBase': {
    en: `Income tax is worked out on pay after the 2% pension contribution, so net pay is 78.4% of gross. The Tax Code says so (art. 82). Some online calculators take the 20% on full gross pay and show 78%. No official calculator covers the pension part, so this wasn't checked against one.`,
    nl: `De inkomstenbelasting wordt berekend op het loon na de pensioenbijdrage van 2%, dus het nettoloon is 78,4% van het bruto. Zo staat het in het Belastingwetboek (art. 82). Sommige online rekenmodules nemen 20% van het volle brutoloon en tonen 78%. Geen enkele officiële rekenmodule bevat het pensioendeel, dus daarmee is dit niet nagekeken.`,
    fr: `L'impôt est calculé sur le salaire après la cotisation retraite de 2%, le net vaut donc 78,4% du brut. C'est ce que dit le Code des impôts (art. 82). Certains simulateurs en ligne prennent 20% du brut entier et affichent 78%. Aucun simulateur officiel n'inclut la partie retraite : le calcul n'a donc pas pu y être comparé.`,
  },
  'gap.fl3': {
    en: `Above ₾500,000 a year, the 1% scheme charges 3% from the start of the month you pass the limit until December. You keep the status that year, but lose it if it happens two years in a row. The chart stops at the limit.`,
    nl: `Boven ₾ 500.000 per jaar rekent het stelsel van 1% een tarief van 3%, vanaf het begin van de maand waarin je over de grens gaat tot december. Dat jaar houd je het statuut, maar gebeurt het twee jaar na elkaar, dan ben je het kwijt. De grafiek stopt bij de grens.`,
    fr: `Au-dessus de 500 000 ₾ par an, le régime à 1% passe à 3%, du début du mois où vous dépassez la limite jusqu'en décembre. Vous gardez le statut cette année-là, mais vous le perdez si cela arrive deux années de suite. Le graphique s'arrête à la limite.`,
  },
  'gap.flList': {
    en: `The list of activities shut out of the 1% scheme comes from the first version of Decree 415 and recent guides. Its latest full text is behind a paywall. Guides agree that consulting is out and software development is in, but no official text says so for developers.`,
    nl: `De lijst van activiteiten die niet in het stelsel van 1% mogen, komt uit de eerste versie van besluit 415 en recente gidsen. De laatste volledige tekst zit achter een betaalmuur. De gidsen zijn het eens dat consultancy niet mag en software ontwikkelen wel, maar geen officiële tekst zegt dat over ontwikkelaars.`,
    fr: `La liste des activités exclues du régime à 1% vient de la première version du décret 415 et de guides récents. Son dernier texte complet est payant. Les guides s'accordent : le conseil est exclu, le développement de logiciels est admis, mais aucun texte officiel ne le dit pour les développeurs.`,
  },
  'gap.flOut': {
    en: `Left out for freelancers: joining the pension scheme by choice (4% of income, plus the state top-up), your own company (LLC), micro business status, and the small tax-free amounts on top of the 1% scheme. You must register for VAT once your taxable sales pass ₾100,000 in 12 months. The turnover here is without VAT.`,
    nl: `Niet meegerekend voor zelfstandigen: vrijwillig meedoen aan het pensioenstelsel (4% van je inkomen, plus de bijdrage van de staat), een eigen vennootschap (LLC), het statuut van microbedrijf en de kleine belastingvrije bedragen boven op het stelsel van 1%. Je moet je voor btw inschrijven zodra je belastbare verkoop in 12 maanden boven ₾ 100.000 komt. De omzet hier is zonder btw.`,
    fr: `Laissés de côté pour les indépendants : l'adhésion volontaire à la retraite (4% du revenu, plus l'abondement de l'État), la société (LLC), le statut de micro-entreprise et les petits montants exonérés en plus du régime à 1%. Vous devez vous inscrire à la TVA dès que vos ventes taxables dépassent 100 000 ₾ sur 12 mois. Le chiffre d'affaires est ici hors TVA.`,
  },
  'gap.next': {
    en: `The 2027 budget plans to raise the base amount for public pay from ₾1,600 to ₾1,735, so ₾17,350 a month for the Prime Minister. We found no change voted for 2027 to the 20%, the 1% scheme or the pension rates.`,
    nl: `De begroting van 2027 wil het basisbedrag voor overheidslonen optrekken van ₾ 1.600 naar ₾ 1.735, dus ₾ 17.350 per maand voor de premier. Voor 2027 vonden we geen goedgekeurde wijziging van de 20%, het stelsel van 1% of de pensioenpercentages.`,
    fr: `Le budget 2027 prévoit de relever le montant de base des salaires publics de 1 600 à 1 735 ₾, soit 17 350 ₾ par mois pour le Premier ministre. Nous n'avons trouvé aucun changement voté pour 2027 sur les 20%, le régime à 1% ou les taux de retraite.`,
  },
  'gap.exempt': {
    en: `The ₾3,000 and ₾6,000 yearly tax-free amounts are applied in full to the pay of one job. If you belong to both groups, only the bigger one is used here.`,
    nl: `De belastingvrije bedragen van ₾ 3.000 en ₾ 6.000 per jaar worden volledig toegepast op het loon van één baan. Hoor je bij beide groepen, dan telt hier enkel het grootste.`,
    fr: `Les montants exonérés de 3 000 ₾ et 6 000 ₾ par an s'appliquent en entier au salaire d'un seul emploi. Si vous êtes dans les deux groupes, seul le plus grand est utilisé ici.`,
  },
  'gap.wages': {
    en: `There's no minimum wage line: the legal minimum for private jobs is still ₾20 a month, set in 1999, so it means nothing in practice. The median (₾1,531) and average (₾2,165) are for 2025. The median comes from a news site quoting Geostat. In the third quarter of 2026 the average was ₾2,476.`,
    nl: `Er is geen lijn voor het minimumloon: het wettelijke minimum voor privéjobs is nog altijd ₾ 20 per maand, uit 1999, dus in de praktijk betekent het niets. De mediaan (₾ 1.531) en het gemiddelde (₾ 2.165) zijn van 2025. De mediaan komt van een nieuwssite die Geostat citeert. In het derde kwartaal van 2026 was het gemiddelde ₾ 2.476.`,
    fr: `Il n'y a pas de ligne du salaire minimum : le minimum légal du privé est toujours de 20 ₾ par mois, fixé en 1999, et ne veut rien dire en pratique. La médiane (1 531 ₾) et la moyenne (2 165 ₾) sont celles de 2025. La médiane vient d'un site d'information qui cite Geostat. Au 3e trimestre 2026, la moyenne était de 2 476 ₾.`,
  },
  'gap.notIncl': {
    en: `Tax breaks for mountain villages, social help and the other items under "What's not included" are left out.`,
    nl: `Belastingvoordelen voor bergdorpen, bijstand en de andere punten onder "Wat niet is meegerekend" blijven buiten beschouwing.`,
    fr: `Les avantages pour les villages de montagne, l'aide sociale et les autres points de « Ce qui n'est pas inclus » sont laissés de côté.`,
  },
  'gap.noBen': {
    en: `No benefit is counted. Help for poor families (₾30 to ₾60 a month per person, ₾200 per child under 16) follows a score given after a home visit, not your pay alone, so we can't work it out. One pay limit exists: a family on the register is taken off it when its taxed pay reaches ₾1,250 a month per person over three months. A family of four then loses that help at ₾5,000 a month. State health cover also stops above an income of ₾40,000 a year. That has no cash amount here.`,
    nl: `Er wordt geen steun meegeteld. Hulp voor arme gezinnen (₾ 30 tot ₾ 60 per maand per persoon, ₾ 200 per kind jonger dan 16) volgt een score na een huisbezoek, niet enkel je loon, dus we kunnen ze niet berekenen. Er is één loongrens: een ingeschreven gezin wordt geschrapt als het belaste loon over drie maanden ₾ 1.250 per maand per persoon bereikt. Een gezin van vier verliest die hulp dus bij ₾ 5.000 per maand. Ook de staatsdekking voor gezondheidszorg stopt boven een inkomen van ₾ 40.000 per jaar. Daar staat hier geen bedrag tegenover.`,
    fr: `Aucune aide n'est comptée. L'aide aux familles pauvres (30 à 60 ₾ par mois et par personne, 200 ₾ par enfant de moins de 16 ans) suit un score donné après une visite à domicile, pas seulement votre salaire : nous ne pouvons donc pas la calculer. Il existe un plafond de salaire : une famille inscrite est radiée quand son salaire imposable atteint 1 250 ₾ par mois et par personne sur trois mois. Une famille de quatre perd donc cette aide à 5 000 ₾ par mois. La couverture santé de l'État s'arrête aussi au-delà d'un revenu de 40 000 ₾ par an. Elle n'a pas de montant ici.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `The highest rate, for the poorest score after a home visit: other families get ₾50, ₾40 or ₾30 per person, or nothing. Each child under 16 brings ₾200, which is in the amount for the couple with two children.`,
    nl: `Het hoogste bedrag, voor de armste score na een huisbezoek: andere gezinnen krijgen ₾50, ₾40 of ₾30 per persoon, of niets. Elk kind onder 16 brengt ₾200 op, en dat zit in het bedrag voor het koppel met twee kinderen.`,
    fr: `Le taux le plus haut, pour le score le plus pauvre après une visite à domicile : d'autres familles reçoivent 50, 40 ou 30 ₾ par personne, ou rien. Chaque enfant de moins de 16 ans apporte 200 ₾, inclus dans le montant du couple avec deux enfants.`,
  },
  'social.unemployment': {
    en: `There is no unemployment benefit. The employer must pay at least one month's wage when it ends the contract for business reasons, two months if it gives only 3 days' notice.`,
    nl: `Er is geen werkloosheidsuitkering. De werkgever moet minstens één maandloon betalen als hij het contract om bedrijfsredenen beëindigt, twee maanden als hij maar 3 dagen vooraf opzegt.`,
    fr: `Il n'y a pas d'allocation de chômage. L'employeur doit verser au moins un mois de salaire quand il met fin au contrat pour des raisons économiques, deux mois s'il ne prévient que 3 jours avant.`,
  },
  'social.child': {
    en: `A family with a median wage gets nothing. Only families with a low enough poverty score get ₾200 a month per child under 16. Mountain villages have their own child allowance.`,
    nl: `Een gezin met een mediaanloon krijgt niets. Alleen gezinnen met een armoedescore die laag genoeg is, krijgen ₾200 per maand per kind onder 16. Bergdorpen hebben een eigen kinderbijslag.`,
    fr: `Une famille au salaire médian ne reçoit rien. Seules les familles dont le score de pauvreté est assez bas reçoivent 200 ₾ par mois et par enfant de moins de 16 ans. Les villages de montagne ont leur propre allocation.`,
  },
  'social.leave': {
    en: `The state pays at most ₾2,000 in total for the 183 paid days, about 22% of the median wage. The employer may add to it. Unpaid leave can follow, up to 730 days in all.`,
    nl: `De staat betaalt hoogstens ₾2.000 in totaal voor de 183 betaalde dagen, ongeveer 22% van het mediaanloon. De werkgever mag dat aanvullen. Daarna kan onbetaald verlof volgen, tot 730 dagen in totaal.`,
    fr: `L'État verse au plus 2 000 ₾ au total pour les 183 jours payés, environ 22 % du salaire médian. L'employeur peut compléter. Un congé non payé peut suivre, jusqu'à 730 jours en tout.`,
  },
  'social.sick': {
    en: `The employer pays the full wage from the first day; the state pays nothing. After 30 days a medical board must extend the leave, and after 40 days in a row the employer may end the contract.`,
    nl: `De werkgever betaalt het volle loon vanaf de eerste dag; de staat betaalt niets. Na 30 dagen moet een medische commissie het verlof verlengen, en na 40 dagen op rij mag de werkgever het contract beëindigen.`,
    fr: `L'employeur paie le salaire entier dès le premier jour ; l'État ne paie rien. Après 30 jours, une commission médicale doit prolonger l'arrêt, et après 40 jours de suite l'employeur peut mettre fin au contrat.`,
  },
  'social.pension': {
    en: `Everyone gets the same state pension, with no contributions needed: ₾415, or ₾555 from age 70. Savings in the funded pension scheme come on top.`,
    nl: `Iedereen krijgt hetzelfde staatspensioen, zonder bijdragen: ₾415, of ₾555 vanaf 70 jaar. Het spaargeld uit het pensioenfonds komt erbij.`,
    fr: `Tout le monde reçoit la même pension d'État, sans cotisations : 415 ₾, ou 555 ₾ dès 70 ans. L'épargne du régime par capitalisation s'y ajoute.`,
  },
  'social.health': {
    en: `A state programme covers residents with a yearly income up to ₾40,000; patients pay part of the cost, such as 30% of expensive planned hospital care for middle incomes.`,
    nl: `Een staatsprogramma dekt inwoners met een jaarinkomen tot ₾40.000; patiënten betalen een deel van de kosten, zoals 30% van dure geplande ziekenhuiszorg bij een middeninkomen.`,
    fr: `Un programme d'État couvre les résidents dont le revenu annuel ne dépasse pas 40 000 ₾ ; les patients paient une part des frais, par exemple 30 % des soins hospitaliers programmés coûteux pour un revenu moyen.`,
  },
};
