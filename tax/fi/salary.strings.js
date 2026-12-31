window.TAX_STRINGS = {
  title: { en: `Finnish Buying Power`, nl: `Finse koopkracht`, fr: `Pouvoir d'achat en Finlande` },
  eyebrow: { en: `Finland · income year 2026 · private-sector employee`, nl: `Finland · inkomstenjaar 2026 · werknemer in de privésector`, fr: `Finlande · revenus 2026 · salarié du privé` },
  eyebrowMinister: { en: `Finland · income year 2026 · member of government`, nl: `Finland · inkomstenjaar 2026 · regeringslid`, fr: `Finlande · revenus 2026 · membre du gouvernement` },
  lead: {
    en: `Every tax on a Finnish salary in 2026, from what your employer pays to what you can buy. Mainland Finland and Åland.`,
    nl: `Alle belastingen op een Fins loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. Het Finse vasteland en Åland.`,
    fr: `Tous les prélèvements sur un salaire finlandais en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. Finlande continentale et Åland.`,
  },

  // Inputs panel
  coupleHint: { en: `In Finland each partner is taxed on their own income. Your partner's income doesn't change your tax, but benefits look at both.`, nl: `In Finland betaalt ieder belasting op het eigen inkomen. Het inkomen van je partner verandert jouw belasting niet, maar voor steun tellen beide mee.`, fr: `En Finlande, chacun est imposé sur ses propres revenus. Ceux de votre conjoint ne changent pas votre impôt, mais les aides tiennent compte des deux.` },
  partsHint: {
    en: (one, two) => `Each child under 18 adds ${one} to your tax discount for working (${two} for a single parent).`,
    nl: (one, two) => `Elk kind jonger dan 18 voegt ${one} toe aan je belastingkorting voor werkenden (${two} voor een alleenstaande ouder).`,
    fr: (one, two) => `Chaque enfant de moins de 18 ans ajoute ${one} à votre réduction d'impôt pour les travailleurs (${two} pour un parent seul).`,
  },
  cadre: { en: `Church member (parish tax)`, nl: `Lid van de kerk (kerkbelasting)`, fr: `Membre de l'Église (impôt paroissial)` },
  commune: { en: `Municipality`, nl: `Gemeente`, fr: `Commune` },
  communesError: {
    en: `Couldn't load the municipality list (communes.js next to this page). Set the rate by hand below.`,
    nl: `Kon de lijst met gemeenten niet laden (communes.js naast deze pagina). Stel het tarief hieronder zelf in.`,
    fr: `Impossible de charger la liste des communes (communes.js à côté de cette page). Réglez le taux à la main ci-dessous.`,
  },
  communeHint: {
    en: (m, ch, orth) => `Municipal tax ${m} · Lutheran parish ${ch}, Orthodox ${orth}`,
    nl: (m, ch, orth) => `Gemeentebelasting ${m} · lutherse parochie ${ch}, orthodoxe ${orth}`,
    fr: (m, ch, orth) => `Impôt communal ${m} · paroisse luthérienne ${ch}, orthodoxe ${orth}`,
  },
  communeHintAx: {
    en: (m, ch, orth) => `Åland: its own state tax rates and its own basic tax-free amount · municipal tax ${m} · Lutheran parish ${ch}`,
    nl: (m, ch, orth) => `Åland: eigen tarieven voor de staatsbelasting en een eigen belastingvrij basisbedrag · gemeentebelasting ${m} · lutherse parochie ${ch}`,
    fr: (m, ch, orth) => `Åland : ses propres taux d'impôt d'État et son propre montant de base non imposé · impôt communal ${m} · paroisse luthérienne ${ch}`,
  },
  muniLabel: { en: `Municipal tax:`, nl: `Gemeentebelasting:`, fr: `Impôt communal :` },
  vatStandard: { en: `(Finnish standard rate is 25.5%)`, nl: `(het Finse normale tarief is 25,5%)`, fr: `(le taux normal finlandais est de 25,5%)` },
  'size.small': { en: `Payroll up to €2.5 M`, nl: `Loonsom tot € 2,5 mln`, fr: `Masse salariale jusqu'à 2,5 M€` },
  'size.big': { en: `Larger payroll`, nl: `Grotere loonsom`, fr: `Masse salariale plus grande` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Rules for government members: they get a fee instead of a salary and pay no unemployment insurance. The fee is taxed like a salary.`,
    nl: `Regels voor regeringsleden: ze krijgen een vergoeding in plaats van een loon en betalen geen werkloosheidsverzekering. De vergoeding wordt belast als een loon.`,
    fr: `Règles des membres du gouvernement : ils reçoivent une indemnité au lieu d'un salaire et ne paient pas d'assurance chômage. L'indemnité est imposée comme un salaire.`,
  },
  minSalaryHint: {
    en: `The minister's fee for the year + half the MP fee (ministers are usually MPs). By default, the amount set by law.`,
    nl: `De ministervergoeding voor het jaar + de helft van de parlementsvergoeding (ministers zijn meestal parlementslid). Standaard het bedrag uit de wet.`,
    fr: `L'indemnité de ministre sur l'année + la moitié de l'indemnité de député (les ministres sont en général députés). Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: `A minister earns the same as a deputy speaker of parliament (€11 942 a month). The Prime Minister earns the same as the Speaker (€15 315). Both are cut by 5% until the end of this government's term: €11 344.90 and €14 549.25. A minister who is also an MP keeps half the MP fee. Everything is taxed like a salary, with the same deductions. Not confirmed: what they pay for pensions (here the private-sector rates: 7.30% for them, about 17.10% for the State), and what the State pays for sickness insurance.`,
    nl: `Een minister verdient evenveel als een vicevoorzitter van het parlement (€ 11.942 per maand). De premier verdient evenveel als de voorzitter (€ 15.315). Beide zijn met 5% verlaagd tot het einde van deze regeerperiode: € 11.344,90 en € 14.549,25. Een minister die ook parlementslid is, houdt de helft van de parlementsvergoeding. Alles wordt belast als een loon, met dezelfde aftrekken. Niet bevestigd: wat ze voor hun pensioen betalen (hier de tarieven van de privésector: 7,30% voor hen, ongeveer 17,10% voor de staat), en wat de staat voor de ziekteverzekering betaalt.`,
    fr: `Un ministre gagne autant qu'un vice-président du Parlement (11 942 € par mois). Le Premier ministre gagne autant que le président (15 315 €). Les deux sont réduits de 5% jusqu'à la fin de la législature : 11 344,90 € et 14 549,25 €. Un ministre qui est aussi député garde la moitié de son indemnité de député. Tout est imposé comme un salaire, avec les mêmes déductions. Non confirmé : ce qu'ils paient pour la retraite (ici, les taux du privé : 7,30% pour eux, environ 17,10% pour l'État), et ce que l'État paie pour l'assurance maladie.`,
  },
  'bd.minGross': { en: `Taxable fees (minister + half MP fee)`, nl: `Belastbare vergoedingen (minister + halve parlementsvergoeding)`, fr: `Indemnités imposables (ministre + demi-indemnité de député)` },
  'bd.minEr': { en: `State pension and sickness contributions`, nl: `Pensioen- en ziektebijdragen van de staat`, fr: `Cotisations retraite et maladie de l'État` },
  'bd.minEe': { en: `Pension and daily allowance contributions`, nl: `Pensioen- en dagvergoedingsbijdragen`, fr: `Cotisations retraite et indemnités journalières` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: `The minister's fee and half the MP fee, both taxed. Ministers get no holiday bonus.`,
    nl: `De ministervergoeding en de helft van de parlementsvergoeding, allebei belast. Ministers krijgen geen vakantiegeld.`,
    fr: `L'indemnité de ministre et la moitié de l'indemnité de député, toutes deux imposées. Les ministres n'ont pas de prime de vacances.`,
  },
  'tip.stateCost': {
    en: `Fees + what the State pays for their pension and sickness insurance. An elected office has no unemployment or work-accident insurance. The tax rates on work and in total are measured against this amount.`,
    nl: `Vergoedingen + wat de staat betaalt voor hun pensioen en ziekteverzekering. Een verkozen ambt heeft geen werkloosheids- of ongevallenverzekering. De belasting op arbeid en de totale belasting worden aan dit bedrag afgemeten.`,
    fr: `Indemnités + ce que l'État paie pour leur retraite et leur assurance maladie. Un mandat électif n'a ni assurance chômage ni assurance accidents du travail. Les taux de prélèvement sur le travail et au total sont calculés sur ce montant.`,
  },
  'tip.minEr': {
    en: `Our guess: the State pays the average private-employer pension rate (17.10%) and 1.91% for sickness insurance. Not confirmed.`,
    nl: `Onze aanname: de staat betaalt het gemiddelde pensioentarief van een privéwerkgever (17,10%) en 1,91% voor de ziekteverzekering. Niet bevestigd.`,
    fr: `Notre hypothèse : l'État paie le taux de retraite moyen d'un employeur privé (17,10%) et 1,91% pour l'assurance maladie. Non confirmé.`,
  },
  'tip.minEe': {
    en: `Pension 7.30%, and 0.88% that pays for sick and parental leave pay. No income tax is paid on this money. No unemployment insurance for an elected office.`,
    nl: `Pensioen 7,30%, en 0,88% dat ziekte- en ouderschapsuitkeringen betaalt. Op dit geld betaal je geen inkomstenbelasting. Geen werkloosheidsverzekering voor een verkozen ambt.`,
    fr: `Retraite 7,30%, et 0,88% qui paie les indemnités de maladie et de congé parental. Cet argent n'est pas imposé. Pas d'assurance chômage pour un mandat électif.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `MP`, nl: `Parlementslid`, fr: `Député` },
  'stat.speaker': { en: `Speaker of Parliament`, nl: `Voorzitter van het parlement`, fr: `Président de l'Eduskunta` },
  'pol.stat.pm': { en: `Speaker's fee −5% + half the MP fee (MP for 12+ years)`, nl: `Vergoeding van de voorzitter −5% + halve parlementsvergoeding (12+ jaar parlementslid)`, fr: `Indemnité du président −5% + demi-indemnité de député (député depuis 12 ans et plus)` },
  'pol.stat.minister': { en: `Deputy speaker's fee −5% + half the MP fee`, nl: `Vergoeding van een vicevoorzitter −5% + halve parlementsvergoeding`, fr: `Indemnité de vice-président −5% + demi-indemnité de député` },
  'pol.stat.mp': { en: `MP fee, up to 4 years as MP (up to €8 393 a month after 12 years)`, nl: `Parlementsvergoeding, tot 4 jaar parlementslid (tot € 8.393 per maand na 12 jaar)`, fr: `Indemnité de député, jusqu'à 4 ans de mandat (jusqu'à 8 393 € par mois après 12 ans)` },
  'pol.stat.speaker': { en: `Speaker's fee`, nl: `Vergoeding van de voorzitter`, fr: `Indemnité du président` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `Heads of state-owned companies`, nl: `Topmensen van staatsbedrijven`, fr: `Dirigeants d'entreprises publiques` },
  'pol.fortum': { en: `CEO, Fortum (State 51%)`, nl: `CEO, Fortum (staat 51%)`, fr: `PDG de Fortum (État 51%)` },
  'pol.posti': { en: `CEO, Posti (State 66%)`, nl: `CEO, Posti (staat 66%)`, fr: `PDG de Posti (État 66%)` },
  'pol.finnair': { en: `CEO, Finnair (State 56%)`, nl: `CEO, Finnair (staat 56%)`, fr: `PDG de Finnair (État 56%)` },
  'pol.vr': { en: `CEO, VR Group (State 100%)`, nl: `CEO, VR Group (staat 100%)`, fr: `PDG de VR Group (État 100%)` },
  'pol.veikkaus': { en: `CEO, Veikkaus (State 100%)`, nl: `CEO, Veikkaus (staat 100%)`, fr: `PDG de Veikkaus (État 100%)` },
  'pol.alko': { en: `CEO, Alko (State 100%)`, nl: `CEO, Alko (staat 100%)`, fr: `PDG d'Alko (État 100%)` },
  'polNote.pm': {
    en: `Taxed like a salary, with the same deductions. We assume they pay into the public pension at private-sector rates. The head marks the employee salary that leaves the same net pay, with your settings. The dot is their real fee.`,
    nl: `Belast als een loon, met dezelfde aftrekken. We nemen aan dat ze aan het overheidspensioen betalen tegen de tarieven van de privésector. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, met jouw instellingen. Het bolletje is hun echte vergoeding.`,
    fr: `Imposé comme un salaire, avec les mêmes déductions. On suppose qu'ils cotisent à la retraite publique aux taux du privé. La tête marque le salaire d'un salarié qui donne le même net, avec vos réglages. Le point est leur vraie indemnité.`,
  },
  'polNote.minister': {
    en: `Taxed like a salary, with the same deductions. We assume they pay into the public pension at private-sector rates. The head marks the employee salary that leaves the same net pay, with your settings. The dot is their real fee.`,
    nl: `Belast als een loon, met dezelfde aftrekken. We nemen aan dat ze aan het overheidspensioen betalen tegen de tarieven van de privésector. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, met jouw instellingen. Het bolletje is hun echte vergoeding.`,
    fr: `Imposé comme un salaire, avec les mêmes déductions. On suppose qu'ils cotisent à la retraite publique aux taux du privé. La tête marque le salaire d'un salarié qui donne le même net, avec vos réglages. Le point est leur vraie indemnité.`,
  },
  'polNote.mp': {
    en: `The fee is taxed. On top comes a tax-free allowance for costs of €987 to €1 809 a month, depending on where they live (the lowest is counted). No unemployment insurance. The head marks the employee salary that leaves the same net pay.`,
    nl: `De vergoeding wordt belast. Daarbovenop komt een belastingvrije onkostenvergoeding van € 987 tot € 1.809 per maand, naargelang waar ze wonen (de laagste telt mee). Geen werkloosheidsverzekering. Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert.`,
    fr: `L'indemnité est imposée. S'y ajoute une indemnité de frais non imposée de 987 € à 1 809 € par mois, selon leur lieu de vie (la plus basse est comptée). Pas d'assurance chômage. La tête marque le salaire d'un salarié qui donne le même net.`,
  },
  'polTipNote.speaker': {
    en: `€15 315 a month × 12, since October 2025.`,
    nl: `€ 15.315 per maand × 12, sinds oktober 2025.`,
    fr: `15 315 € par mois × 12, depuis octobre 2025.`,
  },
  'polTipNote.fortum': {
    en: `2025: fixed pay of €100 000 a month (€1.2 M a year). The top of the range adds the yearly bonus, 45.1% of fixed pay. Shares given over several years come on top.`,
    nl: `2025: vast loon van € 100.000 per maand (€ 1,2 mln per jaar). De bovenkant telt de jaarlijkse bonus mee, 45,1% van het vaste loon. Aandelen die over meerdere jaren worden gegeven, komen er nog bij.`,
    fr: `2025 : fixe de 100 000 € par mois (1,2 M€ par an). Le haut de la fourchette ajoute le bonus annuel, 45,1% du fixe. Les actions attribuées sur plusieurs années s'y ajoutent.`,
  },
  'polTipNote.taxdata': {
    en: `Their taxed income for 2024, from the tax records Finland makes public (published November 2025), as reported by Yle. It is close to their gross pay, but it's not their contract.`,
    nl: `Hun belast inkomen over 2024, uit de belastinggegevens die Finland openbaar maakt (gepubliceerd in november 2025), volgens Yle. Het ligt dicht bij hun brutoloon, maar het is niet hun contract.`,
    fr: `Leur revenu imposé de 2024, tiré des données fiscales que la Finlande rend publiques (parues en novembre 2025), d'après Yle. C'est proche de leur salaire brut, mais ce n'est pas leur contrat.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is per year, shown on the chart as the year's pay ÷ months paid. Members of government and parliament sit where an employee would take home the same net pay. The others sit at their gross pay. Government fees were cut by 5% for the rest of the term (${links}).`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is per jaar, op de grafiek als jaarloon ÷ betaalde maanden. Regerings- en parlementsleden staan waar een werknemer hetzelfde netto zou overhouden. De anderen staan op hun brutoloon. De regeringsvergoedingen zijn voor de rest van de regeerperiode met 5% verlaagd (${links}).`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La rémunération est annuelle, placée sur le graphique en montant de l'année ÷ mois payés. Les membres du gouvernement et du Parlement sont placés là où un salarié toucherait le même net. Les autres sont à leur brut. Les indemnités du gouvernement ont été réduites de 5% jusqu'à la fin de la législature (${links}).`,
  },
  'src.pol.pm': { en: `Duunitori: what ministers and MPs earn`, nl: `Duunitori: wat ministers en parlementsleden verdienen`, fr: `Duunitori : ce que gagnent ministres et députés` },
  'src.pol.minister': { en: `Duunitori: what ministers and MPs earn`, nl: `Duunitori: wat ministers en parlementsleden verdienen`, fr: `Duunitori : ce que gagnent ministres et députés` },
  'src.pol.mp': { en: `Verkkouutiset: MP fees from October 2025`, nl: `Verkkouutiset: parlementsvergoedingen vanaf oktober 2025`, fr: `Verkkouutiset : indemnités des députés depuis octobre 2025` },
  'src.pol.speaker': { en: `Verkkouutiset: MP fees from October 2025`, nl: `Verkkouutiset: parlementsvergoedingen vanaf oktober 2025`, fr: `Verkkouutiset : indemnités des députés depuis octobre 2025` },
  'src.pol.fortum': { en: `Fortum: remuneration`, nl: `Fortum: verloning`, fr: `Fortum : rémunération` },
  'src.pol.posti': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },
  'src.pol.finnair': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },
  'src.pol.vr': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },
  'src.pol.veikkaus': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },
  'src.pol.alko': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },
  polAllow: { en: `Tax-free expense allowance`, nl: `Belastingvrije onkostenvergoeding`, fr: `Indemnité de frais exonérée` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Zones
  'zone.topup': { en: `Welfare tops up your pay`, nl: `Bijstand vult je loon aan`, fr: `L'aide sociale complète la paie` },
  'zoneTitle.topup': { en: z => `Why does a raise bring nothing below ${z.to}?`, nl: z => `Waarom levert opslag niets op onder ${z.to}?`, fr: z => `Pourquoi une hausse ne rapporte-t-elle rien sous ${z.to} ?` },
  'zoneBody.topup': {
    en: (z, kids, two, seek, couple) => `Below ${z.to}${z.per}, ${two ? `your two salaries aren't` : `your pay isn't`} enough to live on by Kela's count, so welfare (toimeentulotuki) pays the rest. Since 2026 it counts every euro an adult takes home: earn 1 € more and you get 1 € less. You keep nothing of a raise until welfare ends.${couple && !two ? seek ? ` Your partner's jobseeker benefit counts too, so welfare ends earlier.` : ` We assume your partner has no income at all. If they are a registered jobseeker, this zone ends much earlier: use the switch.` : ''}`,
    nl: (z, kids, two, seek, couple) => `Onder ${z.to}${z.per} ${two ? `zijn jullie twee lonen` : `is je loon`} volgens Kela niet genoeg om van te leven, dus betaalt de bijstand (toimeentulotuki) de rest. Sinds 2026 telt elke euro mee die een volwassene netto verdient: verdien je 1 € meer, dan krijg je 1 € minder. Van opslag houd je niets over tot de bijstand stopt.${couple && !two ? seek ? ` De werkloosheidsuitkering van je partner telt ook mee, dus stopt de bijstand vroeger.` : ` We nemen aan dat je partner helemaal geen inkomen heeft. Is die ingeschreven als werkzoekende, dan eindigt deze zone veel vroeger: gebruik de schakelaar.` : ''}`,
    fr: (z, kids, two, seek, couple) => `Sous ${z.to}${z.per}, ${two ? `vos deux salaires ne suffisent` : `votre salaire ne suffit`} pas pour vivre selon Kela, et l'aide sociale (toimeentulotuki) paie le reste. Depuis 2026, elle compte chaque euro net gagné par un adulte : 1 € gagné en plus, c'est 1 € d'aide en moins. Une hausse ne vous laisse rien tant que l'aide n'est pas finie.${couple && !two ? seek ? ` L'allocation chômage de votre conjoint compte aussi, donc l'aide s'arrête plus tôt.` : ` On suppose que votre conjoint n'a aucun revenu. S'il est inscrit comme demandeur d'emploi, cette zone finit bien plus tôt : utilisez l'option.` : ''}`,
  },
  'zone.housing': { en: `Housing allowance shrinks`, nl: `Huurtoeslag daalt`, fr: `Aide au logement en baisse` },
  'zoneTitle.housing': { en: z => `Why does a raise cost so much between ${z.from} and ${z.to}?`, nl: z => `Waarom kost opslag zoveel tussen ${z.from} en ${z.to}?`, fr: z => `Pourquoi une hausse coûte-t-elle si cher entre ${z.from} et ${z.to} ?` },
  'zoneBody.housing': {
    en: (z, cut, own, pay, two, after, seek) => `${after ? `Welfare has ended, but the housing allowance (asumistuki) still pays part of your rent.` : `The housing allowance (asumistuki) pays part of your rent, in full up to here.`} Kela expects you to pay ${own} of each extra euro of pay before tax towards the rent, and covers ${pay} of what is left. So each extra euro costs ${cut} of allowance, on top of contributions and tax. At the worst point, a raise loses ${z.peak}.${two ? ` Your partner's pay counts too, so this starts at a lower pay for you.` : seek ? ` Your partner's jobseeker benefit counts as pay here, so this starts at a lower pay for you.` : ''} At ${z.to}${z.per} the allowance is gone. Amounts under 15 € a month aren't paid, so the last bit goes at once.`,
    nl: (z, cut, own, pay, two, after, seek) => `${after ? `De bijstand is gestopt, maar de huurtoeslag (asumistuki) betaalt nog een deel van je huur.` : `De huurtoeslag (asumistuki) betaalt een deel van je huur, tot hier het volle bedrag.`} Kela verwacht dat je ${own} van elke extra euro brutoloon aan de huur besteedt, en betaalt ${pay} van wat overblijft. Elke extra euro kost dus ${cut} toeslag, boven op bijdragen en belasting. Op het slechtste punt verlies je ${z.peak} van je opslag.${two ? ` Het loon van je partner telt ook mee, dus begint dit bij een lager loon voor jou.` : seek ? ` De werkloosheidsuitkering van je partner telt hier als loon, dus begint dit bij een lager loon voor jou.` : ''} Bij ${z.to}${z.per} is de toeslag op. Bedragen onder € 15 per maand worden niet betaald, dus valt het laatste stukje in één keer weg.`,
    fr: (z, cut, own, pay, two, after, seek) => `${after ? `L'aide sociale est finie, mais l'aide au logement (asumistuki) paie encore une partie du loyer.` : `L'aide au logement (asumistuki) paie une partie du loyer, au complet jusqu'ici.`} Kela attend que vous mettiez ${own} de chaque euro brut en plus dans le loyer, et couvre ${pay} du reste. Chaque euro en plus coûte donc ${cut} d'aide, en plus des cotisations et de l'impôt. Au pire endroit, une hausse perd ${z.peak}.${two ? ` Le salaire de votre conjoint compte aussi, donc cela commence à un salaire plus bas pour vous.` : seek ? ` L'allocation chômage de votre conjoint compte ici comme un salaire, donc cela commence à un salaire plus bas pour vous.` : ''} À ${z.to}${z.per}, l'aide a disparu. Les montants sous 15 € par mois ne sont pas versés : le dernier morceau tombe d'un coup.`,
  },
  'zone.care': { en: `Daycare gets dearer`, nl: `Opvang wordt duurder`, fr: `La garderie coûte plus cher` },
  'zoneTitle.care': {
    en: (z, rate, max, min, two, already) => already ? `Why is it higher up to ${z.to}?` : `Why is it higher between ${z.from} and ${z.to}?`,
    nl: (z, rate, max, min, two, already) => already ? `Waarom is het hoger tot ${z.to}?` : `Waarom is het hoger tussen ${z.from} en ${z.to}?`,
    fr: (z, rate, max, min, two, already) => already ? `Pourquoi est-ce plus haut jusqu'à ${z.to} ?` : `Pourquoi est-ce plus haut entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.care': {
    en: (z, rate, max, min, two, already) => `The daycare fee follows the pay of the whole household. ${already ? `Your partner's pay alone already means a fee.` : `Below ${z.from} daycare is free, then the fee starts at ${min} a month.`} Each extra euro of pay before tax adds ${rate} to it, 11 months a year.${two ? ` Your partner's pay counts too, so this comes at a lower pay for you.` : ''} At ${z.to} you reach the highest fee, ${max} a month, and a raise no longer changes it.`,
    nl: (z, rate, max, min, two, already) => `De prijs van de opvang volgt het loon van het hele gezin. ${already ? `Door het loon van je partner alleen betaal je al.` : `Onder ${z.from} is opvang gratis, daarna begint de prijs bij ${min} per maand.`} Elke extra euro brutoloon voegt er ${rate} aan toe, 11 maanden per jaar.${two ? ` Het loon van je partner telt ook mee, dus komt dit bij een lager loon voor jou.` : ''} Bij ${z.to} betaal je de hoogste prijs, ${max} per maand, en verandert opslag daar niets meer aan.`,
    fr: (z, rate, max, min, two, already) => `Le prix de la garderie suit les salaires de tout le foyer. ${already ? `Le salaire de votre conjoint suffit déjà à la rendre payante.` : `Sous ${z.from}, elle est gratuite, puis le prix commence à ${min} par mois.`} Chaque euro brut en plus y ajoute ${rate}, 11 mois par an.${two ? ` Le salaire de votre conjoint compte aussi, donc cela arrive à un salaire plus bas pour vous.` : ''} À ${z.to}, vous payez le prix maximal, ${max} par mois, et une hausse n'y change plus rien.`,
  },
  'zone.yelMin': { en: `Pension insurance starts`, nl: `Pensioenverzekering begint`, fr: `Début de l'assurance retraite` },
  'zoneTitle.yelMin': { en: z => `Why the peak at ${z.from}?`, nl: z => `Waarom de piek bij ${z.from}?`, fr: z => `Pourquoi le pic à ${z.from} ?` },
  'zoneBody.yelMin': {
    en: (z, min, rate) => `From ${min} a year, you must take out the YEL pension insurance. It costs ${rate} of the whole amount, not only the part above. Below it, no pension insurance is required.`,
    nl: (z, min, rate) => `Vanaf ${min} per jaar moet je de pensioenverzekering YEL nemen. Ze kost ${rate} van het hele bedrag, niet alleen van het deel erboven. Daaronder is geen pensioenverzekering verplicht.`,
    fr: (z, min, rate) => `Dès ${min} par an, l'assurance retraite YEL est obligatoire. Elle coûte ${rate} du montant entier, pas seulement de la part au-delà. En dessous, aucune assurance retraite n'est exigée.`,
  },
  'zone.day': { en: `Sick pay charge starts`, nl: `Bijdrage ziektegeld begint`, fr: `Début cotisation maladie` },
  'zoneTitle.day': { en: z => `Why the peak at ${z.from}?`, nl: z => `Waarom de piek bij ${z.from}?`, fr: z => `Pourquoi le pic à ${z.from} ?` },
  'zoneBody.day': {
    en: (z, min, rate, low, fl) => fl ? `Once your pension income reaches ${min} a year, the charge for sick and parental pay goes from ${low} to ${rate}, on the whole amount at once. Past that point, only the next euros count again.` : `Once your pay reaches ${min} a year, the ${rate} charge for sick and parental pay is due on your whole salary at once. Past that point, only the next euros count again.`,
    nl: (z, min, rate, low, fl) => fl ? `Zodra je pensioeninkomen ${min} per jaar bereikt, gaat de bijdrage voor ziekte- en ouderschapsuitkeringen van ${low} naar ${rate}, in één keer op het hele bedrag. Daarna tellen alleen de volgende euro's weer mee.` : `Zodra je loon ${min} per jaar bereikt, betaal je de bijdrage van ${rate} voor ziekte- en ouderschapsuitkeringen in één keer op je hele loon. Daarna tellen alleen de volgende euro's weer mee.`,
    fr: (z, min, rate, low, fl) => fl ? `Dès que votre revenu de retraite atteint ${min} par an, la cotisation pour les indemnités maladie et parentales passe de ${low} à ${rate}, d'un coup sur tout le montant. Ensuite, seuls les euros suivants comptent.` : `Dès que votre salaire atteint ${min} par an, la cotisation de ${rate} pour les indemnités maladie et parentales est due d'un coup sur tout le salaire. Ensuite, seuls les euros suivants comptent.`,
  },
  'zone.start': { en: `Income tax starts`, nl: `Inkomstenbelasting begint`, fr: `Début de l'impôt` },
  'zoneTitle.start': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.start': {
    en: (z, fl) => `Below ${z.from}, your tax discount for working wipes out all state tax, municipal tax and health charge. Above it, the discount no longer covers everything, so you start paying them on each extra euro. At the same time, your basic tax-free amount shrinks by 18 cents per euro. Children raise the discount, so tax starts later.`,
    nl: (z, fl) => `Onder ${z.from} schrapt je belastingkorting voor werkenden alle staatsbelasting, gemeentebelasting en zorgbijdrage. Daarboven dekt de korting niet meer alles, dus begin je die te betalen op elke extra euro. Tegelijk krimpt je belastingvrije basisbedrag met 18 cent per euro. Kinderen verhogen de korting, dus begint de belasting later.`,
    fr: (z, fl) => `Sous ${z.from}, votre réduction d'impôt pour les travailleurs efface tout l'impôt d'État, l'impôt communal et la cotisation santé. Au-delà, elle ne couvre plus tout : vous commencez à les payer sur chaque euro en plus. En même temps, le montant de base non imposé fond de 18 centimes par euro. Les enfants augmentent la réduction, donc l'impôt commence plus tard.`,
  },
  'zone.basic': { en: `Tax-free amount fades`, nl: `Belastingvrij bedrag krimpt`, fr: `Montant non imposé qui fond` },
  'zoneTitle.basic': { en: z => `Why is it higher between ${z.from} and ${z.to}?`, nl: z => `Waarom is het hoger tussen ${z.from} en ${z.to}?`, fr: z => `Pourquoi est-ce plus haut entre ${z.from} et ${z.to} ?` },
  'zoneBody.basic': {
    en: (z, br, rate) => `Two things overlap here. Your taxable income passes ${br}, where the ${rate} state rate starts. And your basic tax-free amount still shrinks by 18 cents for each extra euro, so one more euro adds €1.18 of taxable income. At ${z.to} the tax-free amount is gone, and the rate drops back.`,
    nl: (z, br, rate) => `Twee dingen vallen hier samen. Je belastbaar inkomen gaat boven ${br}, waar het staatstarief van ${rate} begint. En je belastingvrije basisbedrag krimpt nog met 18 cent per extra euro, dus één euro meer geeft € 1,18 extra belastbaar inkomen. Bij ${z.to} is het belastingvrije bedrag op, en daalt het tarief weer.`,
    fr: (z, br, rate) => `Deux choses se cumulent ici. Votre revenu imposable dépasse ${br}, où commence le taux d'État de ${rate}. Et le montant de base non imposé fond encore de 18 centimes par euro en plus : un euro de plus ajoute 1,18 € de revenu imposable. À ${z.to}, ce montant a disparu et le taux redescend.`,
  },
  'zone.mid': { en: `Third state bracket`, nl: `Derde staatsschijf`, fr: `Troisième tranche d'État` },
  'zoneTitle.mid': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.mid': {
    en: (z, br, r0, r1) => `From here, your taxable income is above ${br} a year and the state tax rate goes from ${r0} to ${r1}. Only the part above is taxed at the higher rate. This is the biggest jump between two state rates.`,
    nl: (z, br, r0, r1) => `Vanaf hier ligt je belastbaar inkomen boven ${br} per jaar en gaat het staatstarief van ${r0} naar ${r1}. Alleen het deel erboven wordt zwaarder belast. Dit is de grootste sprong tussen twee staatstarieven.`,
    fr: (z, br, r0, r1) => `À partir d'ici, votre revenu imposable dépasse ${br} par an et le taux d'État passe de ${r0} à ${r1}. Seule la part au-delà est taxée au taux plus élevé. C'est le plus grand saut entre deux taux d'État.`,
  },
  'zone.upper': { en: `Fourth state bracket`, nl: `Vierde staatsschijf`, fr: `Quatrième tranche d'État` },
  'zoneTitle.upper': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.upper': {
    en: (z, br, r0, r1) => `From here, your taxable income is above ${br} a year and the state tax rate goes from ${r0} to ${r1}. Only the part above is taxed at the higher rate.`,
    nl: (z, br, r0, r1) => `Vanaf hier ligt je belastbaar inkomen boven ${br} per jaar en gaat het staatstarief van ${r0} naar ${r1}. Alleen het deel erboven wordt zwaarder belast.`,
    fr: (z, br, r0, r1) => `À partir d'ici, votre revenu imposable dépasse ${br} par an et le taux d'État passe de ${r0} à ${r1}. Seule la part au-delà est taxée au taux plus élevé.`,
  },
  'zone.top': { en: `Top state bracket`, nl: `Hoogste staatsschijf`, fr: `Tranche d'État la plus haute` },
  'zoneTitle.top': { en: z => `Why the step at ${z.from}?`, nl: z => `Waarom de sprong bij ${z.from}?`, fr: z => `Pourquoi la marche à ${z.from} ?` },
  'zoneBody.top': {
    en: (z, br, r0, r1) => `From here, your taxable income is above ${br} a year and the state tax rate goes from ${r0} to ${r1}. Only the part above is taxed at the higher rate. It is the highest bracket: there is no other step in income tax after it.`,
    nl: (z, br, r0, r1) => `Vanaf hier ligt je belastbaar inkomen boven ${br} per jaar en gaat het staatstarief van ${r0} naar ${r1}. Alleen het deel erboven wordt zwaarder belast. Het is de hoogste schijf: daarna komt er geen sprong meer in de inkomstenbelasting.`,
    fr: (z, br, r0, r1) => `À partir d'ici, votre revenu imposable dépasse ${br} par an et le taux d'État passe de ${r0} à ${r1}. Seule la part au-delà est taxée au taux plus élevé. C'est la tranche la plus haute : l'impôt n'a plus d'autre marche ensuite.`,
  },
  'zone.fade': { en: `Work discount shrinks`, nl: `Werkkorting krimpt`, fr: `Réduction travail en baisse` },
  'zoneTitle.fade': { en: z => `Why is it higher between ${z.from} and ${z.to}?`, nl: z => `Waarom is het hoger tussen ${z.from} en ${z.to}?`, fr: z => `Pourquoi est-ce plus haut entre ${z.from} et ${z.to} ?` },
  'zoneBody.fade': {
    en: (z, br, rate, end) => `At ${z.from} your taxable income passes ${br}, where the ${rate} state rate starts. Your tax discount for working is also still shrinking by 2 cents per euro. That stops at ${end} of income after work costs, so the rate drops a little at ${z.to}.`,
    nl: (z, br, rate, end) => `Bij ${z.from} gaat je belastbaar inkomen boven ${br}, waar het staatstarief van ${rate} begint. Je belastingkorting voor werkenden krimpt ook nog met 2 cent per euro. Dat stopt bij ${end} inkomen na werkkosten, dus daalt het tarief een beetje bij ${z.to}.`,
    fr: (z, br, rate, end) => `À ${z.from}, votre revenu imposable dépasse ${br}, où commence le taux d'État de ${rate}. Votre réduction pour les travailleurs baisse aussi encore de 2 centimes par euro. Cela s'arrête à ${end} de revenu après frais de travail : le taux redescend un peu à ${z.to}.`,
  },
  'zone.yelMax': { en: `Pension ceiling`, nl: `Pensioenplafond`, fr: `Plafond de retraite` },
  'zoneTitle.yelMax': { en: z => `Why does it drop at ${z.from}?`, nl: z => `Waarom daalt het bij ${z.from}?`, fr: z => `Pourquoi est-ce que ça baisse à ${z.from} ?` },
  'zoneBody.yelMax': {
    en: (z, max) => `Pension contributions stop at a YEL income of ${max} a year. Above it, extra turnover pays only income tax, with no pension contribution, and earns no extra pension.`,
    nl: (z, max) => `Pensioenbijdragen stoppen bij een YEL-inkomen van ${max} per jaar. Daarboven betaalt extra omzet alleen inkomstenbelasting, zonder pensioenbijdrage, en bouw je geen extra pensioen op.`,
    fr: (z, max) => `Les cotisations retraite s'arrêtent à un revenu YEL de ${max} par an. Au-delà, le chiffre d'affaires en plus ne paie que l'impôt, sans cotisation retraite, et ne donne pas de retraite en plus.`,
  },

  // Freelance
  'f.eyebrow': { en: `Finland · income year 2026 · sole trader`, nl: `Finland · inkomstenjaar 2026 · eenmanszaak`, fr: `Finlande · revenus 2026 · entreprise individuelle` },
  'f.lead': {
    en: `Every tax on a Finnish sole trader's income in 2026, from what clients pay you to what you can buy. Mainland Finland and Åland.`,
    nl: `Alle belastingen op het inkomen van een Finse eenmanszaak in 2026, van wat klanten je betalen tot wat jij ermee kunt kopen. Het Finse vasteland en Åland.`,
    fr: `Tous les prélèvements sur le revenu d'un entrepreneur individuel finlandais en 2026, de ce que paient vos clients à ce que vous pouvez acheter. Finlande continentale et Åland.`,
  },
  'fl.tmi': { en: `Sole trader (toiminimi)`, nl: `Eenmanszaak (toiminimi)`, fr: `Entreprise individuelle (toiminimi)` },
  'fl.new': { en: `First 4 years`, nl: `Eerste 4 jaar`, fr: `4 premières années` },
  'flHint.tmi': { en: `No business expenses. Pension paid on your whole turnover (YEL income = turnover).`, nl: `Zonder beroepskosten. Pensioen betaald op je hele omzet (YEL-inkomen = omzet).`, fr: `Sans frais professionnels. Retraite payée sur tout le chiffre d'affaires (revenu YEL = CA).` },
  'flHint.new': { en: `Same rules, with 22% off the pension contribution for your first 48 months in business.`, nl: `Dezelfde regels, met 22% korting op de pensioenbijdrage in je eerste 48 maanden als zelfstandige.`, fr: `Mêmes règles, avec 22% de remise sur la cotisation retraite pendant vos 48 premiers mois d'activité.` },
  'flTip.tmi': {
    en: `You pay the YEL pension contribution (24.40%) and a charge for sick and parental pay yourself. The tax office then takes 5% off your profit before income tax. The result is taxed like a salary.`,
    nl: `Je betaalt zelf de YEL-pensioenbijdrage (24,40%) en een bijdrage voor ziekte- en ouderschapsuitkeringen. De belastingdienst trekt daarna 5% van je winst af vóór de inkomstenbelasting. De rest wordt belast als een loon.`,
    fr: `Vous payez vous-même la cotisation retraite YEL (24,40%) et une cotisation pour les indemnités maladie et parentales. Le fisc retire ensuite 5% de votre bénéfice avant l'impôt. Le résultat est imposé comme un salaire.`,
  },
  'flTip.new': {
    en: `The first time you become self-employed, the YEL contribution is cut by 22% for 48 months: 19.032% instead of 24.40%. Your pension still builds up as if you paid in full.`,
    nl: `Word je voor het eerst zelfstandig, dan daalt de YEL-bijdrage met 22% gedurende 48 maanden: 19,032% in plaats van 24,40%. Je pensioen groeit toch alsof je alles betaalde.`,
    fr: `La première fois que vous devenez indépendant, la cotisation YEL baisse de 22% pendant 48 mois : 19,032% au lieu de 24,40%. Votre retraite se constitue quand même comme si vous payiez tout.`,
  },
  'comp.yel': { en: `Pension contribution (YEL)`, nl: `Pensioenbijdrage (YEL)`, fr: `Cotisation retraite (YEL)` },
  'comp.day': { en: `Sick and parental pay charge`, nl: `Bijdrage ziekte- en ouderschapsuitkering`, fr: `Cotisation indemnités maladie et parentales` },
  'tip.yel': {
    en: (lo, hi) => `It is worked out on your "YEL income", not on your profit. The law sets it at the pay an equally skilled person would get for the same work. It goes from ${lo} to ${hi} a year. Here we set it equal to your turnover.`,
    nl: (lo, hi) => `Ze wordt berekend op je "YEL-inkomen", niet op je winst. Volgens de wet is dat het loon dat iemand met dezelfde vaardigheden voor hetzelfde werk zou krijgen. Het gaat van ${lo} tot ${hi} per jaar. Hier stellen we het gelijk aan je omzet.`,
    fr: (lo, hi) => `Elle se calcule sur votre « revenu YEL », pas sur votre bénéfice. La loi le fixe au salaire que toucherait une personne aussi qualifiée pour le même travail. Il va de ${lo} à ${hi} par an. Ici, on le met au niveau de votre chiffre d'affaires.`,
  },
  'tip.yelM': {
    en: `Many freelancers have a lower YEL income: the median was about €19 400 in 2025. They keep more now, and get a lower pension and lower sick pay.`,
    nl: `Veel zelfstandigen hebben een lager YEL-inkomen: de mediaan was ongeveer € 19.400 in 2025. Ze houden nu meer over, en krijgen een lager pensioen en minder ziektegeld.`,
    fr: `Beaucoup d'indépendants ont un revenu YEL plus bas : la médiane était d'environ 19 400 € en 2025. Ils gardent plus aujourd'hui, et auront une retraite et des indemnités maladie plus basses.`,
  },
  'tip.yelBase': { en: `YEL income`, nl: `YEL-inkomen`, fr: `Revenu YEL` },
  'tip.day': {
    en: (min, hi, lo) => `Pays for sick and parental leave pay. It is ${hi} of your YEL income from ${min} a year, and ${lo} below. You pay no income tax on this money.`,
    nl: (min, hi, lo) => `Betaalt ziekte- en ouderschapsuitkeringen. Het is ${hi} van je YEL-inkomen vanaf ${min} per jaar, en ${lo} daaronder. Op dit geld betaal je geen inkomstenbelasting.`,
    fr: (min, hi, lo) => `Paie les indemnités de maladie et de congé parental. Elle est de ${hi} de votre revenu YEL dès ${min} par an, et de ${lo} en dessous. Cet argent n'est pas imposé.`,
  },
  'bd.flAfter': { en: `Turnover after contributions`, nl: `Omzet na bijdragen`, fr: `Chiffre d'affaires après cotisations` },
  'tip.flAfter': { en: `Turnover − pension contribution − sick and parental pay charge. Income taxes come out of this.`, nl: `Omzet − pensioenbijdrage − bijdrage ziekte- en ouderschapsuitkering. Hiervan gaan de inkomstenbelastingen af.`, fr: `Chiffre d'affaires − cotisation retraite − cotisation indemnités maladie et parentales. Les impôts sont pris là-dessus.` },
  'bd.flDeductions': { en: `5% entrepreneur deduction and basic tax-free amount`, nl: `Ondernemersaftrek van 5% en belastingvrij basisbedrag`, fr: `Déduction d'entrepreneur de 5% et montant de base non imposé` },
  'tip.entDed': { en: `Entrepreneur deduction (5%)`, nl: `Ondernemersaftrek (5%)`, fr: `Déduction d'entrepreneur (5%)` },
  'tip.flDeductions': {
    en: basic => `The tax office takes 5% off your profit by itself, with no proof needed. Your contributions come off too. We deduct the pension contribution in your own tax return, not in the business accounts, so it doesn't lower the 5%. Then comes a basic tax-free amount: up to ${basic}, minus 18 cents per euro of income above that.`,
    nl: basic => `De belastingdienst trekt zelf 5% van je winst af, zonder bewijs. Ook je bijdragen gaan eraf. We trekken de pensioenbijdrage af in je eigen aangifte, niet in de boekhouding van je zaak, zodat ze de 5% niet verlaagt. Daarna komt een belastingvrij basisbedrag: tot ${basic}, min 18 cent per euro inkomen erboven.`,
    fr: basic => `Le fisc retire de lui-même 5% de votre bénéfice, sans justificatif. Vos cotisations sont déduites aussi. On déduit la cotisation retraite dans votre déclaration personnelle, pas dans les comptes de l'activité : elle ne réduit donc pas les 5%. Vient ensuite un montant de base non imposé : jusqu'à ${basic}, moins 18 centimes par euro de revenu au-delà.`,
  },
  'tip.flWork': {
    en: (max, child, lo, hi) => `Freelancers get it too: 18% of your profit after the 5% deduction, at most ${max}, + ${child} per child under 18 (double for a single parent). It shrinks by 2 cents per euro between ${lo} and ${hi} of that profit, then stays the same. It comes off the state tax first, then the other income taxes.`,
    nl: (max, child, lo, hi) => `Ook zelfstandigen krijgen ze: 18% van je winst na de aftrek van 5%, hoogstens ${max}, + ${child} per kind jonger dan 18 (dubbel voor een alleenstaande ouder). Ze krimpt met 2 cent per euro tussen ${lo} en ${hi} van die winst, en blijft daarna gelijk. Ze gaat eerst af van de staatsbelasting, dan van de andere inkomstenbelastingen.`,
    fr: (max, child, lo, hi) => `Les indépendants y ont droit aussi : 18% de votre bénéfice après la déduction de 5%, au plus ${max}, + ${child} par enfant de moins de 18 ans (le double pour un parent seul). Elle baisse de 2 centimes par euro entre ${lo} et ${hi} de ce bénéfice, puis reste stable. Elle s'impute d'abord sur l'impôt d'État, puis sur les autres impôts.`,
  },
  'tip.flHc': {
    en: `Part of what you pay for sickness insurance. For a freelancer it follows the YEL income. The pension contribution isn't taken off first, so the base is higher than for the municipal tax.`,
    nl: `Een deel van wat je voor de ziekteverzekering betaalt. Bij een zelfstandige volgt het het YEL-inkomen. De pensioenbijdrage gaat er niet eerst af, dus de basis is hoger dan bij de gemeentebelasting.`,
    fr: `Une partie de ce que vous payez pour l'assurance maladie. Pour un indépendant, elle suit le revenu YEL. La cotisation retraite n'est pas retirée avant : la base est donc plus haute que pour l'impôt communal.`,
  },
  'tip.flYle': { en: `For a freelancer, it is counted on the YEL income.`, nl: `Bij een zelfstandige telt het YEL-inkomen.`, fr: `Pour un indépendant, c'est le revenu YEL qui compte.` },
  'tip.flNet': { en: `Turnover − contributions − income taxes, over the year.`, nl: `Omzet − bijdragen − inkomstenbelastingen, over het jaar.`, fr: `Chiffre d'affaires − cotisations − impôts, sur l'année.` },

  // Tax components
  'comp.er': { en: `Employer contributions`, nl: `Werkgeversbijdragen`, fr: `Cotisations patronales` },
  'comp.ee': { en: `Employee contributions`, nl: `Werknemersbijdragen`, fr: `Cotisations salariales` },
  'comp.state': { en: `State income tax`, nl: `Inkomstenbelasting van de staat`, fr: `Impôt d'État sur le revenu` },
  'comp.muni': { en: `Municipal tax`, nl: `Gemeentebelasting`, fr: `Impôt communal` },
  'comp.church': { en: `Church tax`, nl: `Kerkbelasting`, fr: `Impôt paroissial` },
  'comp.hc': { en: `Health care charge`, nl: `Bijdrage gezondheidszorg`, fr: `Cotisation soins de santé` },
  'comp.yle': { en: `Yle tax (public broadcasting)`, nl: `Yle-belasting (openbare omroep)`, fr: `Taxe Yle (audiovisuel public)` },
  'comp.media': { en: `Åland media fee`, nl: `Mediaheffing van Åland`, fr: `Redevance média d'Åland` },
  'er.pension': { en: `Earnings-related pension (TyEL)`, nl: `Pensioen (TyEL)`, fr: `Retraite (TyEL)` },
  'er.sick': { en: `Sickness insurance`, nl: `Ziekteverzekering`, fr: `Assurance maladie` },
  'er.unemp': { en: `Unemployment insurance`, nl: `Werkloosheidsverzekering`, fr: `Assurance chômage` },
  'er.accident': { en: `Accident insurance (average)`, nl: `Ongevallenverzekering (gemiddelde)`, fr: `Assurance accidents du travail (moyenne)` },
  'er.life': { en: `Group life insurance (average)`, nl: `Groepslevensverzekering (gemiddelde)`, fr: `Assurance vie collective (moyenne)` },
  'ee.pension': { en: `Pension (TyEL)`, nl: `Pensioen (TyEL)`, fr: `Retraite (TyEL)` },
  'ee.unemp': { en: `Unemployment insurance`, nl: `Werkloosheidsverzekering`, fr: `Assurance chômage` },
  'ee.day': { en: `Sick and parental pay charge`, nl: `Bijdrage ziekte- en ouderschapsuitkering`, fr: `Cotisation indemnités maladie et parentales` },
  'bd.netPay': { en: `Pay after contributions`, nl: `Loon na bijdragen`, fr: `Salaire après cotisations` },
  'bd.deductions': { en: `Flat work costs and basic tax-free amount`, nl: `Vaste werkkosten en belastingvrij basisbedrag`, fr: `Frais de travail forfaitaires et montant de base non imposé` },
  'bd.taxable': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'bd.work': { en: `Tax discount for working`, nl: `Belastingkorting voor werkenden`, fr: `Réduction d'impôt pour les travailleurs` },
  'bd.workLine': { en: `Tax discount for working, taken off the taxes below`, nl: `Belastingkorting voor werkenden, afgetrokken van de belastingen hieronder`, fr: `Réduction pour les travailleurs, retirée des impôts ci-dessous` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, with no holiday bonus.`,
    nl: `12 maandlonen, zonder vakantiegeld.`,
    fr: `12 salaires mensuels, sans prime de vacances.`,
  },
  'tip.f125': {
    en: `12 months + the holiday bonus (lomaraha), half a month's pay in most sector agreements. It is taxed like any pay.`,
    nl: `12 maanden + het vakantiegeld (lomaraha), een half maandloon in de meeste cao's. Het wordt belast zoals elk loon.`,
    fr: `12 mois + la prime de vacances (lomaraha), un demi-mois de salaire dans la plupart des conventions collectives. Elle est imposée comme tout salaire.`,
  },
  'tip.churchToggle': {
    en: avg => `Members of the Lutheran or Orthodox church pay a church tax of 1 to 2.25%, on the same income as the municipal tax. We use your municipality's Lutheran rate (${avg} on average if none is picked). About 6 in 10 Finns are members.`,
    nl: avg => `Leden van de lutherse of orthodoxe kerk betalen een kerkbelasting van 1 tot 2,25%, op hetzelfde inkomen als de gemeentebelasting. We gebruiken het lutherse tarief van je gemeente (gemiddeld ${avg} als je er geen kiest). Ongeveer 6 op 10 Finnen zijn lid.`,
    fr: avg => `Les membres de l'Église luthérienne ou orthodoxe paient un impôt d'Église de 1 à 2,25%, sur le même revenu que l'impôt communal. On utilise le taux luthérien de votre commune (${avg} en moyenne si aucune n'est choisie). Environ 6 Finlandais sur 10 sont membres.`,
  },
  'tip.jointH': { en: `Separate taxation`, nl: `Afzonderlijke aanslag`, fr: `Imposition séparée` },
  'tip.joint': {
    en: `In Finland each partner is taxed alone, so being a couple doesn't change your tax. One exception: a single parent gets twice the extra amount per child in the tax discount for working. Benefits and daycare fees do look at the pay of the whole household.`,
    nl: `In Finland wordt ieder apart belast, dus een koppel zijn verandert je belasting niet. Eén uitzondering: een alleenstaande ouder krijgt het dubbele extra bedrag per kind in de belastingkorting voor werkenden. Steun en opvangkosten hangen wel af van het loon van het hele gezin.`,
    fr: `En Finlande, chacun est imposé seul : être en couple ne change pas votre impôt. Une exception : un parent seul reçoit le double du montant par enfant dans la réduction d'impôt pour les travailleurs. Les aides et le prix de la garderie dépendent, eux, des salaires de tout le foyer.`,
  },
  'tip.size': {
    en: `Your employer pays 0.31% for unemployment insurance on the first €2 509 500 of total wages a year, and 1.23% on the rest. At a bigger employer, your pay falls in "the rest".`,
    nl: `Je werkgever betaalt 0,31% voor de werkloosheidsverzekering op de eerste € 2.509.500 aan totale lonen per jaar, en 1,23% op de rest. Bij een grotere werkgever valt jouw loon in "de rest".`,
    fr: `Votre employeur paie 0,31% d'assurance chômage sur les premiers 2 509 500 € de masse salariale par an, et 1,23% sur le reste. Chez un plus grand employeur, votre salaire tombe dans « le reste ».`,
  },
  'tip.muniRule': {
    en: (lo, hi) => `Each municipality sets its own single rate on income from work, from ${lo} to ${hi}. On the mainland, these rates fell by 12.64 points in 2023, when new regions took over health and social care, and the State raised its own tax by the same amount. Åland wasn't part of that change: its rates stayed high, and people there pay a lower state tax instead.`,
    nl: (lo, hi) => `Elke gemeente bepaalt een eigen tarief op inkomen uit werk, van ${lo} tot ${hi}. Op het vasteland daalden die tarieven in 2023 met 12,64 punten, toen nieuwe regio's de zorg overnamen, en de staat verhoogde zijn eigen belasting met hetzelfde bedrag. Åland deed niet mee aan die verandering: de tarieven bleven hoog, en de mensen daar betalen in ruil een lagere staatsbelasting.`,
    fr: (lo, hi) => `Chaque commune fixe son propre taux unique sur les revenus du travail, de ${lo} à ${hi}. Sur le continent, ces taux ont baissé de 12,64 points en 2023, quand de nouvelles régions ont repris la santé et le social, et l'État a relevé son propre impôt d'autant. Åland n'a pas suivi ce changement : ses taux sont restés élevés, et ses habitants paient en échange un impôt d'État plus bas.`,
  },
  'tip.costShort': { en: `Gross salary + what the employer pays on top for social insurance.`, nl: `Brutoloon + wat de werkgever er bovenop betaalt voor sociale verzekering.`, fr: `Salaire brut + ce que l'employeur paie en plus pour les assurances sociales.` },
  'tip.er': {
    en: `Your employer pays these on top of your gross salary, on all of it: there's no upper limit.`,
    nl: `Je werkgever betaalt deze bovenop je brutoloon, op het hele loon: er is geen bovengrens.`,
    fr: `Votre employeur les paie en plus de votre salaire brut, sur tout le salaire : il n'y a pas de plafond.`,
  },
  'tip.erM': {
    en: `The pension rate is the 2026 average confirmed by the ministry (24.40% minus the 7.30% you pay). Your employer may pay a bit more or less, depending on its size and its pension company. Work-accident and group life insurance are 2026 averages; they depend on how risky the job is and on the insurer.`,
    nl: `Het pensioentarief is het gemiddelde van 2026 dat het ministerie bevestigde (24,40% min de 7,30% die jij betaalt). Je werkgever kan wat meer of minder betalen, naargelang zijn grootte en zijn pensioenverzekeraar. Ongevallen- en groepslevensverzekering zijn gemiddelden van 2026; ze hangen af van hoe riskant het werk is en van de verzekeraar.`,
    fr: `Le taux de retraite est la moyenne 2026 confirmée par le ministère (24,40% moins les 7,30% que vous payez). Votre employeur peut payer un peu plus ou un peu moins, selon sa taille et sa caisse. Les assurances accidents du travail et vie collective sont des moyennes 2026 ; elles dépendent du risque du poste et de l'assureur.`,
  },
  'tip.ee': {
    en: day => `Taken from your pay, and you pay no tax on this money: pension 7.30% at every age since 2026, unemployment 0.89%, and 0.88% for sick and parental leave pay once your pay for the year reaches ${day}.`,
    nl: day => `Afgehouden van je loon, en op dit geld betaal je geen belasting: pensioen 7,30% op elke leeftijd sinds 2026, werkloosheid 0,89%, en 0,88% voor ziekte- en ouderschapsuitkeringen zodra je jaarloon ${day} bereikt.`,
    fr: day => `Retenu sur votre paie, et cet argent n'est pas imposé : retraite 7,30% à tout âge depuis 2026, chômage 0,89%, et 0,88% pour les indemnités de maladie et de congé parental dès que votre salaire de l'année atteint ${day}.`,
  },
  'tip.netPay': {
    en: `Gross − your contributions. Income taxes are then taken from this, using your tax card (the rate the tax office gives you).`,
    nl: `Bruto − jouw bijdragen. Daarvan gaan dan de inkomstenbelastingen af, volgens je belastingkaart (het tarief dat de belastingdienst je geeft).`,
    fr: `Brut − vos cotisations. Les impôts sont ensuite retenus dessus, selon votre carte d'impôt (le taux que vous donne le fisc).`,
  },
  'tip.deductions': {
    en: (ded, basic) => `The tax office takes off ${ded} for work costs, and your contributions. Then a basic tax-free amount: up to ${basic}, but it shrinks by 18 cents for each euro of income above that. State and municipal tax use the same result.`,
    nl: (ded, basic) => `De belastingdienst trekt ${ded} voor werkkosten af, en je bijdragen. Daarna een belastingvrij basisbedrag: tot ${basic}, maar het krimpt met 18 cent per euro inkomen erboven. De staats- en de gemeentebelasting gebruiken dezelfde uitkomst.`,
    fr: (ded, basic) => `Le fisc retire ${ded} de frais de travail, et vos cotisations. Puis un montant de base non imposé : jusqu'à ${basic}, mais il fond de 18 centimes par euro de revenu au-delà. L'impôt d'État et l'impôt communal partent du même résultat.`,
  },
  'tip.earnedDed': { en: `Flat work costs`, nl: `Vaste werkkosten`, fr: `Frais de travail forfaitaires` },
  'tip.netIncome': { en: `Income from work after costs`, nl: `Inkomen uit werk na kosten`, fr: `Revenu du travail après frais` },
  'tip.basic': { en: `Basic tax-free amount`, nl: `Belastingvrij basisbedrag`, fr: `Montant de base non imposé` },
  'tip.muniBaseAx': { en: `Municipal base (Åland basic tax-free amount)`, nl: `Gemeentelijke basis (belastingvrij basisbedrag Åland)`, fr: `Base communale (montant de base non imposé d'Åland)` },
  'tip.stateShort': {
    en: `Rises with income from the first euro, from 12.64% to 37.5% on each slice. Then your tax discount for working comes off.`,
    nl: `Stijgt met het inkomen vanaf de eerste euro, van 12,64% tot 37,5% per schijf. Daarna gaat je belastingkorting voor werkenden eraf.`,
    fr: `Monte avec le revenu dès le premier euro, de 12,64% à 37,5% par tranche. Puis votre réduction pour les travailleurs est retirée.`,
  },
  'tip.stateM': {
    en: `Rates for 2026 income, passed in December 2025 (HE 98/2025).`,
    nl: `Tarieven voor het inkomen 2026, aangenomen in december 2025 (HE 98/2025).`,
    fr: `Barème des revenus 2026, adopté en décembre 2025 (HE 98/2025).`,
  },
  'tip.stateAx': {
    en: `People on Åland have their own state tax rates (tax act 124 § 5), with nothing to pay up to €22 000.`,
    nl: `Inwoners van Åland hebben eigen tarieven voor de staatsbelasting (belastingwet 124 § 5), met niets te betalen tot € 22.000.`,
    fr: `Les habitants d'Åland ont leurs propres taux d'impôt d'État (loi fiscale, 124 § 5), sans rien à payer jusqu'à 22 000 €.`,
  },
  'tip.stateBefore': { en: `State tax before the discount`, nl: `Staatsbelasting vóór de korting`, fr: `Impôt d'État avant la réduction` },
  'tip.yours': { en: `Your state tax`, nl: `Jouw staatsbelasting`, fr: `Votre impôt d'État` },
  'tip.work': {
    en: (max, child, lo, hi) => `A tax discount for people who work: 18% of your pay, at most ${max}, + ${child} per child under 18 (double for a single parent). It shrinks by 2 cents per euro of income between ${lo} and ${hi}, then stays the same. It comes off the state tax first. What's left comes off the municipal tax, church tax and health charge, in proportion.`,
    nl: (max, child, lo, hi) => `Een belastingkorting voor wie werkt: 18% van je loon, hoogstens ${max}, + ${child} per kind jonger dan 18 (dubbel voor een alleenstaande ouder). Ze krimpt met 2 cent per euro inkomen tussen ${lo} en ${hi}, en blijft daarna gelijk. Ze gaat eerst af van de staatsbelasting. Wat overblijft, gaat evenredig af van de gemeentebelasting, kerkbelasting en zorgbijdrage.`,
    fr: (max, child, lo, hi) => `Une réduction d'impôt pour ceux qui travaillent : 18% de votre salaire, au plus ${max}, + ${child} par enfant de moins de 18 ans (le double pour un parent seul). Elle baisse de 2 centimes par euro de revenu entre ${lo} et ${hi}, puis reste stable. Elle s'impute d'abord sur l'impôt d'État. Le reste s'impute sur l'impôt communal, l'impôt d'Église et la cotisation santé, au prorata.`,
  },
  'tip.workMax': { en: max => `at most ${max}`, nl: max => `hoogstens ${max}`, fr: max => `au plus ${max}` },
  'tip.workState': { en: `Taken off the state tax`, nl: `Afgetrokken van de staatsbelasting`, fr: `Imputé sur l'impôt d'État` },
  'tip.workOthers': { en: `Taken off the other income taxes`, nl: `Afgetrokken van de andere inkomstenbelastingen`, fr: `Imputé sur les autres impôts` },
  'tip.workUnused': { en: `Left unused (no tax to take it from)`, nl: `Onbenut (geen belasting om van af te trekken)`, fr: `Non utilisé (pas d'impôt sur lequel l'imputer)` },
  'tip.afterWork': { en: `after the tax discount for working`, nl: `na de belastingkorting voor werkenden`, fr: `après la réduction pour les travailleurs` },
  'tip.muni': {
    en: `Your municipality's single rate on your taxed income. It pays for schools, daycare and local services.`,
    nl: `Het ene tarief van je gemeente op je belast inkomen. Het betaalt scholen, kinderopvang en lokale diensten.`,
    fr: `Le taux unique de votre commune sur votre revenu imposé. Il paie les écoles, les crèches et les services locaux.`,
  },
  'tip.church': {
    en: `Only for church members, on the same income as the municipal tax, at your parish's rate.`,
    nl: `Alleen voor kerkleden, op hetzelfde inkomen als de gemeentebelasting, tegen het tarief van je parochie.`,
    fr: `Seulement pour les membres de l'Église, sur le même revenu que l'impôt communal, au taux de votre paroisse.`,
  },
  'tip.hc': {
    en: `Part of what you pay for sickness insurance. It is collected with your income taxes, on the same income as the municipal tax.`,
    nl: `Een deel van wat je voor de ziekteverzekering betaalt. Het wordt met je inkomstenbelasting geïnd, op hetzelfde inkomen als de gemeentebelasting.`,
    fr: `Une partie de ce que vous payez pour l'assurance maladie. Elle est prélevée avec vos impôts, sur le même revenu que l'impôt communal.`,
  },
  'tip.yle': {
    en: (lo, max) => `Pays for the public broadcaster: 2.5% of your income above ${lo}, at most ${max} a year.`,
    nl: (lo, max) => `Betaalt de openbare omroep: 2,5% van je inkomen boven ${lo}, hoogstens ${max} per jaar.`,
    fr: (lo, max) => `Paie l'audiovisuel public : 2,5% du revenu au-delà de ${lo}, au plus ${max} par an.`,
  },
  'tip.media': {
    en: (lo, max, fee, axLo) => `On Åland there is no Yle tax. Instead you pay a fixed media fee of ${fee} once your income is above ${axLo}.`,
    nl: (lo, max, fee, axLo) => `Op Åland is er geen Yle-belasting. In de plaats betaal je een vaste mediaheffing van ${fee} zodra je inkomen boven ${axLo} ligt.`,
    fr: (lo, max, fee, axLo) => `À Åland, il n'y a pas de taxe Yle. À la place, vous payez une redevance média fixe de ${fee} dès que votre revenu dépasse ${axLo}.`,
  },
  'tip.vatM': {
    en: `Lower VAT rates of 13.5% and 10% (food, restaurants, medicines, books, transport) and spending with no VAT, like rent, are left out. So the real amount is lower than this.`,
    nl: `De lagere btw-tarieven van 13,5% en 10% (voeding, restaurants, geneesmiddelen, boeken, vervoer) en uitgaven zonder btw, zoals huur, zijn niet meegerekend. Het echte bedrag ligt dus lager.`,
    fr: `Les taux réduits de 13,5% et 10% (alimentation, restaurants, médicaments, livres, transports) et les dépenses sans TVA, comme le loyer, ne sont pas pris en compte. Le montant réel est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `What lands in your bank account over the year${calc}. Gross − contributions − income taxes, + benefits you receive and − daycare fees your pay adds, if you count them.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − bijdragen − inkomstenbelastingen, + de steun die je krijgt en − de opvangkosten die door je loon stijgen, als je ze meetelt.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − cotisations − impôts sur le revenu, + les aides reçues et − les frais de garde que votre salaire ajoute, si vous les comptez.`,
  },

  // Benefits
  'comp.ben': { en: `Benefits for low incomes`, nl: `Steun voor lage inkomens`, fr: `Aides aux bas revenus` },
  benReceived: { en: `+ Benefits for low incomes, paid to the household`, nl: `+ Steun voor lage inkomens, betaald aan het gezin`, fr: `+ Aides aux bas revenus, versées au foyer` },
  benLost: { en: `Benefits your pay costs the household`, nl: `Steun die je loon het gezin kost`, fr: `Aides que votre salaire fait perdre au foyer` },
  'comp.care': { en: `Daycare fee added by your pay`, nl: `Opvangkosten door je loon`, fr: `Frais de garde dus à votre salaire` },
  careLost: { en: `Daycare fee added by your pay`, nl: `Opvangkosten door je loon`, fr: `Frais de garde dus à votre salaire` },
  careReceived: { en: `+ Cheaper daycare`, nl: `+ Goedkopere opvang`, fr: `+ Garderie moins chère` },
  'opt.seeker': { en: `Partner is a registered jobseeker`, nl: `Partner is ingeschreven als werkzoekende`, fr: `Conjoint inscrit comme demandeur d'emploi` },
  'ben.at': { en: `Housing allowance (asumistuki)`, nl: `Huurtoeslag (asumistuki)`, fr: `Aide au logement (asumistuki)` },
  'ben.tt': { en: `Welfare (toimeentulotuki)`, nl: `Bijstand (toimeentulotuki)`, fr: `Aide sociale (toimeentulotuki)` },
  'tip.paToggle': {
    en: (rent, ax) => `Adds the housing allowance${ax ? '' : ` and welfare`} that Kela pays to homes with low pay, and shows how they shrink when you earn more. We assume you rent, have no savings and apply for everything. The rent follows your municipality and household: ${rent} a month here.${ax ? ` Åland has its own welfare, which isn't counted.` : ''}`,
    nl: (rent, ax) => `Telt de huurtoeslag${ax ? '' : ` en de bijstand`} mee die Kela betaalt aan gezinnen met een laag loon, en toont hoe die dalen als je meer verdient. We nemen aan dat je huurt, geen spaargeld hebt en alles aanvraagt. De huur volgt je gemeente en gezin: hier ${rent} per maand.${ax ? ` Åland heeft een eigen bijstand, die niet is meegeteld.` : ''}`,
    fr: (rent, ax) => `Ajoute l'aide au logement${ax ? '' : ` et l'aide sociale`} que Kela verse aux foyers à bas salaire, et montre comment elles baissent quand vous gagnez plus. On suppose que vous êtes locataire, sans épargne, et que vous demandez tout. Le loyer suit votre commune et votre foyer : ${rent} par mois ici.${ax ? ` Åland a sa propre aide sociale, qui n'est pas comptée.` : ''}`,
  },
  'tip.seeker': {
    en: (pay, half, off, on) => `Off: your partner has no income at all, not even a jobseeker's benefit. Welfare then counts their full living costs, though Kela can cut that part by half (${half} a month) if they don't look for work. On: your partner is registered as looking for full-time work and gets the yleistuki, about ${pay} a month before tax. Your pay doesn't lower it, but it counts as income for welfare and the housing allowance.${off ? ` Here, welfare ends at about ${off} of your pay with the switch off, and ${on} with it on.` : ''}`,
    nl: (pay, half, off, on) => `Uit: je partner heeft helemaal geen inkomen, ook geen werkloosheidsuitkering. De bijstand telt dan al zijn of haar leefkosten mee, al kan Kela dat deel halveren (${half} per maand) als je partner geen werk zoekt. Aan: je partner is ingeschreven als voltijds werkzoekende en krijgt de yleistuki, ongeveer ${pay} bruto per maand. Je loon verlaagt die niet, maar ze telt als inkomen voor de bijstand en de huurtoeslag.${off ? ` Hier stopt de bijstand bij ongeveer ${off} van jouw loon met de schakelaar uit, en bij ${on} met de schakelaar aan.` : ''}`,
    fr: (pay, half, off, on) => `Non coché : votre conjoint n'a aucun revenu, pas même une allocation chômage. L'aide sociale compte alors tous ses frais de vie, mais Kela peut réduire cette part de moitié (${half} par mois) s'il ne cherche pas de travail. Coché : votre conjoint est inscrit pour un emploi à temps plein et touche la yleistuki, environ ${pay} brut par mois. Votre salaire ne la réduit pas, mais elle compte comme revenu pour l'aide sociale et l'aide au logement.${off ? ` Ici, l'aide sociale s'arrête à environ ${off} de votre salaire si ce n'est pas coché, et à ${on} si ça l'est.` : ''}`,
  },
  'tip.care': {
    en: (kids, max, min) => `We assume ${kids > 1 ? `your youngest child is 4 and in municipal daycare all day, and the others are 7 to 9 and at school` : `your child is 4 and in municipal daycare all day`}. The fee depends on the pay of the whole household before tax: nothing at first, then ${min} to ${max} a month, 11 months a year. We only count the part your pay adds. With the switch off, no child is in daycare.`,
    nl: (kids, max, min) => `We nemen aan dat ${kids > 1 ? `je jongste kind 4 is en de hele dag naar de gemeentelijke opvang gaat, en dat de andere 7 tot 9 zijn en naar school gaan` : `je kind 4 is en de hele dag naar de gemeentelijke opvang gaat`}. De prijs hangt af van het brutoloon van het hele gezin: eerst niets, dan ${min} tot ${max} per maand, 11 maanden per jaar. We tellen alleen het deel dat door jouw loon erbij komt. Met de schakelaar uit gaat geen kind naar de opvang.`,
    fr: (kids, max, min) => `On suppose que ${kids > 1 ? `votre plus jeune enfant a 4 ans et va toute la journée à la garderie municipale, et que les autres ont de 7 à 9 ans et vont à l'école` : `votre enfant a 4 ans et va toute la journée à la garderie municipale`}. Le prix dépend des salaires bruts de tout le foyer : rien au début, puis de ${min} à ${max} par mois, 11 mois par an. On ne compte que la part que votre salaire ajoute. Sans cette option, aucun enfant n'est à la garderie.`,
  },
  'tip.careFee': { en: `Fee for the household, per month`, nl: `Prijs voor het gezin, per maand`, fr: `Prix pour le foyer, par mois` },
  'tip.careYear': { en: m => `Your share, for ${m} months`, nl: m => `Jouw deel, voor ${m} maanden`, fr: m => `Votre part, pour ${m} mois` },
  'tip.ben': {
    en: ax => ax ? `The housing allowance pays part of the rent when the household's pay is low. The more you earn before tax, the smaller it gets.` : `Two payments from Kela for households with low pay. The housing allowance pays part of the rent, and shrinks as pay before tax rises. If that and your take-home pay still aren't enough for the living costs set by law, welfare pays the rest.`,
    nl: ax => ax ? `De huurtoeslag betaalt een deel van de huur als het gezin weinig verdient. Hoe meer je bruto verdient, hoe kleiner ze wordt.` : `Twee betalingen van Kela voor gezinnen met een laag loon. De huurtoeslag betaalt een deel van de huur en daalt als het brutoloon stijgt. Is dat samen met je nettoloon nog niet genoeg voor de leefkosten uit de wet, dan betaalt de bijstand de rest.`,
    fr: ax => ax ? `L'aide au logement paie une partie du loyer quand le foyer gagne peu. Plus vous gagnez en brut, plus elle baisse.` : `Deux versements de Kela pour les foyers à bas salaire. L'aide au logement paie une partie du loyer et baisse quand le brut monte. Si, avec votre net, cela ne suffit toujours pas pour les frais de vie fixés par la loi, l'aide sociale paie le reste.`,
  },
  'tip.benM': {
    en: (rent, kids) => `For a tenant${rent ? ` paying ${rent} a month` : ''}, with no savings${kids ? ` and children aged 3 to 9` : ''}. You have to apply for both. If nobody in the home has pay, what you would get isn't counted as lost by working.`,
    nl: (rent, kids) => `Voor een huurder${rent ? ` die ${rent} per maand betaalt` : ''}, zonder spaargeld${kids ? ` en met kinderen van 3 tot 9 jaar` : ''}. Je moet beide zelf aanvragen. Heeft niemand in huis loon, dan telt wat je zou krijgen niet als verloren door te werken.`,
    fr: (rent, kids) => `Pour un locataire${rent ? ` qui paie ${rent} par mois` : ''}, sans épargne${kids ? ` et avec des enfants de 3 à 9 ans` : ''}. Il faut demander les deux. Si personne n'a de salaire dans le foyer, ce que vous toucheriez n'est pas compté comme perdu en travaillant.`,
  },
  'tip.benNeed': { en: `Living costs that welfare counts`, nl: `Leefkosten die de bijstand meetelt`, fr: `Frais de vie pris en compte par l'aide sociale` },
  'tip.benPay': { en: `take-home pay of the household`, nl: `nettoloon van het gezin`, fr: `revenu net du foyer` },
  'tip.benKids': { en: `child benefit`, nl: `kinderbijslag`, fr: `allocations familiales` },
  'tip.benKidsAlone': { en: `child benefit and child support`, nl: `kinderbijslag en alimentatie`, fr: `allocations familiales et pension alimentaire` },
  'tip.benMonth': { en: `Benefits per month`, nl: `Steun per maand`, fr: `Aides par mois` },
  'tip.benWithout': { en: `without your pay`, nl: `zonder jouw loon`, fr: `sans votre salaire` },
  'tip.benYear': { en: `Your share, per year`, nl: `Jouw deel, per jaar`, fr: `Votre part, par an` },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026 (final tax set in 2027)`,
    nl: `Gebruikte regels · inkomstenjaar 2026 (definitieve aanslag in 2027)`,
    fr: `Règles utilisées · revenus 2026 (impôt définitif fixé en 2027)`,
  },
  'ref.er': {
    en: { h: `1 · Employer contributions`, li: [
      `Pension (TyEL) <span class="num">17.10%</span> on average (24.40% in total minus the employee's 7.30%), sickness insurance <span class="num">1.91%</span>.`,
      `Unemployment <span class="num">0.31%</span> on the first €2 509 500 of total wages, <span class="num">1.23%</span> on the rest. Work-accident insurance <span class="num">0.51%</span> and group life <span class="num">0.06%</span> on average.`,
    ] },
    nl: { h: `1 · Werkgeversbijdragen`, li: [
      `Pensioen (TyEL) gemiddeld <span class="num">17,10%</span> (24,40% in totaal min 7,30% van de werknemer), ziekteverzekering <span class="num">1,91%</span>.`,
      `Werkloosheid <span class="num">0,31%</span> op de eerste € 2.509.500 aan totale lonen, <span class="num">1,23%</span> op de rest. Ongevallenverzekering gemiddeld <span class="num">0,51%</span> en groepsleven <span class="num">0,06%</span>.`,
    ] },
    fr: { h: `1 · Cotisations patronales`, li: [
      `Retraite (TyEL) <span class="num">17,10%</span> en moyenne (24,40% au total moins les 7,30% du salarié), assurance maladie <span class="num">1,91%</span>.`,
      `Chômage <span class="num">0,31%</span> sur les premiers 2 509 500 € de masse salariale, <span class="num">1,23%</span> sur le reste. Accidents du travail <span class="num">0,51%</span> et assurance vie collective <span class="num">0,06%</span> en moyenne.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee contributions`, li: [
      `Pension <span class="num">7.30%</span> at every age (the extra for ages 53 to 62 ended in 2026), unemployment <span class="num">0.89%</span>, sick and parental pay <span class="num">0.88%</span> from €17 255 a year.`,
      `No income tax is paid on these three. Health charge <span class="num">1.10%</span> of the income the municipal tax uses.`,
    ] },
    nl: { h: `2 · Werknemersbijdragen`, li: [
      `Pensioen <span class="num">7,30%</span> op elke leeftijd (de toeslag voor 53 tot 62 jaar verviel in 2026), werkloosheid <span class="num">0,89%</span>, ziekte- en ouderschapsuitkering <span class="num">0,88%</span> vanaf € 17.255 per jaar.`,
      `Op deze drie betaal je geen inkomstenbelasting. Zorgbijdrage <span class="num">1,10%</span> van het inkomen dat de gemeentebelasting gebruikt.`,
    ] },
    fr: { h: `2 · Cotisations salariales`, li: [
      `Retraite <span class="num">7,30%</span> à tout âge (le supplément des 53 à 62 ans a pris fin en 2026), chômage <span class="num">0,89%</span>, indemnités maladie et parentales <span class="num">0,88%</span> dès 17 255 € par an.`,
      `Ces trois cotisations ne sont pas imposées. Cotisation santé <span class="num">1,10%</span> du revenu utilisé par l'impôt communal.`,
    ] },
  },
  'ref.taxable': {
    en: br => ({ h: `3 · State income tax`, li: [
      `Pay − €750 flat for work costs − contributions − basic tax-free amount (up to <span class="num">€4 265</span>, minus 18 cents per euro of income above).`,
      `State tax rates for 2026, each on a slice of income:${br}`,
      `The municipal discount on work income was removed in 2025. State and municipal tax now start from the same income.`,
    ] }),
    nl: br => ({ h: `3 · Inkomstenbelasting van de staat`, li: [
      `Loon − € 750 vast voor werkkosten − bijdragen − belastingvrij basisbedrag (tot <span class="num">€ 4.265</span>, min 18 cent per euro inkomen erboven).`,
      `Tarieven van de staatsbelasting 2026, elk op een schijf van het inkomen:${br}`,
      `De gemeentelijke korting op arbeidsinkomen is in 2025 afgeschaft. Staats- en gemeentebelasting vertrekken nu van hetzelfde inkomen.`,
    ] }),
    fr: br => ({ h: `3 · Impôt d'État sur le revenu`, li: [
      `Salaire − 750 € fixes de frais de travail − cotisations − montant de base non imposé (jusqu'à <span class="num">4 265 €</span>, moins 18 centimes par euro de revenu au-delà).`,
      `Taux de l'impôt d'État 2026, chacun sur une tranche du revenu :${br}`,
      `La réduction communale sur les revenus du travail a été supprimée en 2025. L'impôt d'État et l'impôt communal partent désormais du même revenu.`,
    ] }),
  },
  'ref.work': {
    en: { h: `4 · Tax discount for working`, li: [
      `<span class="num">18%</span> of pay, at most <span class="num">€3 430</span>, + €105 per child under 18 (€210 for a single parent).`,
      `Minus 2 cents per euro of income between €35 000 and €50 550, no further cut above. Taken off the state tax first, then the other income taxes.`,
    ] },
    nl: { h: `4 · Belastingkorting voor werkenden`, li: [
      `<span class="num">18%</span> van het loon, hoogstens <span class="num">€ 3.430</span>, + € 105 per kind jonger dan 18 (€ 210 voor een alleenstaande ouder).`,
      `Min 2 cent per euro inkomen tussen € 35.000 en € 50.550, daarboven niet verder. Eerst van de staatsbelasting, daarna van de andere inkomstenbelastingen.`,
    ] },
    fr: { h: `4 · Réduction d'impôt pour les travailleurs`, li: [
      `<span class="num">18%</span> du salaire, au plus <span class="num">3 430 €</span>, + 105 € par enfant de moins de 18 ans (210 € pour un parent seul).`,
      `Moins 2 centimes par euro de revenu entre 35 000 € et 50 550 €, pas au-delà. Imputée d'abord sur l'impôt d'État, puis sur les autres impôts.`,
    ] },
  },
  'ref.muni': {
    en: { h: `5 · Municipal, church and Yle tax`, li: [
      `All 308 municipalities with their Lutheran and Orthodox church rates for 2026, from the Tax Administration's decision of 18 November 2025. Mainland municipal rates go from <span class="num">4.70%</span> (Kauniainen) to <span class="num">10.90%</span> (Pomarkku), 7.57% on average.`,
      `Yle tax <span class="num">2.5%</span> of income above €15 150, at most €160.`,
    ] },
    nl: { h: `5 · Gemeente-, kerk- en Yle-belasting`, li: [
      `Alle 308 gemeenten met hun lutherse en orthodoxe kerktarieven voor 2026, uit de beslissing van de belastingdienst van 18 november 2025. Gemeentetarieven op het vasteland gaan van <span class="num">4,70%</span> (Kauniainen) tot <span class="num">10,90%</span> (Pomarkku), gemiddeld 7,57%.`,
      `Yle-belasting <span class="num">2,5%</span> van het inkomen boven € 15.150, hoogstens € 160.`,
    ] },
    fr: { h: `5 · Impôts communal, d'Église et Yle`, li: [
      `Les 308 communes avec leurs taux d'Église luthérienne et orthodoxe pour 2026, d'après la décision de l'administration fiscale du 18 novembre 2025. Les taux communaux du continent vont de <span class="num">4,70%</span> (Kauniainen) à <span class="num">10,90%</span> (Pomarkku), 7,57% en moyenne.`,
      `Taxe Yle <span class="num">2,5%</span> du revenu au-delà de 15 150 €, au plus 160 €.`,
    ] },
  },
  'ref.aland': {
    en: { h: `6 · Åland`, li: [
      `Its own state tax rates: nothing up to €22 000, then 6.36%, 17.61%, 20.61% and <span class="num">24.86%</span> above €52 100. Municipal rates 17% to 19.7%.`,
      `Municipal basic tax-free amount <span class="num">€3 925</span>, minus 8.4 cents per euro above. Media fee of €128 instead of the Yle tax, from €14 000 of income. Other local deductions (travel to work, students, disability) are left out.`,
    ] },
    nl: { h: `6 · Åland`, li: [
      `Eigen tarieven voor de staatsbelasting: niets tot € 22.000, daarna 6,36%, 17,61%, 20,61% en <span class="num">24,86%</span> boven € 52.100. Gemeentetarieven 17% tot 19,7%.`,
      `Gemeentelijk belastingvrij basisbedrag <span class="num">€ 3.925</span>, min 8,4 cent per euro erboven. Mediaheffing van € 128 in plaats van de Yle-belasting, vanaf € 14.000 inkomen. Andere lokale aftrekken (woon-werkverkeer, studenten, handicap) zijn niet meegerekend.`,
    ] },
    fr: { h: `6 · Åland`, li: [
      `Ses propres taux d'impôt d'État : rien jusqu'à 22 000 €, puis 6,36%, 17,61%, 20,61% et <span class="num">24,86%</span> au-delà de 52 100 €. Taux communaux de 17% à 19,7%.`,
      `Montant de base communal non imposé <span class="num">3 925 €</span>, moins 8,4 centimes par euro au-delà. Redevance média de 128 € au lieu de la taxe Yle, dès 14 000 € de revenu. Les autres déductions locales (trajets, étudiants, handicap) ne sont pas prises en compte.`,
    ] },
  },
  'ref.freelance': {
    en: { h: `7 · Sole trader (toiminimi)`, li: [
      `YEL pension <span class="num">24.40%</span> (<span class="num">19.032%</span> in the first 48 months) of a YEL income between €9 423.09 and €214 000. Sick and parental pay <span class="num">1.11%</span> of that income from €17 255, <span class="num">0.23%</span> below.`,
      `5% of the profit is taken off before tax (yrittäjävähennys). The €750 for work costs is only for employees. No unemployment insurance.`,
    ] },
    nl: { h: `7 · Eenmanszaak (toiminimi)`, li: [
      `YEL-pensioen <span class="num">24,40%</span> (<span class="num">19,032%</span> in de eerste 48 maanden) van een YEL-inkomen tussen € 9.423,09 en € 214.000. Ziekte- en ouderschapsuitkering <span class="num">1,11%</span> van dat inkomen vanaf € 17.255, <span class="num">0,23%</span> daaronder.`,
      `5% van de winst gaat eraf vóór belasting (yrittäjävähennys). De € 750 voor werkkosten is alleen voor werknemers. Geen werkloosheidsverzekering.`,
    ] },
    fr: { h: `7 · Entreprise individuelle (toiminimi)`, li: [
      `Retraite YEL <span class="num">24,40%</span> (<span class="num">19,032%</span> les 48 premiers mois) d'un revenu YEL entre 9 423,09 € et 214 000 €. Indemnités maladie et parentales <span class="num">1,11%</span> de ce revenu dès 17 255 €, <span class="num">0,23%</span> en dessous.`,
      `5% du bénéfice est retiré avant l'impôt (yrittäjävähennys). Les 750 € de frais de travail sont réservés aux salariés. Pas d'assurance chômage.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · VAT on spending`, li: [
      `Standard rate <span class="num">25.5%</span>, applied to all your net pay as if you spent all of it. Use the slider to try other rates.`,
      `The VAT hidden in a price = price × r / (100 + r). At 25.5% that's 25.5 / 125.5 = <span class="num">20.32%</span> of what you pay.`,
    ] },
    nl: { h: `8 · Btw op uitgaven`, li: [
      `Normaal tarief <span class="num">25,5%</span>, toegepast op je hele nettoloon alsof je alles uitgeeft. Gebruik de schuifregelaar om andere tarieven te proberen.`,
      `De btw in een prijs = prijs × r / (100 + r). Bij 25,5% is dat 25,5 / 125,5 = <span class="num">20,32%</span> van wat je betaalt.`,
    ] },
    fr: { h: `8 · TVA sur les dépenses`, li: [
      `Taux normal <span class="num">25,5%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement. Utilisez le curseur pour essayer d'autres taux.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 25,5%, cela fait 25,5 / 125,5 = <span class="num">20,32%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Government and parliament`, li: [
      `Prime Minister <span class="num">€14 549.25</span>/month, minister <span class="num">€11 344.90</span>, after the 5% cut. Ministers who are MPs also get half the MP fee.`,
      `MP <span class="num">€7 637</span>/month (€7 944 after 4 years, €8 393 after 12), plus a tax-free allowance for costs of €987 to €1 809. Speaker €15 315.`,
    ] },
    nl: { h: `9 · Regering en parlement`, li: [
      `Premier <span class="num">€ 14.549,25</span>/maand, minister <span class="num">€ 11.344,90</span>, na de verlaging met 5%. Ministers die parlementslid zijn, krijgen ook de helft van de parlementsvergoeding.`,
      `Parlementslid <span class="num">€ 7.637</span>/maand (€ 7.944 na 4 jaar, € 8.393 na 12), plus een belastingvrije onkostenvergoeding van € 987 tot € 1.809. Voorzitter € 15.315.`,
    ] },
    fr: { h: `9 · Gouvernement et Parlement`, li: [
      `Premier ministre <span class="num">14 549,25 €</span>/mois, ministre <span class="num">11 344,90 €</span>, après la baisse de 5%. Les ministres députés touchent aussi la moitié de l'indemnité de député.`,
      `Député <span class="num">7 637 €</span>/mois (7 944 € après 4 ans, 8 393 € après 12), plus une indemnité de frais non imposée de 987 € à 1 809 €. Président de l'Eduskunta 15 315 €.`,
    ] },
  },
  'ref.ben': {
    en: { h: `10 · Benefits and daycare`, li: [
      `Housing allowance: <span class="num">70%</span> of (rent up to a limit − your own share). The own share is <span class="num">50%</span> of the household's gross pay above €667 + €94 per adult + €296 per child. Rent limit in the Helsinki region for 1 to 4 people: €563, €808, €1 019, €1 188 a month. Tenants only.`,
      `Welfare: living costs − take-home pay − other benefits. Per month €578.43 for one person, €665.19 for a single parent, €497.45 for each partner, €375.98, €347.06 and €318.14 for the 1st, 2nd and later children under 10, + rent up to the municipality's limit, water and electricity.`,
      `Daycare, from August 2026: <span class="num">10.7%</span> of gross household pay above €4 369 (2 people), €5 635 (3) or €6 399 (4), at most €335 a month. Below €32 nothing is charged.`,
    ] },
    nl: { h: `10 · Steun en opvang`, li: [
      `Huurtoeslag: <span class="num">70%</span> van (huur tot een grens − je eigen deel). Het eigen deel is <span class="num">50%</span> van het brutoloon van het gezin boven € 667 + € 94 per volwassene + € 296 per kind. Huurgrens in de regio Helsinki voor 1 tot 4 personen: € 563, € 808, € 1.019, € 1.188 per maand. Alleen voor huurders.`,
      `Bijstand: leefkosten − nettoloon − andere steun. Per maand € 578,43 voor één persoon, € 665,19 voor een alleenstaande ouder, € 497,45 per partner, € 375,98, € 347,06 en € 318,14 voor het 1e, 2e en elk volgend kind onder 10, + huur tot de grens van de gemeente, water en elektriciteit.`,
      `Opvang, vanaf augustus 2026: <span class="num">10,7%</span> van het brutoloon van het gezin boven € 4.369 (2 personen), € 5.635 (3) of € 6.399 (4), hoogstens € 335 per maand. Onder € 32 betaal je niets.`,
    ] },
    fr: { h: `10 · Aides et garderie`, li: [
      `Aide au logement : <span class="num">70%</span> de (loyer jusqu'à un plafond − votre part). Votre part est <span class="num">50%</span> du brut du foyer au-delà de 667 € + 94 € par adulte + 296 € par enfant. Plafond de loyer dans la région d'Helsinki pour 1 à 4 personnes : 563 €, 808 €, 1 019 €, 1 188 € par mois. Locataires seulement.`,
      `Aide sociale : frais de vie − revenu net − autres aides. Par mois 578,43 € pour une personne, 665,19 € pour un parent seul, 497,45 € par conjoint, 375,98 €, 347,06 € et 318,14 € pour le 1er, le 2e et chaque enfant suivant de moins de 10 ans, + loyer jusqu'au plafond de la commune, eau et électricité.`,
      `Garderie, dès août 2026 : <span class="num">10,7%</span> du brut du foyer au-delà de 4 369 € (2 personnes), 5 635 € (3) ou 6 399 € (4), au plus 335 € par mois. Sous 32 €, rien n'est facturé.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Deductions for travel to work, for paid help at home and for unemployment fund fees (union fees no longer count since 2026). The bigger tax discount for working at 65 and over. Perks like a company car. Child benefit (lapsilisä), which is the same whatever you earn. The jobseeker's benefit of someone who also works part-time, and the home care allowance for parents of a child under 3: both shrink with pay.`,
      `Finland has no minimum wage set by law: the lowest pay is set in sector agreements. Amounts are your final tax for the year, not what is taken monthly using your tax card.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Aftrekken voor woon-werkverkeer, voor betaalde hulp thuis en voor bijdragen aan een werkloosheidskas (vakbondsbijdragen tellen niet meer sinds 2026). De grotere belastingkorting voor werkenden vanaf 65. Voordelen zoals een auto van de zaak. Kinderbijslag (lapsilisä), die gelijk blijft wat je ook verdient. De werkloosheidsuitkering van wie ook deeltijds werkt, en de thuiszorgtoelage voor ouders van een kind jonger dan 3: beide dalen met het loon.`,
      `Finland heeft geen wettelijk minimumloon: het laagste loon staat in cao's. De bedragen zijn je definitieve belasting voor het jaar, niet wat er maandelijks wordt afgehouden volgens je belastingkaart.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les déductions pour les trajets domicile-travail, l'aide payée à domicile et les cotisations à une caisse de chômage (les cotisations syndicales ne comptent plus depuis 2026). La réduction plus grande pour les travailleurs de 65 ans et plus. Les avantages comme une voiture de société. Les allocations familiales (lapsilisä), identiques quel que soit le revenu. L'allocation chômage de ceux qui travaillent aussi à temps partiel, et l'allocation de garde à domicile pour un enfant de moins de 3 ans : les deux baissent avec le salaire.`,
      `La Finlande n'a pas de salaire minimum légal : le plus bas salaire est fixé par les conventions collectives. Les montants sont votre impôt définitif de l'année, pas ce qui est retenu chaque mois selon votre carte d'impôt.`,
    ] },
  },

  inheritLink: {
    en: `What you'd pay on what you inherit, by relationship →`,
    nl: `Wat je zou betalen op wat je erft, volgens verwantschap →`,
    fr: `Ce que vous paieriez sur un héritage, selon le lien de parenté →`,
  },
  disclaimer: {
    en: `This is only an estimate to help you get an idea. Your final tax decision from the tax office has the final word.`,
    nl: `Dit is alleen een schatting om je een idee te geven. Je definitieve aanslag van de belastingdienst is bepalend.`,
    fr: `Ceci n'est qu'une estimation pour vous donner une idée. Seule votre décision d'imposition définitive fait foi.`,
  },

  'src.scale': { en: `Veronmaksajat: state tax scale 2026`, nl: `Veronmaksajat: staatsschaal 2026`, fr: `Veronmaksajat : barème d'État 2026` },
  'src.veroperusteet': { en: `Vero: how taxable income is worked out, 2026`, nl: `Vero: berekening van het belastbaar inkomen 2026`, fr: `Vero : calcul du revenu imposable 2026` },
  'src.deductions': { en: `Veronmaksajat: deductions 2026`, nl: `Veronmaksajat: aftrekken 2026`, fr: `Veronmaksajat : déductions 2026` },
  'src.changes': { en: `Veronmaksajat: tax changes 2026`, nl: `Veronmaksajat: belastingwijzigingen 2026`, fr: `Veronmaksajat : changements fiscaux 2026` },
  'src.rates': { en: `Vero: municipal and parish rates 2026`, nl: `Vero: gemeente- en parochietarieven 2026`, fr: `Vero : taux communaux et paroissiaux 2026` },
  'src.kunnat': { en: `Statistics Finland: municipalities 2026`, nl: `Statistics Finland: gemeenten 2026`, fr: `Statistics Finland : communes 2026` },
  'src.aland': { en: `Vero: taxation on Åland`, nl: `Vero: belasting op Åland`, fr: `Vero : fiscalité à Åland` },
  'src.yle': { en: `Vero: Yle tax`, nl: `Vero: Yle-belasting`, fr: `Vero : taxe Yle` },
  'src.social': { en: `Elo: social insurance contributions 2026`, nl: `Elo: sociale bijdragen 2026`, fr: `Elo : cotisations sociales 2026` },
  'src.etk': { en: `ETK: statutory contributions 2026`, nl: `ETK: wettelijke bijdragen 2026`, fr: `ETK : cotisations obligatoires 2026` },
  'src.check': { en: `Veronmaksajat: employee tax rates 2026`, nl: `Veronmaksajat: belastingtarieven werknemers 2026`, fr: `Veronmaksajat : taux d'imposition des salariés 2026` },
  'src.wages': { en: `Statistics Finland: wage structure 2025`, nl: `Statistics Finland: loonstructuur 2025`, fr: `Statistics Finland : structure des salaires 2025` },
  'src.yel': { en: `Varma: YEL and contribution rates`, nl: `Varma: YEL en bijdragetarieven`, fr: `Varma : YEL et taux de cotisation` },
  'src.sava': { en: `Vero: insured person's sickness insurance contribution 2026`, nl: `Vero: ziekteverzekeringsbijdrage 2026`, fr: `Vero : cotisation d'assurance maladie 2026` },
  'src.entDed': { en: `Vero: deduction for entrepreneurs`, nl: `Vero: ondernemersaftrek`, fr: `Vero : déduction d'entrepreneur` },
  'src.vat': { en: `Vero: VAT rates`, nl: `Vero: btw-tarieven`, fr: `Vero : taux de TVA` },
  'src.at': { en: `Kela: housing allowance`, nl: `Kela: huurtoeslag`, fr: `Kela : aide au logement` },
  'src.tt': { en: `Kela: how welfare is worked out`, nl: `Kela: berekening van de bijstand`, fr: `Kela : calcul de l'aide sociale` },
  'src.ttBase': { en: `Kela: welfare amounts for living costs`, nl: `Kela: bijstandsbedragen voor leefkosten`, fr: `Kela : montants de l'aide sociale` },
  'src.ttRent': { en: `Decree 965/2025: rent limits for welfare`, nl: `Decreet 965/2025: huurgrenzen voor de bijstand`, fr: `Décret 965/2025 : plafonds de loyer de l'aide sociale` },
  'src.care': { en: `Ministry of Education: daycare fees`, nl: `Ministerie van Onderwijs: prijs van de opvang`, fr: `Ministère de l'Éducation : prix de la garderie` },
  'src.seeker': { en: `Kela: yleistuki for jobseekers`, nl: `Kela: yleistuki voor werkzoekenden`, fr: `Kela : yleistuki pour demandeurs d'emploi` },
  'src.govPay': { en: `Duunitori: what ministers and MPs earn`, nl: `Duunitori: wat ministers en parlementsleden verdienen`, fr: `Duunitori : ce que gagnent ministres et députés` },
  'src.govCut': { en: `the government's 5% cut`, nl: `de verlaging met 5% van de regering`, fr: `la baisse de 5% du gouvernement` },
  'src.mpPay': { en: `Verkkouutiset: MP fees`, nl: `Verkkouutiset: parlementsvergoedingen`, fr: `Verkkouutiset : indemnités des députés` },
  'src.ceoPay': { en: `Yle: pay of state-company heads`, nl: `Yle: loon van topmensen van staatsbedrijven`, fr: `Yle : revenus des dirigeants d'entreprises publiques` },

  // Known gaps
  'gap.benTenant': {
    en: `Benefits: we assume a tenant with no savings who applies for everything. Homeowners get no housing allowance since 2025. Savings above €10 000 (€20 000 for two adults) lower it, and from €50 000 nothing is paid. Welfare expects you to use your savings first.`,
    nl: `Steun: we gaan uit van een huurder zonder spaargeld die alles aanvraagt. Wie een eigen woning heeft, krijgt sinds 2025 geen huurtoeslag. Spaargeld boven € 10.000 (€ 20.000 voor twee volwassenen) verlaagt ze, en vanaf € 50.000 krijg je niets. Voor bijstand moet je eerst je spaargeld gebruiken.`,
    fr: `Aides : on suppose un locataire sans épargne qui demande tout. Les propriétaires n'ont plus d'aide au logement depuis 2025. Une épargne au-delà de 10 000 € (20 000 € pour deux adultes) la réduit, et dès 50 000 € rien n'est versé. Pour l'aide sociale, il faut d'abord utiliser son épargne.`,
  },
  'gap.benRent': {
    en: `Benefits: the rent is set at the welfare rent limit of your area. In Helsinki, Espoo, Vantaa and Kauniainen that is the exact limit. For the 24 larger towns, and for the rest of the country, it is the middle value of the group. Without a municipality, we use the larger towns. We add Kela's guide amounts for water and electricity. A lower rent means less welfare, and a zone that ends sooner.`,
    nl: `Steun: de huur staat op de huurgrens van de bijstand in je streek. In Helsinki, Espoo, Vantaa en Kauniainen is dat de exacte grens. Voor de 24 grotere steden, en voor de rest van het land, is het de middelste waarde van de groep. Zonder gemeente nemen we de grotere steden. We tellen Kela's richtbedragen voor water en elektriciteit erbij. Een lagere huur geeft minder bijstand, en een zone die vroeger stopt.`,
    fr: `Aides : le loyer est fixé au plafond de loyer de l'aide sociale dans votre zone. À Helsinki, Espoo, Vantaa et Kauniainen, c'est le plafond exact. Pour les 24 plus grandes villes, et pour le reste du pays, c'est la valeur médiane du groupe. Sans commune choisie, on prend les plus grandes villes. On ajoute les montants indicatifs de Kela pour l'eau et l'électricité. Un loyer plus bas donne moins d'aide sociale, et une zone plus courte.`,
  },
  'gap.benPartner': {
    en: `Couple with 1 income: unless you use the switch, your partner has no income and isn't a registered jobseeker. That makes the welfare zone longer. In practice Kela asks a partner who can work to register, and most then get about €800 a month before tax.`,
    nl: `Koppel met 1 inkomen: zonder de schakelaar heeft je partner geen inkomen en is die niet ingeschreven als werkzoekende. Dat maakt de bijstandszone langer. In de praktijk vraagt Kela een partner die kan werken om zich in te schrijven, en meestal krijgt die dan ongeveer € 800 bruto per maand.`,
    fr: `Couple avec 1 revenu : sauf si vous cochez l'option, votre conjoint n'a aucun revenu et n'est pas inscrit comme demandeur d'emploi. Cela allonge la zone d'aide sociale. En pratique, Kela demande à un conjoint capable de travailler de s'inscrire, et il touche alors le plus souvent environ 800 € brut par mois.`,
  },
  'gap.benKids': {
    en: `Benefits: children are taken as aged 3 to 9. Welfare adds about €42 a month for each child aged 10 to 17. For a single parent we count child support of €197.71 a month per child, the amount Kela pays when the other parent doesn't. More support means less welfare and a slightly higher daycare fee.`,
    nl: `Steun: we rekenen met kinderen van 3 tot 9 jaar. De bijstand geeft ongeveer € 42 per maand meer voor elk kind van 10 tot 17. Voor een alleenstaande ouder tellen we € 197,71 alimentatie per maand per kind, het bedrag dat Kela betaalt als de andere ouder niet betaalt. Meer alimentatie betekent minder bijstand en iets duurdere opvang.`,
    fr: `Aides : les enfants ont de 3 à 9 ans. L'aide sociale ajoute environ 42 € par mois pour chaque enfant de 10 à 17 ans. Pour un parent seul, on compte une pension alimentaire de 197,71 € par mois et par enfant, le montant que Kela verse quand l'autre parent ne paie pas. Une pension plus élevée donne moins d'aide sociale et une garderie un peu plus chère.`,
  },
  'gap.benYear': {
    en: `Benefits: welfare uses the amounts in force since 1 March 2026 for the whole year (slightly higher in January and February). Your pay is spread evenly, with the holiday bonus. In real life welfare is worked out month by month, and you only report a raise for the housing allowance once it reaches €400 a month, so the loss often comes later. Doctor's bills and home insurance, which welfare can also cover, are left out.`,
    nl: `Steun: de bijstand gebruikt de bedragen die sinds 1 maart 2026 gelden voor het hele jaar (in januari en februari iets hoger). Je loon is gelijk verdeeld, met het vakantiegeld. In het echt wordt bijstand maand per maand berekend, en voor de huurtoeslag meld je opslag pas vanaf € 400 per maand, dus komt het verlies vaak later. Doktersrekeningen en woningverzekering, die de bijstand ook kan betalen, ontbreken.`,
    fr: `Aides : l'aide sociale utilise pour toute l'année les montants en vigueur depuis le 1er mars 2026 (un peu plus élevés en janvier et février). Votre salaire est réparti également, prime de vacances comprise. En réalité, l'aide sociale se calcule mois par mois, et pour l'aide au logement on ne déclare une hausse qu'à partir de 400 € par mois : la perte arrive donc souvent plus tard. Les frais médicaux et l'assurance habitation, que l'aide sociale peut aussi couvrir, sont omis.`,
  },
  'gap.benAland': {
    en: `Åland: the housing allowance uses Åland's own formula. Welfare there is run by Åland itself. We couldn't confirm its amounts, so it isn't counted, and the lowest salaries look better off for a raise than they are.`,
    nl: `Åland: de huurtoeslag gebruikt de eigen formule van Åland. De bijstand wordt er door Åland zelf geregeld. We konden de bedragen niet bevestigen, dus is die niet meegeteld. Bij de laagste lonen lijkt opslag daardoor meer op te leveren dan in het echt.`,
    fr: `Åland : l'aide au logement suit la formule propre à Åland. L'aide sociale y est gérée par Åland. Nous n'avons pas pu confirmer ses montants, elle n'est donc pas comptée : aux plus bas salaires, une hausse paraît rapporter plus qu'en réalité.`,
  },
  'gap.careYear': {
    en: `Daycare: the amounts in force since 1 August 2026 are used for the whole year. Until July the highest fee was €311, and the fee started at an income about 7% lower. Only one child is in daycare. A second one would cost 40% of the first, so a raise would cost a bit more. Private daycare and shorter days are priced differently.`,
    nl: `Opvang: de bedragen die sinds 1 augustus 2026 gelden, zijn voor het hele jaar gebruikt. Tot juli was de hoogste prijs € 311, en begon de prijs bij een inkomen dat ongeveer 7% lager lag. Er gaat maar één kind naar de opvang. Een tweede kost 40% van het eerste, dus zou opslag iets meer kosten. Privéopvang en kortere dagen hebben andere prijzen.`,
    fr: `Garderie : les montants en vigueur depuis le 1er août 2026 sont utilisés pour toute l'année. Jusqu'en juillet, le prix maximal était de 311 €, et il commençait à un revenu environ 7% plus bas. Un seul enfant est à la garderie. Un deuxième coûterait 40% du premier, et une hausse coûterait donc un peu plus. La garde privée et les journées plus courtes ont d'autres prix.`,
  },
  'gap.next': {
    en: `From 2027: the tax discount for working rises to €3 660, the entrepreneur deduction to 5.5%, and the employee's unemployment contribution falls to 0.74%. Not used here. A pension income tied to real freelance income is planned for 2028.`,
    nl: `Vanaf 2027: de belastingkorting voor werkenden stijgt naar € 3.660, de ondernemersaftrek naar 5,5%, en de werkloosheidsbijdrage van de werknemer daalt naar 0,74%. Hier niet gebruikt. Een pensioeninkomen dat aan het echte inkomen van zelfstandigen vasthangt, is gepland voor 2028.`,
    fr: `Dès 2027 : la réduction pour les travailleurs passe à 3 660 €, la déduction d'entrepreneur à 5,5%, et la cotisation chômage du salarié baisse à 0,74%. Non utilisé ici. Un revenu de retraite lié au vrai revenu des indépendants est prévu pour 2028.`,
  },
  'gap.flYel': {
    en: `Freelancer: we set the YEL income equal to your turnover, from €9 423.09 to €214 000. In real life the pension company sets it from your work, often much lower, and you then pay less.`,
    nl: `Zelfstandige: we stellen het YEL-inkomen gelijk aan je omzet, van € 9.423,09 tot € 214.000. In het echt bepaalt de pensioenverzekeraar het op basis van je werk, vaak veel lager, en dan betaal je minder.`,
    fr: `Indépendant : on met le revenu YEL au niveau de votre chiffre d'affaires, de 9 423,09 € à 214 000 €. En réalité, la caisse de retraite le fixe selon votre travail, souvent bien plus bas, et vous payez alors moins.`,
  },
  'gap.flSimple': {
    en: `Freelancer: no expenses, and no business assets, so all profit is taxed as earned income (with assets, part is taxed as capital income at 30 or 34%). Voluntary accident insurance and an unemployment fund are left out. So are limited companies and invoicing services.`,
    nl: `Zelfstandige: geen kosten en geen bedrijfsvermogen, dus alle winst wordt belast als arbeidsinkomen (met vermogen wordt een deel belast als kapitaalinkomen, aan 30 of 34%). Een vrijwillige ongevallenverzekering en een werkloosheidskas zijn weggelaten. Ook vennootschappen en facturatiediensten ontbreken.`,
    fr: `Indépendant : pas de frais ni de patrimoine professionnel, donc tout le bénéfice est imposé comme revenu du travail (avec du patrimoine, une partie est imposée comme revenu du capital, à 30 ou 34%). L'assurance accidents facultative et la caisse de chômage sont omises. Les sociétés et le portage salarial aussi.`,
  },
  'gap.flCheck': {
    en: `Freelancer: each step follows the tax office's written guide, but we found no full worked example for 2026 to compare with. We assume the 5% deduction doesn't lower the base of the health charge. Below €17 255, Kela and pension companies show 0% for sick pay; we use the tax office's 0.23%.`,
    nl: `Zelfstandige: elke stap volgt de geschreven gids van de belastingdienst, maar we vonden geen volledig rekenvoorbeeld voor 2026 om mee te vergelijken. We nemen aan dat de aftrek van 5% de basis van de zorgbijdrage niet verlaagt. Onder € 17.255 tonen Kela en de pensioenverzekeraars 0% voor ziektegeld; wij gebruiken de 0,23% van de belastingdienst.`,
    fr: `Indépendant : chaque étape suit le guide écrit du fisc, mais nous n'avons pas trouvé d'exemple complet pour 2026 à comparer. On suppose que la déduction de 5% ne réduit pas la base de la cotisation santé. Sous 17 255 €, Kela et les caisses de retraite affichent 0% pour les indemnités maladie ; on utilise les 0,23% du fisc.`,
  },
  'gap.alandBase': {
    en: `Åland: for state tax we use the mainland basic tax-free amount (€4 265, minus 18 cents per euro). Only municipal tax uses Åland's own €3 925 (minus 8.4 cents). That is how we read the income tax law; the tax office (Vero) hasn't confirmed it.`,
    nl: `Åland: voor de staatsbelasting gebruiken we het belastingvrije basisbedrag van het vasteland (€ 4.265, min 18 cent per euro). Alleen de gemeentebelasting gebruikt het eigen bedrag van Åland, € 3.925 (min 8,4 cent). Zo lezen wij de inkomstenbelastingwet; de belastingdienst (Vero) heeft het niet bevestigd.`,
    fr: `Åland : pour l'impôt d'État, on utilise le montant de base non imposé du continent (4 265 €, moins 18 centimes par euro). Seul l'impôt communal utilise celui d'Åland, 3 925 € (moins 8,4 centimes). C'est notre lecture de la loi sur l'impôt sur le revenu ; le fisc (Vero) ne l'a pas confirmée.`,
  },
  'gap.erPension': {
    en: `The employer's 17.10% for pensions is the 2026 average TyEL rate (24.40%) minus the employee's 7.30%. The base rate before discounts is 24.85%. A given employer pays a bit more or less, depending on its size and its pension company.`,
    nl: `De 17,10% van de werkgever voor pensioen is het gemiddelde TyEL-tarief van 2026 (24,40%) min de 7,30% van de werknemer. Het basistarief vóór kortingen is 24,85%. Een werkgever betaalt wat meer of minder, naargelang zijn grootte en zijn pensioenverzekeraar.`,
    fr: `Les 17,10% de l'employeur pour la retraite sont le taux TyEL moyen 2026 (24,40%) moins les 7,30% du salarié. Le taux de base avant remises est de 24,85%. Un employeur donné paie un peu plus ou un peu moins, selon sa taille et sa caisse.`,
  },
  'gap.erInsurance': {
    en: `Insurance for work accidents and job-related illness (0.51%) and group life insurance (0.06%) are national averages. The real rate depends on how risky the job is and on the insurer.`,
    nl: `De verzekering tegen arbeidsongevallen en beroepsziekten (0,51%) en de groepslevensverzekering (0,06%) zijn landelijke gemiddelden. Het echte tarief hangt af van hoe riskant het werk is en van de verzekeraar.`,
    fr: `L'assurance accidents du travail et maladies professionnelles (0,51%) et l'assurance vie collective (0,06%) sont des moyennes nationales. Le vrai taux dépend du risque du poste et de l'assureur.`,
  },
  'gap.erUnemp': {
    en: `The employer pays 0.31% for unemployment insurance on the first €2 509 500 of total wages and 1.23% on the rest. The employer-size switch uses one rate for your whole salary, while a real employer pays a mix of the two.`,
    nl: `De werkgever betaalt 0,31% voor de werkloosheidsverzekering op de eerste € 2.509.500 aan totale lonen en 1,23% op de rest. De keuze van werkgeversgrootte gebruikt één tarief voor je hele loon, terwijl een echte werkgever een mengeling van beide betaalt.`,
    fr: `L'employeur paie 0,31% d'assurance chômage sur les premiers 2 509 500 € de masse salariale et 1,23% sur le reste. Le choix de taille d'employeur applique un seul taux à tout votre salaire, alors qu'un vrai employeur paie un mélange des deux.`,
  },
  'gap.church': {
    en: `Church tax uses the municipality's Lutheran rate, or 1.38% on average if no municipality is picked. Orthodox members pay a different rate, shown only in the municipality hint.`,
    nl: `De kerkbelasting gebruikt het lutherse tarief van de gemeente, of gemiddeld 1,38% als je geen gemeente kiest. Orthodoxe leden betalen een ander tarief, dat alleen in de uitleg bij de gemeente staat.`,
    fr: `L'impôt d'Église utilise le taux luthérien de la commune, ou 1,38% en moyenne si aucune commune n'est choisie. Les membres orthodoxes paient un autre taux, indiqué seulement dans l'aide de la commune.`,
  },
  'gap.holiday': {
    en: `12.5 months counts the holiday bonus (lomaraha) as half a month's pay. The real bonus depends on your sector agreement and the holiday days you earned.`,
    nl: `12,5 maanden telt het vakantiegeld (lomaraha) als een half maandloon. Het echte bedrag hangt af van je cao en de vakantiedagen die je opbouwde.`,
    fr: `12,5 mois compte la prime de vacances (lomaraha) comme un demi-mois de salaire. Le vrai montant dépend de votre convention collective et des jours de congé acquis.`,
  },
  'gap.onlyWage': {
    en: `We assume your salary is your only income. Income from savings, a pension or a second job would change the Yle tax, the basic tax-free amount and the tax discount for working.`,
    nl: `We nemen aan dat je loon je enige inkomen is. Inkomen uit spaargeld, een pensioen of een tweede job zou de Yle-belasting, het belastingvrije basisbedrag en de belastingkorting voor werkenden veranderen.`,
    fr: `On suppose que votre salaire est votre seul revenu. Des revenus d'épargne, une pension ou un second emploi changeraient la taxe Yle, le montant de base non imposé et la réduction pour les travailleurs.`,
  },
  'gap.check': {
    en: `For a single person with no children, at 7.57% municipal tax and 1.38% church tax, the net matches the Veronmaksajat 2026 table to the euro at every salary in it. Children, couples and Åland weren't checked against an official calculator.`,
    nl: `Voor een alleenstaande zonder kinderen, bij 7,57% gemeentebelasting en 1,38% kerkbelasting, klopt het netto tot op de euro met de tabel van Veronmaksajat 2026, bij elk loon dat erin staat. Kinderen, koppels en Åland zijn niet nagerekend met een officiële rekenmodule.`,
    fr: `Pour une personne seule sans enfant, à 7,57% d'impôt communal et 1,38% d'impôt d'Église, le net correspond à l'euro près au tableau Veronmaksajat 2026, à chaque salaire du tableau. Enfants, couples et Åland n'ont pas été vérifiés avec un simulateur officiel.`,
  },
  'gap.notIncl': {
    en: `Other deductions and benefits (travel to work, help at home, unemployment fund, perks, unemployment benefit for part-time workers, home care allowance) are left out: see "What's not included".`,
    nl: `Andere aftrekken en uitkeringen (woon-werkverkeer, hulp thuis, werkloosheidskas, voordelen in natura, werkloosheidsuitkering bij deeltijds werk, thuiszorgtoelage) zijn weggelaten: zie "Wat niet is meegerekend".`,
    fr: `Les autres déductions et prestations (trajets, aide à domicile, caisse de chômage, avantages en nature, chômage des travailleurs à temps partiel, allocation de garde à domicile) sont omises : voir « Ce qui n'est pas inclus ».`,
  },
  'gap.wages': {
    en: `Median (€3 739: half of full-time workers earn more, half less) and average (€4 201) monthly pay are total full-time earnings for 2025, without the holiday bonus. 2026 levels will be higher.`,
    nl: `Het mediaanloon (€ 3.739: de helft van de voltijders verdient meer, de helft minder) en het gemiddelde (€ 4.201) per maand zijn totale verdiensten van voltijders in 2025, zonder vakantiegeld. De niveaus van 2026 liggen hoger.`,
    fr: `Les salaires médian (3 739 € : la moitié des temps pleins gagne plus, l'autre moitié moins) et moyen (4 201 €) par mois sont les gains totaux des temps pleins en 2025, sans prime de vacances. Les niveaux de 2026 seront plus élevés.`,
  },
  'gap.govPay': {
    en: `Fees of ministers and MPs (minister €11 344.90, Prime Minister €14 549.25, MP €7 637 to €8 393, after the 5% cut where it applies) come from news and job sites (Duunitori, Yle, Verkkouutiset) at their October 2025 level, not from Parliament itself.`,
    nl: `De vergoedingen van ministers en parlementsleden (minister € 11.344,90, premier € 14.549,25, parlementslid € 7.637 tot € 8.393, na de verlaging met 5% waar die geldt) komen van nieuws- en vacaturesites (Duunitori, Yle, Verkkouutiset) op hun niveau van oktober 2025, niet van het parlement zelf.`,
    fr: `Les indemnités des ministres et députés (ministre 11 344,90 €, Premier ministre 14 549,25 €, député 7 637 € à 8 393 €, après la baisse de 5% le cas échéant) viennent de sites d'info et d'emploi (Duunitori, Yle, Verkkouutiset) au niveau d'octobre 2025, pas du Parlement lui-même.`,
  },
  'gap.ministerMp': {
    en: `We assume a minister has been an MP for less than 4 years (+ half of €7 637), and the Prime Minister for 12 years or more (+ half of €8 393). A minister who isn't an MP gets only the minister's fee.`,
    nl: `We nemen aan dat een minister minder dan 4 jaar parlementslid is (+ de helft van € 7.637), en de premier 12 jaar of meer (+ de helft van € 8.393). Een minister die geen parlementslid is, krijgt alleen de ministervergoeding.`,
    fr: `On suppose qu'un ministre est député depuis moins de 4 ans (+ la moitié de 7 637 €), et le Premier ministre depuis 12 ans ou plus (+ la moitié de 8 393 €). Un ministre qui n'est pas député ne touche que l'indemnité de ministre.`,
  },
  'gap.govSocial': {
    en: `We assume members of government and parliament pay 7.30% for their pension and 0.88% for sick and parental pay, and that the State pays 17.10% for pensions and 1.91% for sickness insurance, like a private employer. Their real pension scheme wasn't confirmed.`,
    nl: `We nemen aan dat regerings- en parlementsleden 7,30% voor hun pensioen en 0,88% voor ziekte- en ouderschapsuitkering betalen, en dat de staat 17,10% voor pensioen en 1,91% voor ziekteverzekering betaalt, zoals een privéwerkgever. Hun echte pensioenregeling is niet bevestigd.`,
    fr: `On suppose que les membres du gouvernement et du Parlement paient 7,30% pour leur retraite et 0,88% pour les indemnités maladie et parentales, et que l'État paie 17,10% de retraite et 1,91% d'assurance maladie, comme un employeur privé. Leur vrai régime de retraite n'a pas été confirmé.`,
  },
  'gap.mpAllow': {
    en: `MPs' tax-free allowance for costs is counted at its lowest level (€986.81 a month). It goes up to €1 809.15 depending on where they live. These amounts are less certain than the fee.`,
    nl: `De belastingvrije onkostenvergoeding van parlementsleden telt op het laagste niveau (€ 986,81 per maand). Ze gaat tot € 1.809,15 naargelang waar ze wonen. Die bedragen zijn minder zeker dan de vergoeding zelf.`,
    fr: `L'indemnité de frais non imposée des députés est comptée à son niveau le plus bas (986,81 € par mois). Elle monte jusqu'à 1 809,15 € selon leur lieu de vie. Ces montants sont moins sûrs que l'indemnité elle-même.`,
  },
  'gap.ceoPay': {
    en: `The heads of Posti, Finnair, VR, Veikkaus and Alko are shown at their 2024 taxed income from the public tax records, not their contract pay. Fortum is 2025 fixed pay plus bonus. Patria changed CEO in April 2026 and we found no pay for Panu Routila. We didn't find the Bank of Finland governor's pay either. Both are left out.`,
    nl: `De topmensen van Posti, Finnair, VR, Veikkaus en Alko staan op hun belast inkomen van 2024 uit de openbare belastinggegevens, niet op hun contractloon. Fortum is het vaste loon plus bonus van 2025. Patria kreeg in april 2026 een nieuwe CEO, Panu Routila, en we vonden dat loon niet. Ook het loon van de gouverneur van de Bank of Finland vonden we niet. Beide ontbreken.`,
    fr: `Les dirigeants de Posti, Finnair, VR, Veikkaus et Alko sont placés à leur revenu imposé 2024 tiré des données fiscales publiques, pas à leur salaire contractuel. Fortum : fixe 2025 plus bonus. Patria a changé de PDG en avril 2026 et nous n'avons pas trouvé la paie de Panu Routila. Celle du gouverneur de la Banque de Finlande non plus. Les deux manquent.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `Someone who can work must register as a jobseeker and then usually gets yleistuki first: about €800 a month before tax, with no time limit. The family amount includes child benefit, which counts as income. The rent shown is the Helsinki limit.`,
    nl: `Wie kan werken, moet zich inschrijven als werkzoekende en krijgt dan meestal eerst yleistuki: ongeveer € 800 per maand voor belasting, zonder tijdslimiet. In het gezinsbedrag zit de kinderbijslag, die als inkomen telt. De huur is de grens voor Helsinki.`,
    fr: `Une personne apte au travail doit s'inscrire comme demandeur d'emploi et reçoit alors d'abord le yleistuki : environ 800 € par mois avant impôt, sans limite de durée. Le montant familial comprend les allocations familiales, comptées comme revenu. Le loyer est le plafond d'Helsinki.`,
  },
  'social.unemployment': {
    en: `Only for members of an unemployment fund; others get about €800 a month. The percentage is for the median wage: a high wage gets less. It falls by 20% after about two months and by 25% after about eight. Taxable.`,
    nl: `Alleen voor leden van een werkloosheidskas; anderen krijgen ongeveer € 800 per maand. Het percentage geldt voor het mediaanloon: bij een hoog loon is het lager. Het daalt met 20% na ongeveer twee maanden en met 25% na ongeveer acht. Belastbaar.`,
    fr: `Réservé aux membres d'une caisse de chômage ; les autres reçoivent environ 800 € par mois. Le pourcentage vaut pour le salaire médian : il est plus bas pour un haut salaire. Baisse de 20 % après environ deux mois et de 25 % après environ huit. Imposable.`,
  },
  'social.child': {
    en: `It stops when the child turns 17. A child under 3 gets €26 more, a child of a single parent €73.30 more.`,
    nl: `Het stopt wanneer het kind 17 wordt. Een kind onder 3 krijgt € 26 extra, een kind van een alleenstaande ouder € 73,30.`,
    fr: `Le versement s'arrête aux 17 ans de l'enfant. 26 € de plus avant 3 ans, 73,30 € de plus pour un parent seul.`,
  },
  'social.leave': {
    en: `The shared leave is 320 days, Sundays not counted, 160 for each parent. Each can give away 63 of them, so about 16 weeks are reserved for each parent. The percentages are for the median wage.`,
    nl: `Het gedeelde verlof is 320 dagen, zondagen niet meegeteld, 160 per ouder. Elk kan er 63 weggeven, dus ongeveer 16 weken zijn voorbehouden aan elke ouder. De percentages gelden voor het mediaanloon.`,
    fr: `Le congé partagé dure 320 jours, dimanches exclus, soit 160 par parent. Chacun peut en céder 63, donc environ 16 semaines sont réservées à chaque parent. Les pourcentages valent pour le salaire médian.`,
  },
  'social.sick': {
    en: `By law the employer pays full wages for the first day and the nine working days after it (Saturday counts). Then the state pays about half of a median wage. Most collective agreements give full pay for longer.`,
    nl: `Volgens de wet betaalt de werkgever het volle loon op de eerste dag en de negen werkdagen erna (zaterdag telt mee). Daarna betaalt de staat ongeveer de helft van een mediaanloon. De meeste cao's geven langer vol loon.`,
    fr: `La loi oblige l'employeur à payer le plein salaire le premier jour et les neuf jours ouvrables suivants (samedi compris). Ensuite l'État verse environ la moitié d'un salaire médian. La plupart des conventions collectives prolongent le plein salaire.`,
  },
  'social.pension': {
    en: `The age is 65 for people born in 1962, who reach it in 2027; it depends on the year of birth. The floor (guarantee pension) needs three years of living in Finland.`,
    nl: `De leeftijd is 65 voor wie in 1962 geboren is en die in 2027 bereikt; hij hangt af van het geboortejaar. De bodem (garantiepensioen) vraagt drie jaar wonen in Finland.`,
    fr: `L'âge est de 65 ans pour les personnes nées en 1962, qui l'atteignent en 2027 ; il dépend de l'année de naissance. Le plancher (pension de garantie) demande trois ans de résidence en Finlande.`,
  },
  'social.health': {
    en: `All residents are covered. Public care has small fees, up to €815 a year; employers also offer occupational health care.`,
    nl: `Alle inwoners zijn gedekt. Openbare zorg kost kleine bedragen, tot € 815 per jaar; werkgevers bieden ook bedrijfsgezondheidszorg.`,
    fr: `Tous les résidents sont couverts. Les soins publics coûtent de petites sommes, jusqu'à 815 € par an ; les employeurs proposent aussi une médecine du travail.`,
  },
};
