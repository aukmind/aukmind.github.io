window.TAX_STRINGS = {
  title: { en: `Luxembourg Buying Power`, nl: `Luxemburgse koopkracht`, fr: `Pouvoir d'achat au Luxembourg` },
  eyebrow: { en: `Luxembourg · income year 2026 · resident private-sector employee`, nl: `Luxemburg · inkomstenjaar 2026 · ingezeten werknemer in de privésector`, fr: `Luxembourg · revenus 2026 · salarié résident du privé` },
  eyebrowMinister: { en: `Luxembourg · income year 2026 · member of government`, nl: `Luxemburg · inkomstenjaar 2026 · regeringslid`, fr: `Luxembourg · revenus 2026 · membre du gouvernement` },
  'f.eyebrow': {
    en: `Luxembourg · income year 2026 · freelancer`,
    nl: `Luxemburg · inkomstenjaar 2026 · zelfstandige`,
    fr: `Luxembourg · revenus 2026 · indépendant`,
  },
  lead: {
    en: `Every tax on a Luxembourg salary in 2026, from what your employer pays to what you can buy. For residents taxed in Luxembourg; cross-border workers follow other rules.`,
    nl: `Alle belastingen op een Luxemburgs loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen. Voor inwoners die in Luxemburg belast worden; grensarbeiders volgen andere regels.`,
    fr: `Tous les prélèvements sur un salaire luxembourgeois en 2026, de ce que paie votre employeur à ce que vous pouvez acheter. Pour les résidents imposés au Luxembourg ; les frontaliers suivent d'autres règles.`,
  },

  // Inputs panel
  'coupleHint': {
    en: `Married, or partners who chose to be taxed together: tax class 2. The tax is worked out on half of your joint income, then doubled.`,
    nl: `Gehuwd, of partners die kozen om samen belast te worden: belastingklasse 2. De belasting wordt berekend op de helft van jullie gezamenlijke inkomen en dan verdubbeld.`,
    fr: `Mariés, ou partenaires qui ont choisi d'être imposés ensemble : classe d'impôt 2. L'impôt est calculé sur la moitié de votre revenu commun, puis doublé.`,
  },
  classHint: { en: c => `You're taxed in ${c}. The class sets which tax scale you use. A single parent with children is in class 1a.`, nl: c => `Je wordt belast in ${c}. De klasse bepaalt welke belastingschaal je gebruikt. Een alleenstaande ouder met kinderen valt in klasse 1a.`, fr: c => `Vous êtes imposé en ${c}. La classe fixe le barème utilisé. Un parent seul avec des enfants est en classe 1a.` },
  'class.1': { en: `class 1`, nl: `klasse 1`, fr: `classe 1` },
  'class.1a': { en: `class 1a`, nl: `klasse 1a`, fr: `classe 1a` },
  'class.2': { en: `class 2`, nl: `klasse 2`, fr: `classe 2` },
  employerSize: { en: `Your employer's sick-leave rate (Mutualité)`, nl: `Ziekteverzuim bij je werkgever (Mutualité)`, fr: `Taux d'absences maladie de l'employeur (Mutualité)` },
  'size.m1': { en: `0.23%`, nl: `0,23%`, fr: `0,23%` },
  'size.m2': { en: `0.95%`, nl: `0,95%`, fr: `0,95%` },
  'size.m3': { en: `1.56%`, nl: `1,56%`, fr: `1,56%` },
  'size.m4': { en: `2.66%`, nl: `2,66%`, fr: `2,66%` },
  vatStandard: { en: `(Luxembourg standard rate is 17%)`, nl: `(het Luxemburgse normale tarief is 17%)`, fr: `(le taux normal luxembourgeois est de 17%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Government members follow their own rules: their pay is set in State "index points", it is taxed like a salary, and they get extra money for official expenses that is not taxed.`,
    nl: `Regeringsleden hebben eigen regels: hun loon wordt vastgelegd in "indexpunten" van de staat, het wordt belast als een loon, en ze krijgen extra geld voor representatiekosten zonder belasting.`,
    fr: `Les membres du gouvernement ont leurs propres règles : leur traitement est fixé en « points indiciaires » de l'État, il est imposé comme un salaire, et ils reçoivent en plus de l'argent pour leurs frais de représentation, sans impôt.`,
  },
  minSalaryHint: {
    en: `Yearly pay: number of points × value of one point × 12. By default, the amount set by law.`,
    nl: `Jaarloon: aantal punten × waarde van één punt × 12. Standaard het bedrag dat de wet vastlegt.`,
    fr: `Traitement annuel : nombre de points × valeur d'un point × 12. Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: `The Prime Minister gets 940 points a month and a minister 805, at €25.07 a point. On top, money for official expenses, with no tax: 400 points for the Prime Minister, 150 for a minister. The pay is taxed like a salary. Not confirmed: what exactly government members pay to social security. Here we treat them like employees, with the State paying the employer's part for health and pension.`,
    nl: `De premier krijgt 940 punten per maand en een minister 805, aan € 25,07 per punt. Daarbovenop geld voor representatiekosten, zonder belasting: 400 punten voor de premier, 150 voor een minister. Het loon wordt belast als een loon. Niet bevestigd: wat regeringsleden precies aan de sociale zekerheid betalen. Hier behandelen we hen als werknemers, waarbij de staat het werkgeversdeel voor ziekte en pensioen betaalt.`,
    fr: `Le Premier ministre reçoit 940 points par mois et un ministre 805, à 25,07 € le point. En plus, de l'argent pour les frais de représentation, sans impôt : 400 points pour le Premier ministre, 150 pour un ministre. Le traitement est imposé comme un salaire. Non confirmé : ce que les membres du gouvernement paient exactement à la sécurité sociale. Ici, nous les traitons comme des salariés, l'État payant la part employeur pour la maladie et la pension.`,
  },
  'bd.minGross': { en: `Traitement (index points)`, nl: `Wedde (indexpunten)`, fr: `Traitement (points indiciaires)` },
  'bd.minEr': { en: `State health and pension share`, nl: `Aandeel van de staat voor ziekte en pensioen`, fr: `Part de l'État maladie et pension` },
  'bd.allow': { en: `Representation allowance (tax-free)`, nl: `Representatievergoeding (belastingvrij)`, fr: `Indemnité de représentation (exonérée)` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: v => `Government members are paid in State "index points". One point is worth €${v} a month since June 2026, when pay last went up with prices.`,
    nl: v => `Regeringsleden worden betaald in "indexpunten" van de staat. Eén punt is € ${v} per maand waard sinds juni 2026, toen de lonen laatst met de prijzen stegen.`,
    fr: v => `Les membres du gouvernement sont payés en « points indiciaires » de l'État. Un point vaut ${v} € par mois depuis juin 2026, date de la dernière hausse des salaires liée aux prix.`,
  },
  'tip.allow': {
    en: `Monthly money for official expenses. It is not taxed and does not count for the pension. You only get it once: a Deputy Prime Minister who is also Foreign Minister doesn't get it twice.`,
    nl: `Maandelijks geld voor representatiekosten. Het wordt niet belast en telt niet mee voor het pensioen. Je krijgt het maar één keer: een vicepremier die ook minister van Buitenlandse Zaken is, krijgt het niet twee keer.`,
    fr: `De l'argent mensuel pour les frais de représentation. Il n'est pas imposé et ne compte pas pour la pension. On ne le touche qu'une fois : un vice-Premier ministre aussi ministre des Affaires étrangères ne le reçoit pas deux fois.`,
  },
  'tip.stateCost': {
    en: `Pay + what the State pays for health and pension + the money for official expenses. This is everything the post costs, and the tax rates on the page are compared to it.`,
    nl: `Loon + wat de staat voor ziekte en pensioen betaalt + het geld voor representatiekosten. Dit is alles wat de functie kost, en de belastingtarieven op de pagina worden ermee vergeleken.`,
    fr: `Traitement + ce que l'État paie pour la maladie et la pension + l'argent pour frais de représentation. C'est tout ce que coûte la fonction, et les taux de la page sont comparés à ce montant.`,
  },
  'tip.minEr': {
    en: `We count the employer's part for health (3.05%) and pension (8.5%), up to the ceiling. Nothing for work accidents or the sick-pay fund (Mutualité).`,
    nl: `We rekenen het werkgeversdeel voor ziekte (3,05%) en pensioen (8,5%), tot het plafond. Niets voor arbeidsongevallen of het fonds voor ziekteloon (Mutualité).`,
    fr: `Nous comptons la part employeur pour la maladie (3,05%) et la pension (8,5%), jusqu'au plafond. Rien pour les accidents du travail ni pour la Mutualité.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `Member of Parliament (député)`, nl: `Parlementslid (député)`, fr: `Député` },
  'pol.stat.pm': { en: `940 index points, plus 400 points for expenses with no tax`, nl: `940 indexpunten, plus 400 punten voor onkosten zonder belasting`, fr: `940 points indiciaires, plus 400 points pour frais sans impôt` },
  'pol.stat.minister': { en: `805 index points, plus 150 points for expenses with no tax`, nl: `805 indexpunten, plus 150 punten voor onkosten zonder belasting`, fr: `805 points indiciaires, plus 150 points pour frais sans impôt` },
  'pol.stat.mp': {
    en: `MP pay of 375 index points, half of it for expenses with no tax`,
    nl: `Loon van een parlementslid: 375 indexpunten, waarvan de helft voor onkosten zonder belasting`,
    fr: `Indemnité de député de 375 points indiciaires, dont la moitié pour frais sans impôt`,
  },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'polTitle.corp': { en: `Heads of state-owned companies, 2025 gross pay`, nl: `Topmensen van staatsbedrijven, brutoloon 2025`, fr: `Dirigeants d'entreprises publiques, rémunération brute 2025` },
  'pol.bcl': { en: `Director General, Banque centrale du Luxembourg`, nl: `Directeur-generaal, Banque centrale du Luxembourg`, fr: `Directeur général de la Banque centrale du Luxembourg` },
  'pol.bcee': {
    en: `CEO, Spuerkeess (State savings bank), since October 2026`,
    nl: `CEO, Spuerkeess (staatsspaarbank), sinds oktober 2026`,
    fr: `Directeur général de la Spuerkeess (BCEE), depuis octobre 2026`,
  },
  'polNote.pm': {
    en: `Taxed like a salary, with the same contributions as an employee. The money for expenses, with no tax, is added to the net. The head shows which employee salary would leave the same net pay, with your household; the dot shows what they really earn before tax.`,
    nl: `Belast als een loon, met dezelfde bijdragen als een werknemer. Het geld voor onkosten, zonder belasting, komt bij het netto. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren, met jouw gezin; het bolletje toont wat ze echt verdienen voor belastingen.`,
    fr: `Imposé comme un salaire, avec les mêmes cotisations qu'un salarié. L'argent pour frais, sans impôt, s'ajoute au net. La tête montre quel salaire d'un salarié donnerait le même net, avec votre foyer ; le point montre ce qu'ils gagnent vraiment avant impôts.`,
  },
  'polNote.minister': {
    en: `Taxed like a salary, with the same contributions as an employee. The money for expenses, with no tax, is added to the net. The head shows which employee salary would leave the same net pay, with your household; the dot shows what they really earn before tax.`,
    nl: `Belast als een loon, met dezelfde bijdragen als een werknemer. Het geld voor onkosten, zonder belasting, komt bij het netto. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren, met jouw gezin; het bolletje toont wat ze echt verdienen voor belastingen.`,
    fr: `Imposé comme un salaire, avec les mêmes cotisations qu'un salarié. L'argent pour frais, sans impôt, s'ajoute au net. La tête montre quel salaire d'un salarié donnerait le même net, avec votre foyer ; le point montre ce qu'ils gagnent vraiment avant impôts.`,
  },
  'polNote.mp': {
    en: `By law, half of an MP's pay counts as expenses: no income tax and no pension contributions on it. The other half is taxed like a salary. The head shows which employee salary would leave the same net pay, with your household; the dot shows what they really earn before tax.`,
    nl: `Volgens de wet telt de helft van het loon van een parlementslid als onkosten: daarop geen inkomstenbelasting en geen pensioenbijdragen. De andere helft wordt belast als een loon. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren, met jouw gezin; het bolletje toont wat ze echt verdienen voor belastingen.`,
    fr: `Selon la loi, la moitié de l'indemnité d'un député compte comme frais : ni impôt ni cotisation pension dessus. L'autre moitié est imposée comme un salaire. La tête montre quel salaire d'un salarié donnerait le même net, avec votre foyer ; le point montre ce qu'ils gagnent vraiment avant impôts.`,
  },
  'polTipNote.bcl': {
    en: `The BCL only publishes the total for its 3 directors together: €924 932 in 2025, expenses included. This is the average per person; the Director General probably earns more.`,
    nl: `De BCL publiceert alleen het totaal voor haar 3 directeuren samen: € 924.932 in 2025, onkosten inbegrepen. Dit is het gemiddelde per persoon; de directeur-generaal verdient waarschijnlijk meer.`,
    fr: `La BCL ne publie que le total pour ses 3 directeurs ensemble : 924 932 € en 2025, frais compris. C'est la moyenne par personne ; le directeur général gagne sans doute davantage.`,
  },
  'polTipNote.bcee': {
    en: `Spuerkeess only publishes the total for its 5 top managers together: €1 287 563 in 2025, under the previous CEO. This is the average per person; the CEO probably earns more.`,
    nl: `Spuerkeess publiceert alleen het totaal voor haar 5 topmanagers samen: € 1.287.563 in 2025, onder de vorige CEO. Dit is het gemiddelde per persoon; de CEO verdient waarschijnlijk meer.`,
    fr: `La Spuerkeess ne publie que le total pour ses 5 dirigeants ensemble : 1 287 563 € en 2025, sous la direction précédente. C'est la moyenne par personne ; le directeur général gagne sans doute davantage.`,
  },
  polNote: {
    en: links => `Point at a name to see details, click it to zoom in. Yearly pay before tax, placed on the chart as yearly ÷ months paid. Government members and MPs are placed where an employee would take home the same net pay; the others are placed at their pay before tax. State pay follows the value of the index point, see ${links}.`,
    nl: links => `Wijs een naam aan voor details, klik om in te zoomen. Jaarloon voor belastingen, op de grafiek geplaatst als jaarbedrag ÷ betaalde maanden. Regeringsleden en parlementsleden staan waar een werknemer hetzelfde netto zou overhouden; de anderen staan op hun loon voor belastingen. Het loon van de staat volgt de waarde van het indexpunt, zie ${links}.`,
    fr: links => `Pointez un nom pour voir les détails, cliquez pour zoomer. Rémunération annuelle brute, placée sur le graphique en montant annuel ÷ mois payés. Les membres du gouvernement et les députés sont placés là où un salarié toucherait le même net ; les autres à leur brut. Les rémunérations de l'État suivent la valeur du point indiciaire, voir ${links}.`,
  },
  'src.pol.pm': { en: `Le Quotidien: ministers' pay`, nl: `Le Quotidien: loon van de ministers`, fr: `Le Quotidien : salaires des ministres` },
  'src.pol.minister': { en: `Le Quotidien: ministers' pay`, nl: `Le Quotidien: loon van de ministers`, fr: `Le Quotidien : salaires des ministres` },
  'src.pol.mp': { en: `Chamber of Deputies: parliamentary allowance`, nl: `Kamer: parlementaire vergoeding`, fr: `Chambre des Députés : indemnité parlementaire` },
  'src.pol.bcl': { en: `BCL: annual report 2025`, nl: `BCL: jaarverslag 2025`, fr: `BCL : rapport annuel 2025` },
  'src.pol.bcee': { en: `Spuerkeess: annual report 2025`, nl: `Spuerkeess: jaarverslag 2025`, fr: `Spuerkeess : rapport annuel 2025` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },
  'zone.insured': {
    en: `Contributions start`,
    nl: `Bijdragen beginnen`,
    fr: `Début des cotisations`,
  },
  'zoneTitle.insured': {
    en: z => `Why do you lose money at ${z.from}?`,
    nl: z => `Waarom verlies je geld bij ${z.from}?`,
    fr: z => `Pourquoi perdez-vous de l'argent à ${z.from} ?`,
  },
  'zoneBody.insured': {
    en: (z, third, min, ssm) => `Up to ${third} a year, a third of the minimum wage, you can ask not to be insured and you pay no contributions. One euro more and you owe the minimum: ${min} a year, as if you earned the full minimum wage (${ssm} a year). Below it you have no health or pension cover from this work.`,
    nl: (z, third, min, ssm) => `Tot ${third} per jaar, een derde van het minimumloon, kun je vragen om niet verzekerd te zijn en betaal je geen bijdragen. Eén euro meer en je betaalt het minimum: ${min} per jaar, alsof je het volledige minimumloon verdiende (${ssm} per jaar). Eronder ben je via dit werk niet verzekerd voor ziekte of pensioen.`,
    fr: (z, third, min, ssm) => `Jusqu'à ${third} par an, un tiers du salaire minimum, vous pouvez demander à ne pas être assuré et vous ne payez pas de cotisations. Un euro de plus et vous devez le minimum : ${min} par an, comme si vous gagniez le salaire minimum complet (${ssm} par an). En dessous, ce travail ne vous couvre ni pour la maladie ni pour la pension.`,
  },
  'zone.floor': {
    en: `End of the minimum`,
    nl: `Einde van het minimum`,
    fr: `Fin du minimum`,
  },
  'zoneTitle.floor': {
    en: z => `Why does extra work cost more from ${z.from}?`,
    nl: z => `Waarom kost extra werk meer vanaf ${z.from}?`,
    fr: z => `Pourquoi le travail en plus coûte-t-il davantage à partir de ${z.from} ?`,
  },
  'zoneBody.floor': {
    en: (z, ssm, rate) => `Below ${ssm} a year (the minimum wage), your contributions stay the same whatever you invoice: you already pay the minimum. Above it, ${rate} of each extra euro goes to health, pension and accident insurance.`,
    nl: (z, ssm, rate) => `Onder ${ssm} per jaar (het minimumloon) blijven je bijdragen gelijk, wat je ook factureert: je betaalt al het minimum. Daarboven gaat ${rate} van elke extra euro naar ziekte-, pensioen- en ongevallenverzekering.`,
    fr: (z, ssm, rate) => `Sous ${ssm} par an (le salaire minimum), vos cotisations restent les mêmes quel que soit votre chiffre d'affaires : vous payez déjà le minimum. Au-delà, ${rate} de chaque euro en plus part en assurance maladie, pension et accident.`,
  },
  'zone.climb': {
    en: `Tax brackets climb`,
    nl: `Belastingschijven stijgen`,
    fr: `Montée des tranches`,
  },
  'zoneTitle.climb': {
    en: (z, c, a, b, flat) => flat ? `Why the step at ${z.from}?` : `Why does it climb so fast from ${z.from}?`,
    nl: (z, c, a, b, flat) => flat ? `Waarom de sprong bij ${z.from}?` : `Waarom stijgt het zo snel vanaf ${z.from}?`,
    fr: (z, c, a, b, flat) => flat ? `Pourquoi la marche à ${z.from} ?` : `Pourquoi ça monte si vite à partir de ${z.from} ?`,
  },
  'zoneBody.climb': {
    en: (z, c, a, b, flat, ab, mix) => `${ab ? `Up to ${z.from}, your income is covered by the ${ab} allowance for couples who both work and your other deductions. Then each euro is taxed on top of your partner's income. ` : `Income tax starts here: in ${c}, the first ${a} of taxable income is free. `}${flat ? `Your partner's income already fills the low brackets, so you start at the top rates.` : `The brackets are very narrow, so almost every raise lands in a higher one, up to 39% at ${b} of taxable income${ab ? ' for the couple' : ''}. After that the rate hardly moves: 40%, 41%, then 42%.`}${mix}`,
    nl: (z, c, a, b, flat, ab, mix) => `${ab ? `Tot ${z.from} dekken de aftrek van ${ab} voor koppels die allebei werken en je andere aftrekken je inkomen. Daarna wordt elke euro belast bovenop het inkomen van je partner. ` : `Hier begint de inkomstenbelasting: in ${c} is de eerste ${a} belastbaar inkomen vrij. `}${flat ? `Het inkomen van je partner vult de lage schijven al, dus je begint bij de hoogste tarieven.` : `De schijven zijn heel smal, dus bijna elke opslag valt in een hogere schijf, tot 39% bij ${b} belastbaar inkomen${ab ? ' voor het koppel' : ''}. Daarna beweegt het tarief nauwelijks: 40%, 41% en dan 42%.`}${mix}`,
    fr: (z, c, a, b, flat, ab, mix) => `${ab ? `Jusqu'à ${z.from}, l'abattement de ${ab} des couples où les deux travaillent et vos autres déductions couvrent votre revenu. Ensuite, chaque euro est taxé par-dessus le revenu de votre partenaire. ` : `L'impôt commence ici : en ${c}, les premiers ${a} de revenu imposable sont libres d'impôt. `}${flat ? `Le revenu de votre partenaire remplit déjà les tranches basses : vous commencez donc aux taux les plus hauts.` : `Les tranches sont très étroites : presque chaque hausse tombe dans une tranche plus haute, jusqu'à 39% à ${b} de revenu imposable${ab ? ' pour le couple' : ''}. Ensuite le taux ne bouge presque plus : 40%, 41%, puis 42%.`}${mix}`,
  },
  'zone.cissm': {
    en: `Low-pay credit fades`,
    nl: `Laagloonkrediet daalt`,
    fr: `Le CISSM diminue`,
  },
  'zoneTitle.cissm': {
    en: z => `Why the bump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de bult tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi la bosse entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.cissm': {
    en: (z, max, rate, mix) => `The minimum-wage credit (CISSM) is worth ${max} a month. In this range it shrinks to zero, so you lose ${rate} of each extra euro of gross pay, on top of the normal tax. Past ${z.to} it is gone and the rate drops back.${mix}`,
    nl: (z, max, rate, mix) => `Het minimumloonkrediet (CISSM) is ${max} per maand waard. In dit stuk daalt het tot nul, dus verlies je ${rate} van elke extra euro bruto, bovenop de gewone belasting. Voorbij ${z.to} is het weg en zakt het tarief weer.${mix}`,
    fr: (z, max, rate, mix) => `Le crédit salaire social minimum (CISSM) vaut ${max} par mois. Dans cette zone il descend à zéro : vous perdez ${rate} de chaque euro brut en plus, en plus de l'impôt normal. Après ${z.to}, il a disparu et le taux redescend.${mix}`,
  },
  'zone.cis': {
    en: `Work credits fade`,
    nl: `Werkkredieten dalen`,
    fr: `Les crédits diminuent`,
  },
  'zoneTitle.cis': {
    en: z => `What do you lose between ${z.from} and ${z.to}?`,
    nl: z => `Wat verlies je tussen ${z.from} en ${z.to}?`,
    fr: z => `Que perdez-vous entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.cis': {
    en: (z, max, lo, hi, rate, fl, mix) => `The ${fl ? 'self-employed credit (CII)' : 'employee credit (CIS)'} and the CO2 credit are worth ${max} a year together. They shrink from ${lo} to ${hi} of ${fl ? 'yearly profit' : 'yearly gross pay'}: ${rate} of each extra euro. At ${hi} nothing is left, so the rate dips a little.${mix}`,
    nl: (z, max, lo, hi, rate, fl, mix) => `Het ${fl ? 'zelfstandigenkrediet (CII)' : 'werknemerskrediet (CIS)'} en het CO2-krediet zijn samen ${max} per jaar waard. Ze dalen van ${lo} tot ${hi} ${fl ? 'jaarwinst' : 'bruto per jaar'}: ${rate} van elke extra euro. Bij ${hi} blijft er niets over en zakt het tarief een beetje.${mix}`,
    fr: (z, max, lo, hi, rate, fl, mix) => `Le ${fl ? 'crédit indépendant (CII)' : 'crédit salarié (CIS)'} et le crédit CO2 valent ensemble ${max} par an. Ils baissent de ${lo} à ${hi} de ${fl ? 'bénéfice annuel' : 'brut annuel'} : ${rate} de chaque euro en plus. À ${hi}, il n'en reste rien et le taux baisse un peu.${mix}`,
  },
  'zone.cim': {
    en: `Single-parent credit fades`,
    nl: `Krediet ouder daalt`,
    fr: `Le CIM diminue`,
  },
  'zoneTitle.cim': {
    en: z => `Why higher between ${z.from} and ${z.to}?`,
    nl: z => `Waarom hoger tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi plus haut entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.cim': {
    en: (z, max, min, lo, hi, rate, mix) => `The single-parent credit (CIM) drops from ${max} to ${min} a year while your taxable income goes from ${lo} to ${hi}. That costs ${rate} of each extra euro of taxable income, on top of the tax. Past that you keep the ${min}.${mix}`,
    nl: (z, max, min, lo, hi, rate, mix) => `Het krediet voor alleenstaande ouders (CIM) daalt van ${max} tot ${min} per jaar terwijl je belastbaar inkomen van ${lo} naar ${hi} gaat. Dat kost ${rate} van elke extra euro belastbaar inkomen, bovenop de belasting. Daarna behoud je die ${min}.${mix}`,
    fr: (z, max, min, lo, hi, rate, mix) => `Le crédit monoparental (CIM) passe de ${max} à ${min} par an quand votre revenu imposable va de ${lo} à ${hi}. Cela coûte ${rate} de chaque euro imposable en plus, en plus de l'impôt. Ensuite, vous gardez les ${min}.${mix}`,
  },
  'zone.ceiling': {
    en: `Contributions stop`,
    nl: `Bijdragen stoppen`,
    fr: `Fin des cotisations`,
  },
  'zoneTitle.ceiling': {
    en: z => `Why does it drop at ${z.from}?`,
    nl: z => `Waarom daalt het bij ${z.from}?`,
    fr: z => `Pourquoi ça baisse à ${z.from} ?`,
  },
  'zoneBody.ceiling': {
    en: (z, c, fl) => `Above ${c} a year (5 minimum wages), ${fl ? 'you pay' : 'you and your employer pay'} no more health, pension or accident contributions. Only the 1.4% for long-term care and income tax are left.`,
    nl: (z, c, fl) => `Boven ${c} per jaar (5 minimumlonen) ${fl ? 'betaal je' : 'betalen jij en je werkgever'} geen bijdragen meer voor ziekte, pensioen of ongevallen. Alleen de 1,4% voor zorg en de inkomstenbelasting blijven over.`,
    fr: (z, c, fl) => `Au-delà de ${c} par an (5 salaires minimum), ${fl ? 'vous ne payez' : 'vous et votre employeur ne payez'} plus de cotisations maladie, pension ou accident. Il ne reste que les 1,4% pour la dépendance et l'impôt.`,
  },
  'fl.pl': {
    en: `Independent professional`,
    nl: `Vrij beroep`,
    fr: `Profession libérale`,
  },
  'flHint.pl': {
    en: `Self-employed in your own name (consultant, IT, lawyer…), as your main job, no business expenses.`,
    nl: `Zelfstandige in eigen naam (consultant, IT, advocaat…), als hoofdberoep, zonder beroepskosten.`,
    fr: `Indépendant en nom propre (consultant, informatique, avocat…), à titre principal, sans frais professionnels.`,
  },
  'flTip.pl': {
    en: `You pay both shares of the contributions yourself: health, pension and accident. They come off your income before tax. Long-term care doesn't.`,
    nl: `Je betaalt beide delen van de bijdragen zelf: ziekte, pensioen en ongevallen. Ze gaan van je inkomen af voor de belasting. De zorgbijdrage niet.`,
    fr: `Vous payez vous-même les deux parts des cotisations : maladie, pension et accident. Elles sont déduites avant l'impôt. Pas la contribution dépendance.`,
  },
  'comp.sf': {
    en: `Contributions you pay yourself (health, pension, accident)`,
    nl: `Bijdragen die je zelf betaalt (ziekte, pensioen, ongevallen)`,
    fr: `Cotisations que vous payez vous-même (maladie, pension, accident)`,
  },
  'bd.taxableInd': {
    en: `Turnover − contributions`,
    nl: `Omzet − bijdragen`,
    fr: `Chiffre d'affaires − cotisations`,
  },
  'tip.sf': {
    en: (min, max, third) => `You pay what an employee and an employer would pay together. It is charged on your profit, on at least ${min} a year (the minimum wage) and at most ${max}. Up to ${third} a year you can ask to pay nothing. You pay no income tax on this money.`,
    nl: (min, max, third) => `Je betaalt wat een werknemer en een werkgever samen zouden betalen. Het wordt berekend op je winst, op minstens ${min} per jaar (het minimumloon) en hoogstens ${max}. Tot ${third} per jaar kun je vragen om niets te betalen. Op dit geld betaal je geen inkomstenbelasting.`,
    fr: (min, max, third) => `Vous payez ce qu'un salarié et un employeur paieraient ensemble. Le calcul se fait sur votre bénéfice, sur au moins ${min} par an (le salaire minimum) et au plus ${max}. Jusqu'à ${third} par an, vous pouvez demander à ne rien payer. Vous ne payez pas d'impôt sur cet argent.`,
  },
  'tip.sfBase': {
    en: `Income they are charged on`,
    nl: `Inkomen waarop ze berekend worden`,
    fr: `Revenu servant de base`,
  },
  'tip.depInd': {
    en: `1.4% of your whole profit, with no minimum and no upper limit. The free first part that employees get doesn't exist here. You still pay income tax on this money.`,
    nl: `1,4% van je hele winst, zonder minimum en zonder bovengrens. Het vrije eerste deel dat werknemers krijgen, bestaat hier niet. Op dit geld betaal je toch inkomstenbelasting.`,
    fr: `1,4% de tout votre bénéfice, sans minimum ni limite haute. La première part gratuite des salariés n'existe pas ici. Vous payez quand même l'impôt sur cet argent.`,
  },
  'tip.taxableInd': {
    en: calc => `What you invoice − health, pension and accident contributions${calc}. The flat €540 for work costs is only for employees.`,
    nl: calc => `Wat je factureert − bijdragen voor ziekte, pensioen en ongevallen${calc}. Het vaste bedrag van € 540 voor beroepskosten is alleen voor werknemers.`,
    fr: calc => `Ce que vous facturez − cotisations maladie, pension et accident${calc}. Le forfait de 540 € pour frais de travail est réservé aux salariés.`,
  },
  'tip.npiInd': {
    en: calc => `Turnover − contributions − the flat amount for insurance and interest${calc}. For a couple, it is added to your partner's. That flat amount only counts once if your partner is an employee.`,
    nl: calc => `Omzet − bijdragen − het vaste bedrag voor verzekeringen en interesten${calc}. Bij een koppel opgeteld met dat van je partner. Dat vaste bedrag telt maar één keer als je partner werknemer is.`,
    fr: calc => `Chiffre d'affaires − cotisations − le forfait assurances et intérêts${calc}. Pour un couple, il est ajouté à celui du partenaire. Ce forfait ne compte qu'une fois si votre partenaire est salarié.`,
  },
  'tip.credInd': {
    en: `Money you get even if you owe no tax. CII: up to €600 a year, shrinking to zero between €40 000 and €80 000 of profit. CO2 credit: €216, shrinking over the same range. Crisis credit (CIC): up to €190, for June to December 2026 only. CIM: up to €3 504 for a single parent. They are settled with your tax return. The minimum-wage credit is only for employees.`,
    nl: `Geld dat je krijgt, ook als je geen belasting verschuldigd bent. CII: tot € 600 per jaar, dat tot nul daalt tussen € 40.000 en € 80.000 winst. CO2-krediet: € 216, dat over hetzelfde traject daalt. Crisiskrediet (CIC): tot € 190, alleen voor juni tot december 2026. CIM: tot € 3.504 voor een alleenstaande ouder. Ze worden verrekend met je belastingaangifte. Het minimumloonkrediet is alleen voor werknemers.`,
    fr: `De l'argent versé même sans impôt à payer. CII : jusqu'à 600 € par an, qui descend à zéro entre 40 000 € et 80 000 € de bénéfice. Crédit CO2 : 216 €, qui baisse sur la même plage. Crédit conjoncture (CIC) : jusqu'à 190 €, seulement de juin à décembre 2026. CIM : jusqu'à 3 504 € pour un parent seul. Ils sont réglés avec votre déclaration d'impôt. Le crédit salaire minimum est réservé aux salariés.`,
  },
  'tip.netInd': {
    en: calc => `What you keep over the year${calc}. Turnover − contributions − long-term care − income tax and employment fund extra + tax credits, + benefits if you count them.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}. Omzet − bijdragen − zorgverzekering − inkomstenbelasting en extra voor het werkgelegenheidsfonds + belastingkredieten, + steun als je die meetelt.`,
    fr: calc => `Ce que vous gardez sur l'année${calc}. Chiffre d'affaires − cotisations − dépendance − impôt et contribution au fonds pour l'emploi + crédits d'impôt, + aides si vous les comptez.`,
  },
  'tip.cii': {
    en: `Self-employed credit (CII)`,
    nl: `Zelfstandigenkrediet (CII)`,
    fr: `Crédit d'impôt indépendant (CII)`,
  },
  'tip.cicRow': {
    en: `Crisis credit (CIC), June to December`,
    nl: `Crisiskrediet (CIC), juni tot december`,
    fr: `Crédit d'impôt conjoncture (CIC), juin à décembre`,
  },

  // Tax components
  'comp.er': { en: `Employer contributions`, nl: `Werkgeversbijdragen`, fr: `Cotisations patronales` },
  'comp.ee': { en: `Employee contributions (health, pension)`, nl: `Werknemersbijdragen (ziekte, pensioen)`, fr: `Cotisations salariales (maladie, pension)` },
  'comp.dep': { en: `Long-term care contribution`, nl: `Bijdrage zorgverzekering`, fr: `Contribution dépendance` },
  'comp.ir': { en: `Income tax`, nl: `Inkomstenbelasting`, fr: `Impôt sur le revenu` },
  'comp.fe': { en: `Employment fund surcharge`, nl: `Toeslag werkgelegenheidsfonds`, fr: `Contribution au fonds pour l'emploi` },
  'comp.cred': {
    en: `Tax credits`,
    nl: `Belastingkredieten`,
    fr: `Crédits d'impôt`,
  },
  'credReceived': {
    en: `+ Tax credits, paid to you`,
    nl: `+ Belastingkredieten, aan jou uitbetaald`,
    fr: `+ Crédits d'impôt, versés à vous`,
  },
  'credLost': {
    en: `Tax credits your income costs the household`,
    nl: `Belastingkredieten die je inkomen het gezin kost`,
    fr: `Crédits d'impôt que votre revenu fait perdre au foyer`,
  },
  'er.health': { en: `Health`, nl: `Ziekte`, fr: `Maladie` },
  'er.pension': { en: `Pension`, nl: `Pensioen`, fr: `Pension` },
  'er.accident': { en: `Work accidents`, nl: `Arbeidsongevallen`, fr: `Accident` },
  'er.stm': { en: `Occupational health service`, nl: `Arbeidsgeneeskunde`, fr: `Santé au travail` },
  'er.mutual': { en: `Mutualité (fund that pays sick staff)`, nl: `Mutualité (fonds dat zieke werknemers betaalt)`, fr: `Mutualité des employeurs (salaire des malades)` },
  'ee.health': { en: `Health 3.05% (2.80% on bonuses)`, nl: `Ziekte 3,05% (2,80% op premies)`, fr: `Maladie 3,05% (2,80% sur les gratifications)` },
  'ee.pension': { en: `Pension`, nl: `Pensioen`, fr: `Pension` },
  'bd.taxable': { en: `Gross − contributions`, nl: `Bruto − bijdragen`, fr: `Brut − cotisations` },
  'bd.fo': { en: `Flat amount for work costs`, nl: `Vast bedrag voor beroepskosten`, fr: `Forfait frais d'obtention (frais de travail)` },
  'bd.ds': { en: `Flat amount for insurance, interest…`, nl: `Vast bedrag voor verzekeringen, interesten…`, fr: `Forfait dépenses spéciales (assurances, intérêts…)` },
  'bd.abat': { en: `Couple allowance (both working)`, nl: `Aftrek voor werkende koppels`, fr: `Abattement extra-professionnel` },
  'bd.npi': { en: `Your taxable income`, nl: `Jouw belastbaar inkomen`, fr: `Votre revenu imposable` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the most common case in Luxembourg. Your paid holidays are already in the monthly salary.`,
    nl: `12 maandlonen, het vaakst voorkomende geval in Luxemburg. Je betaald verlof zit al in het maandloon.`,
    fr: `12 salaires mensuels, le cas le plus courant au Luxembourg. Vos congés payés sont déjà compris dans le salaire mensuel.`,
  },
  'tip.f13': {
    en: `12 months + a 13th month, common in banks and insurance. Health insurance takes 2.80% of it instead of 3.05%. If it is over €3 000, the month it is paid gets no minimum-wage credit.`,
    nl: `12 maanden + een dertiende maand, gebruikelijk bij banken en verzekeraars. De ziekteverzekering neemt er 2,80% van in plaats van 3,05%. Is ze meer dan € 3.000, dan krijg je in de maand van uitbetaling geen minimumloonkrediet.`,
    fr: `12 mois + un 13e mois, courant dans la banque et l'assurance. L'assurance maladie y prend 2,80% au lieu de 3,05%. S'il dépasse 3 000 €, le mois où il est versé ne donne pas droit au crédit salaire minimum (CISSM).`,
  },
  'tip.jointH': { en: `Joint taxation (class 2)`, nl: `Gezamenlijke belasting (klasse 2)`, fr: `Imposition collective (classe 2)` },
  'tip.joint': {
    en: ab => `Married couples, and partners who ask for it, are taxed together. The tax is worked out on half their total income, then doubled. That lowers the tax when one earns more than the other. If both work, ${ab} is taken off their income first. The work credits and social contributions stay personal. Here, your tax = the couple's tax − what the couple would pay if you earned nothing.`,
    nl: ab => `Gehuwden, en partners die erom vragen, worden samen belast. De belasting wordt berekend op de helft van hun totale inkomen en dan verdubbeld. Dat verlaagt de belasting als de ene meer verdient dan de andere. Werken ze allebei, dan gaat er eerst ${ab} van hun inkomen af. De werkkredieten en sociale bijdragen blijven per persoon. Hier is jouw belasting = de belasting van het koppel − wat het koppel zou betalen als jij niets verdiende.`,
    fr: ab => `Les époux, et les partenaires qui le demandent, sont imposés ensemble. L'impôt est calculé sur la moitié de leur revenu total, puis doublé. Cela réduit l'impôt quand l'un gagne plus que l'autre. Si les deux travaillent, ${ab} sont d'abord retirés de leur revenu. Les crédits liés au travail et les cotisations restent personnels. Ici, votre impôt = l'impôt du couple − ce que paierait le couple si vous ne gagniez rien.`,
  },
  'tip.size': {
    en: `Employers pay into a shared fund (Mutualité des employeurs) that pays the salary of staff who are off sick. Firms where people are often off sick pay more: there are four rates. Most firms pay one of the lower ones.`,
    nl: `Werkgevers betalen in een gemeenschappelijk fonds (Mutualité des employeurs) dat het loon van zieke werknemers betaalt. Bedrijven waar mensen vaak ziek zijn, betalen meer: er zijn vier tarieven. De meeste bedrijven betalen een van de lagere.`,
    fr: `Les employeurs cotisent à un fonds commun (Mutualité des employeurs) qui paie le salaire des salariés malades. Les entreprises où les absences maladie sont fréquentes paient plus : il y a quatre taux. La plupart des entreprises paient l'un des plus bas.`,
  },
  'tip.costShort': { en: `Gross salary + what your employer pays on top.`, nl: `Brutoloon + wat je werkgever erbovenop betaalt.`, fr: `Salaire brut + ce que votre employeur paie en plus.` },
  'tip.er': {
    en: c => `Your employer pays these on top of your gross salary. Pay above 5 times the minimum wage (${c} a year in 2026) is not charged.`,
    nl: c => `Je werkgever betaalt deze bovenop je brutoloon. Op loon boven 5 keer het minimumloon (${c} per jaar in 2026) wordt niets aangerekend.`,
    fr: c => `Votre employeur les paie en plus de votre salaire brut. Rien n'est pris sur le salaire au-delà de 5 salaires minimum (${c} par an en 2026).`,
  },
  'tip.erM': {
    en: `Work accident insurance: the 2026 base rate. Employers with fewer or more accidents than average pay a bit less or more. The 0.14% for workplace health checks applies to firms using the shared national service.`,
    nl: `Verzekering arbeidsongevallen: het basistarief van 2026. Werkgevers met minder of meer ongevallen dan gemiddeld betalen iets minder of meer. De 0,14% voor arbeidsgeneeskunde geldt voor bedrijven die de gemeenschappelijke nationale dienst gebruiken.`,
    fr: `Assurance accident : le taux de base 2026. Les employeurs avec moins ou plus d'accidents que la moyenne paient un peu moins ou plus (bonus-malus). Les 0,14% de santé au travail concernent les entreprises qui passent par le service national commun.`,
  },
  'tip.ee': {
    en: c => `Taken from your pay, on pay up to ${c} a year: health 3.05% (2.80% on a 13th month) and pension 8.5%, up from 8% since the January 2026 pension reform. You pay no income tax on what goes into these.`,
    nl: c => `Afgehouden van je loon, op loon tot ${c} per jaar: ziekte 3,05% (2,80% op een dertiende maand) en pensioen 8,5%, sinds de pensioenhervorming van januari 2026 verhoogd van 8%. Op wat hierin gaat betaal je geen inkomstenbelasting.`,
    fr: c => `Retirées de votre paie, sur le salaire jusqu'à ${c} par an : maladie 3,05% (2,80% sur un 13e mois) et pension 8,5%, contre 8% avant la réforme des pensions de janvier 2026. Vous ne payez pas d'impôt sur ce qui y part.`,
  },
  'tip.dep': {
    en: a => `1.4% of all your pay, with no upper limit, after the first quarter of the minimum wage each month (${a} on average in 2026). It pays for care when people can no longer look after themselves. You still pay income tax on this money.`,
    nl: a => `1,4% van je hele loon, zonder bovengrens, na het eerste kwart van het minimumloon per maand (gemiddeld ${a} in 2026). Het betaalt zorg voor wie niet meer voor zichzelf kan zorgen. Op dit geld betaal je toch inkomstenbelasting.`,
    fr: a => `1,4% de toute votre rémunération, sans limite haute, après le premier quart du salaire minimum chaque mois (${a} en moyenne en 2026). Elle finance l'aide aux personnes qui ne peuvent plus se débrouiller seules. Vous payez quand même l'impôt sur cet argent.`,
  },
  'tip.taxable': {
    en: calc => `Gross − health and pension contributions${calc}.`,
    nl: calc => `Bruto − bijdragen voor ziekte en pensioen${calc}.`,
    fr: calc => `Brut − cotisations maladie et pension${calc}.`,
  },
  'tip.fo': {
    en: v => `${v} for work costs is not taxed, on every salary. Travel to work is a separate deduction of €99 per km after the first 4 (straight line between towns), not counted here.`,
    nl: v => `${v} voor beroepskosten wordt niet belast, op elk loon. Woon-werkverkeer is een aparte aftrek van € 99 per km na de eerste 4 (in rechte lijn tussen gemeenten), hier niet meegerekend.`,
    fr: v => `${v} pour frais de travail ne sont pas imposés, sur tout salaire. Les trajets domicile-travail sont une déduction à part de 99 € par km au-delà des 4 premiers (en ligne droite entre communes), non comptée ici.`,
  },
  'tip.ds': {
    en: v => `${v} a year is not taxed, for insurance, loan interest and similar costs. You can declare more if you spent more.`,
    nl: v => `${v} per jaar wordt niet belast, voor verzekeringen, interesten op leningen en dergelijke. Je kunt meer aangeven als je meer uitgaf.`,
    fr: v => `${v} par an ne sont pas imposés, pour les assurances, les intérêts d'emprunt et dépenses similaires. Vous pouvez déclarer plus si vous avez dépensé plus.`,
  },
  'tip.abat': {
    en: v => `When both partners in a couple taxed together work, ${v} of their income is not taxed, but no more than the smaller of the two incomes.`,
    nl: v => `Werken beide partners van een koppel dat samen belast wordt, dan wordt ${v} van hun inkomen niet belast, maar niet meer dan het kleinste van de twee inkomens.`,
    fr: v => `Quand les deux membres d'un couple imposé ensemble travaillent, ${v} de leur revenu ne sont pas imposés, mais pas plus que le plus petit des deux revenus.`,
  },
  'tip.npi': {
    en: calc => `Gross − contributions − the two flat amounts${calc}. For a couple, it is added to your partner's.`,
    nl: calc => `Bruto − bijdragen − de twee vaste bedragen${calc}. Bij een koppel opgeteld met dat van je partner.`,
    fr: calc => `Brut − cotisations − les deux forfaits${calc}. Pour un couple, il est ajouté à celui du partenaire.`,
  },
  'tip.irShort': {
    en: `23 tax brackets from 0% to 42%: the higher part of your income is taxed at a higher rate. Class 1 uses them as they are. Class 2 (couples) taxes half the income, then doubles it. Class 1a (single parents) makes the low rates last longer.`,
    nl: `23 belastingschijven van 0% tot 42%: het hogere deel van je inkomen wordt zwaarder belast. Klasse 1 gebruikt ze zoals ze zijn. Klasse 2 (koppels) belast de helft van het inkomen en verdubbelt dat dan. Klasse 1a (alleenstaande ouders) laat de lage tarieven langer gelden.`,
    fr: `23 tranches de 0% à 42% : la partie haute du revenu est taxée à un taux plus élevé. La classe 1 les applique telles quelles. La classe 2 (couples) taxe la moitié du revenu puis double le résultat. La classe 1a (parents seuls) fait durer plus longtemps les taux bas.`,
  },
  'tip.irClass.1': { en: `Class 1: the brackets applied to your taxable income.`, nl: `Klasse 1: de schijven toegepast op je belastbaar inkomen.`, fr: `Classe 1 : le barème appliqué à votre revenu imposable.` },
  'tip.irClass.1a': {
    en: `Class 1a: before the brackets, your income is lowered by a quarter of what it lacks to reach €79 380. From €51 804, each extra euro is taxed at 39% to 42% at most.`,
    nl: `Klasse 1a: voor de schijven wordt je inkomen verlaagd met een kwart van wat het tekortkomt tot € 79.380. Vanaf € 51.804 wordt elke extra euro belast aan hoogstens 39% tot 42%.`,
    fr: `Classe 1a : avant le barème, votre revenu est réduit d'un quart de ce qui lui manque pour atteindre 79 380 €. À partir de 51 804 €, chaque euro en plus est taxé à 39% à 42% au plus.`,
  },
  'tip.irClass.2': { en: `Class 2: the tax on half the couple's income, doubled.`, nl: `Klasse 2: de belasting op de helft van het inkomen van het koppel, verdubbeld.`, fr: `Classe 2 : l'impôt sur la moitié du revenu du couple, doublé.` },
  'tip.irX': { en: `Household taxable income`, nl: `Belastbaar gezinsinkomen`, fr: `Revenu imposable du foyer` },
  'tip.irHousehold': { en: `Household tax`, nl: `Belasting van het gezin`, fr: `Impôt du foyer` },
  'tip.irWithout': { en: `Household tax if you earned nothing`, nl: `Belasting als jij niets verdiende`, fr: `Impôt du foyer sans vos revenus` },
  'tip.irYours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.fe': {
    en: `Income tax goes up by 7% to fund the employment fund (which pays unemployment benefits). Above €150 000 of taxable income (€300 000 in class 2), the tax on the part above goes up by 9%.`,
    nl: `De inkomstenbelasting gaat 7% omhoog voor het werkgelegenheidsfonds (dat werkloosheidsuitkeringen betaalt). Boven € 150.000 belastbaar inkomen (€ 300.000 in klasse 2) gaat de belasting op het deel daarboven 9% omhoog.`,
    fr: `L'impôt sur le revenu augmente de 7% pour le fonds pour l'emploi (qui paie le chômage). Au-delà de 150 000 € de revenu imposable (300 000 € en classe 2), l'impôt sur la partie au-dessus augmente de 9%.`,
  },
  'tip.cred': {
    en: `Money added to your pay, even if you owe no tax. CIS: up to €600 a year, shrinking to zero between €40 000 and €80 000 of gross pay. CO2 credit: €216, shrinking over the same range. CISSM: €81 a month up to a monthly gross of €3 000, shrinking to zero at €3 600, and less if you work part-time. Crisis credit (CIC): up to €27 a month, for June to December 2026 only. CIM: up to €3 504 for a single parent.`,
    nl: `Geld dat bij je loon komt, ook als je geen belasting verschuldigd bent. CIS: tot € 600 per jaar, dat tot nul daalt tussen € 40.000 en € 80.000 brutoloon. CO2-krediet: € 216, dat over hetzelfde traject daalt. CISSM: € 81 per maand tot een brutomaandloon van € 3.000, tot nul op € 3.600, en minder als je deeltijds werkt. Crisiskrediet (CIC): tot € 27 per maand, alleen voor juni tot december 2026. CIM: tot € 3.504 voor een alleenstaande ouder.`,
    fr: `De l'argent ajouté à votre paie, même sans impôt à payer. CIS : jusqu'à 600 € par an, qui descend à zéro entre 40 000 € et 80 000 € de brut. Crédit CO2 : 216 €, qui baisse sur la même plage. CISSM : 81 € par mois jusqu'à un brut mensuel de 3 000 €, nul à 3 600 €, et moins à temps partiel. Crédit conjoncture (CIC) : jusqu'à 27 € par mois, seulement de juin à décembre 2026. CIM : jusqu'à 3 504 € pour un parent seul.`,
  },
  'tip.cis': { en: `Employee credit (CIS)`, nl: `Werknemerskrediet (CIS)`, fr: `Crédit d'impôt salarié (CIS)` },
  'tip.co2': { en: `CO2 credit`, nl: `CO2-krediet`, fr: `Crédit d'impôt CO2` },
  'tip.cissmRow': { en: `Minimum-wage credit (CISSM)`, nl: `Minimumloonkrediet (CISSM)`, fr: `Crédit salaire social minimum (CISSM)` },
  'tip.cimRow': { en: `Single-parent credit (CIM)`, nl: `Krediet alleenstaande ouder (CIM)`, fr: `Crédit d'impôt monoparental (CIM)` },
  'tip.credM': {
    en: `The CO2 credit went up from €192 to €216 with the 2026 budget law. For the CIM, we assume you don't live with the other parent and the child gets no more than €2 712 a year in child support.`,
    nl: `Het CO2-krediet steeg van € 192 naar € 216 met de begrotingswet 2026. Voor de CIM gaan we ervan uit dat je niet samenwoont met de andere ouder en dat het kind niet meer dan € 2.712 per jaar onderhoudsgeld krijgt.`,
    fr: `Le crédit CO2 est passé de 192 € à 216 € avec la loi budgétaire 2026. Pour le CIM, nous supposons que vous ne vivez pas avec l'autre parent et que l'enfant ne reçoit pas plus de 2 712 € par an de pension alimentaire.`,
  },
  'tip.vatM': {
    en: `Some things have lower VAT: 14%, 8% or 3% (some wine, energy, food, books, medicines). Rent has none. We ignore that here, so the real VAT you pay is probably lower.`,
    nl: `Sommige dingen hebben minder btw: 14%, 8% of 3% (sommige wijnen, energie, voeding, boeken, geneesmiddelen). Op huur zit geen btw. Dat negeren we hier, dus de echte btw die je betaalt ligt waarschijnlijk lager.`,
    fr: `Certaines choses ont une TVA plus basse : 14%, 8% ou 3% (certains vins, énergie, alimentation, livres, médicaments). Le loyer n'en a pas. Nous l'ignorons ici, la TVA que vous payez vraiment est donc sans doute plus basse.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross − contributions − long-term care − income tax and employment fund extra + tax credits, + benefits if you count them.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto − bijdragen − zorgverzekering − inkomstenbelasting en extra voor het werkgelegenheidsfonds + belastingkredieten, + steun als je die meetelt.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut − cotisations − dépendance − impôt et contribution au fonds pour l'emploi + crédits d'impôt, + aides si vous les comptez.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026`,
    nl: `Gebruikte regels · inkomstenjaar 2026`,
    fr: `Règles utilisées · revenus 2026`,
  },
  'ref.ee': {
    en: { h: `1 · Employee contributions`, li: [
      `Taken from your pay: health <span class="num">3.05%</span> (2.80% on bonuses), pension <span class="num">8.5%</span>, on pay up to <span class="num">€164 590</span> a year (5 minimum wages).`,
      `Long-term care <span class="num">1.4%</span> on all pay, after the first quarter of the minimum wage each month.`,
    ] },
    nl: { h: `1 · Werknemersbijdragen`, li: [
      `Afgehouden van je loon: ziekte <span class="num">3,05%</span> (2,80% op premies), pensioen <span class="num">8,5%</span>, op loon tot <span class="num">€ 164.590</span> per jaar (5 minimumlonen).`,
      `Zorgverzekering <span class="num">1,4%</span> op het hele loon, na het eerste kwart van het minimumloon per maand.`,
    ] },
    fr: { h: `1 · Cotisations salariales`, li: [
      `Retirées de votre paie : maladie <span class="num">3,05%</span> (2,80% sur les primes), pension <span class="num">8,5%</span>, sur le salaire jusqu'à <span class="num">164 590 €</span> par an (5 salaires minimum).`,
      `Dépendance <span class="num">1,4%</span> sur tout le salaire, après le premier quart du salaire minimum chaque mois.`,
    ] },
  },
  'ref.er': {
    en: { h: `2 · Employer contributions`, li: [
      `Paid by your employer on top: health <span class="num">3.05%</span>, pension <span class="num">8.5%</span>, work accidents <span class="num">0.65%</span>, workplace health checks <span class="num">0.14%</span>, sick-pay fund (Mutualité) <span class="num">0.23%</span> to <span class="num">2.66%</span>, all on pay up to the same limit.`,
    ] },
    nl: { h: `2 · Werkgeversbijdragen`, li: [
      `Betaald door je werkgever bovenop: ziekte <span class="num">3,05%</span>, pensioen <span class="num">8,5%</span>, arbeidsongevallen <span class="num">0,65%</span>, arbeidsgeneeskunde <span class="num">0,14%</span>, fonds voor ziekteloon (Mutualité) <span class="num">0,23%</span> tot <span class="num">2,66%</span>, allemaal op loon tot dezelfde grens.`,
    ] },
    fr: { h: `2 · Cotisations patronales`, li: [
      `Payées par votre employeur en plus : maladie <span class="num">3,05%</span>, pension <span class="num">8,5%</span>, accidents du travail <span class="num">0,65%</span>, santé au travail <span class="num">0,14%</span>, Mutualité (salaire des malades) <span class="num">0,23%</span> à <span class="num">2,66%</span>, toutes sur le salaire jusqu'à la même limite.`,
    ] },
  },
  'ref.taxable': {
    en: br => ({ h: `3 · Income tax`, li: [
      `Gross − health and pension − <span class="num">€540</span> for work costs − <span class="num">€480</span> for insurance, interest and similar.`,
      `Brackets (unchanged since 2025). The higher part of your income is taxed at a higher rate:${br}`,
      `+7% on top for the employment fund, 9% on the tax above €150 000 of income (€300 000 in class 2).`,
    ] }),
    nl: br => ({ h: `3 · Inkomstenbelasting`, li: [
      `Bruto − ziekte en pensioen − <span class="num">€ 540</span> voor beroepskosten − <span class="num">€ 480</span> voor verzekeringen, interesten en dergelijke.`,
      `Schijven (ongewijzigd sinds 2025). Het hogere deel van je inkomen wordt zwaarder belast:${br}`,
      `+7% bovenop voor het werkgelegenheidsfonds, 9% op de belasting boven € 150.000 inkomen (€ 300.000 in klasse 2).`,
    ] }),
    fr: br => ({ h: `3 · Impôt sur le revenu`, li: [
      `Brut − maladie et pension − <span class="num">540 €</span> de frais de travail − <span class="num">480 €</span> pour assurances, intérêts et dépenses similaires.`,
      `Barème (inchangé depuis 2025). La partie haute du revenu est taxée à un taux plus élevé :${br}`,
      `+7% en plus pour le fonds pour l'emploi, 9% sur l'impôt au-delà de 150 000 € de revenu (300 000 € en classe 2).`,
    ] }),
  },
  'ref.classes': {
    en: { h: `4 · Tax classes`, li: [
      `Your class sets the tax scale. Class 1: single. Class 1a: single parent, widowed, or 64 and over. Class 2: married, or partners taxed together.`,
      `Class 2 pays the tax on half the income, doubled. Couples where both work take <span class="num">€4 500</span> off their income.`,
      `Couples: your tax = the couple's tax − the couple's tax without your income.`,
    ] },
    nl: { h: `4 · Belastingklassen`, li: [
      `Je klasse bepaalt de belastingschaal. Klasse 1: alleenstaand. Klasse 1a: alleenstaande ouder, weduw(e)naar of 64 en ouder. Klasse 2: gehuwd, of partners die samen belast worden.`,
      `Klasse 2 betaalt de belasting op de helft van het inkomen, verdubbeld. Koppels die allebei werken halen <span class="num">€ 4.500</span> van hun inkomen af.`,
      `Koppels: jouw belasting = belasting van het koppel − belasting van het koppel zonder jouw inkomen.`,
    ] },
    fr: { h: `4 · Classes d'impôt`, li: [
      `Votre classe fixe le barème. Classe 1 : personne seule. Classe 1a : parent seul, veuf ou 64 ans et plus. Classe 2 : mariés, ou partenaires imposés ensemble.`,
      `La classe 2 paie l'impôt sur la moitié du revenu, doublé. Les couples où les deux travaillent retirent <span class="num">4 500 €</span> de leur revenu.`,
      `Couple : votre impôt = impôt du couple − impôt du couple sans vos revenus.`,
    ] },
  },
  'ref.credits': {
    en: { h: `5 · Tax credits`, li: [
      `Money added to your pay. Employee credit (CIS) <span class="num">€600</span> and CO2 credit <span class="num">€216</span>, shrinking from €40 000 to €80 000 of gross pay.`,
      `Minimum-wage credit (CISSM) <span class="num">€81</span> a month up to a monthly gross of €3 000, down to zero at €3 600.`,
      `Crisis credit (CIC), June to December 2026 only: up to <span class="num">€22</span> a month on pay of €4 600 to €9 500, at most €27.13 on the highest pay.`,
      `Single-parent credit (CIM) <span class="num">€3 504</span>, down to €750 between €60 000 and €105 000 of taxable income.`,
    ] },
    nl: { h: `5 · Belastingkredieten`, li: [
      `Geld dat bij je loon komt. Werknemerskrediet (CIS) <span class="num">€ 600</span> en CO2-krediet <span class="num">€ 216</span>, dalend van € 40.000 tot € 80.000 brutoloon.`,
      `Minimumloonkrediet (CISSM) <span class="num">€ 81</span> per maand tot een brutomaandloon van € 3.000, tot nul op € 3.600.`,
      `Crisiskrediet (CIC), alleen juni tot december 2026: tot <span class="num">€ 22</span> per maand op een loon van € 4.600 tot € 9.500, hoogstens € 27,13 op de hoogste lonen.`,
      `Krediet voor alleenstaande ouders (CIM) <span class="num">€ 3.504</span>, tot € 750 tussen € 60.000 en € 105.000 belastbaar inkomen.`,
    ] },
    fr: { h: `5 · Crédits d'impôt`, li: [
      `De l'argent ajouté à votre paie. Crédit salarié (CIS) <span class="num">600 €</span> et crédit CO2 <span class="num">216 €</span>, qui baissent de 40 000 € à 80 000 € de brut.`,
      `Crédit salaire social minimum (CISSM) <span class="num">81 €</span> par mois jusqu'à un brut mensuel de 3 000 €, nul à 3 600 €.`,
      `Crédit conjoncture (CIC), seulement de juin à décembre 2026 : jusqu'à <span class="num">22 €</span> par mois pour un salaire de 4 600 € à 9 500 €, au plus 27,13 € pour les plus hauts salaires.`,
      `Crédit monoparental (CIM) <span class="num">3 504 €</span>, ramené à 750 € entre 60 000 € et 105 000 € de revenu imposable.`,
    ] },
  },
  'ref.freelance': {
    en: { h: `7 · Freelancers`, li: [
      `You pay both shares: health <span class="num">6.1%</span>, pension <span class="num">17%</span>, accident <span class="num">0.65%</span>, on your profit, between <span class="num">€32 918</span> (the minimum wage) and <span class="num">€164 590</span> a year. All of it comes off your taxable income.`,
      `Long-term care <span class="num">1.4%</span> of the whole profit. You still pay income tax on it.`,
      `Same tax classes and brackets as an employee, but no €540 for work costs and no minimum-wage credit.`,
    ] },
    nl: { h: `7 · Zelfstandigen`, li: [
      `Je betaalt beide delen: ziekte <span class="num">6,1%</span>, pensioen <span class="num">17%</span>, ongevallen <span class="num">0,65%</span>, op je winst, tussen <span class="num">€ 32.918</span> (het minimumloon) en <span class="num">€ 164.590</span> per jaar. Dat gaat allemaal van je belastbaar inkomen af.`,
      `Zorgverzekering <span class="num">1,4%</span> van de hele winst. Je betaalt er toch inkomstenbelasting op.`,
      `Dezelfde belastingklassen en schijven als een werknemer, maar geen € 540 voor beroepskosten en geen minimumloonkrediet.`,
    ] },
    fr: { h: `7 · Indépendants`, li: [
      `Vous payez les deux parts : maladie <span class="num">6,1%</span>, pension <span class="num">17%</span>, accident <span class="num">0,65%</span>, sur votre bénéfice, entre <span class="num">32 918 €</span> (le salaire minimum) et <span class="num">164 590 €</span> par an. Le tout est déduit du revenu imposable.`,
      `Dépendance <span class="num">1,4%</span> de tout le bénéfice. Vous payez quand même l'impôt dessus.`,
      `Mêmes classes et mêmes tranches qu'un salarié, mais sans les 540 € de frais de travail ni le crédit salaire minimum.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · VAT on spending`, li: [
      `VAT is the tax included in shop prices. Normal rate <span class="num">17%</span>. We act as if you spend all your net pay. Use the slider to try other rates.`,
      `The VAT hidden in a price = price × r / (100 + r). At 17% that's 17 / 117 = <span class="num">14.53%</span> of what you pay.`,
    ] },
    nl: { h: `8 · Btw op uitgaven`, li: [
      `Btw is de belasting die in winkelprijzen zit. Normaal tarief <span class="num">17%</span>. We doen alsof je je hele nettoloon uitgeeft. Gebruik de schuifregelaar om andere tarieven te proberen.`,
      `De btw die in een prijs zit = prijs × r / (100 + r). Bij 17% is dat 17 / 117 = <span class="num">14,53%</span> van wat je betaalt.`,
    ] },
    fr: { h: `8 · TVA sur les dépenses`, li: [
      `La TVA est l'impôt compris dans les prix en magasin. Taux normal <span class="num">17%</span>. Nous faisons comme si vous dépensiez tout votre salaire net. Utilisez le curseur pour essayer d'autres taux.`,
      `La TVA cachée dans un prix = prix × r / (100 + r). À 17%, cela fait 17 / 117 = <span class="num">14,53%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Government and parliament`, li: [
      `Prime Minister <span class="num">940</span> index points a month, minister <span class="num">805</span>, MP <span class="num">375</span>, at <span class="num">€25.07</span> a point.`,
      `Money for official expenses, with no tax: 400 points for the Prime Minister, 150 for a minister. Half of an MP's pay counts as expenses: no tax and no pension contributions on it.`,
    ] },
    nl: { h: `9 · Regering en parlement`, li: [
      `Premier <span class="num">940</span> indexpunten per maand, minister <span class="num">805</span>, parlementslid <span class="num">375</span>, aan <span class="num">€ 25,07</span> per punt.`,
      `Geld voor representatiekosten, zonder belasting: 400 punten voor de premier, 150 voor een minister. De helft van het loon van een parlementslid telt als onkosten: daarop geen belasting en geen pensioenbijdragen.`,
    ] },
    fr: { h: `9 · Gouvernement et Chambre`, li: [
      `Premier ministre <span class="num">940</span> points indiciaires par mois, ministre <span class="num">805</span>, député <span class="num">375</span>, à <span class="num">25,07 €</span> le point.`,
      `De l'argent pour les frais de représentation, sans impôt : 400 points pour le Premier ministre, 150 pour un ministre. La moitié de l'indemnité d'un député compte comme frais : ni impôt ni cotisation pension dessus.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Travel-to-work deduction, real work costs, child benefits (not linked to pay), meal vouchers, overtime, extra company pensions.`,
      `Childcare fees (chèque-service accueil): the hourly price goes up in steps with the household's pay, from 1.5 to 4.5 times the minimum wage. It is free for school children during term. Also left out: the yearly school subsidy for low-income pupils, which has its own income limits.`,
      `People who live abroad and work in Luxembourg: they are taxed under other rules. The figures are your final tax for the year, not the tax taken from your pay each month.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Aftrek voor woon-werkverkeer, echte beroepskosten, kinderbijslag (niet aan het loon gekoppeld), maaltijdcheques, overuren, aanvullende bedrijfspensioenen.`,
      `Kosten van kinderopvang (chèque-service accueil): de uurprijs stijgt in stappen met het loon van het gezin, van 1,5 tot 4,5 keer het minimumloon. Voor schoolkinderen is de opvang gratis tijdens het schooljaar. Ook niet meegerekend: de jaarlijkse schoolsubsidie voor leerlingen uit gezinnen met een laag inkomen, die eigen inkomensgrenzen heeft.`,
      `Mensen die in het buitenland wonen en in Luxemburg werken: zij worden volgens andere regels belast. De bedragen zijn je uiteindelijke belasting voor het jaar, niet de belasting die elke maand van je loon gaat.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Déduction des trajets domicile-travail, frais réels, allocations familiales (non liées au salaire), chèques-repas, heures supplémentaires, pensions complémentaires d'entreprise.`,
      `Frais de garde (chèque-service accueil) : le tarif horaire monte par paliers avec le salaire du foyer, de 1,5 à 4,5 fois le salaire minimum. La garde est gratuite pour les écoliers en période scolaire. Pas compté non plus : la subvention annuelle pour élèves de foyers à faible revenu, qui a ses propres limites.`,
      `Les frontaliers, qui vivent à l'étranger et travaillent au Luxembourg : ils sont imposés selon d'autres règles. Les montants sont votre impôt final de l'année, pas la retenue de chaque mois.`,
    ] },
  },

  inheritLink: {
    en: `What you'd pay on what you inherit, by relationship →`,
    nl: `Wat je zou betalen op wat je erft, volgens verwantschap →`,
    fr: `Ce que vous paieriez sur un héritage, selon le lien de parenté →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your actual tax assessment decides.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je echte aanslag is bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seul votre bulletin d'impôt fait foi.`,
  },

  'src.lir': { en: `Income tax law (LIR), text in force on 1 Jan 2026`, nl: `Wet op de inkomstenbelasting (LIR), tekst van 1 jan 2026`, fr: `L.I.R., texte coordonné au 1er janvier 2026` },
  'src.tarif': { en: `ACD: tax brackets`, nl: `ACD: belastingschijven`, fr: `ACD : tarif de base` },
  'src.formulas': { en: `ACD: tax formulas by class`, nl: `ACD: belastingformules per klasse`, fr: `ACD : barèmes et formules par classe` },
  'src.classes': { en: `ACD: tax classes`, nl: `ACD: belastingklassen`, fr: `ACD : classes d'impôt` },
  'src.fe': { en: `ACD: employment fund`, nl: `ACD: werkgelegenheidsfonds`, fr: `ACD : fonds pour l'emploi` },
  'src.cis': { en: `ACD: CIS and CO2 credit 2026`, nl: `ACD: CIS en CO2-krediet 2026`, fr: `ACD : CIS et CI-CO2 2026` },
  'src.cissm': { en: `ACD: CISSM`, nl: `ACD: CISSM`, fr: `ACD : CISSM` },
  'src.cii': {
    en: `ACD: CII and CO2 credit 2026`,
    nl: `ACD: CII en CO2-krediet 2026`,
    fr: `ACD : CII et CI-CO2 2026`,
  },
  'src.cic': {
    en: `Law on the crisis credit (file 8775)`,
    nl: `Wet op het crisiskrediet (dossier 8775)`,
    fr: `Loi sur le crédit d'impôt conjoncture (dossier 8775)`,
  },
  'src.ccss': {
    en: `CCSS: employee and employer rates 2026`,
    nl: `CCSS: tarieven werknemer en werkgever 2026`,
    fr: `CCSS : taux salariés et employeurs 2026`,
  },
  'src.ccssInd': {
    en: `CCSS: self-employed rates 2026`,
    nl: `CCSS: tarieven zelfstandigen 2026`,
    fr: `CCSS : taux des non-salariés 2026`,
  },
  'src.base': {
    en: `CCSS: self-employed contribution base`,
    nl: `CCSS: berekeningsbasis zelfstandigen`,
    fr: `CCSS : assiette des indépendants`,
  },
  'src.exempt': {
    en: `CCSS: exemption for low income`,
    nl: `CCSS: vrijstelling bij laag inkomen`,
    fr: `CCSS : dispense pour revenu insignifiant`,
  },
  'src.reduce': {
    en: `CCSS: reduced contributions`,
    nl: `CCSS: verminderde bijdragen`,
    fr: `CCSS : réduction des cotisations`,
  },
  'src.dedInd': {
    en: `Guichet.lu: deducting your contributions`,
    nl: `Guichet.lu: je bijdragen aftrekken`,
    fr: `Guichet.lu : déduire vos cotisations`,
  },
  'src.fte': {
    en: `Eurostat: average full-time salary`,
    nl: `Eurostat: gemiddeld voltijds loon`,
    fr: `Eurostat : salaire moyen à temps plein`,
  },
  'src.ds': { en: `ACD: special expenses`, nl: `ACD: bijzondere uitgaven`, fr: `ACD : dépenses spéciales` },
  'src.budget': { en: `Budget law 2026`, nl: `Begrotingswet 2026`, fr: `Loi budgétaire 2026` },
  'src.social': { en: `BDO: social parameters on 1 June 2026`, nl: `BDO: sociale parameters op 1 juni 2026`, fr: `BDO : paramètres sociaux au 1er juin 2026` },
  'src.statec': { en: `STATEC wages 2022 (Chronicle)`, nl: `STATEC-lonen 2022 (Chronicle)`, fr: `Salaires STATEC 2022 (Chronicle)` },
  'src.vat': { en: `Guichet.lu: VAT rates`, nl: `Guichet.lu: btw-tarieven`, fr: `Guichet.lu : taux de TVA` },
  'src.point': { en: `the civil service portal`, nl: `het portaal van het openbaar ambt`, fr: `le portail de la fonction publique` },
  'src.govPay': { en: `Le Quotidien: ministers' pay`, nl: `Le Quotidien: loon van de ministers`, fr: `Le Quotidien : salaires des ministres` },
  'src.mpPay': { en: `Chamber of Deputies: parliamentary allowance`, nl: `Kamer: parlementaire vergoeding`, fr: `Chambre des Députés : indemnité parlementaire` },
  'src.mpTax': {
    en: `Law of 12 April 2015: tax on MPs' pay`,
    nl: `Wet van 12 april 2015: belasting op het loon van parlementsleden`,
    fr: `Loi du 12 avril 2015 : imposition de l'indemnité parlementaire`,
  },
  'src.bcl': { en: `BCL: annual report 2025`, nl: `BCL: jaarverslag 2025`, fr: `BCL : rapport annuel 2025` },
  'src.bcee': { en: `Spuerkeess: annual report 2025`, nl: `Spuerkeess: jaarverslag 2025`, fr: `Spuerkeess : rapport annuel 2025` },
  'gap.govPoints': { en: `Government pay: 940 points for the Prime Minister and 805 for a minister, plus 400 and 150 points for expenses, from a December 2023 newspaper article (Le Quotidien). We assume they haven't changed.`, nl: `Loon van de regering: 940 punten voor de premier en 805 voor een minister, plus 400 en 150 punten voor onkosten, uit een krantenartikel van december 2023 (Le Quotidien). We gaan ervan uit dat ze niet veranderd zijn.`, fr: `Rémunération du gouvernement : 940 points pour le Premier ministre et 805 pour un ministre, plus 400 et 150 points pour frais, d'après un article de presse de décembre 2023 (Le Quotidien). Nous supposons qu'ils n'ont pas changé.` },
  'gap.mpPoints': {
    en: `MPs: 375 points, confirmed by a 2015 law and by press figures from 2021. We found no newer text. We assume no health or long-term care contributions on the half that counts as expenses.`,
    nl: `Parlementsleden: 375 punten, bevestigd door een wet van 2015 en perscijfers van 2021. We vonden geen nieuwere tekst. We gaan ervan uit dat er ook geen ziekte- en zorgbijdragen zijn op de helft die als onkosten telt.`,
    fr: `Députés : 375 points, confirmés par une loi de 2015 et des chiffres de presse de 2021. Nous n'avons pas trouvé de texte plus récent. Nous supposons aussi qu'il n'y a ni maladie ni dépendance sur la moitié comptée comme frais.`,
  },
  'gap.govSocial': { en: `Government members and MPs: we treat their social contributions like an employee's, with the State paying the employer's part for health and pension. Their real system is not confirmed.`, nl: `Regeringsleden en parlementsleden: we behandelen hun sociale bijdragen zoals die van een werknemer, waarbij de staat het werkgeversdeel voor ziekte en pensioen betaalt. Hun echte regeling is niet bevestigd.`, fr: `Membres du gouvernement et députés : nous traitons leurs cotisations sociales comme celles d'un salarié, l'État payant la part employeur pour la maladie et la pension. Leur vrai régime n'est pas confirmé.` },
  'gap.bank': { en: `BCL and Spuerkeess heads: the 2025 average pay of their top team (3 and 5 people), not the governor's or the CEO's own pay.`, nl: `Topmensen van de BCL en Spuerkeess: het gemiddelde loon van hun topteam in 2025 (3 en 5 personen), niet het eigen loon van de gouverneur of de CEO.`, fr: `Dirigeants de la BCL et de la Spuerkeess : la rémunération moyenne 2025 de leur équipe de direction (3 et 5 personnes), pas celle du gouverneur ou de la directrice générale elle-même.` },
  'gap.mutual': { en: `Sick-pay fund (Mutualité des employeurs): the lowest rate (0.23%) by default. Your employer's rate depends on how often staff are off sick and can go up to 2.66%.`, nl: `Fonds voor ziekteloon (Mutualité des employeurs): standaard het laagste tarief (0,23%). Het tarief van je werkgever hangt af van hoe vaak werknemers ziek zijn en kan tot 2,66% gaan.`, fr: `Mutualité des employeurs : le taux le plus bas (0,23%) par défaut. Le taux de votre employeur dépend de la fréquence des absences maladie et peut aller jusqu'à 2,66%.` },
  'gap.accident': { en: `Work accident insurance: 0.65%, before the adjustment for each employer's accident record. The 0.14% for workplace health checks assumes the employer uses the national service (STM).`, nl: `Verzekering arbeidsongevallen: 0,65%, voor de aanpassing volgens het aantal ongevallen bij elke werkgever. De 0,14% voor arbeidsgeneeskunde gaat ervan uit dat de werkgever de nationale dienst (STM) gebruikt.`, fr: `Assurance accident : 0,65%, avant l'ajustement selon les accidents de chaque employeur (bonus-malus). Les 0,14% de santé au travail supposent un employeur qui passe par le service national (STM).` },
  'gap.class1a': { en: `Tax class: chosen only from your household and children. Widowed people and those aged 64 or more, who also get class 1a, are not covered.`, nl: `Belastingklasse: alleen gekozen op basis van je gezin en kinderen. Weduwen, weduwnaars en 64-plussers, die ook klasse 1a krijgen, zitten er niet in.`, fr: `Classe d'impôt : choisie seulement d'après le ménage et les enfants. Les veufs et les personnes de 64 ans ou plus, aussi en classe 1a, ne sont pas couverts.` },
  'gap.wages': {
    en: `Typical pay: the middle wage is from STATEC for 2022, bonuses included (€4 844 a month), and is not adjusted for price increases since. The average (€7 134) is from Eurostat for 2025 and uses another method, so the two don't compare exactly.`,
    nl: `Gangbare lonen: het middelste loon komt van STATEC voor 2022, premies inbegrepen (€ 4.844 per maand), en is niet aangepast aan de prijsstijgingen sindsdien. Het gemiddelde (€ 7.134) komt van Eurostat voor 2025 en gebruikt een andere methode, dus de twee zijn niet precies vergelijkbaar.`,
    fr: `Salaires courants : le salaire médian vient du STATEC pour 2022, primes comprises (4 844 € par mois), sans ajustement aux prix depuis. La moyenne (7 134 €) vient d'Eurostat pour 2025 avec une autre méthode : les deux ne se comparent pas exactement.`,
  },
  'gap.notIncl': { en: `Travel-to-work deduction, childcare fees that rise with pay and people living abroad are left out: see What's not included below.`, nl: `Aftrek voor woon-werkverkeer, kosten van kinderopvang die met het loon stijgen en mensen die in het buitenland wonen zijn niet meegerekend: zie Wat niet is meegerekend hieronder.`, fr: `Déduction des trajets, frais de garde qui montent avec le salaire et frontaliers ne sont pas inclus : voir Ce qui n'est pas inclus plus bas.` },
  'gap.next': {
    en: `From 1 January 2027 (voted): tax brackets go up by 2.5% (no tax up to €13 565 in class 1), the CO2 credit to €240, the minimum wage to €2 876.60, and the minimum-wage credit to €179 a month, then €200 from July. The crisis credit ends. One new allowance (complément vie chère) replaces the cost-of-living and energy allowances. It fades slowly up to 1.4 times the pay limit, instead of vanishing over a few hundred euros.`,
    nl: `Vanaf 1 januari 2027 (gestemd): de belastingschijven stijgen met 2,5% (geen belasting tot € 13.565 in klasse 1), het CO2-krediet naar € 240, het minimumloon naar € 2.876,60 en het minimumloonkrediet naar € 179 per maand, dan € 200 vanaf juli. Het crisiskrediet stopt. Eén nieuwe toelage (complément vie chère) vervangt de toelage voor levensduurte en de energiepremie. Ze daalt langzaam tot 1,4 keer de loongrens, in plaats van over een paar honderd euro te verdwijnen.`,
    fr: `Dès le 1er janvier 2027 (voté) : les tranches d'impôt montent de 2,5% (pas d'impôt jusqu'à 13 565 € en classe 1), le crédit CO2 passe à 240 €, le salaire minimum à 2 876,60 € et le crédit salaire minimum à 179 € par mois, puis 200 € en juillet. Le crédit conjoncture s'arrête. Un nouveau complément vie chère remplace l'allocation de vie chère et la prime énergie. Il baisse lentement jusqu'à 1,4 fois la limite de salaire, au lieu de disparaître en quelques centaines d'euros.`,
  },
  'gap.reform': {
    en: `From 2028 (voted on 28 October 2026): one single tax class replaces classes 1, 1a and 2, and each partner is taxed alone. Couples taxed together before then can keep class 2 for 25 years.`,
    nl: `Vanaf 2028 (gestemd op 28 oktober 2026): één belastingklasse vervangt de klassen 1, 1a en 2, en elke partner wordt apart belast. Koppels die voordien samen belast werden, kunnen klasse 2 nog 25 jaar houden.`,
    fr: `Dès 2028 (voté le 28 octobre 2026) : une classe unique remplace les classes 1, 1a et 2, et chaque partenaire est imposé seul. Les couples imposés ensemble avant cette date peuvent garder la classe 2 pendant 25 ans.`,
  },
  'gap.yearAvg': {
    en: `Pay went up 2.5% with prices on 1 June 2026. We use the same monthly pay all year, but average the minimum wage and contribution limits over the year. The tax office also rounds taxable income down to the nearest €50: our net is up to €2 a month too low.`,
    nl: `De lonen stegen op 1 juni 2026 met 2,5% door de prijzen. We rekenen het hele jaar met hetzelfde maandloon, maar nemen voor het minimumloon en de bijdragegrenzen het jaargemiddelde. De belastingdienst rondt het belastbaar inkomen ook af naar beneden op € 50: ons netto ligt tot € 2 per maand te laag.`,
    fr: `Les salaires ont monté de 2,5% avec les prix le 1er juin 2026. Nous prenons le même salaire mensuel toute l'année, mais la moyenne annuelle du salaire minimum et des plafonds. Le fisc arrondit aussi le revenu imposable aux 50 € inférieurs : notre net est trop bas de 2 € par mois au plus.`,
  },
  'gap.cic': {
    en: `Crisis credit (CIC): 7 months, June to December 2026, on the same pay each month. Pay under the full-time minimum wage is treated as part-time at the minimum wage.`,
    nl: `Crisiskrediet (CIC): 7 maanden, juni tot december 2026, op elke maand hetzelfde loon. Een loon onder het voltijdse minimumloon behandelen we als deeltijds werk aan het minimumloon.`,
    fr: `Crédit conjoncture (CIC) : 7 mois, de juin à décembre 2026, sur le même salaire chaque mois. Un salaire sous le minimum à temps plein est traité comme un temps partiel payé au salaire minimum.`,
  },
  'gap.flLow': {
    en: `Freelancers under the minimum wage: we count the full minimum. You can ask to pay pension contributions on your real income instead, on at least a third of the minimum wage. Under that third, we assume you asked not to be insured.`,
    nl: `Zelfstandigen onder het minimumloon: we rekenen het volledige minimum. Je kunt vragen om pensioenbijdragen te betalen op je echte inkomen, op minstens een derde van het minimumloon. Onder dat derde gaan we ervan uit dat je vroeg om niet verzekerd te zijn.`,
    fr: `Indépendants sous le salaire minimum : nous comptons le minimum complet. Vous pouvez demander à payer la pension sur votre revenu réel, sur au moins un tiers du salaire minimum. Sous ce tiers, nous supposons que vous avez demandé la dispense.`,
  },
  'gap.flIcc': {
    en: `Freelancers: we assume independent professional work. A trade or craft business can also owe the municipal business tax (impôt commercial communal). Accident insurance is at the 0.65% base rate. The voluntary sick-pay fund (Mutualité) is left out.`,
    nl: `Zelfstandigen: we gaan uit van een vrij beroep. Een handels- of ambachtszaak kan ook gemeentelijke bedrijfsbelasting (impôt commercial communal) verschuldigd zijn. De ongevallenverzekering staat op het basistarief van 0,65%. Het vrijwillige fonds voor ziekteloon (Mutualité) zit er niet in.`,
    fr: `Indépendants : nous supposons une profession libérale. Un commerce ou un artisan peut aussi devoir l'impôt commercial communal. L'assurance accident est au taux de base de 0,65%. L'adhésion volontaire à la Mutualité n'est pas comptée.`,
  },
  'gap.flVat': {
    en: `Freelancers: turnover is without VAT. The special VAT scheme for small businesses is not covered.`,
    nl: `Zelfstandigen: de omzet is zonder btw. De bijzondere btw-regeling voor kleine ondernemingen zit er niet in.`,
    fr: `Indépendants : le chiffre d'affaires est hors TVA. Le régime de franchise de TVA des petites entreprises n'est pas couvert.`,
  },
  'gap.flPlan': {
    en: `Announced on 1 December 2026, not voted: an optional flat deduction of 25% of turnover (at most €12 500) for freelancers with up to €100 000 of turnover.`,
    nl: `Aangekondigd op 1 december 2026, niet gestemd: een vrijwillige vaste aftrek van 25% van de omzet (hoogstens € 12.500) voor zelfstandigen met een omzet tot € 100.000.`,
    fr: `Annoncé le 1er décembre 2026, pas voté : une déduction forfaitaire au choix de 25% du chiffre d'affaires (12 500 € au plus) pour les indépendants jusqu'à 100 000 € de chiffre d'affaires.`,
  },
  'comp.ben': {
    en: `Benefits for low incomes`,
    nl: `Steun voor lage inkomens`,
    fr: `Aides aux bas revenus`,
  },
  benReceived: {
    en: `+ Benefits for low incomes, paid to the household`,
    nl: `+ Steun voor lage inkomens, betaald aan het gezin`,
    fr: `+ Aides aux bas revenus, versées au foyer`,
  },
  benLost: {
    en: `Benefits your pay costs the household`,
    nl: `Steun die je loon het gezin kost`,
    fr: `Aides que votre salaire fait perdre au foyer`,
  },
  'ben.revis': {
    en: `REVIS (minimum income)`,
    nl: `REVIS (minimuminkomen)`,
    fr: `REVIS (allocation d'inclusion)`,
  },
  'ben.avc': {
    en: `Cost-of-living allowance`,
    nl: `Toelage levensduurte`,
    fr: `Allocation de vie chère`,
  },
  'ben.energy': {
    en: `Energy allowance`,
    nl: `Energiepremie`,
    fr: `Prime énergie`,
  },
  'ben.sl': {
    en: `Rent subsidy`,
    nl: `Huursubsidie`,
    fr: `Subvention de loyer`,
  },
  rentLevel: {
    en: `Your rent, for the rent subsidy`,
    nl: `Je huur, voor de huursubsidie`,
    fr: `Votre loyer, pour la subvention de loyer`,
  },
  'rent.none': {
    en: `No subsidy`,
    nl: `Geen subsidie`,
    fr: `Sans subvention`,
  },
  'rent.low': {
    en: `€1 200`,
    nl: `€ 1.200`,
    fr: `1 200 €`,
  },
  'rent.mid': {
    en: `€1 800`,
    nl: `€ 1.800`,
    fr: `1 800 €`,
  },
  'rent.high': {
    en: `€2 500`,
    nl: `€ 2.500`,
    fr: `2 500 €`,
  },
  'tip.paToggle': {
    en: `REVIS tops up homes with little or no pay. The cost-of-living and energy allowances are paid once a year, up to a higher pay. They aren't taxes, but they work like a tax in reverse: they shrink when you earn more. Turn it off if you don't get them, for example because of your savings.`,
    nl: `REVIS vult het inkomen aan van gezinnen met weinig of geen loon. De toelage voor levensduurte en de energiepremie krijg je één keer per jaar, tot een hoger loon. Het zijn geen belastingen, maar ze werken als een omgekeerde belasting: ze krimpen als je meer verdient. Zet dit uit als je ze niet krijgt, bijvoorbeeld door je spaargeld.`,
    fr: `Le REVIS complète les revenus des foyers avec peu ou pas de salaire. L'allocation de vie chère et la prime énergie sont versées une fois par an, jusqu'à un salaire plus élevé. Ce ne sont pas des impôts, mais elles agissent comme un impôt à l'envers : elles baissent quand vous gagnez plus. Désactivez si vous ne les touchez pas, par exemple à cause de votre épargne.`,
  },
  'tip.rent': {
    en: `Your monthly rent without charges. The State pays part of it (subvention de loyer) if you rent on the private market, own no home, and the rent takes more than 25% of your household's net income. Only about one in four homes that could get it ask for it, so it is off by default.`,
    nl: `Je maandhuur zonder kosten. De staat betaalt er een deel van (subvention de loyer) als je op de privémarkt huurt, geen woning bezit en de huur meer dan 25% van het netto-inkomen van je gezin opslorpt. Slechts ongeveer een op de vier gezinnen die er recht op hebben, vraagt ze aan. Daarom staat dit standaard uit.`,
    fr: `Votre loyer mensuel sans les charges. L'État en paie une partie (subvention de loyer) si vous louez sur le marché privé, ne possédez pas de logement et que le loyer dépasse 25% du revenu net de votre foyer. Environ un foyer sur quatre qui y a droit la demande : elle est donc désactivée par défaut.`,
  },
  'tip.ben': {
    en: `REVIS fills up low incomes and counts 75% of the household's gross pay. The cost-of-living allowance and the energy allowance come on top, and last up to a higher pay. If you pick a rent, the rent subsidy is added.`,
    nl: `REVIS vult lage inkomens aan en telt 75% van het brutoloon van het gezin mee. De toelage voor levensduurte en de energiepremie komen erbovenop, en lopen door tot een hoger loon. Kies je een huur, dan komt de huursubsidie erbij.`,
    fr: `Le REVIS complète les bas revenus et compte 75% du salaire brut du foyer. L'allocation de vie chère et la prime énergie s'y ajoutent, jusqu'à un salaire plus élevé. Si vous choisissez un loyer, la subvention de loyer s'ajoute.`,
  },
  'tip.benM': {
    en: `Worked out for a tenant without savings, aged 25 or more or raising a child. The yearly allowances are spread over 12 months. You have to apply, but with REVIS the two allowances come on their own.`,
    nl: `Berekend voor een huurder zonder spaargeld, van minstens 25 jaar of met een kind. De jaarlijkse toelagen zijn over 12 maanden verdeeld. Je moet ze aanvragen, maar met REVIS komen de twee toelagen vanzelf.`,
    fr: `Calculé pour un locataire sans épargne, âgé de 25 ans ou plus ou avec un enfant. Les allocations annuelles sont réparties sur 12 mois. Il faut en faire la demande, mais avec le REVIS les deux allocations sont automatiques.`,
  },
  'tip.benMonth': {
    en: `Benefits per month`,
    nl: `Steun per maand`,
    fr: `Aides par mois`,
  },
  'tip.benWithout': {
    en: `What you'd get if you earned nothing`,
    nl: `Wat je zou krijgen als jij niets verdiende`,
    fr: `Ce que vous recevriez sans vos revenus`,
  },
  'tip.benYear': {
    en: `Your share, per year`,
    nl: `Jouw deel, per jaar`,
    fr: `Votre part, par an`,
  },
  'zone.revis': {
    en: `REVIS shrinks`,
    nl: `REVIS krimpt`,
    fr: `Le REVIS baisse`,
  },
  'zoneTitle.revis': {
    en: z => `Why do you keep so little up to ${z.to}?`,
    nl: z => `Waarom hou je zo weinig over tot ${z.to}?`,
    fr: z => `Pourquoi gardez-vous si peu jusqu'à ${z.to} ?`,
  },
  'zoneBody.revis': {
    en: (z, max, share, two, fl) => `REVIS is up to ${max} a month for your household. It counts ${share} of ${two ? 'your joint' : 'your'} ${fl && !two ? 'profit' : 'gross pay'}, so most of each extra euro comes off the benefit. You pay contributions on that same euro, and income tax too once it starts. Nobody caps the total: at the worst point, a raise loses ${z.peak}.${two ? ' Your partner\'s pay has already used up part of the benefit, so this ends at a lower pay for you.' : ''} Past ${z.to}${z.per} the REVIS is gone.`,
    nl: (z, max, share, two, fl) => `REVIS is hoogstens ${max} per maand voor je gezin. Het telt ${share} van ${two ? 'jullie samen verdiende brutoloon' : fl ? 'je winst' : 'je brutoloon'} mee, dus het grootste deel van elke extra euro gaat van de steun af. Op diezelfde euro betaal je ook bijdragen, en inkomstenbelasting zodra die begint. Niemand begrenst het totaal: op het ergste punt gaat ${z.peak} van een opslag verloren.${two ? ' Het loon van je partner heeft al een deel van de steun opgebruikt, dus dit stopt voor jou bij een lager loon.' : ''} Voorbij ${z.to}${z.per} is de REVIS weg.`,
    fr: (z, max, share, two, fl) => `Le REVIS atteint au plus ${max} par mois pour votre foyer. Il compte ${share} de ${two ? 'vos deux salaires bruts' : fl ? 'votre bénéfice' : 'votre salaire brut'} : la plus grande partie de chaque euro en plus est donc retirée de l'aide. Vous payez des cotisations sur ce même euro, et l'impôt dès qu'il commence. Personne ne plafonne le total : au pire point, une hausse perd ${z.peak}.${two ? ' Le salaire de votre partenaire a déjà réduit l\'aide, la zone s\'arrête donc plus tôt pour vous.' : ''} Après ${z.to}${z.per}, il n'y a plus de REVIS.`,
  },
  'zone.avc': {
    en: `Allowance taken back`,
    nl: `Toelage weg`,
    fr: `L'allocation est reprise`,
  },
  'zoneTitle.avc': {
    en: z => `Why does a raise bring nothing around ${z.to}?`,
    nl: z => `Waarom levert een opslag niets op rond ${z.to}?`,
    fr: z => `Pourquoi une hausse ne rapporte-t-elle rien vers ${z.to} ?`,
  },
  'zoneBody.avc': {
    en: (z, max, limit, two) => `The cost-of-living allowance is ${max} a year for your household, as long as you earn at most ${limit} a month before tax${two ? ' together' : ''}. Every euro above that takes a full euro off the allowance, and you still pay tax and contributions on it. So your net pay goes down here. At ${z.to}${z.per} the allowance is gone and raises pay off again.`,
    nl: (z, max, limit, two) => `De toelage voor levensduurte is ${max} per jaar voor je gezin, zolang ${two ? 'jullie samen' : 'je'} hoogstens ${limit} bruto per maand ${two ? 'verdienen' : 'verdient'}. Elke euro daarboven haalt een volle euro van de toelage af, en je betaalt er nog belasting en bijdragen op. Daardoor daalt je netto hier. Bij ${z.to}${z.per} is de toelage weg en loont een opslag weer.`,
    fr: (z, max, limit, two) => `L'allocation de vie chère vaut ${max} par an pour votre foyer, tant que vous gagnez${two ? ' ensemble' : ''} au plus ${limit} brut par mois. Chaque euro au-delà retire un euro entier de l'allocation, et vous payez encore l'impôt et les cotisations dessus. Votre net baisse donc ici. À ${z.to}${z.per}, l'allocation a disparu et les hausses rapportent à nouveau.`,
  },
  'zone.energy': {
    en: `Energy allowance stops`,
    nl: `Energiepremie stopt`,
    fr: `Fin de la prime énergie`,
  },
  'zoneTitle.energy': {
    en: z => `What do you lose at ${z.to}?`,
    nl: z => `Wat verlies je bij ${z.to}?`,
    fr: z => `Que perdez-vous à ${z.to} ?`,
  },
  'zoneBody.energy': {
    en: (z, full, half, both) => both ? `Your household gets an energy allowance of ${full} a year. At ${z.from}${z.per} it is cut in half at once, and at ${z.to}${z.per} the other half goes too. A small raise that crosses one of these points costs you ${half} a year.` : `Your partner's pay already cut the energy allowance to ${half} a year. At ${z.to}${z.per} that half goes too, all at once.`,
    nl: (z, full, half, both) => both ? `Je gezin krijgt een energiepremie van ${full} per jaar. Bij ${z.from}${z.per} wordt die in één keer gehalveerd, en bij ${z.to}${z.per} valt ook de andere helft weg. Een kleine opslag over een van die punten kost je ${half} per jaar.` : `Het loon van je partner heeft de energiepremie al tot ${half} per jaar verlaagd. Bij ${z.to}${z.per} valt ook die helft in één keer weg.`,
    fr: (z, full, half, both) => both ? `Votre foyer reçoit une prime énergie de ${full} par an. À ${z.from}${z.per}, elle est coupée en deux d'un coup, et à ${z.to}${z.per} l'autre moitié disparaît aussi. Une petite hausse qui passe un de ces points vous coûte ${half} par an.` : `Le salaire de votre partenaire a déjà réduit la prime énergie à ${half} par an. À ${z.to}${z.per}, cette moitié disparaît aussi, d'un coup.`,
  },
  'zone.rent': {
    en: `Rent subsidy shrinks`,
    nl: `Huursubsidie krimpt`,
    fr: `La subvention baisse`,
  },
  'zoneTitle.rent': {
    en: z => `Why a bit higher from ${z.from}?`,
    nl: z => `Waarom iets hoger vanaf ${z.from}?`,
    fr: z => `Pourquoi un peu plus haut dès ${z.from} ?`,
  },
  'zoneBody.rent': {
    en: (z, max, two) => `The rent subsidy is up to ${max} a month. From here it shrinks a little with each euro ${two ? 'the two of you take' : 'you take'} home. Past ${z.to}${z.per} you get none.`,
    nl: (z, max, two) => `De huursubsidie is hoogstens ${max} per maand. Vanaf hier krimpt ze een beetje met elke euro die ${two ? 'jullie samen' : 'je'} netto ${two ? 'overhouden' : 'overhoudt'}. Voorbij ${z.to}${z.per} krijg je niets meer.`,
    fr: (z, max, two) => `La subvention de loyer atteint au plus ${max} par mois. À partir d'ici, elle baisse un peu avec chaque euro net que vous gagnez${two ? ' ensemble' : ''}. Après ${z.to}${z.per}, vous ne recevez plus rien.`,
  },
  'zone.rentEnd': {
    en: `Rent subsidy stops`,
    nl: `Huursubsidie stopt`,
    fr: `Fin de la subvention`,
  },
  'zoneTitle.rentEnd': {
    en: (z, loss) => `Why do you lose ${loss} a month at ${z.from}?`,
    nl: (z, loss) => `Waarom verlies je ${loss} per maand bij ${z.from}?`,
    fr: (z, loss) => `Pourquoi perdez-vous ${loss} par mois à ${z.from} ?`,
  },
  'zoneBody.rentEnd': {
    en: (z, loss, rent, net) => `You only get the rent subsidy while your rent is more than a quarter of the household's net income. With a rent of ${rent}, that ends at ${net} net a month. One euro more and the last ${loss} a month stops at once.`,
    nl: (z, loss, rent, net) => `Je krijgt de huursubsidie alleen zolang je huur meer dan een kwart van het netto-inkomen van je gezin is. Met een huur van ${rent} stopt dat bij ${net} netto per maand. Eén euro meer en de laatste ${loss} per maand vallen in één keer weg.`,
    fr: (z, loss, rent, net) => `Vous ne recevez la subvention que si le loyer dépasse un quart du revenu net du foyer. Avec un loyer de ${rent}, cela s'arrête à ${net} net par mois. Un euro de plus et les derniers ${loss} par mois disparaissent d'un coup.`,
  },
  'ref.ben': {
    en: { h: `6 · Benefits for low incomes`, li: [
      `REVIS, a month since June 2026: <span class="num">€972.20</span> per adult, <span class="num">€301.84</span> per child (<span class="num">€391.05</span> for a single parent) and <span class="num">€972.20</span> for the home (<span class="num">€1 118.06</span> with children), minus <span class="num">75%</span> of gross pay. 4.2% health and care contributions come off.`,
      `Cost-of-living allowance: <span class="num">€1 817</span> a year for 1 person, + €455 for each extra person up to 5. Full up to a gross pay of <span class="num">€2 778.28</span> a month, + €1 389.13 for the second person and + €833.48 for each next one. Above that, minus one euro per euro.`,
      `Energy allowance: <span class="num">€600</span> a year for 1 person, + €150 for each extra person up to 5. Full up to 1.25 times that pay limit, half up to 1.3 times.`,
      `Rent subsidy (only if you pick a rent): up to <span class="num">€200</span> a month alone, <span class="num">€280</span> as a couple, <span class="num">€360</span> to <span class="num">€520</span> with 1 to 3 children. It needs a rent above <span class="num">25%</span> of net income.`,
    ] },
    nl: { h: `6 · Steun voor lage inkomens`, li: [
      `REVIS, per maand sinds juni 2026: <span class="num">€ 972,20</span> per volwassene, <span class="num">€ 301,84</span> per kind (<span class="num">€ 391,05</span> voor een alleenstaande ouder) en <span class="num">€ 972,20</span> voor het huishouden (<span class="num">€ 1.118,06</span> met kinderen), min <span class="num">75%</span> van het brutoloon. Er gaat 4,2% bijdragen voor ziekte en zorg af.`,
      `Toelage voor levensduurte: <span class="num">€ 1.817</span> per jaar voor 1 persoon, + € 455 per extra persoon tot 5. Volledig tot een brutoloon van <span class="num">€ 2.778,28</span> per maand, + € 1.389,13 voor de tweede persoon en + € 833,48 voor elke volgende. Daarboven min één euro per euro.`,
      `Energiepremie: <span class="num">€ 600</span> per jaar voor 1 persoon, + € 150 per extra persoon tot 5. Volledig tot 1,25 keer die loongrens, de helft tot 1,3 keer.`,
      `Huursubsidie (alleen als je een huur kiest): tot <span class="num">€ 200</span> per maand alleen, <span class="num">€ 280</span> als koppel, <span class="num">€ 360</span> tot <span class="num">€ 520</span> met 1 tot 3 kinderen. De huur moet boven <span class="num">25%</span> van het netto-inkomen liggen.`,
    ] },
    fr: { h: `6 · Aides aux bas revenus`, li: [
      `REVIS, par mois depuis juin 2026 : <span class="num">972,20 €</span> par adulte, <span class="num">301,84 €</span> par enfant (<span class="num">391,05 €</span> pour un parent seul) et <span class="num">972,20 €</span> pour le ménage (<span class="num">1 118,06 €</span> avec enfants), moins <span class="num">75%</span> du salaire brut. 4,2% de cotisations maladie et dépendance sont retirés.`,
      `Allocation de vie chère : <span class="num">1 817 €</span> par an pour 1 personne, + 455 € par personne en plus jusqu'à 5. Complète jusqu'à un brut de <span class="num">2 778,28 €</span> par mois, + 1 389,13 € pour la deuxième personne et + 833,48 € pour chaque suivante. Au-delà, moins un euro par euro.`,
      `Prime énergie : <span class="num">600 €</span> par an pour 1 personne, + 150 € par personne en plus jusqu'à 5. Complète jusqu'à 1,25 fois cette limite, la moitié jusqu'à 1,3 fois.`,
      `Subvention de loyer (seulement si vous choisissez un loyer) : jusqu'à <span class="num">200 €</span> par mois seul, <span class="num">280 €</span> en couple, <span class="num">360 €</span> à <span class="num">520 €</span> avec 1 à 3 enfants. Le loyer doit dépasser <span class="num">25%</span> du revenu net.`,
    ] },
  },
  'src.revis': {
    en: `FNS: REVIS amounts, June 2026`,
    nl: `FNS: bedragen REVIS, juni 2026`,
    fr: `FNS : barème REVIS, juin 2026`,
  },
  'src.revisRules': {
    en: `Guichet.lu: REVIS`,
    nl: `Guichet.lu: REVIS`,
    fr: `Guichet.lu : REVIS`,
  },
  'src.avc': {
    en: `IGSS: social amounts, June 2026`,
    nl: `IGSS: sociale bedragen, juni 2026`,
    fr: `IGSS : paramètres sociaux, juin 2026`,
  },
  'src.rent': {
    en: `Housing aid law, March 2026 text`,
    nl: `Wet woonsteun, tekst van maart 2026`,
    fr: `Loi sur les aides au logement, texte de mars 2026`,
  },
  'src.childcare': {
    en: `Guichet.lu: childcare fees 2026`,
    nl: `Guichet.lu: tarieven kinderopvang 2026`,
    fr: `Guichet.lu : barème chèque-service 2026`,
  },
  'gap.benSimple': {
    en: `Benefits assume you apply for everything, have no savings that count, own no home and have children under 18. Below a full-time job, REVIS also means being registered as a job seeker (ADEM), and it is refused if you cut your hours yourself. Freelancers earning less than the minimum wage only get a job-search exemption for 6 months, renewable once.`,
    nl: `De steun gaat ervan uit dat je alles aanvraagt, geen spaargeld hebt dat meetelt, geen woning bezit en kinderen jonger dan 18 hebt. Werk je niet voltijds, dan moet je voor REVIS ook als werkzoekende ingeschreven zijn (ADEM), en je krijgt het niet als je zelf minder bent gaan werken. Zelfstandigen onder het minimumloon zijn maar 6 maanden vrijgesteld van werk zoeken, één keer verlengbaar.`,
    fr: `Les aides supposent que vous demandez tout, sans épargne qui compte, sans logement à vous, avec des enfants de moins de 18 ans. Sans temps plein, le REVIS demande aussi d'être inscrit à l'ADEM, et il est refusé si vous avez réduit vous-même vos heures. Les indépendants sous le salaire minimum ne sont dispensés de chercher un emploi que 6 mois, renouvelables une fois.`,
  },
  'gap.benIndex': {
    en: `REVIS and the pay limits went up 2.5% on 1 June 2026. We use the average over the year, so a benefit ends at a slightly lower pay on the chart than in the official tables: for a couple with 2 children, REVIS stops at <span class="num">€4 838</span> here and at <span class="num">€4 888</span> in the June table.`,
    nl: `REVIS en de loongrenzen stegen op 1 juni 2026 met 2,5%. We nemen het gemiddelde over het jaar, dus op de grafiek stopt de steun bij een iets lager loon dan in de officiële tabellen: voor een koppel met 2 kinderen stopt REVIS hier bij <span class="num">€ 4.838</span> en in de tabel van juni bij <span class="num">€ 4.888</span>.`,
    fr: `Le REVIS et les limites de salaire ont monté de 2,5% le 1er juin 2026. Nous prenons la moyenne de l'année : sur le graphique, une aide s'arrête donc à un salaire un peu plus bas que dans les tableaux officiels. Pour un couple avec 2 enfants, le REVIS s'arrête ici à <span class="num">4 838 €</span>, et à <span class="num">4 888 €</span> dans le barème de juin.`,
  },
  'gap.benRevis': {
    en: `REVIS: health and care contributions come off it by law. We found no table with the rate for REVIS, so we use the general ones: <span class="num">2.8%</span> and <span class="num">1.4%</span>. A 13th month is spread over the year, though REVIS looks at each month. The cost-of-living allowance really looks at the two lowest of the three months before you apply.`,
    nl: `REVIS: volgens de wet gaan er bijdragen voor ziekte en zorg af. We vonden geen tabel met het tarief voor REVIS, dus gebruiken we de algemene: <span class="num">2,8%</span> en <span class="num">1,4%</span>. Een dertiende maand is over het jaar verdeeld, al kijkt REVIS naar elke maand apart. De toelage voor levensduurte kijkt eigenlijk naar de twee laagste van de drie maanden voor je aanvraag.`,
    fr: `REVIS : la loi retire des cotisations maladie et dépendance. Nous n'avons pas trouvé de tableau avec le taux propre au REVIS et utilisons les taux généraux : <span class="num">2,8%</span> et <span class="num">1,4%</span>. Un treizième mois est réparti sur l'année, alors que le REVIS regarde chaque mois. L'allocation de vie chère regarde en réalité les deux mois les plus bas des trois qui précèdent la demande.`,
  },
  'gap.benRent': {
    en: `Rent subsidy: it is based on last year's net income. We use this year's, REVIS included. The same rent is used for every household size, and the subsidy never exceeds it.`,
    nl: `Huursubsidie: die kijkt naar het netto-inkomen van vorig jaar. We nemen dat van dit jaar, REVIS inbegrepen. We rekenen met dezelfde huur voor elke gezinsgrootte, en de subsidie is nooit hoger dan de huur.`,
    fr: `Subvention de loyer : elle dépend du revenu net de l'année passée. Nous prenons celui de cette année, REVIS compris. Le même loyer sert pour toutes les tailles de foyer, et la subvention ne le dépasse jamais.`,
  },
  'gap.benNoPay': {
    en: `A household where nobody works gets REVIS too. We don't count that as something your job takes away. So at low pay you see benefits as money received, and only the part lost with each raise shows as a cost.`,
    nl: `Een gezin waar niemand werkt, krijgt ook REVIS. We tellen dat niet als iets wat je baan je afneemt. Bij een laag loon zie je de steun dus als ontvangen geld, en alleen het deel dat je met elke opslag verliest als kost.`,
    fr: `Un foyer où personne ne travaille touche aussi le REVIS. Nous ne le comptons pas comme retiré par votre emploi. À bas salaire, l'aide apparaît donc comme de l'argent reçu, et seule la part perdue à chaque hausse compte comme un coût.`,
  },
  zoneMix: {
    en: ` The peak here also counts benefits you lose on the same raise.`,
    nl: ` In de piek hier zit ook steun die je bij dezelfde opslag verliest.`,
    fr: ` Le pic compte aussi des aides que vous perdez sur la même hausse.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `From age 25, before health and care contributions (about 4%). The family amount has a part for each child; child benefit comes on top. The rent subsidy depends on income and rent; €200 is the most for a single person. A cost-of-living supplement is also paid every 3 months.`,
    nl: `Vanaf 25 jaar, voor aftrek van bijdragen voor ziekte en zorg (ongeveer 4%). Het gezinsbedrag bevat een deel per kind; de kinderbijslag komt erbovenop. De huursubsidie hangt af van inkomen en huur; € 200 is het maximum voor een alleenstaande. Elk kwartaal komt er ook een toeslag voor de levensduurte bij.`,
    fr: `À partir de 25 ans, avant cotisations maladie et dépendance (environ 4%). Le montant de la famille contient une part par enfant ; les allocations familiales s'y ajoutent. La subvention de loyer dépend du revenu et du loyer ; 200 € est le maximum pour une personne seule. Un complément vie chère est aussi versé chaque trimestre.`,
  },
  'social.unemployment': {
    en: `85% with a dependent child. Taxable. The ceiling is 2.5 times the minimum wage and drops to 2 times after 6 months. People over 50 with a long career can get it longer.`,
    nl: `85% met een kind ten laste. Belastbaar. Het plafond is 2,5 keer het minimumloon en zakt na 6 maanden naar 2 keer. Vijftigplussers met een lange loopbaan kunnen het langer krijgen.`,
    fr: `85% avec un enfant à charge. Imposable. Le plafond est de 2,5 fois le salaire minimum, puis 2 fois après 6 mois. Les plus de 50 ans avec une longue carrière peuvent le toucher plus longtemps.`,
  },
  'social.child': {
    en: `Raised by €46 per child in January 2027. The same for every income, with €23.81 more from age 6. Paid longer while at school. The yearly back-to-school payment is not counted.`,
    nl: `In januari 2027 verhoogd met € 46 per kind. Voor elk inkomen gelijk, met € 23,81 extra vanaf 6 jaar. Loopt langer door voor scholieren. De jaarlijkse schooltoelage telt niet mee.`,
    fr: `Relevée de 46 € par enfant en janvier 2027. Identique pour tous les revenus, avec 23,81 € de plus dès 6 ans. Versée plus longtemps pendant la scolarité. L'allocation de rentrée scolaire annuelle n'est pas comptée.`,
  },
  'social.leave': {
    en: `Parental leave is 6 months (or 4) for each parent and can't be passed on, so 52 weeks only if both take it. It replaces full pay between €2,876.60 and €4,794.33 a month. One parent must take it right after maternity leave.`,
    nl: `Ouderschapsverlof is 6 maanden (of 4) per ouder en niet overdraagbaar, dus 52 weken alleen als beide ouders het opnemen. Het vervangt het volledige loon tussen € 2.876,60 en € 4.794,33 per maand. Eén ouder moet het meteen na het moederschapsverlof opnemen.`,
    fr: `Le congé parental est de 6 mois (ou 4) par parent et ne se transfère pas : 52 semaines seulement si les deux le prennent. Il remplace tout le salaire entre 2 876,60 € et 4 794,33 € par mois. Un parent doit le prendre juste après le congé de maternité.`,
  },
  'social.sick': {
    en: `The employer pays until the end of the month with the 77th sick day in 18 months, so 11 to 15 weeks. Then the health fund pays, for 78 weeks in total over 2 years.`,
    nl: `De werkgever betaalt tot het einde van de maand met de 77e ziektedag in 18 maanden, dus 11 tot 15 weken. Daarna betaalt het ziekenfonds, in totaal 78 weken over 2 jaar.`,
    fr: `L'employeur paie jusqu'à la fin du mois du 77e jour de maladie sur 18 mois, soit 11 à 15 semaines. Ensuite la CNS paie, 78 semaines au total sur 2 ans.`,
  },
  'social.pension': {
    en: `Many people retire from 60 with about 40 years of insurance. The floor is REVIS, the general minimum income, not a pension. The minimum pension is for 40 years of insurance, before tax.`,
    nl: `Veel mensen gaan met pensioen vanaf 60 met ongeveer 40 verzekerde jaren. De ondergrens is REVIS, het algemene minimuminkomen, geen pensioen. Het minimumpensioen geldt voor 40 verzekerde jaren, bruto.`,
    fr: `Beaucoup partent dès 60 ans avec environ 40 années d'assurance. Le minimum est le REVIS, le revenu minimum général, pas une pension. La pension minimum vaut pour 40 années d'assurance, en brut.`,
  },
  'social.health': {
    en: `Workers, pensioners and their families are covered; the insurance refunds about 80% to 88% of doctor's fees, and all of it for children.`,
    nl: `Werknemers, gepensioneerden en hun gezin zijn gedekt; de verzekering betaalt ongeveer 80% tot 88% van de dokterskosten terug, en alles voor kinderen.`,
    fr: `Les travailleurs, les retraités et leur famille sont couverts ; l'assurance rembourse environ 80% à 88% des frais de médecin, et tout pour les enfants.`,
  },
};
