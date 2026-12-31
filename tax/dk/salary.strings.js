window.TAX_STRINGS = {
  title: { en: `Danish Buying Power`, nl: `Deense koopkracht`, fr: `Pouvoir d'achat danois` },
  eyebrow: { en: `Denmark · income year 2026 · private-sector employee`, nl: `Denemarken · inkomstenjaar 2026 · werknemer in de privésector`, fr: `Danemark · revenus 2026 · salarié du secteur privé` },
  eyebrowMinister: { en: `Denmark · income year 2026 · minister`, nl: `Denemarken · inkomstenjaar 2026 · minister`, fr: `Danemark · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on a Danish salary in 2026, from what your employer pays to what you can buy.`,
    nl: `Alle belastingen op een Deens loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen.`,
    fr: `Tous les impôts sur un salaire danois en 2026, de ce que paie votre employeur à ce que vous pouvez acheter.`,
  },
  salaryPh: { en: `e.g. 45000`, nl: `bv. 45000`, fr: `p. ex. 45000` },
  coupleHint: {
    en: `Married. Couples who are not married are taxed as two single people, but benefits look at both incomes.`,
    nl: `Gehuwd. Koppels die niet gehuwd zijn, worden belast als twee alleenstaanden, maar de steun kijkt naar beide inkomens.`,
    fr: `Mariés. Les couples non mariés sont imposés comme deux personnes seules, mais les aides regardent les deux revenus.`,
  },
  commune: { en: `Municipality (kommune)`, nl: `Gemeente (kommune)`, fr: `Commune (kommune)` },
  searchCommune: { en: `Search a municipality`, nl: `Zoek een gemeente`, fr: `Rechercher une commune` },
  searchN: { en: n => `Search ${n} municipalities`, nl: n => `Zoek in ${n} gemeenten`, fr: n => `Rechercher parmi ${n} communes` },
  communesError: {
    en: `Couldn't load the municipality list (communes.js next to this page). Set the rate by hand below.`,
    nl: `Kon de lijst met gemeenten niet laden (communes.js naast deze pagina). Stel het tarief hieronder zelf in.`,
    fr: `Impossible de charger la liste des communes (communes.js à côté de cette page). Réglez le taux à la main ci-dessous.`,
  },
  komLabel: { en: `Municipal tax:`, nl: `Gemeentebelasting:`, fr: `Impôt communal :` },
  komHint: {
    en: (k, c) => `Municipal tax ${k} · church tax ${c}`,
    nl: (k, c) => `Gemeentebelasting ${k} · kerkbelasting ${c}`,
    fr: (k, c) => `Impôt communal ${k} · impôt d'Église ${c}`,
  },
  vatStandard: { en: `(Denmark has a single 25% rate)`, nl: `(Denemarken heeft één tarief van 25%)`, fr: `(le Danemark a un taux unique de 25%)` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Impôts et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux d'imposition par salaire` },

  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.fin': { en: `Finance, Foreign, No. 2`, nl: `Financiën, Buitenlandse Zaken, nr. 2`, fr: `Finances, Affaires étrangères, n° 2` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `Danish ministers are taxed like a salary, including the 8% labour market contribution (AM-bidrag). They pay nothing into the small extra pension (ATP), and they get extra money for expenses that is not taxed.`,
    nl: `Deense ministers worden belast als een loon, met de arbeidsmarktbijdrage van 8% (AM-bidrag). Ze betalen niets aan het kleine aanvullende pensioen (ATP), en ze krijgen extra geld voor onkosten zonder belasting.`,
    fr: `Les ministres danois sont imposés comme un salaire, avec la contribution de 8% au marché du travail (AM-bidrag). Ils ne cotisent pas à la petite retraite complémentaire (ATP), et ils reçoivent en plus de l'argent pour frais, sans impôt.`,
  },
  minSalaryHint: {
    en: `Yearly minister's pay from 1 April 2026 (the rules from before 2026), without the untaxed money for expenses.`,
    nl: `Jaarloon als minister vanaf 1 april 2026 (de regels van voor 2026), zonder het onbelaste geld voor onkosten.`,
    fr: `Rémunération annuelle de ministre au 1er avril 2026 (règles d'avant 2026), sans l'argent pour frais non imposé.`,
  },
  'tip.ministerRules': {
    en: `Ministers appointed before the March 2026 election, or who were already MPs, keep the old rules: kr 1,624,503 a year, 110% of that for the finance and foreign ministers and the number two in government, 125% for the Prime Minister. A minister who is also an MP gets the same total, split between both jobs. Pay is taxed like a salary, with the 8% labour market contribution (AM-bidrag), and nothing goes to the small extra pension (ATP). On top comes kr 73,304 a year for expenses, with no tax. Ministers new to politics after the election earn more (kr 2,128,961, kr 2,620,499 for the Prime Minister) but get no untaxed expense money. Their pension is paid by the state and isn't counted here.`,
    nl: `Ministers die voor de verkiezingen van maart 2026 benoemd werden, of al Kamerlid waren, houden de oude regels: kr 1.624.503 per jaar, 110% daarvan voor de ministers van Financiën en Buitenlandse Zaken en de nummer twee van de regering, 125% voor de premier. Een minister die ook Kamerlid is, krijgt hetzelfde totaal, verdeeld over beide functies. Het loon wordt belast als een loon, met de arbeidsmarktbijdrage van 8% (AM-bidrag), en er gaat niets naar het kleine aanvullende pensioen (ATP). Daarbovenop komt kr 73.304 per jaar voor onkosten, zonder belasting. Nieuwkomers in de politiek na de verkiezingen verdienen meer (kr 2.128.961, kr 2.620.499 voor de premier) maar krijgen geen onbelast onkostengeld. Hun pensioen betaalt de staat en is hier niet meegerekend.`,
    fr: `Les ministres nommés avant les élections de mars 2026, ou déjà députés, gardent les anciennes règles : 1 624 503 kr par an, 110% de ce montant pour les ministres des Finances et des Affaires étrangères et le numéro deux du gouvernement, 125% pour le chef du gouvernement. Un ministre aussi député touche le même total, réparti entre les deux fonctions. La rémunération est imposée comme un salaire, avec la contribution de 8% au marché du travail (AM-bidrag), et rien ne va à la petite retraite complémentaire (ATP). En plus, 73 304 kr par an pour les frais, sans impôt. Les nouveaux venus en politique après les élections gagnent plus (2 128 961 kr, 2 620 499 kr pour le chef du gouvernement) mais sans argent pour frais non imposé. Leur pension est payée par l'État et n'est pas comptée ici.`,
  },
  'bd.minGross': { en: `Ministerial pay`, nl: `Ministerswedde`, fr: `Rémunération de ministre` },
  'bd.allow': { en: `Tax-free expense allowance`, nl: `Belastingvrije onkostenvergoeding`, fr: `Indemnité de frais exonérée` },
  'bd.stateCost': { en: `Total paid by the state`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: (pm, fin, min) => `Yearly pay from 1 April 2026: Prime Minister ${pm}, finance and foreign ministers and number two ${fin}, other ministers ${min}.`,
    nl: (pm, fin, min) => `Jaarloon vanaf 1 april 2026: premier ${pm}, ministers van Financiën en Buitenlandse Zaken en nummer twee ${fin}, andere ministers ${min}.`,
    fr: (pm, fin, min) => `Rémunération annuelle au 1er avril 2026 : chef du gouvernement ${pm}, ministres des Finances, des Affaires étrangères et numéro deux ${fin}, autres ministres ${min}.`,
  },
  'tip.allow': {
    en: a => `Extra money on top of the pay, with no tax on it: ${a} a year, the same as MPs under the old rules get.`,
    nl: a => `Extra geld bovenop het loon, zonder belasting: ${a} per jaar, hetzelfde als Kamerleden onder de oude regels krijgen.`,
    fr: a => `De l'argent en plus de la rémunération, sans impôt : ${a} par an, comme les députés sous les anciennes règles.`,
  },
  'tip.stateCost': {
    en: `Pay + untaxed expense money. The state pays no pension (ATP) or other employer charges for a minister, so this is everything the post costs (the pension is paid later from the budget).`,
    nl: `Loon + onbelast onkostengeld. De staat betaalt geen pensioen (ATP) of andere werkgeverslasten voor een minister, dus dit is alles wat de functie kost (het pensioen komt later uit de begroting).`,
    fr: `Rémunération + argent pour frais non imposé. L'État ne paie ni retraite (ATP) ni autres charges patronales pour un ministre : c'est donc tout ce que coûte la fonction (la pension est payée plus tard sur le budget).`,
  },
  'tip.minEr': {
    en: `Nothing: ministers are not employees, so no ATP, training fund (AUB) or other employer charges are paid.`,
    nl: `Niets: ministers zijn geen werknemers, dus er wordt geen ATP, opleidingsfonds (AUB) of andere werkgeverslast betaald.`,
    fr: `Rien : les ministres ne sont pas salariés, donc ni ATP, ni fonds de formation (AUB), ni autre charge patronale.`,
  },
  'tip.minEe': { en: `Nothing goes to the small extra pension (ATP) from a minister's pay.`, nl: `Van het ministersloon gaat niets naar het kleine aanvullende pensioen (ATP).`, fr: `Rien ne va à la petite retraite complémentaire (ATP) sur la rémunération de ministre.` },

  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Chef du gouvernement` },
  'stat.fin': { en: `Finance or Foreign Minister`, nl: `Minister van Financiën of Buitenlandse Zaken`, fr: `Ministre des Finances ou des Affaires étrangères` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'stat.mp': { en: `MP (elected before 2026)`, nl: `Kamerlid (verkozen vóór 2026)`, fr: `Député (élu avant 2026)` },
  'stat.mpNew': { en: `MP (first elected in 2026)`, nl: `Kamerlid (voor het eerst verkozen in 2026)`, fr: `Député (élu pour la première fois en 2026)` },
  'pol.stat.pm': { en: `Pay set by law from 1 April 2026, rules from before 2026`, nl: `Loon vastgelegd bij wet vanaf 1 april 2026, regels van voor 2026`, fr: `Rémunération fixée par la loi au 1er avril 2026, règles d'avant 2026` },
  'pol.stat.fin': { en: `Pay set by law from 1 April 2026 (110%), rules from before 2026`, nl: `Loon vastgelegd bij wet vanaf 1 april 2026 (110%), regels van voor 2026`, fr: `Rémunération fixée par la loi au 1er avril 2026 (110%), règles d'avant 2026` },
  'pol.stat.minister': { en: `Pay set by law from 1 April 2026, rules from before 2026`, nl: `Loon vastgelegd bij wet vanaf 1 april 2026, regels van voor 2026`, fr: `Rémunération fixée par la loi au 1er avril 2026, règles d'avant 2026` },
  'pol.stat.mp': { en: `Taxed pay from 1 April 2026, plus kr 73,304 with no tax.`, nl: `Belast loon vanaf 1 april 2026, plus kr 73.304 zonder belasting.`, fr: `Indemnité imposée au 1er avril 2026, plus 73 304 kr sans impôt` },
  'pol.stat.mpNew': { en: `New rules: higher pay, all of it taxed`, nl: `Nieuwe regels: hoger loon, volledig belast`, fr: `Nouvelles règles : indemnité plus élevée, entièrement imposée` },
  'polTitle.gov': { en: `Public offices, 2025 pay`, nl: `Openbare ambten, loon 2025`, fr: `Fonctions publiques, rémunération 2025` },
  'polTitle.corp': { en: `Heads of state-owned companies, 2025 pay`, nl: `Topmensen van staatsbedrijven, loon 2025`, fr: `Dirigeants d'entreprises publiques, rémunération 2025` },
  'pol.nb': { en: `Governor, Danmarks Nationalbank`, nl: `Gouverneur, Danmarks Nationalbank`, fr: `Gouverneur, Danmarks Nationalbank` },
  'pol.dsb': { en: `CEO, DSB (state railways)`, nl: `CEO, DSB (staatsspoorwegen)`, fr: `PDG, DSB (chemins de fer de l'État)` },
  'pol.orsted': { en: `CEO, Ørsted (50.1% state-owned)`, nl: `CEO, Ørsted (50,1% in handen van de staat)`, fr: `PDG, Ørsted (détenue à 50,1% par l'État)` },
  'polNote.pm': {
    en: `Taxed like a salary (labour market contribution, income tax), no ATP pension, plus kr 73,304 for expenses with no tax. The head shows which employee salary would leave the same net pay, with your household and municipality. The dot shows what they really earn.`,
    nl: `Belast als een loon (arbeidsmarktbijdrage, inkomstenbelasting), geen ATP-pensioen, plus kr 73.304 voor onkosten zonder belasting. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren, met jouw gezin en gemeente. Het bolletje toont wat ze echt verdienen.`,
    fr: `Imposé comme un salaire (contribution au marché du travail, impôt sur le revenu), sans retraite ATP, plus 73 304 kr pour frais sans impôt. La tête montre quel salaire d'un salarié donnerait le même net, avec votre ménage et votre commune. Le point montre ce qu'ils gagnent vraiment.`,
  },
  'polNote.fin': {
    en: `Taxed like a salary (labour market contribution, income tax), no ATP pension, plus kr 73,304 for expenses with no tax. The head shows which employee salary would leave the same net pay; the dot shows what they really earn.`,
    nl: `Belast als een loon (arbeidsmarktbijdrage, inkomstenbelasting), geen ATP-pensioen, plus kr 73.304 voor onkosten zonder belasting. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren; het bolletje toont wat ze echt verdienen.`,
    fr: `Imposé comme un salaire (contribution au marché du travail, impôt sur le revenu), sans retraite ATP, plus 73 304 kr pour frais sans impôt. La tête montre quel salaire d'un salarié donnerait le même net ; le point montre ce qu'ils gagnent vraiment.`,
  },
  'polNote.minister': {
    en: `Taxed like a salary (labour market contribution, income tax), no ATP pension, plus kr 73,304 for expenses with no tax. The head shows which employee salary would leave the same net pay; the dot shows what they really earn.`,
    nl: `Belast als een loon (arbeidsmarktbijdrage, inkomstenbelasting), geen ATP-pensioen, plus kr 73.304 voor onkosten zonder belasting. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren; het bolletje toont wat ze echt verdienen.`,
    fr: `Imposé comme un salaire (contribution au marché du travail, impôt sur le revenu), sans retraite ATP, plus 73 304 kr pour frais sans impôt. La tête montre quel salaire d'un salarié donnerait le même net ; le point montre ce qu'ils gagnent vraiment.`,
  },
  'polNote.mp': {
    en: `Taxed pay of kr 830,675 plus kr 73,304 for expenses with no tax. They can also get a home in Copenhagen with no tax on it. The head shows which employee salary would leave the same net pay; the dot shows what they really earn.`,
    nl: `Belast loon van kr 830.675 plus kr 73.304 voor onkosten zonder belasting. Ze kunnen ook een woning in Kopenhagen krijgen zonder belasting. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren; het bolletje toont wat ze echt verdienen.`,
    fr: `Indemnité imposée de 830 675 kr plus 73 304 kr pour frais sans impôt. Ils peuvent aussi avoir un logement à Copenhague sans impôt. La tête montre quel salaire d'un salarié donnerait le même net ; le point montre ce qu'ils gagnent vraiment.`,
  },
  'polNote.mpNew': {
    en: `MPs first elected in March 2026 get kr 1,140,700, all of it taxed, and no untaxed expense money. The head shows which employee salary would leave the same net pay; the dot shows what they really earn.`,
    nl: `Kamerleden die in maart 2026 voor het eerst verkozen werden, krijgen kr 1.140.700, volledig belast, en geen onbelast onkostengeld. Het hoofdje toont welk werknemersloon hetzelfde netto zou opleveren; het bolletje toont wat ze echt verdienen.`,
    fr: `Les députés élus pour la première fois en mars 2026 touchent 1 140 700 kr, entièrement imposés, sans argent pour frais non imposé. La tête montre quel salaire d'un salarié donnerait le même net ; le point montre ce qu'ils gagnent vraiment.`,
  },
  'polTipNote.nb': {
    en: `Salary, then salary with what the bank pays into the pension, from the 2025 annual report. The top managers also get a free car.`,
    nl: `Loon, daarna loon met wat de bank in het pensioen stort, uit het jaarverslag 2025. De directie krijgt ook een gratis wagen.`,
    fr: `Salaire, puis salaire avec ce que la banque verse pour la retraite, d'après le rapport annuel 2025. La direction a aussi une voiture gratuite.`,
  },
  'polTipNote.dsb': {
    en: `Fixed pay, then fixed pay with pension and perks, from DSB's 2025 pay report.`,
    nl: `Vast loon, daarna vast loon met pensioen en extraatjes, uit het loonrapport 2025 van DSB.`,
    fr: `Rémunération fixe, puis avec retraite et avantages, d'après le rapport de rémunération 2025 de DSB.`,
  },
  'polTipNote.orsted': {
    en: `CEO since 1 February 2025. Fixed salary, then the total including bonus and shares. Both are scaled up from 11 months to a full year.`,
    nl: `CEO sinds 1 februari 2025. Vast loon, daarna het totaal met bonus en aandelen. Beide omgerekend van 11 maanden naar een volledig jaar.`,
    fr: `PDG depuis le 1er février 2025. Salaire fixe, puis le total avec bonus et actions. Les deux ramenés de 11 mois à une année entière.`,
  },
  polNote: {
    en: links => `Point at a name to see details, click it to zoom in. Yearly pay, placed on the chart as yearly ÷ months paid. Ministers and MPs are placed where an employee would take home the same net pay. Sources: ${links} and each company's report.`,
    nl: links => `Wijs een naam aan voor details, klik om in te zoomen. Jaarloon, op de grafiek geplaatst als jaarbedrag ÷ betaalde maanden. Ministers en Kamerleden staan waar een werknemer hetzelfde netto zou overhouden. Bronnen: ${links} en het verslag van elk bedrijf.`,
    fr: links => `Pointez un nom pour voir les détails, cliquez pour zoomer. Rémunération annuelle, placée sur le graphique en montant annuel ÷ mois payés. Ministres et députés sont placés là où un salarié toucherait le même net. Sources : ${links} et le rapport de chaque entreprise.`,
  },


  'comp.er': { en: `Employer contributions`, nl: `Werkgeversbijdragen`, fr: `Contributions patronales` },
  'comp.ee': { en: `ATP pension (your share)`, nl: `ATP-pensioen (jouw deel)`, fr: `Retraite ATP (votre part)` },
  'comp.am': { en: `Labour market contribution (AM-bidrag)`, nl: `Arbeidsmarktbijdrage (AM-bidrag)`, fr: `Contribution au marché du travail (AM-bidrag)` },
  'comp.stat': { en: `State income tax`, nl: `Rijksinkomstenbelasting`, fr: `Impôt d'État sur le revenu` },
  'comp.kom': { en: `Municipal tax`, nl: `Gemeentebelasting`, fr: `Impôt communal` },
  'comp.kirke': { en: `Church tax`, nl: `Kerkbelasting`, fr: `Impôt d'Église` },
  'comp.fam': { en: `Child benefits lost to your pay`, nl: `Kinderbijslag die je loon kost`, fr: `Allocations familiales perdues` },
  'er.atp': { en: `ATP pension (employer share, kr 198/month)`, nl: `ATP-pensioen (werkgeversdeel, kr 198/maand)`, fr: `Retraite ATP (part patronale, 198 kr/mois)` },
  'er.aub': { en: `AUB (training fund)`, nl: `AUB (opleidingsfonds)`, fr: `AUB (fonds de formation)` },
  'er.barsel': { en: `Barsel.dk (parental leave fund)`, nl: `Barsel.dk (fonds ouderschapsverlof)`, fr: `Barsel.dk (fonds de congé parental)` },
  'er.aes': { en: `AES (work illness insurance, office work)`, nl: `AES (verzekering beroepsziekten, kantoorwerk)`, fr: `AES (assurance maladies du travail, bureau)` },
  'er.fin': { en: `Funding charge and holiday pay admin`, nl: `Financieringsheffing en administratie vakantiegeld`, fr: `Contribution de financement et gestion des congés` },
  'bd.pi': { en: `Personal income (after ATP and AM-bidrag)`, nl: `Persoonlijk inkomen (na ATP en AM-bidrag)`, fr: `Revenu personnel (après ATP et AM-bidrag)` },
  'bd.beskAll': { en: `Employment and job deductions`, nl: `Arbeids- en jobaftrek`, fr: `Déductions pour emploi et « job »` },
  'bd.besk': { en: `Work deductions`, nl: `Arbeidsaftrekken`, fr: `Déductions liées au travail` },
  'bd.beskOnly': { en: `Employment deduction (beskæftigelsesfradrag)`, nl: `Arbeidsaftrek (beskæftigelsesfradrag)`, fr: `Déduction pour emploi (beskæftigelsesfradrag)` },
  'bd.beskSingle': { en: `Extra deduction for single parents`, nl: `Extra aftrek voor alleenstaande ouders`, fr: `Déduction supplémentaire pour parent isolé` },
  'bd.job': { en: `Job deduction (jobfradrag)`, nl: `Jobaftrek (jobfradrag)`, fr: `Déduction « job » (jobfradrag)` },
  'bd.taxable': { en: `Taxable income`, nl: `Belastbaar inkomen`, fr: `Revenu imposable` },
  'tax.bund': { en: `Basic state tax (bundskat)`, nl: `Basisbelasting van de staat (bundskat)`, fr: `Impôt d'État de base (bundskat)` },
  'tax.mellem': { en: `Middle-income tax (mellemskat)`, nl: `Middenbelasting (mellemskat)`, fr: `Impôt moyen (mellemskat)` },
  'tax.top': { en: `Top tax (topskat)`, nl: `Topbelasting (topskat)`, fr: `Impôt supérieur (topskat)` },
  'tax.toptop': { en: `Extra top tax (toptopskat)`, nl: `Extra topbelasting (toptopskat)`, fr: `Impôt supérieur en plus (toptopskat)` },

  'tip.f12': {
    en: `12 monthly salaries. Your paid holidays are part of them.`,
    nl: `12 maandlonen. Je betaalde vakantie zit erin.`,
    fr: `12 salaires mensuels. Vos congés payés en font partie.`,
  },
  'tip.f1212': {
    en: `12 months + the extra 1% holiday pay (særlig feriegodtgørelse) that most salaried employees get.`,
    nl: `12 maanden + het extra vakantiegeld van 1% (særlig feriegodtgørelse) dat de meeste bedienden krijgen.`,
    fr: `12 mois + la prime de vacances en plus de 1% (særlig feriegodtgørelse) que reçoivent la plupart des salariés.`,
  },
  'tip.jointH': { en: `Married couples`, nl: `Gehuwde koppels`, fr: `Couples mariés` },
  'tip.jointCalc': {
    en: `Your share = the couple's tax with your pay − the couple's tax if you earned nothing. If you earned nothing, your unused tax-free amount would lower your spouse's tax.`,
    nl: `Jouw deel = de belasting van het koppel met jouw loon − de belasting van het koppel als jij niets verdiende. Verdiende je niets, dan zou je ongebruikte belastingvrije bedrag de belasting van je partner verlagen.`,
    fr: `Votre part = l'impôt du couple avec votre salaire − l'impôt du couple si vous ne gagniez rien. Si vous ne gagniez rien, votre montant sans impôt inutilisé réduirait l'impôt de votre conjoint.`,
  },
  'tip.church': {
    en: avg => `Members of the Church of Denmark pay church tax on taxable income above the tax-free amount, at their municipality's rate (${avg} on average). Non-members pay nothing.`,
    nl: avg => `Leden van de Deense Volkskerk betalen kerkbelasting op het belastbaar inkomen boven het belastingvrije bedrag, aan het tarief van hun gemeente (gemiddeld ${avg}). Niet-leden betalen niets.`,
    fr: avg => `Les membres de l'Église du Danemark paient l'impôt d'Église sur le revenu imposable au-delà du montant sans impôt, au taux de leur commune (${avg} en moyenne). Les non-membres ne paient rien.`,
  },
  'tip.komRule': {
    en: (lo, hi) => `Each municipality sets its own rate on taxable income above the tax-free amount: from ${lo} to ${hi} in 2026. It is the biggest tax on a Danish salary.`,
    nl: (lo, hi) => `Elke gemeente kiest haar eigen tarief op het belastbaar inkomen boven het belastingvrije bedrag: van ${lo} tot ${hi} in 2026. Het is de grootste belasting op een Deens loon.`,
    fr: (lo, hi) => `Chaque commune fixe son taux sur le revenu imposable au-delà du montant sans impôt : de ${lo} à ${hi} en 2026. C'est le plus gros impôt sur un salaire danois.`,
  },
  'tip.costShort': {
    en: `Gross salary + your employer's fixed charges.`,
    nl: `Brutoloon + de vaste lasten van je werkgever.`,
    fr: `Salaire brut + les charges fixes de votre employeur.`,
  },
  'tip.er': {
    en: `Danish employers don't pay a percentage of your salary for social security. They pay small fixed amounts each year per full-time employee, the same at any salary.`,
    nl: `Deense werkgevers betalen geen percentage van je loon voor sociale zekerheid. Ze betalen kleine vaste bedragen per jaar per voltijdse werknemer, bij elk loon hetzelfde.`,
    fr: `Les employeurs danois ne paient pas un pourcentage de votre salaire pour la sécurité sociale. Ils paient de petits montants fixes par an et par salarié à temps plein, les mêmes quel que soit le salaire.`,
  },
  'tip.erM': {
    en: `The work illness insurance (AES) depends on the sector; we use finance and business services (kr 457). Work accident insurance, which is required, and the usual pension through work are left out.`,
    nl: `De verzekering voor beroepsziekten (AES) hangt af van de sector; we gebruiken financiële en zakelijke diensten (kr 457). De verplichte verzekering voor arbeidsongevallen en het gebruikelijke pensioen via het werk zijn weggelaten.`,
    fr: `L'assurance maladies du travail (AES) dépend du secteur ; nous prenons la finance et les services aux entreprises (457 kr). L'assurance accidents du travail, obligatoire, et la retraite habituelle par le travail sont laissées de côté.`,
  },
  'tip.ee': {
    en: (ee, er) => `ATP is a small extra pension that everyone gets: ${ee} a month from you, ${er} from your employer, if you work 117 hours a month or more. It is taken off before the labour market contribution and tax.`,
    nl: (ee, er) => `ATP is een klein aanvullend pensioen dat iedereen krijgt: ${ee} per maand van jou, ${er} van je werkgever, als je 117 uur per maand of meer werkt. Het gaat eraf voor de arbeidsmarktbijdrage en de belasting.`,
    fr: (ee, er) => `L'ATP est une petite retraite complémentaire pour tous : ${ee} par mois de votre part, ${er} de votre employeur, si vous travaillez 117 heures par mois ou plus. Elle est retirée avant la contribution au marché du travail et l'impôt.`,
  },
  'tip.am': {
    en: `The labour market contribution (AM-bidrag): 8% of your gross pay (after ATP), taken before any other tax. Nothing is tax-free and there is no maximum.`,
    nl: `De arbeidsmarktbijdrage (AM-bidrag): 8% van je brutoloon (na ATP), afgehouden voor elke andere belasting. Niets is belastingvrij en er is geen maximum.`,
    fr: `La contribution au marché du travail (AM-bidrag) : 8% de votre salaire brut (après ATP), prise avant tout autre impôt. Rien n'est exonéré et il n'y a pas de maximum.`,
  },
  'tip.pi': {
    en: calc => `Gross − ATP − labour market contribution${calc}. The state taxes (basic, middle-income, top and extra top) are worked out on this.`,
    nl: calc => `Bruto − ATP − arbeidsmarktbijdrage${calc}. De staatsbelastingen (basis, midden, top en extra top) worden hierop berekend.`,
    fr: calc => `Brut − ATP − contribution au marché du travail${calc}. Les impôts d'État (de base, moyen, supérieur et supérieur en plus) se calculent sur ce montant.`,
  },
  'tip.besk': {
    en: (max, jobLo, jobMax, single) => `Employment deduction: 12.75% of pay is not taxed, up to ${max}. Job deduction: 4.5% of pay above ${jobLo}, up to ${jobMax}. Single parents get 11.5% more, up to ${single}. These only lower municipal and church tax, so they save you about 25% of their amount.`,
    nl: (max, jobLo, jobMax, single) => `Arbeidsaftrek: 12,75% van het loon wordt niet belast, tot ${max}. Jobaftrek: 4,5% van het loon boven ${jobLo}, tot ${jobMax}. Alleenstaande ouders krijgen 11,5% extra, tot ${single}. Ze verlagen alleen de gemeente- en kerkbelasting, dus besparen ze je ongeveer 25% van hun bedrag.`,
    fr: (max, jobLo, jobMax, single) => `Déduction pour emploi : 12,75% du salaire ne sont pas imposés, jusqu'à ${max}. Déduction « job » : 4,5% du salaire au-delà de ${jobLo}, jusqu'à ${jobMax}. Les parents seuls ont 11,5% de plus, jusqu'à ${single}. Elles ne réduisent que l'impôt communal et d'Église, et vous font donc économiser environ 25% de leur montant.`,
  },
  'tip.taxable': {
    en: calc => `Personal income − work deductions${calc}. Municipal and church tax are charged on this, above the tax-free amount.`,
    nl: calc => `Persoonlijk inkomen − arbeidsaftrekken${calc}. Gemeente- en kerkbelasting worden hierop berekend, boven het belastingvrije bedrag.`,
    fr: calc => `Revenu personnel − déductions liées au travail${calc}. L'impôt communal et d'Église portent sur ce montant, au-delà du montant sans impôt.`,
  },
  'tip.kom': {
    en: (name, rate, pf) => `${name ? `${name} charges ${rate}` : `Rate ${rate}`} of taxable income above the tax-free amount of ${pf}.`,
    nl: (name, rate, pf) => `${name ? `${name} rekent ${rate}` : `Tarief ${rate}`} op het belastbaar inkomen boven het belastingvrije bedrag van ${pf}.`,
    fr: (name, rate, pf) => `${name ? `${name} prélève ${rate}` : `Taux de ${rate}`} du revenu imposable au-delà du montant sans impôt de ${pf}.`,
  },
  'tip.statShort': {
    en: `A basic state tax (bundskat) of 12.01% above the tax-free amount, then the middle-income tax, top tax and extra top tax on high incomes.`,
    nl: `Een basisbelasting van de staat (bundskat) van 12,01% boven het belastingvrije bedrag, daarna de middenbelasting, topbelasting en extra topbelasting op hoge inkomens.`,
    fr: `Un impôt d'État de base (bundskat) de 12,01% au-delà du montant sans impôt, puis l'impôt moyen, l'impôt supérieur et l'impôt supérieur en plus sur les hauts revenus.`,
  },
  'tip.statM': {
    en: (m, tp, tt) => `On personal income: basic state tax above the tax-free amount, middle-income tax above ${m}, top tax above ${tp}, extra top tax above ${tt}.`,
    nl: (m, tp, tt) => `Op het persoonlijk inkomen: basisbelasting boven het belastingvrije bedrag, middenbelasting boven ${m}, topbelasting boven ${tp}, extra topbelasting boven ${tt}.`,
    fr: (m, tp, tt) => `Sur le revenu personnel : impôt de base au-delà du montant sans impôt, impôt moyen au-delà de ${m}, impôt supérieur au-delà de ${tp}, impôt supérieur en plus au-delà de ${tt}.`,
  },
  'tip.yourShare': { en: `Your share for the couple`, nl: `Jouw deel voor het koppel`, fr: `Votre part pour le couple` },
  'tip.loft': {
    en: (loft, r) => `Your municipal rate pushes municipal tax + basic state tax + middle-income tax above the ${loft} ceiling, so the middle-income tax is lowered to ${r}.`,
    nl: (loft, r) => `Door je gemeentetarief komen gemeentebelasting + basisbelasting + middenbelasting boven het plafond van ${loft}, dus wordt de middenbelasting verlaagd tot ${r}.`,
    fr: (loft, r) => `Votre taux communal fait passer impôt communal + impôt de base + impôt moyen au-dessus du plafond de ${loft} : l'impôt moyen est donc ramené à ${r}.`,
  },
  'tip.fam': {
    en: (child, lo, green, greenLo) => `Child benefit (børne- og ungeydelse, here ${child} a year per child aged 7 to 14) goes down by 2% of your income above ${lo}. The parents' green check (${green} per child, for two at most) goes down by 7.5% of your income above ${greenLo}. In a couple, each parent gets half, cut based on their own income. What your pay takes away is counted as tax.`,
    nl: (child, lo, green, greenLo) => `Kinderbijslag (børne- og ungeydelse, hier ${child} per jaar per kind van 7 tot 14) daalt met 2% van je inkomen boven ${lo}. De groene cheque voor ouders (${green} per kind, voor maximaal twee) daalt met 7,5% van je inkomen boven ${greenLo}. In een koppel krijgt elke ouder de helft, verminderd op basis van het eigen inkomen. Wat je loon wegneemt, telt als belasting.`,
    fr: (child, lo, green, greenLo) => `Les allocations familiales (børne- og ungeydelse, ici ${child} par an par enfant de 7 à 14 ans) baissent de 2% de votre revenu au-delà de ${lo}. Le chèque vert des parents (${green} par enfant, pour deux au plus) baisse de 7,5% de votre revenu au-delà de ${greenLo}. Dans un couple, chaque parent en touche la moitié, réduite selon son propre revenu. Ce que votre salaire fait perdre compte comme un impôt.`,
  },
  'tip.famBenefit': { en: `Your child benefit`, nl: `Jouw kinderbijslag`, fr: `Vos allocations familiales` },
  'tip.famGreen': { en: `Your green check for children`, nl: `Jouw groene cheque voor kinderen`, fr: `Votre chèque vert pour enfants` },
  'tip.famCut': { en: `lost to your income`, nl: `verloren door je inkomen`, fr: `perdu à cause de votre revenu` },
  'tip.vatM': {
    en: `Denmark has one 25% rate. Rent, healthcare and public transport have no VAT. We ignore that here, so the real VAT you pay is probably lower.`,
    nl: `Denemarken heeft één tarief van 25%. Op huur, gezondheidszorg en openbaar vervoer zit geen btw. Dat negeren we hier, dus de echte btw die je betaalt ligt waarschijnlijk lager.`,
    fr: `Le Danemark a un taux unique de 25%. Le loyer, la santé et les transports publics n'ont pas de TVA. Nous l'ignorons ici, la TVA que vous payez vraiment est donc sans doute plus basse.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross salary − ATP − labour market contribution − state, municipal and church tax − child benefits you lose, + or − the benefits your pay changes.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Brutoloon − ATP − arbeidsmarktbijdrage − rijks-, gemeente- en kerkbelasting − kinderbijslag die je verliest, + of − de steun die door je loon verandert.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Salaire brut − ATP − contribution au marché du travail − impôts d'État, communal et d'Église − allocations familiales perdues, + ou − les aides que votre salaire change.`,
  },

  refEyebrow: { en: `Rules used · income year 2026`, nl: `Gebruikte regels · inkomstenjaar 2026`, fr: `Règles utilisées · revenus 2026` },
  'ref.er': {
    en: { h: `1 · Employer charges`, li: [
      `No percentage of your salary. Fixed amounts per full-time employee per year: ATP pension <span class="num">kr 2,376</span>, AUB training fund <span class="num">kr 2,821</span>, Barsel.dk parental leave fund <span class="num">kr 2,200</span>, funding charge <span class="num">kr 328</span>, holiday pay admin <span class="num">kr 20</span>, AES work illness insurance (office) <span class="num">kr 457</span>`,
      `Total <span class="num">kr 8,202</span> a year, whatever the salary.`,
    ] },
    nl: { h: `1 · Werkgeverslasten`, li: [
      `Geen percentage van je loon. Vaste bedragen per voltijdse werknemer per jaar: ATP-pensioen <span class="num">kr 2.376</span>, opleidingsfonds AUB <span class="num">kr 2.821</span>, fonds voor ouderschapsverlof Barsel.dk <span class="num">kr 2.200</span>, financieringsheffing <span class="num">kr 328</span>, administratie vakantiegeld <span class="num">kr 20</span>, AES verzekering beroepsziekten (kantoor) <span class="num">kr 457</span>`,
      `Totaal <span class="num">kr 8.202</span> per jaar, wat het loon ook is.`,
    ] },
    fr: { h: `1 · Charges patronales`, li: [
      `Pas de pourcentage du salaire. Montants fixes par salarié à temps plein et par an : retraite ATP <span class="num">2 376 kr</span>, fonds de formation AUB <span class="num">2 821 kr</span>, fonds de congé parental Barsel.dk <span class="num">2 200 kr</span>, contribution de financement <span class="num">328 kr</span>, gestion des congés <span class="num">20 kr</span>, AES assurance maladies du travail (bureau) <span class="num">457 kr</span>`,
      `Total <span class="num">8 202 kr</span> par an, quel que soit le salaire.`,
    ] },
  },
  'ref.am': {
    en: { h: `2 · ATP pension and labour market contribution`, li: [
      `ATP (a small extra pension): <span class="num">kr 99</span> a month from the employee, kr 198 from the employer (if you work 117 hours a month or more).`,
      `Labour market contribution (AM-bidrag): <span class="num">8%</span> of gross pay after ATP. What is left is your "personal income".`,
    ] },
    nl: { h: `2 · ATP-pensioen en arbeidsmarktbijdrage`, li: [
      `ATP (een klein aanvullend pensioen): <span class="num">kr 99</span> per maand van de werknemer, kr 198 van de werkgever (als je 117 uur per maand of meer werkt).`,
      `Arbeidsmarktbijdrage (AM-bidrag): <span class="num">8%</span> van het brutoloon na ATP. Wat overblijft, is je "persoonlijk inkomen".`,
    ] },
    fr: { h: `2 · Retraite ATP et contribution au marché du travail`, li: [
      `ATP (une petite retraite complémentaire) : <span class="num">99 kr</span> par mois pour le salarié, 198 kr pour l'employeur (si vous travaillez 117 heures par mois ou plus).`,
      `Contribution au marché du travail (AM-bidrag) : <span class="num">8%</span> du salaire brut après ATP. Le reste forme votre « revenu personnel ».`,
    ] },
  },
  'ref.taxable': {
    en: br => ({ h: `3 · Deductions and state tax`, li: [
      `Tax-free amount <span class="num">kr 54,100</span>, for municipal tax, church tax and the basic state tax.`,
      `Employment deduction <span class="num">12.75%</span> up to kr 63,300; job deduction 4.5% above kr 235,200, up to kr 3,100; single parents +11.5% up to kr 50,600.`,
      `State tax on personal income after the labour market contribution. The higher part of your income is taxed at a higher rate (basic tax, then + middle-income tax, + top tax, + extra top tax):${br}`,
    ] }),
    nl: br => ({ h: `3 · Aftrekken en rijksbelasting`, li: [
      `Belastingvrij bedrag <span class="num">kr 54.100</span>, voor gemeentebelasting, kerkbelasting en de basisbelasting van de staat.`,
      `Arbeidsaftrek <span class="num">12,75%</span> tot kr 63.300; jobaftrek 4,5% boven kr 235.200, tot kr 3.100; alleenstaande ouders +11,5% tot kr 50.600.`,
      `Rijksbelasting op het persoonlijk inkomen na de arbeidsmarktbijdrage. Het hogere deel van je inkomen wordt zwaarder belast (basisbelasting, dan + middenbelasting, + topbelasting, + extra topbelasting):${br}`,
    ] }),
    fr: br => ({ h: `3 · Déductions et impôt d'État`, li: [
      `Montant sans impôt <span class="num">54 100 kr</span>, pour l'impôt communal, l'impôt d'Église et l'impôt d'État de base.`,
      `Déduction pour emploi <span class="num">12,75%</span> jusqu'à 63 300 kr ; déduction « job » 4,5% au-delà de 235 200 kr, jusqu'à 3 100 kr ; parents seuls +11,5% jusqu'à 50 600 kr.`,
      `Impôt d'État sur le revenu personnel après la contribution au marché du travail. La partie haute du revenu est taxée à un taux plus élevé (impôt de base, puis + impôt moyen, + impôt supérieur, + impôt supérieur en plus) :${br}`,
    ] }),
  },
  'ref.levels': {
    en: { h: `4 · Municipal and church tax, tax ceiling`, li: [
      `Municipal tax from <span class="num">23.39%</span> (Copenhagen) to <span class="num">26.30%</span>, 25.05% on average; church tax 0.38% to 1.30% for members. Rates for all 98 municipalities from Statistics Denmark (PSKAT).`,
      `Ceiling of <span class="num">44.57%</span> on municipal tax + basic state tax + middle-income tax together (church tax not included): above it, the middle-income tax is lowered. The top tax and extra top tax are outside the ceiling, so the highest rate is 57.07% before the labour market contribution.`,
    ] },
    nl: { h: `4 · Gemeente- en kerkbelasting, belastingplafond`, li: [
      `Gemeentebelasting van <span class="num">23,39%</span> (Kopenhagen) tot <span class="num">26,30%</span>, gemiddeld 25,05%; kerkbelasting 0,38% tot 1,30% voor leden. Tarieven van alle 98 gemeenten van Statistics Denmark (PSKAT).`,
      `Plafond van <span class="num">44,57%</span> op gemeentebelasting + basisbelasting + middenbelasting samen (zonder kerkbelasting): daarboven wordt de middenbelasting verlaagd. De topbelasting en extra topbelasting vallen buiten het plafond, dus het hoogste tarief is 57,07% voor de arbeidsmarktbijdrage.`,
    ] },
    fr: { h: `4 · Impôt communal et d'Église, plafond`, li: [
      `Impôt communal de <span class="num">23,39%</span> (Copenhague) à <span class="num">26,30%</span>, 25,05% en moyenne ; impôt d'Église de 0,38% à 1,30% pour les membres. Taux des 98 communes selon Statistics Denmark (PSKAT).`,
      `Plafond de <span class="num">44,57%</span> sur impôt communal + impôt de base + impôt moyen ensemble (sans impôt d'Église) : au-delà, l'impôt moyen est réduit. L'impôt supérieur et l'impôt supérieur en plus sont hors plafond : le taux le plus haut est donc de 57,07% avant la contribution au marché du travail.`,
    ] },
  },
  'ref.fam': {
    en: { h: `6 · Children`, li: [
      `Children don't lower your tax. Child benefit per year: <span class="num">kr 21,480</span> (0 to 2), kr 16,992 (3 to 6), kr 13,368 (7 to 17); this page uses kr 13,368.`,
      `It goes down by <span class="num">2%</span> of each parent's income above kr 961,100. The parents' green check (kr 240 per child, for two at most) goes down by 7.5% above kr 498,200.`,
    ] },
    nl: { h: `6 · Kinderen`, li: [
      `Kinderen verlagen je belasting niet. Kinderbijslag per jaar: <span class="num">kr 21.480</span> (0 tot 2), kr 16.992 (3 tot 6), kr 13.368 (7 tot 17); deze pagina gebruikt kr 13.368.`,
      `Hij daalt met <span class="num">2%</span> van het inkomen van elke ouder boven kr 961.100. De groene cheque voor ouders (kr 240 per kind, voor maximaal twee) daalt met 7,5% boven kr 498.200.`,
    ] },
    fr: { h: `6 · Enfants`, li: [
      `Les enfants ne réduisent pas l'impôt. Allocations familiales par an : <span class="num">21 480 kr</span> (0 à 2 ans), 16 992 kr (3 à 6 ans), 13 368 kr (7 à 17 ans) ; cette page utilise 13 368 kr.`,
      `Elles baissent de <span class="num">2%</span> du revenu de chaque parent au-delà de 961 100 kr. Le chèque vert des parents (240 kr par enfant, pour deux au plus) baisse de 7,5% au-delà de 498 200 kr.`,
    ] },
  },
  'ref.vat': {
    en: { h: `7 · VAT on spending`, li: [
      `VAT is the tax included in shop prices. One rate, <span class="num">25%</span>. We act as if you spend all your net pay.`,
      `The VAT hidden in a price = price × 25 / 125 = <span class="num">20%</span> of what you pay.`,
    ] },
    nl: { h: `7 · Btw op uitgaven`, li: [
      `Btw is de belasting die in winkelprijzen zit. Eén tarief, <span class="num">25%</span>. We doen alsof je je hele nettoloon uitgeeft.`,
      `De btw die in een prijs zit = prijs × 25 / 125 = <span class="num">20%</span> van wat je betaalt.`,
    ] },
    fr: { h: `7 · TVA sur les dépenses`, li: [
      `La TVA est l'impôt compris dans les prix en magasin. Un seul taux, <span class="num">25%</span>. Nous faisons comme si vous dépensiez tout votre salaire net.`,
      `La TVA cachée dans un prix = prix × 25 / 125 = <span class="num">20%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `8 · Ministers and MPs`, li: [
      `Ministers (rules from before 2026, from 1 April 2026): <span class="num">kr 1,624,503</span>, kr 1,786,953 for finance, foreign and number two, kr 2,030,629 for the Prime Minister, plus kr 73,304 with no tax. Taxed like a salary, no ATP pension.`,
      `MPs elected before 2026: <span class="num">kr 830,675</span> taxed + kr 73,304 not taxed. First elected in 2026: <span class="num">kr 1,140,700</span>, all taxed.`,
    ] },
    nl: { h: `8 · Ministers en Kamerleden`, li: [
      `Ministers (regels van voor 2026, vanaf 1 april 2026): <span class="num">kr 1.624.503</span>, kr 1.786.953 voor Financiën, Buitenlandse Zaken en nummer twee, kr 2.030.629 voor de premier, plus kr 73.304 zonder belasting. Belast als een loon, geen ATP-pensioen.`,
      `Kamerleden verkozen voor 2026: <span class="num">kr 830.675</span> belast + kr 73.304 onbelast. Voor het eerst verkozen in 2026: <span class="num">kr 1.140.700</span>, volledig belast.`,
    ] },
    fr: { h: `8 · Ministres et députés`, li: [
      `Ministres (règles d'avant 2026, au 1er avril 2026) : <span class="num">1 624 503 kr</span>, 1 786 953 kr pour les Finances, les Affaires étrangères et le numéro deux, 2 030 629 kr pour le chef du gouvernement, plus 73 304 kr sans impôt. Imposés comme un salaire, sans retraite ATP.`,
      `Députés élus avant 2026 : <span class="num">830 675 kr</span> imposés + 73 304 kr non imposés. Élus pour la première fois en 2026 : <span class="num">1 140 700 kr</span>, entièrement imposés.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Pension through work (usually 12% to 17% of pay, partly paid by you, and not taxed), work accident insurance, union and unemployment insurance fees, the deduction for travel to work, income from savings and taxes on property.`,
      `The one-off 2026 family check with no tax on it, which is based on 2025 income.`,
      `Extra child payments for single parents (børnetilskud): kr 6,964 a year per child + kr 7,096 per home. They don't change with your pay.`,
      `Student grants (SU), unemployment benefit next to part-time work, and money for medicine or children's activities for people on kontanthjælp. These can also shrink when you earn more.`,
      `The figures are your final tax for the year, not the tax taken from your pay each month.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Pensioen via het werk (meestal 12% tot 17% van het loon, deels door jou betaald, en niet belast), verzekering voor arbeidsongevallen, bijdragen aan vakbond en werkloosheidskas, aftrek voor woon-werkverkeer, inkomen uit spaargeld en belastingen op vastgoed.`,
      `De eenmalige onbelaste gezinscheque van 2026, die op het inkomen van 2025 gebaseerd is.`,
      `Extra kindergeld voor alleenstaande ouders (børnetilskud): kr 6.964 per jaar per kind + kr 7.096 per gezin. Dat verandert niet met je loon.`,
      `Studiebeurzen (SU), een werkloosheidsuitkering naast deeltijds werk, en geld voor medicijnen of activiteiten van kinderen bij kontanthjælp. Ook die kunnen krimpen als je meer verdient.`,
      `De bedragen zijn je uiteindelijke belasting voor het jaar, niet de belasting die elke maand van je loon gaat.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Retraite par le travail (en général 12% à 17% du salaire, en partie payée par vous, et non imposée), assurance accidents du travail, cotisations syndicales et de caisse de chômage, déduction pour trajets, revenus de l'épargne et impôts sur les biens.`,
      `Le chèque familles ponctuel de 2026, sans impôt, calculé sur les revenus 2025.`,
      `Les versements en plus pour les parents isolés (børnetilskud) : 6 964 kr par an et par enfant + 7 096 kr par foyer. Ils ne changent pas avec le salaire.`,
      `Les bourses d'études (SU), le chômage à côté d'un temps partiel, et l'argent pour les médicaments ou les activités des enfants des personnes à la kontanthjælp. Ils peuvent aussi baisser quand vous gagnez plus.`,
      `Les montants sont votre impôt final de l'année, pas la retenue de chaque mois.`,
    ] },
  },
  inheritLink: {
    en: `What you'd pay on what you inherit, by relationship →`,
    nl: `Wat je zou betalen op wat je erft, per verwantschap →`,
    fr: `Ce que vous paieriez sur un héritage, par lien de parenté →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your actual tax assessment (årsopgørelse) decides.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je echte belastingafrekening (årsopgørelse) is bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seul votre avis d'imposition (årsopgørelse) fait foi.`,
  },
  'src.skatRates': { en: `Skattestyrelsen: state tax rates 2026`, nl: `Skattestyrelsen: rijksbelasting 2026`, fr: `Skattestyrelsen : impôt d'État 2026` },
  'src.rsm': { en: `RSM: rates and limits 2025/2026`, nl: `RSM: tarieven en grenzen 2025/2026`, fr: `RSM : taux et seuils 2025/2026` },
  'src.themis': { en: `Themis: amounts in tax law 2026`, nl: `Themis: bedragen in de belastingwet 2026`, fr: `Themis : montants fiscaux 2026` },
  'src.besk': { en: `Skattestyrelsen: employment and job deductions 2026`, nl: `Skattestyrelsen: arbeids- en jobaftrek 2026`, fr: `Skattestyrelsen : déductions pour emploi 2026` },
  'src.pskat': { en: `Statistics Denmark: municipal and church tax (PSKAT)`, nl: `Statistics Denmark: gemeente- en kerkbelasting (PSKAT)`, fr: `Statistics Denmark : impôt communal et d'Église (PSKAT)` },
  'src.atp': { en: `borger.dk: ATP rates 2026`, nl: `borger.dk: ATP-tarieven 2026`, fr: `borger.dk : taux ATP 2026` },
  'src.sb': { en: `Virk: employer contribution rates 2026`, nl: `Virk: werkgeversbijdragen 2026`, fr: `Virk : contributions patronales 2026` },
  'src.aes': { en: `Virk: AES rates 2026`, nl: `Virk: AES-tarieven 2026`, fr: `Virk : taux AES 2026` },
  'src.bu': { en: `borger.dk: child benefit`, nl: `borger.dk: kinderbijslag`, fr: `borger.dk : allocations familiales` },
  'src.green': { en: `Skattestyrelsen: green check`, nl: `Skattestyrelsen: groene cheque`, fr: `Skattestyrelsen : chèque vert` },
  'src.vat': { en: `Skattestyrelsen: VAT`, nl: `Skattestyrelsen: btw`, fr: `Skattestyrelsen : TVA` },
  'src.wages': { en: `Statistics Denmark: earnings 2025`, nl: `Statistics Denmark: lonen 2025`, fr: `Statistics Denmark : salaires 2025` },
  'src.minPay': { en: `Prime Minister's Office: ministers' pay`, nl: `Kabinet van de premier: loon van ministers`, fr: `Services du Premier ministre : rémunération des ministres` },
  'src.mpPay': { en: `Folketinget: MPs' terms`, nl: `Folketinget: voorwaarden van Kamerleden`, fr: `Folketinget : conditions des députés` },
  'src.nb': { en: `Danmarks Nationalbank: annual report 2025`, nl: `Danmarks Nationalbank: jaarverslag 2025`, fr: `Danmarks Nationalbank : rapport annuel 2025` },
  'src.dsb': { en: `DSB: remuneration report 2025`, nl: `DSB: vergoedingsrapport 2025`, fr: `DSB : rapport de rémunération 2025` },
  'src.orsted': { en: `Ørsted: remuneration report 2025`, nl: `Ørsted: vergoedingsrapport 2025`, fr: `Ørsted : rapport de rémunération 2025` },

  'gap.polAm': { en: `We assume ministers and MPs pay the 8% labour market contribution and nothing for the ATP pension. This comes from a 2008 answer in parliament, not a current rule.`, nl: `We gaan ervan uit dat ministers en Kamerleden de arbeidsmarktbijdrage van 8% betalen en niets voor het ATP-pensioen. Dat komt uit een antwoord in het parlement uit 2008, niet uit een actuele regel.`, fr: `Nous supposons que ministres et députés paient la contribution de 8% au marché du travail et rien pour la retraite ATP. Cela vient d'une réponse au parlement de 2008, pas d'une règle actuelle.` },
  'gap.mpOld': { en: `Pay of MPs under the old rules: 830,675 kr., worked out as a minister's total pay minus the minister's part, from the ministers' fact sheet. It isn't published as such.`, nl: `Loon van Kamerleden onder de oude regels: 830.675 kr., berekend als het totale loon van een minister min het ministersdeel, uit de factsheet voor ministers. Het is niet als zodanig gepubliceerd.`, fr: `Indemnité des députés sous les anciennes règles : 830 675 kr., calculée comme le total d'un ministre moins la part de ministre, d'après la fiche des ministres. Elle n'est pas publiée telle quelle.` },
  'gap.minNew': { en: `Ministers are shown under the rules from before 2026. Ministers appointed for the first time after the 2026 election earn more (up to 2,620,499 kr. for the Prime Minister) with no untaxed expense money.`, nl: `Ministers staan erin volgens de regels van voor 2026. Wie na de verkiezingen van 2026 voor het eerst minister wordt, verdient meer (tot 2.620.499 kr. voor de premier) zonder onbelast onkostengeld.`, fr: `Les ministres suivent les règles d'avant 2026. Ceux nommés pour la première fois après l'élection de 2026 gagnent plus (jusqu'à 2 620 499 kr. pour le chef du gouvernement) sans argent pour frais non imposé.` },
  'gap.nbSplit': { en: `Nationalbank governor: 5.1 million kr. in total for 2025. The 4.3 million kr. salary without pension is our own estimate, taking the pension off in proportion.`, nl: `Gouverneur van de Nationalbank: in totaal 5,1 miljoen kr. voor 2025. Het loon zonder pensioen van 4,3 miljoen kr. is onze eigen schatting, met het pensioen naar verhouding afgetrokken.`, fr: `Gouverneur de la Nationalbank : 5,1 millions kr. au total pour 2025. Le salaire de 4,3 millions kr. hors retraite est notre propre estimation, la retraite étant retirée au prorata.` },
  'gap.orsted': { en: `Ørsted CEO: the 2025 pay covered 11 months, and we scaled it up to a full year.`, nl: `CEO van Ørsted: het loon voor 2025 dekte 11 maanden, en wij hebben het omgerekend naar een volledig jaar.`, fr: `PDG d'Ørsted : la rémunération 2025 couvrait 11 mois, et nous l'avons ramenée à une année entière.` },
  'gap.childAge': { en: `Every child gets the child benefit amount for ages 7 to 14 (13,368 kr. a year). Children under 7 get more, up to 21,480 kr. a year.`, nl: `Elk kind krijgt de kinderbijslag voor 7 tot 14 jaar (13.368 kr. per jaar). Kinderen onder 7 krijgen meer, tot 21.480 kr. per jaar.`, fr: `Chaque enfant reçoit le montant d'allocations des 7 à 14 ans (13 368 kr. par an). Les moins de 7 ans touchent davantage, jusqu'à 21 480 kr. par an.` },
  'gap.senior': { en: `The extra deduction for workers close to the state pension age is not included.`, nl: `De extra aftrek voor werknemers dicht bij de pensioenleeftijd zit er niet in.`, fr: `La déduction en plus pour les salariés proches de l'âge de la retraite n'est pas incluse.` },
  'gap.erFunds': { en: `Employer charges assume a full-time job in the private sector: full ATP and fixed amounts per full-time employee, with the office rate for work illness insurance (457 kr.). Other sectors pay other rates.`, nl: `De werkgeverslasten gaan uit van een voltijdse job in de privésector: volledige ATP en vaste bedragen per voltijdse werknemer, met het kantoortarief voor de verzekering tegen beroepsziekten (457 kr.). Andere sectoren betalen andere tarieven.`, fr: `Les charges patronales supposent un emploi à temps plein dans le privé : ATP complète et montants fixes par salarié à temps plein, au taux bureau de l'assurance maladies du travail (457 kr.). D'autres secteurs paient d'autres taux.` },
  'gap.notIncl': {
    en: `Pension through work, union and unemployment insurance fees, the travel-to-work deduction, the 2026 family check, student grants (SU), and small extras for people on kontanthjælp are left out. See "What's not included".`,
    nl: `Pensioen via het werk, bijdragen aan vakbond en werkloosheidskas, de aftrek voor woon-werkverkeer, de gezinscheque van 2026, studiebeurzen (SU) en kleine extra's bij kontanthjælp zijn weggelaten. Zie "Wat niet is meegerekend".`,
    fr: `Retraite par le travail, cotisations syndicales et de caisse de chômage, déduction pour trajets, chèque familles 2026, bourses d'études (SU) et petits suppléments de la kontanthjælp sont laissés de côté. Voir « Ce qui n'est pas inclus ».`,
  },

  // Zones
  'zone.taxStart': {
    en: `Income tax starts`,
    nl: `Inkomstenbelasting begint`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.taxStart': {
    en: z => `Why does tax jump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom springt de belasting omhoog tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi l'impôt bondit-il entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.taxStart': {
    en: (z, pf, joint) => `Below ${z.from}, only the 8% labour market contribution (AM-bidrag) is taken. Everyone has ${pf} a year free of income tax.${joint ? ' Your spouse leaves some or all of theirs unused, and it goes to you, so your tax starts later than for a single person.' : ''} The basic state tax (bundskat) starts first, at ${z.from}. Municipal tax starts at ${z.to}, because the deductions for working come off before it.`,
    nl: (z, pf, joint) => `Onder ${z.from} gaat er alleen de arbeidsmarktbijdrage van 8% (AM-bidrag) af. Iedereen heeft ${pf} per jaar vrij van inkomstenbelasting.${joint ? ' Je partner gebruikt het eigen bedrag niet of niet helemaal, en de rest gaat naar jou. Daarom begint je belasting later dan bij een alleenstaande.' : ''} Eerst begint de basisbelasting van de staat (bundskat), bij ${z.from}. De gemeentebelasting begint bij ${z.to}, omdat de aftrekken voor werkenden er eerst af gaan.`,
    fr: (z, pf, joint) => `Sous ${z.from}, seule la contribution de 8% au marché du travail (AM-bidrag) est prise. Chacun a ${pf} par an sans impôt sur le revenu.${joint ? ' Votre conjoint n\'utilise pas tout le sien, et le reste vous revient : votre impôt commence donc plus tard que pour une personne seule.' : ''} L'impôt d'État de base (bundskat) commence en premier, à ${z.from}. L'impôt communal commence à ${z.to}, car les déductions liées au travail sont retirées avant.`,
  },
  'zone.barsel': {
    en: `Barsel.dk contribution`,
    nl: `Bijdrage Barsel.dk`,
    fr: `Contribution Barsel.dk`,
  },
  'zoneTitle.barsel': {
    en: z => `Why the sudden loss at ${z.from}?`,
    nl: z => `Waarom het plotse verlies bij ${z.from}?`,
    fr: z => `Pourquoi cette perte soudaine à ${z.from} ?`,
  },
  'zoneBody.barsel': {
    en: (z, fee, lim) => `Once your profit is above ${lim} a year, you pay ${fee} a year to Barsel.dk, the fund that tops up parental leave pay. It is all or nothing: one krone over the limit and the whole amount is due. It lowers your taxable profit, so it costs you a bit less than that. Above the limit it stays the same.`,
    nl: (z, fee, lim) => `Zodra je winst boven ${lim} per jaar komt, betaal je ${fee} per jaar aan Barsel.dk, het fonds dat de uitkering bij ouderschapsverlof aanvult. Het is alles of niets: één kroon boven de grens en je betaalt het hele bedrag. Het verlaagt je belastbare winst, dus het kost je iets minder dan dat. Boven de grens blijft het gelijk.`,
    fr: (z, fee, lim) => `Dès que votre bénéfice dépasse ${lim} par an, vous payez ${fee} par an à Barsel.dk, le fonds qui complète les indemnités de congé parental. C'est tout ou rien : une couronne de trop et le montant entier est dû. Il réduit votre bénéfice imposable, donc il vous coûte un peu moins. Au-delà du seuil, il ne change plus.`,
  },
  'zone.beskSingle': {
    en: `Single parent deduction full`,
    nl: `Aftrek alleenstaande ouder vol`,
    fr: `Déduction parent isolé au maximum`,
  },
  'zoneTitle.beskSingle': {
    en: z => `Why the small step at ${z.from}?`,
    nl: z => `Waarom de kleine sprong bij ${z.from}?`,
    fr: z => `Pourquoi la petite marche à ${z.from} ?`,
  },
  'zoneBody.beskSingle': {
    en: (z, rate, max) => `As a single parent, you get an extra deduction of ${rate} of what you earn. It stops growing at ${max} a year. Below ${z.from}, part of each extra krone is free of municipal tax. Above it, that part is taxed.`,
    nl: (z, rate, max) => `Als alleenstaande ouder krijg je een extra aftrek van ${rate} van wat je verdient. Die groeit niet meer vanaf ${max} per jaar. Onder ${z.from} is een deel van elke extra kroon vrij van gemeentebelasting. Daarboven wordt dat deel belast.`,
    fr: (z, rate, max) => `En tant que parent seul, vous avez une déduction en plus de ${rate} de ce que vous gagnez. Elle s'arrête à ${max} par an. Sous ${z.from}, une partie de chaque couronne en plus échappe à l'impôt communal. Au-delà, cette partie est imposée.`,
  },
  'zone.beskMax': {
    en: `Work deduction full`,
    nl: `Arbeidsaftrek vol`,
    fr: `Déduction pour emploi au maximum`,
  },
  'zoneTitle.beskMax': {
    en: z => `Why the small step at ${z.from}?`,
    nl: z => `Waarom de kleine sprong bij ${z.from}?`,
    fr: z => `Pourquoi la petite marche à ${z.from} ?`,
  },
  'zoneBody.beskMax': {
    en: (z, rate, max) => `Everyone who works can deduct ${rate} of what they earn before municipal tax (beskæftigelsesfradrag), up to ${max} a year. You reach that maximum at ${z.from}. From there, each extra krone is taxed in full.`,
    nl: (z, rate, max) => `Wie werkt, mag ${rate} van wat hij verdient aftrekken voor de gemeentebelasting (beskæftigelsesfradrag), tot ${max} per jaar. Bij ${z.from} zit je aan dat maximum. Vanaf daar wordt elke extra kroon volledig belast.`,
    fr: (z, rate, max) => `Toute personne qui travaille peut déduire ${rate} de ce qu'elle gagne avant l'impôt communal (beskæftigelsesfradrag), jusqu'à ${max} par an. Vous atteignez ce maximum à ${z.from}. À partir de là, chaque couronne en plus est imposée en entier.`,
  },
  'zone.green': {
    en: `Green check fades`,
    nl: `Groene cheque verdwijnt`,
    fr: `Fin du chèque vert`,
  },
  'zoneTitle.green': {
    en: z => `Why the bump around ${z.from}?`,
    nl: z => `Waarom de piek rond ${z.from}?`,
    fr: z => `Pourquoi la bosse autour de ${z.from} ?`,
  },
  'zoneBody.green': {
    en: (z, max, rate, lim) => `Parents get a small green check (grøn check), ${max} a year for you. Once your income after the labour market contribution passes ${lim}, it shrinks by ${rate} of what is above. It is gone at ${z.to}, and the rate drops back.`,
    nl: (z, max, rate, lim) => `Ouders krijgen een kleine groene cheque (grøn check), voor jou ${max} per jaar. Komt je inkomen na de arbeidsmarktbijdrage boven ${lim}, dan daalt hij met ${rate} van wat erboven ligt. Bij ${z.to} is hij weg, en zakt het tarief weer.`,
    fr: (z, max, rate, lim) => `Les parents reçoivent un petit chèque vert (grøn check), ${max} par an pour vous. Dès que votre revenu après la contribution au marché du travail dépasse ${lim}, il baisse de ${rate} de ce qui dépasse. À ${z.to}, il a disparu et le taux redescend.`,
  },
  'zone.mellem': {
    en: `Middle tax (mellemskat)`,
    nl: `Middenbelasting (mellemskat)`,
    fr: `Impôt moyen (mellemskat)`,
  },
  'zoneTitle.mellem': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.mellem': {
    en: (z, lim, rate, cut, loft) => `Here your income after the labour market contribution passes ${lim}, and the middle tax of ${rate} (mellemskat) starts on what is above.${cut ? ` In your municipality it is only ${cut}: municipal tax, basic state tax and middle tax together can't go above ${loft}.` : ''} Each person has their own limit: a couple can't share it.`,
    nl: (z, lim, rate, cut, loft) => `Hier komt je inkomen na de arbeidsmarktbijdrage boven ${lim}, en begint de middenbelasting van ${rate} (mellemskat) op wat erboven ligt.${cut ? ` In jouw gemeente is dat maar ${cut}: gemeentebelasting, basisbelasting en middenbelasting samen mogen niet boven ${loft} komen.` : ''} Iedereen heeft een eigen grens: een koppel kan die niet delen.`,
    fr: (z, lim, rate, cut, loft) => `Ici, votre revenu après la contribution au marché du travail dépasse ${lim}, et l'impôt moyen de ${rate} (mellemskat) commence sur ce qui dépasse.${cut ? ` Dans votre commune, il n'est que de ${cut} : impôt communal, impôt de base et impôt moyen ne peuvent pas dépasser ${loft} ensemble.` : ''} Chacun a son propre seuil : un couple ne peut pas le partager.`,
  },
  'zone.top': {
    en: `Top tax (topskat)`,
    nl: `Topbelasting (topskat)`,
    fr: `Impôt supérieur (topskat)`,
  },
  'zoneTitle.top': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.top': {
    en: (z, lim, rate) => `Since 2026 there is a second high tax: ${rate} (topskat) on income above ${lim} after the labour market contribution. It comes on top of the middle tax, and the tax ceiling doesn't lower it.`,
    nl: (z, lim, rate) => `Sinds 2026 is er een tweede hoge belasting: ${rate} (topskat) op inkomen boven ${lim} na de arbeidsmarktbijdrage. Die komt bovenop de middenbelasting, en het belastingplafond verlaagt ze niet.`,
    fr: (z, lim, rate) => `Depuis 2026, il y a un deuxième impôt élevé : ${rate} (topskat) sur le revenu au-delà de ${lim}, après la contribution au marché du travail. Il s'ajoute à l'impôt moyen, et le plafond d'impôt ne le réduit pas.`,
  },
  'zone.child': {
    en: `Child benefit shrinks`,
    nl: `Kinderbijslag daalt`,
    fr: `Allocations en baisse`,
  },
  'zoneTitle.child': {
    en: z => `Why is the rate higher between ${z.from} and ${z.to}?`,
    nl: z => `Waarom is het tarief hoger tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi le taux est-il plus haut entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.child': {
    en: (z, max, rate, lim, joint) => `${joint ? 'Your half of the child benefit is' : 'Your child benefit is'} ${max} a year. It goes down by ${rate} of your income above ${lim}, after the labour market contribution.${joint ? ' Only your own income counts, not your spouse\'s.' : ''} At ${z.to} nothing is left, and the extra loss stops.`,
    nl: (z, max, rate, lim, joint) => `${joint ? 'Jouw helft van de kinderbijslag is' : 'Je kinderbijslag is'} ${max} per jaar. Die daalt met ${rate} van je inkomen boven ${lim}, na de arbeidsmarktbijdrage.${joint ? ' Alleen je eigen inkomen telt, niet dat van je partner.' : ''} Bij ${z.to} blijft er niets over, en stopt het extra verlies.`,
    fr: (z, max, rate, lim, joint) => `${joint ? 'Votre moitié des allocations familiales est de' : 'Vos allocations familiales sont de'} ${max} par an. Elles baissent de ${rate} de votre revenu au-delà de ${lim}, après la contribution au marché du travail.${joint ? ' Seul votre revenu compte, pas celui de votre conjoint.' : ''} À ${z.to}, il ne reste rien et la perte s'arrête.`,
  },
  'zone.toptop': {
    en: `Extra top tax (toptopskat)`,
    nl: `Extra topbelasting (toptopskat)`,
    fr: `Impôt toptopskat`,
  },
  'zoneTitle.toptop': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.toptop': {
    en: (z, lim, rate) => `The last step: ${rate} more (toptopskat) on income above ${lim} after the labour market contribution. It is new since 2026 too. There is no higher rate above it.`,
    nl: (z, lim, rate) => `De laatste sprong: ${rate} extra (toptopskat) op inkomen boven ${lim} na de arbeidsmarktbijdrage. Ook die is nieuw sinds 2026. Daarboven is er geen hoger tarief.`,
    fr: (z, lim, rate) => `La dernière marche : ${rate} de plus (toptopskat) sur le revenu au-delà de ${lim}, après la contribution au marché du travail. Elle aussi date de 2026. Il n'y a pas de taux plus haut.`,
  },

  // Freelance
  'f.eyebrow': {
    en: `Denmark · income year 2026 · freelancer`,
    nl: `Denemarken · inkomstenjaar 2026 · zelfstandige`,
    fr: `Danemark · revenus 2026 · indépendant`,
  },
  'f.lead': {
    en: `Every tax on a Danish freelancer in 2026, from what your clients pay to what you can buy.`,
    nl: `Alle belastingen voor een Deense zelfstandige in 2026, van wat je klanten betalen tot wat jij ermee kunt kopen.`,
    fr: `Tous les impôts d'un indépendant danois en 2026, de ce que paient vos clients à ce que vous pouvez acheter.`,
  },
  'fl.enk': {
    en: `Sole trader`,
    nl: `Eenmanszaak`,
    fr: `Entreprise individuelle`,
  },
  'flHint.enk': {
    en: `Enkeltmandsvirksomhed under the normal personal tax rules, no business expenses.`,
    nl: `Enkeltmandsvirksomhed volgens de gewone personenbelasting, zonder beroepskosten.`,
    fr: `Enkeltmandsvirksomhed aux règles normales de l'impôt personnel, sans frais professionnels.`,
  },
  'flTip.enk': {
    en: `Your whole profit is taxed as your personal income: 8% labour market contribution (AM-bidrag), then the same income tax and work deductions as an employee. There are no social contributions, apart from a small yearly amount to Barsel.dk above a certain profit. You also get no ATP pension and no paid holidays.`,
    nl: `Je hele winst wordt belast als je persoonlijk inkomen: 8% arbeidsmarktbijdrage (AM-bidrag), daarna dezelfde inkomstenbelasting en arbeidsaftrekken als een werknemer. Er zijn geen sociale bijdragen, behalve een klein jaarlijks bedrag aan Barsel.dk boven een bepaalde winst. Je krijgt ook geen ATP-pensioen en geen betaalde vakantie.`,
    fr: `Tout votre bénéfice est imposé comme votre revenu personnel : 8% de contribution au marché du travail (AM-bidrag), puis le même impôt et les mêmes déductions qu'un salarié. Il n'y a pas de cotisations sociales, sauf un petit montant annuel à Barsel.dk au-delà d'un certain bénéfice. Vous n'avez pas non plus de retraite ATP ni de congés payés.`,
  },
  'comp.sf': {
    en: `Barsel.dk contribution`,
    nl: `Bijdrage Barsel.dk`,
    fr: `Contribution Barsel.dk`,
  },
  'tip.sf': {
    en: (fee, lim) => `Barsel.dk is the fund that tops up parental leave pay. If your profit is above ${lim} a year, you pay ${fee} a year, whether you take leave or not. You can deduct it from your profit.`,
    nl: (fee, lim) => `Barsel.dk is het fonds dat de uitkering bij ouderschapsverlof aanvult. Is je winst hoger dan ${lim} per jaar, dan betaal je ${fee} per jaar, of je nu verlof neemt of niet. Je mag het van je winst aftrekken.`,
    fr: (fee, lim) => `Barsel.dk est le fonds qui complète les indemnités de congé parental. Si votre bénéfice dépasse ${lim} par an, vous payez ${fee} par an, que vous preniez un congé ou non. Vous pouvez le déduire de votre bénéfice.`,
  },
  'f.tip.am': {
    en: `The labour market contribution (AM-bidrag): 8% of your profit, taken before any other tax. Nothing is tax-free and there is no maximum.`,
    nl: `De arbeidsmarktbijdrage (AM-bidrag): 8% van je winst, afgehouden voor elke andere belasting. Niets is belastingvrij en er is geen maximum.`,
    fr: `La contribution au marché du travail (AM-bidrag) : 8% de votre bénéfice, prise avant tout autre impôt. Rien n'est exonéré et il n'y a pas de maximum.`,
  },
  'f.bd.pi': {
    en: `Personal income (after AM-bidrag)`,
    nl: `Persoonlijk inkomen (na AM-bidrag)`,
    fr: `Revenu personnel (après AM-bidrag)`,
  },
  'f.tip.pi': {
    en: calc => `Profit − labour market contribution${calc}. The state taxes (basic, middle-income, top and extra top) are worked out on this.`,
    nl: calc => `Winst − arbeidsmarktbijdrage${calc}. De staatsbelastingen (basis, midden, top en extra top) worden hierop berekend.`,
    fr: calc => `Bénéfice − contribution au marché du travail${calc}. Les impôts d'État (de base, moyen, supérieur et supérieur en plus) se calculent sur ce montant.`,
  },
  'f.tip.besk': {
    en: `For a freelancer, "pay" means your profit. The tax agency gives you these deductions by itself.`,
    nl: `Voor een zelfstandige is "loon" je winst. De belastingdienst geeft je deze aftrekken vanzelf.`,
    fr: `Pour un indépendant, le « salaire » est votre bénéfice. L'administration applique ces déductions d'elle-même.`,
  },
  'f.tip.net': {
    en: calc => `What is left for you over the year${calc}. Turnover − Barsel.dk − labour market contribution − state, municipal and church tax − child benefits you lose, + or − the benefits your profit changes.`,
    nl: calc => `Wat je over het jaar overhoudt${calc}. Omzet − Barsel.dk − arbeidsmarktbijdrage − rijks-, gemeente- en kerkbelasting − kinderbijslag die je verliest, + of − de steun die door je winst verandert.`,
    fr: calc => `Ce qu'il vous reste sur l'année${calc}. Chiffre d'affaires − Barsel.dk − contribution au marché du travail − impôts d'État, communal et d'Église − allocations familiales perdues, + ou − les aides que votre bénéfice change.`,
  },

  'tip.joint': {
    en: pf => `Husband and wife are taxed separately, but one thing is shared: the part of the tax-free amount (${pf}) that one of them can't use goes to the other. So with one income, you get both amounts. With two normal incomes, each uses their own and nothing moves. The limits for the middle and top taxes can't be shared. Child benefit is split in two, and each half is cut based on that parent's own income.`,
    nl: pf => `Man en vrouw worden apart belast, maar één ding wordt gedeeld: het deel van het belastingvrije bedrag (${pf}) dat de ene niet kan gebruiken, gaat naar de andere. Met één inkomen krijg je dus beide bedragen. Met twee gewone inkomens gebruikt ieder het eigen bedrag en verschuift er niets. De grenzen voor de midden- en topbelastingen kunnen niet gedeeld worden. Kinderbijslag wordt in twee gedeeld, en elke helft daalt volgens het eigen inkomen van die ouder.`,
    fr: pf => `Les époux sont imposés séparément, mais une chose est partagée : la part du montant sans impôt (${pf}) que l'un ne peut pas utiliser passe à l'autre. Avec un seul revenu, vous avez donc les deux montants. Avec deux revenus normaux, chacun utilise le sien et rien ne bouge. Les seuils des impôts moyen et supérieurs ne se partagent pas. Les allocations familiales sont partagées en deux, et chaque moitié baisse selon le revenu de ce parent.`,
  },
  'ref.couple': {
    en: { h: `5 · Couples`, li: [
      `Husband and wife are taxed separately. Only the unused tax-free amount moves from one to the other: up to <span class="num">kr 54,100</span> more for a couple with one income. The limits for middle and top tax can't be shared.`,
      `Here, your tax = the couple's tax − what the couple would pay if you earned nothing. With two incomes, your pay also uses up the tax-free amount your spouse could have had, so your share is higher than the tax on your own tax return.`,
      `Unmarried couples are two single people.`,
    ] },
    nl: { h: `5 · Koppels`, li: [
      `Man en vrouw worden apart belast. Alleen het ongebruikte belastingvrije bedrag gaat van de ene naar de andere: tot <span class="num">kr 54.100</span> extra voor een koppel met één inkomen. De grenzen voor midden- en topbelasting kunnen niet gedeeld worden.`,
      `Hier is jouw belasting = de belasting van het koppel − wat het koppel zou betalen als jij niets verdiende. Met twee inkomens gebruikt jouw loon ook het belastingvrije bedrag dat je partner had kunnen krijgen. Daarom is jouw deel hoger dan de belasting op je eigen aangifte.`,
      `Ongehuwde koppels zijn twee alleenstaanden.`,
    ] },
    fr: { h: `5 · Couples`, li: [
      `Les époux sont imposés séparément. Seul le montant sans impôt inutilisé passe de l'un à l'autre : jusqu'à <span class="num">54 100 kr</span> de plus pour un couple à un revenu. Les seuils des impôts moyen et supérieurs ne se partagent pas.`,
      `Ici, votre impôt = l'impôt du couple − ce que paierait le couple si vous ne gagniez rien. Avec deux revenus, votre salaire utilise aussi le montant sans impôt que votre conjoint aurait pu avoir : votre part dépasse donc l'impôt de votre propre déclaration.`,
      `Les couples non mariés sont deux personnes seules.`,
    ] },
  },
  'ref.free': {
    en: { h: `9 · Freelancers`, li: [
      `Sole trader (enkeltmandsvirksomhed): the whole profit is personal income. <span class="num">8%</span> labour market contribution, then the same income tax, tax-free amount and work deductions as an employee.`,
      `No ATP and no other social contributions. If the profit is above <span class="num">kr 264,420</span> a year, kr 2,200 goes to Barsel.dk, the parental leave fund. It can be deducted.`,
    ] },
    nl: { h: `9 · Zelfstandigen`, li: [
      `Eenmanszaak (enkeltmandsvirksomhed): de hele winst is persoonlijk inkomen. <span class="num">8%</span> arbeidsmarktbijdrage, daarna dezelfde inkomstenbelasting, hetzelfde belastingvrije bedrag en dezelfde arbeidsaftrekken als een werknemer.`,
      `Geen ATP en geen andere sociale bijdragen. Is de winst hoger dan <span class="num">kr 264.420</span> per jaar, dan gaat kr 2.200 naar Barsel.dk, het fonds voor ouderschapsverlof. Dat is aftrekbaar.`,
    ] },
    fr: { h: `9 · Indépendants`, li: [
      `Entreprise individuelle (enkeltmandsvirksomhed) : tout le bénéfice est un revenu personnel. <span class="num">8%</span> de contribution au marché du travail, puis le même impôt, le même montant sans impôt et les mêmes déductions qu'un salarié.`,
      `Pas d'ATP ni d'autres cotisations sociales. Si le bénéfice dépasse <span class="num">264 420 kr</span> par an, 2 200 kr vont à Barsel.dk, le fonds de congé parental. Ce montant est déductible.`,
    ] },
  },
  'src.couple': {
    en: `Skattestyrelsen: marriage and tax`,
    nl: `Skattestyrelsen: huwelijk en belasting`,
    fr: `Skattestyrelsen : mariage et impôt`,
  },
  'src.noShare': {
    en: `TAX.DK: middle tax and couples`,
    nl: `TAX.DK: middenbelasting en koppels`,
    fr: `TAX.DK : impôt moyen et couples`,
  },
  'src.own': {
    en: `Skattestyrelsen: tax on your own business`,
    nl: `Skattestyrelsen: belasting op je eigen zaak`,
    fr: `Skattestyrelsen : impôt sur votre entreprise`,
  },
  'src.barsel': {
    en: `Virk: Barsel.dk for self-employed people`,
    nl: `Virk: Barsel.dk voor zelfstandigen`,
    fr: `Virk : Barsel.dk pour les indépendants`,
  },
  'gap.y2027': {
    en: `This page uses the 2026 rules. In 2027 the tax limits go up with wages, and a tax deal from November 2026 raises the middle tax limit further. We couldn't confirm that parliament has passed it.`,
    nl: `Deze pagina gebruikt de regels van 2026. In 2027 stijgen de belastinggrenzen mee met de lonen, en een belastingakkoord van november 2026 trekt de grens voor de middenbelasting verder op. We konden niet bevestigen dat het parlement dat heeft goedgekeurd.`,
    fr: `Cette page utilise les règles de 2026. En 2027, les seuils montent avec les salaires, et un accord fiscal de novembre 2026 relève encore le seuil de l'impôt moyen. Nous n'avons pas pu confirmer son vote au parlement.`,
  },
  'gap.flBarsel': {
    en: `Freelancer: Barsel.dk looks at the profit of your last finished tax year, and you don't pay if you earned more as an employee that year. We use this year's profit and no other job.`,
    nl: `Zelfstandige: Barsel.dk kijkt naar de winst van je laatste afgesloten belastingjaar, en je betaalt niet als je dat jaar meer verdiende als werknemer. Wij gebruiken de winst van dit jaar en geen andere job.`,
    fr: `Indépendant : Barsel.dk regarde le bénéfice de votre dernière année fiscale terminée, et vous ne payez pas si vous avez gagné plus comme salarié cette année-là. Nous prenons le bénéfice de l'année en cours, sans autre emploi.`,
  },
  'gap.flVso': {
    en: `Freelancer: we tax the whole profit as your income of the year. With the business tax scheme (virksomhedsordningen), profit you leave in the business is taxed at only 22% for now, and the rest when you take it out. That can keep you under the middle and top tax limits. Interest is also deducted at a better rate.`,
    nl: `Zelfstandige: we belasten de hele winst als je inkomen van het jaar. Met de regeling voor ondernemers (virksomhedsordningen) betaal je op winst die in de zaak blijft voorlopig maar 22%, en de rest als je ze eruit haalt. Zo kun je onder de grenzen voor midden- en topbelasting blijven. Ook rente is dan voordeliger aftrekbaar.`,
    fr: `Indépendant : nous imposons tout le bénéfice comme votre revenu de l'année. Avec le régime des entreprises (virksomhedsordningen), le bénéfice laissé dans l'entreprise n'est taxé qu'à 22% pour l'instant, et le reste quand vous le retirez. Cela peut vous garder sous les seuils des impôts moyen et supérieurs. Les intérêts sont aussi mieux déduits.`,
  },
  'gap.flCover': {
    en: `Freelancer: voluntary cover is left out: ATP, work illness and accident insurance, unemployment insurance, extra sick pay and private pension. Sharing profit with a spouse who works in the business is not calculated.`,
    nl: `Zelfstandige: vrijwillige dekking is weggelaten: ATP, verzekering voor beroepsziekten en arbeidsongevallen, werkloosheidskas, extra ziekte-uitkering en privépensioen. Winst delen met een partner die meewerkt in de zaak is niet berekend.`,
    fr: `Indépendant : les protections facultatives sont laissées de côté : ATP, assurance maladies et accidents du travail, caisse de chômage, indemnités maladie en plus et retraite privée. Le partage du bénéfice avec un conjoint qui travaille dans l'entreprise n'est pas calculé.`,
  },
  'gap.wages': {
    en: `Typical pay in 2025: half of employees earn more than 42,610 kr. a month, and the average is 47,180 kr. Statistics Denmark publishes 48,700 and 53,916 kr. with pension payments in; we took off about 12.5% for those.`,
    nl: `Gangbare lonen in 2025: de helft van de werknemers verdient meer dan 42.610 kr. per maand, en het gemiddelde is 47.180 kr. Danmarks Statistik publiceert 48.700 en 53.916 kr. met pensioenstortingen erbij; wij trokken daar ongeveer 12,5% voor af.`,
    fr: `Salaires courants en 2025 : la moitié des salariés gagnent plus de 42 610 kr. par mois, et la moyenne est de 47 180 kr. Danmarks Statistik publie 48 700 et 53 916 kr. avec les versements de retraite ; nous avons retiré environ 12,5% pour ceux-ci.`,
  },
  'gap.noCheck': {
    en: `We checked the tax on 45,000 kr. a month in Copenhagen against the calculator of loen.dk, and it matches. We couldn't reach the calculator of the Danish tax agency (SKAT). The freelancer's rates match the 2026 sheet of Jyske Bank; the full result was worked out by hand.`,
    nl: `We hebben de belasting op 45.000 kr. per maand in Kopenhagen vergeleken met de rekentool van loen.dk, en die klopt. De rekentool van de Deense belastingdienst (SKAT) konden we niet bereiken. De tarieven voor zelfstandigen kloppen met het blad 2026 van Jyske Bank; het volledige resultaat is met de hand nagerekend.`,
    fr: `Nous avons comparé l'impôt sur 45 000 kr. par mois à Copenhague avec le simulateur de loen.dk, et il correspond. Nous n'avons pas pu joindre celui de l'administration fiscale danoise (SKAT). Les taux des indépendants correspondent à la fiche 2026 de Jyske Bank ; le résultat complet a été recalculé à la main.`,
  },

  // Benefits for low incomes
  cadre: { en: `Member of the Church of Denmark`, nl: `Lid van de Deense Volkskerk`, fr: `Membre de l'Église du Danemark` },
  'comp.ben': { en: `Benefits for low incomes`, nl: `Steun voor lage inkomens`, fr: `Aides aux bas revenus` },
  benReceived: { en: `+ Benefits for low incomes, paid to the household`, nl: `+ Steun voor lage inkomens, betaald aan het gezin`, fr: `+ Aides aux bas revenus, versées au foyer` },
  benLost: { en: `Benefits your pay costs the household`, nl: `Steun die je loon het gezin kost`, fr: `Aides que votre salaire fait perdre au foyer` },
  'ben.ka': { en: `Kontanthjælp (welfare)`, nl: `Kontanthjælp (bijstand)`, fr: `Kontanthjælp (aide sociale)` },
  'ben.kaTax': { en: `Tax on kontanthjælp`, nl: `Belasting op kontanthjælp`, fr: `Impôt sur la kontanthjælp` },
  'ben.boli': { en: `Rent help (boligsikring)`, nl: `Huursteun (boligsikring)`, fr: `Aide au loyer (boligsikring)` },
  'ben.care': { en: `Daycare discount (økonomisk friplads)`, nl: `Korting op de opvang (økonomisk friplads)`, fr: `Réduction sur la garde (økonomisk friplads)` },
  'opt.welfare': { en: `We already get welfare (kontanthjælp)`, nl: `We krijgen al bijstand (kontanthjælp)`, fr: `Nous touchons déjà l'aide sociale (kontanthjælp)` },
  'tip.benMonth': { en: `Benefits per month`, nl: `Steun per maand`, fr: `Aides par mois` },
  'tip.benWithout': { en: `Without your pay`, nl: `Zonder jouw loon`, fr: `Sans votre salaire` },
  'tip.benYear': { en: `Your share, per year`, nl: `Jouw deel, per jaar`, fr: `Votre part, par an` },
  'tip.ben': {
    en: `Help for households with low income. Boligsikring pays part of the rent. Økonomisk friplads makes daycare cheaper. Kontanthjælp is welfare for people without enough work. The last two only count if you switch them on. Each one shrinks when the household earns more.`,
    nl: `Steun voor gezinnen met een laag inkomen. Boligsikring betaalt een deel van de huur. Økonomisk friplads maakt de opvang goedkoper. Kontanthjælp is bijstand voor wie te weinig werk heeft. De laatste twee tellen alleen als je ze aanzet. Elk ervan krimpt als het gezin meer verdient.`,
    fr: `Des aides pour les foyers à faible revenu. Le boligsikring paie une partie du loyer. L'økonomisk friplads rend la garde moins chère. La kontanthjælp est l'aide sociale pour ceux qui n'ont pas assez de travail. Les deux dernières ne comptent que si vous les activez. Chacune baisse quand le foyer gagne plus.`,
  },
  'tip.benM': {
    en: `Calculated for tenants with little savings. You have to apply for each of them.`,
    nl: `Berekend voor huurders met weinig spaargeld. Je moet elk ervan zelf aanvragen.`,
    fr: `Calculé pour des locataires avec peu d'épargne. Il faut demander chacune de ces aides.`,
  },
  'tip.paToggle': {
    en: `Counts rent help (boligsikring), which tenants with low income can ask for. It isn't a tax, but it works like one in reverse: it shrinks when you earn more. Turn it off if you own your home or have a lot of savings.`,
    nl: `Telt de huursteun (boligsikring) mee, die huurders met een laag inkomen kunnen aanvragen. Het is geen belasting, maar het werkt als een omgekeerde belasting: de steun krimpt als je meer verdient. Zet het uit als je eigenaar bent of veel spaargeld hebt.`,
    fr: `Compte l'aide au loyer (boligsikring), que les locataires à faible revenu peuvent demander. Ce n'est pas un impôt, mais elle agit comme un impôt à l'envers : elle baisse quand vous gagnez plus. Désactivez-la si vous êtes propriétaire ou si vous avez beaucoup d'épargne.`,
  },
  'tip.rent': {
    en: (rent, cap) => `Only used for rent help. We assume ${rent} a month without heating${cap ? `, but the law counts no more than ${cap} for your household` : ''}. That is the average price per m² of non-profit homes in 2026, for 65 m² plus 20 m² per extra person. Low is southern and northern Denmark, average is the whole country, high is the capital region.`,
    nl: (rent, cap) => `Alleen gebruikt voor de huursteun. We rekenen met ${rent} per maand zonder verwarming${cap ? `, maar de wet telt voor jouw gezin hoogstens ${cap} mee` : ''}. Dat is de gemiddelde prijs per m² van sociale woningen in 2026, voor 65 m² plus 20 m² per extra persoon. Laag is Zuid- en Noord-Denemarken, gemiddeld is het hele land, hoog is de hoofdstadregio.`,
    fr: (rent, cap) => `Utilisé seulement pour l'aide au loyer. Nous comptons ${rent} par mois sans chauffage${cap ? `, mais la loi ne retient pas plus de ${cap} pour votre foyer` : ''}. C'est le prix moyen au m² des logements sociaux en 2026, pour 65 m² plus 20 m² par personne en plus. Bas : sud et nord du Danemark. Moyens : tout le pays. Élevés : région de la capitale.`,
  },
  'tip.care': {
    en: price => `Turn this on if you pay for daycare. We assume a first child of 4 in kindergarten, a second of 8 and any others of 10 in after-school care. The full price would be about ${price} a month, with half price for every child after the first. Your town charges less when you earn less. We count that discount, but the price you still pay does not come off your net pay.`,
    nl: price => `Zet dit aan als je voor opvang betaalt. We gaan uit van een eerste kind van 4 in de kleuteropvang, een tweede van 8 en eventuele andere van 10 in de naschoolse opvang. De volle prijs is dan ongeveer ${price} per maand, met halve prijs voor elk kind na het eerste. Je gemeente rekent minder als je minder verdient. We tellen die korting mee, maar de prijs die je zelf nog betaalt, gaat niet van je nettoloon af.`,
    fr: price => `Activez ceci si vous payez une garde. Nous supposons un premier enfant de 4 ans au jardin d'enfants, un deuxième de 8 ans et les autres de 10 ans en garderie après l'école. Le plein tarif serait d'environ ${price} par mois, à moitié prix pour chaque enfant après le premier. La commune demande moins quand vous gagnez moins. Nous comptons cette réduction, mais le prix qui reste à payer n'est pas retiré de votre net.`,
  },
  'tip.welfare': {
    en: (keep, taper) => `For people who already get kontanthjælp and find some work, for example part time. You can't start getting it just because your pay is low. The first ${keep} a month that each of you earns doesn't count. After that, ${taper} of the pay comes off the help. We use the higher rate, for people over 30 or with enough past work. Savings must be almost nil.`,
    nl: (keep, taper) => `Voor wie al kontanthjælp krijgt en wat werk vindt, bijvoorbeeld deeltijds. Een laag loon alleen geeft er geen recht op. De eerste ${keep} per maand die elk van jullie verdient, telt niet mee. Daarna gaat ${taper} van het loon van de steun af. We gebruiken het hoge tarief, voor wie ouder is dan 30 of genoeg gewerkt heeft. Je mag bijna geen spaargeld hebben.`,
    fr: (keep, taper) => `Pour ceux qui touchent déjà la kontanthjælp et trouvent un peu de travail, par exemple à temps partiel. Un salaire bas ne suffit pas pour y avoir droit. Les ${keep} premiers gagnés par chacun chaque mois ne comptent pas. Ensuite, ${taper} du salaire est retiré de l'aide. Nous utilisons le taux élevé, pour les plus de 30 ans ou ceux qui ont assez travaillé. Il faut n'avoir presque pas d'épargne.`,
  },
  'zone.topup': { en: `Welfare shrinks`, nl: `Bijstand krimpt`, fr: `L'aide sociale baisse` },
  'zoneTitle.topup': {
    en: z => `Why do you keep so little up to ${z.to}?`,
    nl: z => `Waarom hou je zo weinig over tot ${z.to}?`,
    fr: z => `Pourquoi garde-t-on si peu jusqu'à ${z.to} ?`,
  },
  'zoneBody.topup': {
    en: (z, keep, taper, joint, kids) => `Your household still gets kontanthjælp here. The first ${keep} of your pay each month is yours. After that, every extra krone takes ${taper} of itself off the help. Near the end, help and pay together reach a cap, and then the whole krone goes. At the worst point, a raise loses ${z.peak}. Past ${z.to}${z.per} the welfare is gone.${joint && kids ? ' Couples on kontanthjælp also get much less rent help, so this zone hides most of that.' : ''}`,
    nl: (z, keep, taper, joint, kids) => `Je gezin krijgt hier nog kontanthjælp. De eerste ${keep} van je loon per maand is voor jou. Daarna gaat van elke extra kroon ${taper} van de steun af. Tegen het einde bereiken steun en loon samen een plafond, en dan verdwijnt de hele kroon. Op het ergste punt gaat ${z.peak} van een opslag verloren. Voorbij ${z.to}${z.per} is de bijstand weg.${joint && kids ? ' Koppels met kontanthjælp krijgen ook veel minder huursteun, dus deze zone verbergt daar het grootste deel van.' : ''}`,
    fr: (z, keep, taper, joint, kids) => `Votre foyer touche encore la kontanthjælp ici. Les ${keep} premiers de votre salaire mensuel sont à vous. Ensuite, chaque couronne en plus retire ${taper} de sa valeur à l'aide. Vers la fin, l'aide et le salaire atteignent ensemble un plafond, et c'est alors toute la couronne qui part. Au pire endroit, une hausse perd ${z.peak}. Après ${z.to}${z.per}, l'aide sociale a disparu.${joint && kids ? " Les couples à la kontanthjælp ont aussi une aide au loyer bien plus faible : cette zone en cache donc la plus grande partie." : ''}`,
  },
  'zone.fade': { en: `Rent help runs out`, nl: `Huursteun loopt af`, fr: `L'aide au loyer s'épuise` },
  'zoneTitle.fade': {
    en: z => `Why does a raise bring less up to ${z.to}?`,
    nl: z => `Waarom levert opslag minder op tot ${z.to}?`,
    fr: z => `Pourquoi une hausse rapporte-t-elle moins jusqu'à ${z.to} ?`,
  },
  'zoneBody.fade': {
    en: (z, max, taper, min, kids, two) => `Tenants with low income get boligsikring, up to ${max} a month here. It loses ${taper} of what the household earns above a limit, counted before income tax. You pay income tax on the same money. When less than ${min} a month would be left, nothing is paid at all, so the last bit goes in one go and a raise there loses up to ${z.peak}.${kids ? '' : ' Without children the help is small, so it is gone quickly.'}${two ? ' Your partner\'s pay already used up part of the help, so only your first kroner count here.' : ''} Past ${z.to}${z.per} it is gone.`,
    nl: (z, max, taper, min, kids, two) => `Huurders met een laag inkomen krijgen boligsikring, hier tot ${max} per maand. Er gaat ${taper} af van wat het gezin boven een grens verdient, geteld vóór inkomstenbelasting. Op hetzelfde geld betaal je ook belasting. Zou er minder dan ${min} per maand overblijven, dan wordt er niets betaald. Het laatste stuk valt dus in één keer weg, en een opslag verliest daar tot ${z.peak}.${kids ? '' : ' Zonder kinderen is de steun klein, dus is hij snel op.'}${two ? ' Het loon van je partner heeft al een deel van de steun opgebruikt, dus tellen hier alleen je eerste kronen.' : ''} Voorbij ${z.to}${z.per} is de steun weg.`,
    fr: (z, max, taper, min, kids, two) => `Les locataires à faible revenu touchent le boligsikring, ici jusqu'à ${max} par mois. Il perd ${taper} de ce que le foyer gagne au-delà d'un seuil, compté avant l'impôt sur le revenu. Sur le même argent, vous payez aussi l'impôt. S'il restait moins de ${min} par mois, rien n'est versé : la dernière part disparaît donc d'un coup, et une hausse y perd jusqu'à ${z.peak}.${kids ? '' : " Sans enfant, l'aide est petite et disparaît vite."}${two ? ' Le salaire de votre partenaire a déjà consommé une partie de l\'aide : seules vos premières couronnes comptent ici.' : ''} Après ${z.to}${z.per}, elle a disparu.`,
  },
  'zone.care': { en: `Daycare gets dearer`, nl: `Opvang wordt duurder`, fr: `La garde coûte plus` },
  'zoneTitle.care': {
    en: z => `Why does daycare cost more from ${z.from} to ${z.to}?`,
    nl: z => `Waarom kost de opvang meer van ${z.from} tot ${z.to}?`,
    fr: z => `Pourquoi la garde coûte-t-elle plus de ${z.from} à ${z.to} ?`,
  },
  'zoneBody.care': {
    en: (z, max, two) => `At low income your town takes up to ${max} a month off the price of daycare. That discount drops by a small step each time the household earns a bit more, and it is gone at ${z.to}${z.per}.${two ? ' Your partner\'s pay counts too, so you start with only part of the discount.' : ''} After that you pay the full price, whatever you earn.`,
    nl: (z, max, two) => `Bij een laag inkomen haalt je gemeente tot ${max} per maand van de prijs van de opvang af. Die korting daalt met een klein stapje telkens als het gezin wat meer verdient, en is op bij ${z.to}${z.per}.${two ? ' Het loon van je partner telt mee, dus je begint met maar een deel van de korting.' : ''} Daarna betaal je de volle prijs, wat je ook verdient.`,
    fr: (z, max, two) => `Avec un faible revenu, la commune retire jusqu'à ${max} par mois du prix de la garde. Cette réduction baisse d'un petit cran chaque fois que le foyer gagne un peu plus, et disparaît à ${z.to}${z.per}.${two ? ' Le salaire de votre partenaire compte aussi : vous ne partez qu\'avec une partie de la réduction.' : ''} Ensuite, vous payez le plein tarif, quel que soit le revenu.`,
  },
  'ref.ben': {
    en: { h: `10 · Benefits for low incomes`, li: [
      `Boligsikring, per year: <span class="num">60%</span> of the rent − <span class="num">18%</span> of household income above kr 171,500 (+ kr 45,200 for each child from the 2nd to the 4th). Income is counted after the labour market contribution and before other taxes. You always pay kr 28,900 yourself.`,
      `At most kr 50,760 a year, or 25% more with 4 children. Without children, at most 15% of the rent. Under kr 3,720 nothing is paid. The rent counts up to kr 96,200, + 5% per child for up to 4 children.`,
      `Økonomisk friplads (only if switched on): free daycare up to kr 218,100 of household income, then 5% of the price, + 1 point for every kr 4,836. Limits go up by kr 7,000 for each child after the first and by kr 76,317 for a single parent.`,
      `Kontanthjælp (only if switched on): kr 13,060 a month per adult, + kr 2,909 for a parent, + kr 1,712 for a single parent or kr 1,141 for a single person without children. It is taxed. The first kr 2,700 of pay doesn't count, then 65% comes off. Help and pay together stop at kr 22,041 per adult. Couples get at most kr 379 each in rent help.`,
    ] },
    nl: { h: `10 · Steun voor lage inkomens`, li: [
      `Boligsikring, per jaar: <span class="num">60%</span> van de huur − <span class="num">18%</span> van het gezinsinkomen boven kr 171.500 (+ kr 45.200 voor elk kind van het 2e tot het 4e). Het inkomen telt na de arbeidsmarktbijdrage en vóór andere belastingen. Je betaalt altijd kr 28.900 zelf.`,
      `Hoogstens kr 50.760 per jaar, of 25% meer met 4 kinderen. Zonder kinderen hoogstens 15% van de huur. Onder kr 3.720 wordt niets betaald. De huur telt tot kr 96.200, + 5% per kind voor hoogstens 4 kinderen.`,
      `Økonomisk friplads (alleen als je het aanzet): gratis opvang tot kr 218.100 gezinsinkomen, daarna 5% van de prijs, + 1 punt per kr 4.836. De grenzen stijgen met kr 7.000 voor elk kind na het eerste en met kr 76.317 voor een alleenstaande ouder.`,
      `Kontanthjælp (alleen als je het aanzet): kr 13.060 per maand per volwassene, + kr 2.909 voor een ouder, + kr 1.712 voor een alleenstaande ouder of kr 1.141 voor een alleenstaande zonder kinderen. Er gaat belasting af. De eerste kr 2.700 loon telt niet mee, daarna gaat 65% eraf. Steun en loon samen stoppen bij kr 22.041 per volwassene. Koppels krijgen elk hoogstens kr 379 huursteun.`,
    ] },
    fr: { h: `10 · Aides aux bas revenus`, li: [
      `Boligsikring, par an : <span class="num">60%</span> du loyer − <span class="num">18%</span> du revenu du foyer au-delà de 171 500 kr (+ 45 200 kr pour chaque enfant du 2e au 4e). Le revenu est compté après la contribution au marché du travail et avant les autres impôts. Vous payez toujours 28 900 kr vous-même.`,
      `Au plus 50 760 kr par an, ou 25% de plus avec 4 enfants. Sans enfant, au plus 15% du loyer. Sous 3 720 kr, rien n'est versé. Le loyer compte jusqu'à 96 200 kr, + 5% par enfant pour 4 enfants au plus.`,
      `Økonomisk friplads (si activée) : garde gratuite jusqu'à 218 100 kr de revenu du foyer, puis 5% du prix, + 1 point tous les 4 836 kr. Les seuils montent de 7 000 kr par enfant après le premier et de 76 317 kr pour un parent isolé.`,
      `Kontanthjælp (si activée) : 13 060 kr par mois et par adulte, + 2 909 kr pour un parent, + 1 712 kr pour un parent isolé ou 1 141 kr pour une personne seule sans enfant. Elle est imposée. Les 2 700 premières couronnes de salaire ne comptent pas, puis 65% est retiré. L'aide et le salaire s'arrêtent ensemble à 22 041 kr par adulte. En couple, l'aide au loyer est limitée à 379 kr chacun.`,
    ] },
  },
  'src.boli': { en: `Boligstøtteloven (law on rent help), §§ 14 and 22 to 23`, nl: `Boligstøtteloven (wet op de huursteun), §§ 14 en 22 tot 23`, fr: `Boligstøtteloven (loi sur l'aide au loyer), §§ 14 et 22 à 23` },
  'src.boliRates': { en: `Retsinformation: rent help rates for 2026`, nl: `Retsinformation: bedragen huursteun 2026`, fr: `Retsinformation : montants 2026 de l'aide au loyer` },
  'src.rents': { en: `Landsbyggefonden: rent statistics 2026`, nl: `Landsbyggefonden: huurcijfers 2026`, fr: `Landsbyggefonden : loyers 2026` },
  'src.friplads': { en: `Retsinformation: daycare discount scale for 2026`, nl: `Retsinformation: schaal korting opvang 2026`, fr: `Retsinformation : barème 2026 de la réduction de garde` },
  'src.fripladsKk': { en: `City of Copenhagen: daycare discount`, nl: `Stad Kopenhagen: korting op de opvang`, fr: `Ville de Copenhague : réduction de garde` },
  'src.ka': { en: `Aktivloven § 31: pay while on kontanthjælp`, nl: `Aktivloven § 31: loon naast kontanthjælp`, fr: `Aktivloven § 31 : salaire et kontanthjælp` },
  'src.kaRates': { en: `Ministry of Employment: rates for 2026`, nl: `Ministerie van Werk: bedragen 2026`, fr: `Ministère de l'Emploi : montants 2026` },
  'gap.benWho': {
    en: `Rent help assumes you rent, ask for it, and have savings under 902,600 kr. More savings count as income. Size limits on the home (65 m² + 20 m² per extra person) are taken as met. Couples where both are under 30 get a higher income limit, which isn't counted.`,
    nl: `De huursteun gaat ervan uit dat je huurt, de steun aanvraagt en minder dan 902.600 kr. spaargeld hebt. Meer spaargeld telt als inkomen. We nemen aan dat de woning binnen de grens blijft (65 m² + 20 m² per extra persoon). Koppels onder de 30 hebben een hogere inkomensgrens, die niet is meegeteld.`,
    fr: `L'aide au loyer suppose que vous louez, que vous la demandez et que votre épargne est sous 902 600 kr. Au-delà, l'épargne compte comme un revenu. Nous supposons que le logement respecte la limite de taille (65 m² + 20 m² par personne en plus). Les couples où les deux ont moins de 30 ans ont un seuil de revenu plus haut, non compté.`,
  },
  'gap.benRent': {
    en: `The rent is worked out from average prices per m² in non-profit housing (852, 960 and 1,059 kr. a year). Private rents are often higher. Then the help is larger and shrinks up to a higher pay, unless your rent already passes the legal limit.`,
    nl: `De huur is berekend met gemiddelde prijzen per m² van sociale woningen (852, 960 en 1.059 kr. per jaar). Privéhuren liggen vaak hoger. Dan is de steun groter en loopt hij door tot een hoger loon, tenzij je huur al boven de wettelijke grens zit.`,
    fr: `Le loyer est calculé avec les prix moyens au m² du logement social (852, 960 et 1 059 kr. par an). Les loyers privés sont souvent plus élevés. L'aide est alors plus grande et baisse jusqu'à un salaire plus haut, sauf si votre loyer dépasse déjà la limite légale.`,
  },
  'gap.benCare': {
    en: `Every town sets its own daycare prices. We use 2,300 kr. a month for kindergarten, our own estimate between Copenhagen and smaller towns, and the 2024 national averages for after-school care (1,850 kr. at 8, 909 kr. at 10). We only saw those averages in search results, as the source page refused to open. The discount moves in steps of 1%; we draw it as a smooth line.`,
    nl: `Elke gemeente bepaalt zelf de prijs van de opvang. We rekenen met 2.300 kr. per maand voor de kleuteropvang, onze eigen schatting tussen Kopenhagen en kleinere gemeenten, en met de landelijke gemiddelden van 2024 voor naschoolse opvang (1.850 kr. op 8 jaar, 909 kr. op 10 jaar). Die gemiddelden zagen we alleen in zoekresultaten, want de bronpagina ging niet open. De korting verandert in stapjes van 1%; wij tekenen een vloeiende lijn.`,
    fr: `Chaque commune fixe ses prix de garde. Nous prenons 2 300 kr. par mois pour le jardin d'enfants, notre propre estimation entre Copenhague et des communes plus petites, et les moyennes nationales de 2024 pour la garderie après l'école (1 850 kr. à 8 ans, 909 kr. à 10 ans). Nous n'avons vu ces moyennes que dans des résultats de recherche, la page source refusant de s'ouvrir. La réduction change par crans de 1% ; nous traçons une ligne continue.`,
  },
  'gap.benKa': {
    en: `Kontanthjælp is off by default, because low pay alone gives no right to it. Someone who hasn't had it for 2 months loses the whole pay from it, without the 2,700 kr. or the 35% kept. For couples, the law doesn't say clearly how the 22,041 kr. cap works. We use two caps added together. Freelancers don't get it here.`,
    nl: `Kontanthjælp staat standaard uit, omdat een laag loon alleen er geen recht op geeft. Wie het 2 maanden niet kreeg, ziet het hele loon ervan afgaan, zonder de 2.700 kr. of de 35% die je anders houdt. Voor koppels zegt de wet niet duidelijk hoe het plafond van 22.041 kr. werkt. Wij tellen twee plafonds samen. Zelfstandigen krijgen het hier niet.`,
    fr: `La kontanthjælp est désactivée par défaut, car un salaire bas ne suffit pas pour y avoir droit. Celui qui ne l'a pas touchée depuis 2 mois voit tout son salaire déduit, sans les 2 700 kr. ni les 35% gardés. Pour les couples, la loi ne dit pas clairement comment marche le plafond de 22 041 kr. Nous additionnons deux plafonds. Les indépendants ne l'ont pas ici.`,
  },
  'gap.benOut': {
    en: `What a household would get if nobody worked isn't counted as something your job takes away. Only the difference between two working situations is. Help is based on this year's pay, spread evenly over 12 months.`,
    nl: `Wat een gezin zou krijgen als niemand werkte, telt niet als iets wat je job afneemt. Alleen het verschil tussen twee werksituaties telt. De steun volgt het loon van dit jaar, gelijk verdeeld over 12 maanden.`,
    fr: `Ce qu'un foyer toucherait si personne ne travaillait n'est pas compté comme repris par votre emploi. Seul l'écart entre deux situations de travail l'est. Les aides suivent le salaire de cette année, réparti également sur 12 mois.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `From age 30, for someone who lived in Denmark for 9 of the last 10 years and worked about 2.5 years. Others get much less: 7,248 kr. per adult. Taxable. The family amount has 5,944 kr. for the children, without child benefit. Rent help is the maximum for a tenant without children. Couples get almost none.`,
    nl: `Vanaf 30 jaar, voor wie 9 van de laatste 10 jaar in Denemarken woonde en ongeveer 2,5 jaar werkte. Anderen krijgen veel minder: 7.248 kr. per volwassene. Belastbaar. Het gezinsbedrag bevat 5.944 kr. voor de kinderen, zonder kinderbijslag. De huurhulp is het maximum voor een huurder zonder kinderen. Koppels krijgen bijna niets.`,
    fr: `Dès 30 ans, pour qui a vécu au Danemark 9 des 10 dernières années et travaillé environ 2,5 ans. Les autres reçoivent bien moins : 7 248 kr. par adulte. Imposable. Le montant familial comprend 5 944 kr. pour les enfants, sans allocations familiales. L'aide au loyer est le maximum pour un locataire sans enfants. Les couples n'ont presque rien.`,
  },
  'social.unemployment': {
    en: `Only for members of an unemployment fund (a-kasse), which you join and pay yourself. 90% is of pay after the 8% labour contribution, but the ceiling is low. From the 4th month at most 22,515 kr. The higher ceiling at the start needs 4 years of membership. Taxable.`,
    nl: `Alleen voor leden van een werkloosheidskas (a-kasse), waar je zelf lid van wordt en voor betaalt. De 90% geldt op het loon na de arbeidsmarktbijdrage van 8%, maar het maximum is laag. Vanaf de 4e maand hoogstens 22.515 kr. Voor het hogere maximum in het begin moet je 4 jaar lid zijn. Belastbaar.`,
    fr: `Seulement pour les membres d'une caisse de chômage (a-kasse), à laquelle on adhère et cotise soi-même. Les 90 % portent sur le salaire après la contribution de 8 %, mais le plafond est bas. Dès le 4e mois, au plus 22 515 kr. Le plafond plus élevé du début demande 4 ans d'adhésion. Imposable.`,
  },
  'social.child': {
    en: `The amount falls with age: 5,478 kr. a quarter until 2 years, 4,332 kr. from 3 to 6 and 3,408 kr. from 7 to 14. It is cut only for a parent who earns over 989,100 kr. a year. Not taxed.`,
    nl: `Het bedrag daalt met de leeftijd: 5.478 kr. per kwartaal tot 2 jaar, 4.332 kr. van 3 tot 6 en 3.408 kr. van 7 tot 14. Het daalt alleen voor een ouder die meer dan 989.100 kr. per jaar verdient. Niet belast.`,
    fr: `Le montant baisse avec l'âge : 5 478 kr. par trimestre jusqu'à 2 ans, 4 332 kr. de 3 à 6 ans et 3 408 kr. de 7 à 14 ans. Il n'est réduit que pour un parent qui gagne plus de 989 100 kr. par an. Non imposé.`,
  },
  'social.leave': {
    en: `The State pays the full wage up to 5,195 kr. a week, so 53% of a median wage. Many employers pay the full wage for part of it. Of the shared weeks, 9 are reserved for each parent. The mother has 4 weeks before the birth and 10 after.`,
    nl: `De staat betaalt het volle loon tot 5.195 kr. per week, dus 53% van een mediaan loon. Veel werkgevers betalen een deel van de tijd het volle loon. Van de gedeelde weken zijn er 9 voorbehouden per ouder. De moeder heeft 4 weken voor de geboorte en 10 erna.`,
    fr: `L'État paie le salaire entier jusqu'à 5 195 kr. par semaine, soit 53 % d'un salaire médian. Beaucoup d'employeurs paient le salaire entier une partie du temps. Sur les semaines partagées, 9 sont réservées à chaque parent. La mère a 4 semaines avant la naissance et 10 après.`,
  },
  'social.sick': {
    en: `This is the legal minimum, at most 5,195 kr. a week. Office staff keep their full wage by law, and many others by collective agreement. The employer pays the first 30 days. After 22 more weeks the municipality decides if it goes on.`,
    nl: `Dit is het wettelijke minimum, hoogstens 5.195 kr. per week. Bedienden houden wettelijk hun volle loon, en veel anderen via een cao. De werkgever betaalt de eerste 30 dagen. Na nog 22 weken beslist de gemeente of het doorloopt.`,
    fr: `C'est le minimum légal, au plus 5 195 kr. par semaine. Les employés de bureau gardent leur salaire entier par la loi, et beaucoup d'autres par convention collective. L'employeur paie les 30 premiers jours. Après 22 semaines de plus, la commune décide si cela continue.`,
  },
  'social.pension': {
    en: `The State pension depends on years lived in Denmark, not on contributions. This is the full amount, for 40 years. Taxable. Someone with little savings also gets up to 27,700 kr. a year. A further supplement of up to 1,656 kr. a month was agreed in December 2026, to be paid from June 2027.`,
    nl: `Het staatspensioen hangt af van de jaren die je in Denemarken woonde, niet van bijdragen. Dit is het volle bedrag, voor 40 jaar. Belastbaar. Wie weinig spaargeld heeft, krijgt ook tot 27.700 kr. per jaar. In december 2026 is een extra toeslag tot 1.656 kr. per maand afgesproken, uit te betalen vanaf juni 2027.`,
    fr: `La pension d'État dépend des années vécues au Danemark, pas des cotisations. C'est le montant complet, pour 40 ans. Imposable. Une personne avec peu d'épargne reçoit aussi jusqu'à 27 700 kr. par an. Un autre supplément, jusqu'à 1 656 kr. par mois, a été convenu en décembre 2026, à verser dès juin 2027.`,
  },
  'social.health': {
    en: `Every resident is covered, paid by taxes. Doctor and hospital are free, medicines cost a little under 5,000 kr. a year at most.`,
    nl: `Elke inwoner is gedekt, betaald met belastingen. Dokter en ziekenhuis zijn gratis, geneesmiddelen kosten hoogstens iets minder dan 5.000 kr. per jaar.`,
    fr: `Chaque habitant est couvert, par les impôts. Médecin et hôpital sont gratuits, les médicaments coûtent au plus un peu moins de 5 000 kr. par an.`,
  },
};
