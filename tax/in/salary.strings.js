window.TAX_STRINGS = {
  title: { en: `Indian Buying Power`, nl: `Koopkracht in India`, fr: `Pouvoir d'achat en Inde` },
  eyebrow: { en: `India · tax year 2026-27 · employee`, nl: `India · belastingjaar 2026-27 · werknemer`, fr: `Inde · année fiscale 2026-27 · salarié` },
  eyebrowMinister: { en: `India · tax year 2026-27 · minister`, nl: `India · belastingjaar 2026-27 · minister`, fr: `Inde · année fiscale 2026-27 · ministre` },
  'f.eyebrow': { en: `India · tax year 2026-27 · freelancer`, nl: `India · belastingjaar 2026-27 · zelfstandige`, fr: `Inde · année fiscale 2026-27 · indépendant` },
  lead: {
    en: `Every compulsory charge on a salary in India from 1 April 2026 to 31 March 2027, from what your employer pays to what you can buy. Income tax under the new or the old regime, provident fund, state insurance and professional tax.`,
    nl: `Alle verplichte heffingen op een loon in India van 1 april 2026 tot 31 maart 2027, van wat je werkgever betaalt tot wat jij ermee kunt kopen. Inkomstenbelasting in het nieuwe of het oude stelsel, provident fund, staatsverzekering en beroepsbelasting.`,
    fr: `Tous les prélèvements obligatoires sur un salaire en Inde du 1er avril 2026 au 31 mars 2027, de ce que paie votre employeur à ce que vous pouvez acheter. Impôt sur le revenu dans le nouveau ou l'ancien régime, provident fund, assurance d'État et taxe professionnelle.`,
  },

  // Inputs panel
  coupleHint: {
    en: `Living together. In India each person is taxed alone. Couples never file together, and the new system gives no tax break for children. Only the Ladki Bahin payment in Maharashtra, if you switch it on, looks at the pay of the whole family.`,
    nl: `Samenwonend. In India wordt elke persoon apart belast. Koppels doen nooit samen aangifte, en het nieuwe stelsel geeft geen belastingvoordeel voor kinderen. Alleen de Ladki Bahin-uitkering in Maharashtra, als je ze aanzet, kijkt naar het loon van het hele gezin.`,
    fr: `En couple. En Inde, chacun est imposé seul. Les couples ne déclarent jamais ensemble, et le nouveau régime n'offre aucun avantage pour les enfants. Seule l'aide Ladki Bahin au Maharashtra, si vous l'activez, regarde le salaire de toute la famille.`,
  },
  cadre: { en: `Professional tax (Maharashtra rates)`, nl: `Beroepsbelasting (tarieven Maharashtra)`, fr: `Taxe professionnelle (barème du Maharashtra)` },
  region: { en: `Tax regime`, nl: `Belastingstelsel`, fr: `Régime fiscal` },
  'region.new': { en: `New (default)`, nl: `Nieuw (standaard)`, fr: `Nouveau (par défaut)` },
  'region.old': { en: `Old`, nl: `Oud`, fr: `Ancien` },
  employerSize: { en: `Provident fund`, nl: `Provident fund`, fr: `Provident fund` },
  'size.cap': { en: `On ₹25,000 max`, nl: `Op max. ₹ 25.000`, fr: `Sur 25 000 ₹ max.` },
  'size.full': { en: `On full basic`, nl: `Op volledig basisloon`, fr: `Sur tout le salaire de base` },
  'size.none': { en: `None (under 20 staff)`, nl: `Geen (minder dan 20 werknemers)`, fr: `Aucun (moins de 20 salariés)` },
  vatStandard: { en: `(India's standard GST rate is 18%)`, nl: `(het normale GST-tarief in India is 18%)`, fr: `(le taux normal de GST en Inde est de 18%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.mos': { en: `Minister of State`, nl: `Staatsminister`, fr: `Ministre d'État` },
  'minRole.cabinet': { en: `Cabinet minister`, nl: `Kabinetsminister`, fr: `Ministre du Cabinet` },
  'minRole.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  ministerHint: {
    en: `MP salary plus a small hospitality allowance. The tax office treats it as "other income", not salary: no flat deduction and no provident fund (retirement savings). We count it under the old system, which leaves their other allowances tax-free.`,
    nl: `Loon als parlementslid plus een kleine representatievergoeding. De belastingdienst behandelt het als "ander inkomen", niet als loon: geen vaste aftrek en geen provident fund (pensioensparen). We rekenen met het oude stelsel, dat hun andere vergoedingen belastingvrij laat.`,
    fr: `Salaire de député plus une petite indemnité de représentation. Le fisc le traite comme « autre revenu », pas comme salaire : pas d'abattement fixe ni de provident fund (épargne retraite). On compte avec l'ancien régime, qui laisse leurs autres indemnités exonérées.`,
  },
  minSalaryHint: {
    en: `Yearly MP salary plus the hospitality allowance. By default, the amount set by law.`,
    nl: `Jaarloon als parlementslid plus de representatievergoeding. Standaard het bedrag dat de wet vastlegt.`,
    fr: `Salaire annuel de député plus l'indemnité de représentation. Par défaut, le montant fixé par la loi.`,
  },
  'tip.ministerRules': {
    en: `National ministers get the MP salary, ₹124,000 a month since April 2023, plus a small hospitality allowance (Prime Minister ₹3,000, Cabinet ₹2,000, Minister of State ₹1,000 a month). MPs' pay is taxed as "other income", not salary. So there is no flat deduction, no provident fund and no state health insurance. Their constituency money (₹87,000 a month) and daily allowance (₹2,500) are tax-free in the old system only. The new system taxes both, so it would cost them more: we assume they choose the old one. That money pays for the job and is left out here, as are their official home and their pension (which they pay nothing into).`,
    nl: `Nationale ministers krijgen het loon van een parlementslid, ₹ 124.000 per maand sinds april 2023, plus een kleine representatievergoeding (premier ₹ 3.000, kabinet ₹ 2.000, staatsminister ₹ 1.000 per maand). Het loon van parlementsleden wordt belast als "ander inkomen", niet als loon. Dus geen vaste aftrek, geen provident fund en geen staatsziekteverzekering. Hun geld voor het kiesdistrict (₹ 87.000 per maand) en hun dagvergoeding (₹ 2.500) zijn enkel in het oude stelsel belastingvrij. Het nieuwe belast beide en zou hen dus meer kosten: we nemen aan dat ze het oude kiezen. Dat geld betaalt de kosten van het werk en is hier weggelaten, net als hun ambtswoning en hun pensioen (waarvoor ze niets bijdragen).`,
    fr: `Les ministres nationaux touchent le salaire de député, 124 000 ₹ par mois depuis avril 2023, plus une petite indemnité de représentation (Premier ministre 3 000 ₹, Cabinet 2 000 ₹, ministre d'État 1 000 ₹ par mois). La paie des députés est imposée comme « autre revenu », pas comme salaire. Donc pas d'abattement fixe, pas de provident fund ni d'assurance santé publique. L'argent pour leur circonscription (87 000 ₹ par mois) et leur indemnité journalière (2 500 ₹) ne sont exonérés que dans l'ancien régime. Le nouveau impose les deux et leur coûterait donc plus : on suppose qu'ils choisissent l'ancien. Cet argent paie les frais du mandat et est laissé de côté ici, tout comme leur logement de fonction et leur pension (à laquelle ils ne cotisent pas).`,
  },
  'bd.minGross': { en: `Taxable pay (MP salary + allowance)`, nl: `Belastbaar loon (parlementslid + vergoeding)`, fr: `Paie imposable (député + indemnité)` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: `The MP salary plus the minister's hospitality allowance. Money for the constituency and the office pays for the job, so it is left out.`,
    nl: `Het loon als parlementslid plus de representatievergoeding van de minister. Geld voor het kiesdistrict en het kantoor betaalt de kosten van het werk en is dus weggelaten.`,
    fr: `Le salaire de député plus l'indemnité de représentation du ministre. L'argent pour la circonscription et le bureau paie les frais du mandat : il est laissé de côté.`,
  },
  'tip.stateCost': {
    en: `Just the pay: the State pays nothing extra for retirement savings or insurance on it.`,
    nl: `Enkel het loon: de staat betaalt er niets extra op voor pensioensparen of verzekering.`,
    fr: `Seulement la paie : l'État ne paie rien en plus pour l'épargne retraite ou l'assurance.`,
  },
  'tip.minEr': { en: `None: MPs and ministers are not in the provident fund or the state health insurance.`, nl: `Geen: parlementsleden en ministers zitten niet in het provident fund of de staatsziekteverzekering.`, fr: `Aucune : députés et ministres ne sont ni au provident fund ni à l'assurance santé publique.` },
  'tip.minEe': { en: `None: MPs get a pension from the State without paying into it.`, nl: `Geen: parlementsleden krijgen een pensioen van de staat zonder ervoor te betalen.`, fr: `Aucune : les députés reçoivent une pension de l'État sans y cotiser.` },
  'tip.minPt': { en: `Not charged on MPs' pay here.`, nl: `Hier niet aangerekend op het loon van parlementsleden.`, fr: `Non appliquée ici à la paie des députés.` },
  'tip.minStd': {
    en: `None: the flat deduction is only for income taxed as salary.`,
    nl: `Geen: de vaste aftrek geldt alleen voor inkomen dat als loon belast wordt.`,
    fr: `Aucune : l'abattement fixe ne vaut que pour les revenus imposés comme salaire.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Prime Minister`, nl: `Premier`, fr: `Premier ministre` },
  'stat.cabinet': { en: `Cabinet minister`, nl: `Kabinetsminister`, fr: `Ministre du Cabinet` },
  'stat.mos': { en: `Minister of State`, nl: `Staatsminister`, fr: `Ministre d'État` },
  'stat.mp': { en: `Member of Parliament`, nl: `Parlementslid`, fr: `Député` },
  'pol.stat.pm': { en: `MP salary + hospitality allowance`, nl: `Loon parlementslid + representatievergoeding`, fr: `Salaire de député + indemnité de représentation` },
  'pol.stat.cabinet': { en: `MP salary + hospitality allowance`, nl: `Loon parlementslid + representatievergoeding`, fr: `Salaire de député + indemnité de représentation` },
  'pol.stat.mos': { en: `MP salary + hospitality allowance`, nl: `Loon parlementslid + representatievergoeding`, fr: `Salaire de député + indemnité de représentation` },
  'pol.stat.mp': { en: `Salary only, without the tax-free money for constituency, office and daily costs`, nl: `Enkel het loon, zonder het belastingvrije geld voor kiesdistrict, kantoor en dagelijkse kosten`, fr: `Salaire seul, sans l'argent exonéré pour la circonscription, le bureau et les frais quotidiens` },
  'polTitle.gov': { en: `Other public offices, gross pay`, nl: `Andere openbare ambten, brutoloon`, fr: `Autres fonctions publiques, rémunération brute` },
  'pol.cji': { en: `Chief Justice of India`, nl: `Opperrechter van India`, fr: `Président de la Cour suprême` },
  'pol.cabsec': { en: `Cabinet Secretary, the country's top civil servant`, nl: `Cabinet Secretary, de hoogste ambtenaar van het land`, fr: `Cabinet Secretary, le plus haut fonctionnaire du pays` },
  'polNote.minister': {
    en: `MP salary plus hospitality allowance, taxed as "other income" under the old system. Housing, travel and tax-free money not counted. The face sits at the employee salary that would leave the same take-home pay; the dot is their real gross pay.`,
    nl: `Loon parlementslid plus representatievergoeding, belast als "ander inkomen" in het oude stelsel. Woning, reizen en belastingvrij geld niet meegeteld. Het hoofdje staat bij het werknemersloon dat hetzelfde netto zou overlaten; het bolletje is hun echte brutoloon.`,
    fr: `Salaire de député plus indemnité de représentation, imposés comme « autre revenu » dans l'ancien régime. Logement, déplacements et argent exonéré non comptés. La tête est placée au salaire d'un salarié qui laisserait le même net ; le point est leur vrai salaire brut.`,
  },
  'polNote.mp': {
    en: `Taxed as "other income" under the old system, without a flat deduction. Money for the constituency (₹87,000 a month), office and daily costs is tax-free and not counted. The face sits at the employee salary that would leave the same take-home pay.`,
    nl: `Belast als "ander inkomen" in het oude stelsel, zonder vaste aftrek. Geld voor het kiesdistrict (₹ 87.000 per maand), kantoor en dagelijkse kosten is belastingvrij en niet meegeteld. Het hoofdje staat bij het werknemersloon dat hetzelfde netto zou overlaten.`,
    fr: `Imposé comme « autre revenu » dans l'ancien régime, sans abattement fixe. L'argent pour la circonscription (87 000 ₹ par mois), le bureau et les frais quotidiens est exonéré et non compté. La tête est placée au salaire d'un salarié qui laisserait le même net.`,
  },
  'polTipNote.cji': {
    en: `Basic pay ₹280,000 a month since 2018. The top of the range adds a 63% cost-of-living allowance (the rate since July 2026). Surya Kant has been Chief Justice since 24 November 2025. The official home is not counted.`,
    nl: `Basisloon ₹ 280.000 per maand sinds 2018. De bovenkant van de vork telt er een toelage voor de levensduurte van 63% bij (het tarief sinds juli 2026). Surya Kant is opperrechter sinds 24 november 2025. De ambtswoning telt niet mee.`,
    fr: `Traitement de base 280 000 ₹ par mois depuis 2018. Le haut de la fourchette ajoute une indemnité de vie chère de 63% (le taux depuis juillet 2026). Surya Kant préside la Cour depuis le 24 novembre 2025. Le logement de fonction n'est pas compté.`,
  },
  'polTipNote.cabsec': {
    en: `The highest civil service pay level (18), ₹250,000 a month. The top of the range adds a 63% cost-of-living allowance (the rate since July 2026). T. V. Somanathan has held the post since 30 August 2024, now extended to 30 August 2027.`,
    nl: `De hoogste loonschaal voor ambtenaren (18), ₹ 250.000 per maand. De bovenkant van de vork telt er een toelage voor de levensduurte van 63% bij (het tarief sinds juli 2026). T. V. Somanathan bekleedt de functie sinds 30 augustus 2024, nu verlengd tot 30 augustus 2027.`,
    fr: `Le plus haut échelon de la fonction publique (18), 250 000 ₹ par mois. Le haut de la fourchette ajoute une indemnité de vie chère de 63% (le taux depuis juillet 2026). T. V. Somanathan occupe le poste depuis le 30 août 2024, prolongé jusqu'au 30 août 2027.`,
  },
  polNote: {
    en: links => `Hover a name for details, click to zoom in on it. Pay is yearly gross, shown on the chart as the yearly amount divided by 12. Ministers and MPs sit where an employee would take home the same net pay; the others sit at their gross. See ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Het loon is jaarlijks bruto, op de grafiek getoond als jaarbedrag gedeeld door 12. Ministers en parlementsleden staan waar een werknemer hetzelfde netto zou overhouden; de anderen staan op hun bruto. Zie ${links}.`,
    fr: links => `Survolez un nom pour les détails, cliquez pour zoomer. La paie est un brut annuel, placé sur le graphique en montant annuel divisé par 12. Ministres et députés sont placés là où un salarié toucherait le même net ; les autres à leur brut. Voir ${links}.`,
  },
  'src.pol.pm': { en: `Parliamentary Affairs: MPs' pay`, nl: `Parlementaire Zaken: loon parlementsleden`, fr: `Affaires parlementaires : salaire des députés` },
  'src.pol.cabinet': { en: `Parliamentary Affairs: MPs' pay`, nl: `Parlementaire Zaken: loon parlementsleden`, fr: `Affaires parlementaires : salaire des députés` },
  'src.pol.mos': { en: `Parliamentary Affairs: MPs' pay`, nl: `Parlementaire Zaken: loon parlementsleden`, fr: `Affaires parlementaires : salaire des députés` },
  'src.pol.mp': { en: `Parliamentary Affairs: MPs' pay`, nl: `Parlementaire Zaken: loon parlementsleden`, fr: `Affaires parlementaires : salaire des députés` },
  'src.pol.cji': { en: `Chief Justice of India`, nl: `Opperrechter van India`, fr: `Président de la Cour suprême de l'Inde` },
  'src.pol.cabsec': { en: `Cabinet Secretary of India`, nl: `Cabinet Secretary van India`, fr: `Cabinet Secretary de l'Inde` },
  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Tax components
  'comp.er': { en: `Employer contributions`, nl: `Werkgeversbijdragen`, fr: `Cotisations employeur` },
  'comp.ee': { en: `Provident fund and ESI`, nl: `Provident fund en ESI`, fr: `Provident fund et ESI` },
  'comp.ir': { en: `Income tax`, nl: `Inkomstenbelasting`, fr: `Impôt sur le revenu` },
  'comp.pt': { en: `Professional tax`, nl: `Beroepsbelasting`, fr: `Taxe professionnelle` },
  'bd.erPf': { en: `Employer provident fund, pension and insurance`, nl: `Provident fund, pensioen en verzekering van de werkgever`, fr: `Provident fund, pension et assurance employeur` },
  'bd.esiEr': { en: `Employer state insurance (ESI)`, nl: `Staatsverzekering werkgever (ESI)`, fr: `Assurance d'État employeur (ESI)` },
  'bd.eePf': { en: `Your provident fund (EPF)`, nl: `Jouw provident fund (EPF)`, fr: `Votre provident fund (EPF)` },
  'bd.esiEe': { en: `Your state insurance (ESI)`, nl: `Jouw staatsverzekering (ESI)`, fr: `Votre assurance d'État (ESI)` },
  'bd.eps': { en: `Pension scheme (EPS)`, nl: `Pensioenregeling (EPS)`, fr: `Régime de pension (EPS)` },
  'bd.epf': { en: `Provident fund (EPF)`, nl: `Provident fund (EPF)`, fr: `Provident fund (EPF)` },
  'bd.edli': { en: `Life insurance (EDLI)`, nl: `Levensverzekering (EDLI)`, fr: `Assurance-vie (EDLI)` },
  'bd.admin': { en: `EPFO admin charge`, nl: `Beheerskosten EPFO`, fr: `Frais de gestion EPFO` },
  'bd.esi': { en: `State insurance (ESI)`, nl: `Staatsverzekering (ESI)`, fr: `Assurance d'État (ESI)` },
  'bd.std': { en: `Flat deduction`, nl: `Vaste aftrek`, fr: `Abattement fixe` },
  'bd.c80': { en: `Section 123, formerly 80C (your retirement savings)`, nl: `Sectie 123, vroeger 80C (je pensioensparen)`, fr: `Section 123, ex-80C (votre épargne retraite)` },
  'bd.ptDed': { en: `Professional tax deducted`, nl: `Afgetrokken beroepsbelasting`, fr: `Taxe professionnelle déduite` },
  'bd.rebate': { en: `Tax discount (section 156, formerly 87A)`, nl: `Belastingkorting (sectie 156, vroeger 87A)`, fr: `Réduction d'impôt (section 156, ex-87A)` },
  'bd.surcharge': { en: `Extra tax for high incomes`, nl: `Extra belasting voor hoge inkomens`, fr: `Supplément pour hauts revenus` },
  'bd.cess': { en: `Extra 4% for health and education`, nl: `Extra 4% voor gezondheid en onderwijs`, fr: `Supplément de 4% santé et éducation` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries. Bonuses and the yearly variable pay common in India are taxed like normal salary.`,
    nl: `12 maandlonen. Bonussen en de jaarlijkse variabele verloning die in India gewoon is, worden belast als gewoon loon.`,
    fr: `12 salaires mensuels. Les primes et la part variable annuelle courante en Inde sont imposées comme du salaire normal.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: `Each person files alone, married or not. The new system has no tax break for a spouse or children. The old one allows a few (school fees under section 123), which are not counted here.`,
    nl: `Elke persoon doet apart aangifte, getrouwd of niet. Het nieuwe stelsel heeft geen belastingvoordeel voor een partner of kinderen. Het oude laat er enkele toe (schoolgeld onder sectie 123), die hier niet meetellen.`,
    fr: `Chacun déclare seul, marié ou non. Le nouveau régime n'a aucun avantage pour un conjoint ou des enfants. L'ancien en permet quelques-uns (frais de scolarité en section 123), non comptés ici.`,
  },
  'tip.pt': {
    en: `A small state tax on having a job, never more than ₹2,500 a year (the Constitution caps it). Shown here with Maharashtra's rates (Mumbai, Pune): ₹175 a month from ₹7,501, ₹200 a month above ₹10,000, and ₹300 in February. Women there pay nothing up to ₹25,000 a month. Karnataka, West Bengal, Tamil Nadu and others charge similar amounts; Delhi charges nothing. It lowers your taxable income only in the old system.`,
    nl: `Een kleine staatsbelasting op het hebben van een job, nooit meer dan ₹ 2.500 per jaar (de grondwet legt dat maximum op). Hier met de tarieven van Maharashtra (Mumbai, Pune): ₹ 175 per maand vanaf ₹ 7.501, ₹ 200 per maand boven ₹ 10.000, en ₹ 300 in februari. Vrouwen betalen er niets tot ₹ 25.000 per maand. Karnataka, West-Bengalen, Tamil Nadu en andere rekenen gelijkaardige bedragen; Delhi niets. Ze verlaagt je belastbaar inkomen enkel in het oude stelsel.`,
    fr: `Une petite taxe des États sur le fait d'avoir un emploi, jamais plus de 2 500 ₹ par an (plafond fixé par la Constitution). Montrée ici avec les taux du Maharashtra (Mumbai, Pune) : 175 ₹ par mois dès 7 501 ₹, 200 ₹ par mois au-delà de 10 000 ₹, et 300 ₹ en février. Les femmes n'y paient rien jusqu'à 25 000 ₹ par mois. Le Karnataka, le Bengale-Occidental, le Tamil Nadu et d'autres demandent des montants proches ; Delhi rien. Elle ne réduit votre revenu imposable que dans l'ancien régime.`,
  },
  'tip.reg': {
    en: `India has two tax systems and employees can pick one each year. The new one is the default: lower rates, ₹75,000 of salary tax-free, and no tax at all up to ₹12 lakh (1.2 million) of taxable income, but almost no other deductions. The old one has higher rates and only ₹50,000 tax-free, but lets you deduct many costs. Here it only gets your retirement savings (section 123) and professional tax, so it rarely wins.`,
    nl: `India heeft twee belastingstelsels en werknemers mogen er elk jaar één kiezen. Het nieuwe is de standaard: lagere tarieven, ₹ 75.000 loon belastingvrij, en helemaal geen belasting tot ₹ 12 lakh (1,2 miljoen) belastbaar inkomen, maar bijna geen andere aftrekposten. Het oude heeft hogere tarieven en maar ₹ 50.000 belastingvrij, maar laat je veel kosten aftrekken. Hier krijgt het enkel je pensioensparen (sectie 123) en de beroepsbelasting, dus wint het zelden.`,
    fr: `L'Inde a deux régimes d'impôt et les salariés peuvent en choisir un chaque année. Le nouveau est celui par défaut : taux plus bas, 75 000 ₹ de salaire exonérés, et aucun impôt jusqu'à 12 lakh (1,2 million) de revenu imposable, mais presque aucune autre déduction. L'ancien a des taux plus élevés et seulement 50 000 ₹ exonérés, mais permet de déduire beaucoup de frais. Ici il n'a que votre épargne retraite (section 123) et la taxe professionnelle : il gagne donc rarement.`,
  },
  'tip.size': {
    en: `Firms with 20 or more staff must put 12% of your wages into a retirement savings fund (the provident fund) and take another 12% from your pay for it. The law only requires this on wages up to ₹25,000 a month (₹15,000 before 17 September 2026), but many large employers pay it on your full basic salary. Basic salary is taken as half of gross, the lowest the labour laws allow.`,
    nl: `Bedrijven met 20 of meer werknemers moeten 12% van je loon in een pensioenspaarfonds (het provident fund) storten en er nog eens 12% voor van je loon afhouden. De wet vraagt dat enkel op lonen tot ₹ 25.000 per maand (₹ 15.000 vóór 17 september 2026), maar veel grote werkgevers doen het op je volledige basisloon. Het basisloon is hier de helft van het bruto, het laagste dat de arbeidswetten toelaten.`,
    fr: `Les entreprises de 20 salariés ou plus doivent verser 12% de votre salaire dans un fonds d'épargne retraite (le provident fund) et en retenir 12% de plus sur votre paie. La loi ne l'impose que jusqu'à 25 000 ₹ de salaire par mois (15 000 ₹ avant le 17 septembre 2026), mais beaucoup de grands employeurs le font sur tout votre salaire de base. Le salaire de base est pris à la moitié du brut, le minimum permis par le droit du travail.`,
  },
  'tip.costShort': { en: `Gross salary plus the employer's provident fund, pension, insurance and state health insurance (ESI).`, nl: `Brutoloon plus provident fund, pensioen, verzekering en staatsziekteverzekering (ESI) van de werkgever.`, fr: `Salaire brut plus le provident fund, la pension, l'assurance et l'assurance santé publique (ESI) de l'employeur.` },
  'tip.er': {
    en: `What your employer pays on top of your gross. 12% of your provident fund wages: 8.33% goes to a pension plan (on at most ₹25,000 a month) and the rest to your own savings account. Plus 0.5% for life insurance, 0.5% for running costs, and 3.25% of your basic salary for state health insurance (ESI) while that basic is ₹21,000 a month or less. In India this is usually included in your "CTC", the total cost to the company.`,
    nl: `Wat je werkgever bovenop je bruto betaalt. 12% van je provident-fundloon: 8,33% gaat naar een pensioenregeling (op hoogstens ₹ 25.000 per maand) en de rest naar je eigen spaarrekening. Plus 0,5% voor levensverzekering, 0,5% beheerskosten, en 3,25% van je basisloon voor de staatsziekteverzekering (ESI) zolang dat basisloon ₹ 21.000 per maand of minder is. In India zit dit meestal in je "CTC", de totale kost voor het bedrijf.`,
    fr: `Ce que l'employeur paie en plus de votre brut. 12% de votre salaire soumis au provident fund : 8,33% vont à un régime de pension (sur 25 000 ₹ par mois au plus) et le reste à votre propre compte d'épargne. Plus 0,5% d'assurance-vie, 0,5% de frais de gestion, et 3,25% de votre salaire de base pour l'assurance santé publique (ESI) tant que ce salaire de base est de 21 000 ₹ par mois ou moins. En Inde, c'est en général compris dans votre « CTC », le coût total pour l'entreprise.`,
  },
  'tip.pfWage': { en: `Wages counted for the provident fund`, nl: `Loon dat telt voor het provident fund`, fr: `Salaire compté pour le provident fund` },
  'tip.esiWage': { en: `Wages counted for ESI`, nl: `Loon dat telt voor ESI`, fr: `Salaire compté pour l'ESI` },
  'tip.ee': {
    en: `Taken from your pay: 12% of your provident fund wages into your own EPF account (savings that earn interest, which you can take out at retirement or in some set cases), and 0.75% of your basic salary for state health insurance (ESI) while that basic is ₹21,000 a month or less. Since the labour codes came in on 21 November 2025, both the limit and the payment look at basic salary, not gross.`,
    nl: `Van je loon afgehouden: 12% van je provident-fundloon op je eigen EPF-rekening (spaargeld met rente, dat je bij je pensioen of in bepaalde gevallen kunt opnemen), en 0,75% van je basisloon voor de staatsziekteverzekering (ESI) zolang dat basisloon ₹ 21.000 per maand of minder is. Sinds de arbeidswetten van 21 november 2025 kijken zowel de grens als de bijdrage naar het basisloon, niet naar het bruto.`,
    fr: `Retenu sur votre paie : 12% de votre salaire soumis au provident fund sur votre propre compte EPF (une épargne qui rapporte des intérêts, que vous pouvez retirer à la retraite ou dans certains cas), et 0,75% de votre salaire de base pour l'assurance santé publique (ESI) tant que ce salaire de base est de 21 000 ₹ par mois ou moins. Depuis les codes du travail du 21 novembre 2025, le seuil et la cotisation se calculent sur le salaire de base, pas sur le brut.`,
  },
  'tip.std': {
    en: `A fixed part of your salary that is never taxed: ₹75,000 in the new system, ₹50,000 in the old one.`,
    nl: `Een vast deel van je loon dat nooit belast wordt: ₹ 75.000 in het nieuwe stelsel, ₹ 50.000 in het oude.`,
    fr: `Une part fixe du salaire jamais imposée : 75 000 ₹ dans le nouveau régime, 50 000 ₹ dans l'ancien.`,
  },
  'tip.c80': {
    en: `Old system only: what you pay into your provident fund counts toward the ₹150,000 you can deduct under section 123. Insurance, home loan repayments and school fees could fill the rest, but they are not counted here.`,
    nl: `Enkel oud stelsel: wat je in je provident fund stort, telt mee voor de ₹ 150.000 die je onder sectie 123 mag aftrekken. Verzekeringen, aflossingen van een woonlening en schoolgeld kunnen de rest vullen, maar tellen hier niet mee.`,
    fr: `Ancien régime seulement : ce que vous versez au provident fund compte dans les 150 000 ₹ déductibles en section 123. Assurances, remboursement d'un prêt immobilier et frais de scolarité pourraient compléter, mais ne sont pas comptés ici.`,
  },
  'tip.ptDed': { en: `Old system only: the professional tax you paid is taken off your taxable salary.`, nl: `Enkel oud stelsel: de betaalde beroepsbelasting gaat van je belastbaar loon af.`, fr: `Ancien régime seulement : la taxe professionnelle payée est retirée du salaire imposable.` },
  'tip.taxable': {
    en: calc => `The part of your pay that is taxed: gross minus the flat deduction (and, in the old system, minus professional tax and section 123)${calc}. What your employer puts in the provident fund is not taxed, up to ₹750,000 a year.`,
    nl: calc => `Het deel van je loon dat belast wordt: bruto min de vaste aftrek (en in het oude stelsel min beroepsbelasting en sectie 123)${calc}. Wat je werkgever in het provident fund stort, wordt niet belast, tot ₹ 750.000 per jaar.`,
    fr: calc => `La part de votre paie qui est imposée : brut moins l'abattement fixe (et dans l'ancien régime, moins la taxe professionnelle et la section 123)${calc}. Ce que l'employeur verse au provident fund n'est pas imposé, jusqu'à 750 000 ₹ par an.`,
  },
  'tip.irShort': {
    en: `Each slice of taxable income is taxed at its own rate. Then the tax discount (section 156) comes off, the extra tax for high incomes is added if due, and finally an extra 4% for health and education.`,
    nl: `Elke schijf van het belastbaar inkomen wordt aan haar eigen tarief belast. Dan gaat de belastingkorting (sectie 156) eraf, komt de extra belasting voor hoge inkomens erbij als die verschuldigd is, en ten slotte een extra 4% voor gezondheid en onderwijs.`,
    fr: `Chaque tranche du revenu imposable est taxée à son propre taux. Puis la réduction (section 156) est retirée, le supplément pour hauts revenus ajouté s'il est dû, et enfin 4% de plus pour la santé et l'éducation.`,
  },
  'tip.irM': {
    en: r => `Rates for tax year 2026-27, ${r} system. A new Income-tax Act (2025) replaced the 1961 law on 1 April 2026, with the same rates and new section numbers.`,
    nl: r => `Tarieven voor belastingjaar 2026-27, stelsel: ${r}. Een nieuwe Income-tax Act (2025) verving de wet van 1961 op 1 april 2026, met dezelfde tarieven en nieuwe artikelnummers.`,
    fr: r => `Taux de l'année fiscale 2026-27, régime : ${r}. Une nouvelle loi, l'Income-tax Act 2025, a remplacé celle de 1961 le 1er avril 2026, avec les mêmes taux et de nouveaux numéros d'articles.`,
  },
  'tip.scRelief': { en: `− cap so tax doesn't jump`, nl: `− plafond zodat de belasting niet springt`, fr: `− plafond pour éviter un saut d'impôt` },
  'tip.vatM': {
    en: `Since September 2025, GST (the tax on what you buy) has two main rates: 5% for everyday goods and 18% for most other things, plus 40% on luxury goods, tobacco and the like. Fresh food, education and health care have none. We apply 18% to everything, so this is the most it could be.`,
    nl: `Sinds september 2025 heeft GST (de belasting op wat je koopt) twee hoofdtarieven: 5% voor dagelijkse goederen en 18% voor de meeste andere dingen, plus 40% op luxegoederen, tabak en dergelijke. Verse voeding, onderwijs en zorg hebben er geen. We passen 18% op alles toe, dus dit is het maximum.`,
    fr: `Depuis septembre 2025, la GST (la taxe sur vos achats) a deux taux principaux : 5% pour les biens courants et 18% pour la plupart du reste, plus 40% sur le luxe, le tabac et autres. Les aliments frais, l'éducation et la santé n'en ont pas. On applique 18% à tout : c'est donc un maximum.`,
  },
  'tip.net': {
    en: calc => `What reaches your bank account over the year${calc}. Gross minus provident fund, minus state health insurance (ESI), minus professional tax, minus income tax, plus Ladki Bahin if you count it. Your provident fund savings are still yours, just locked away.`,
    nl: calc => `Wat er over het jaar op je rekening komt${calc}. Bruto min provident fund, min staatsziekteverzekering (ESI), min beroepsbelasting, min inkomstenbelasting, plus Ladki Bahin als je dat meetelt. Je provident-fundspaargeld blijft van jou, het staat alleen vast.`,
    fr: calc => `Ce qui arrive sur votre compte sur l'année${calc}. Brut moins le provident fund, moins l'assurance santé publique (ESI), moins la taxe professionnelle, moins l'impôt, plus Ladki Bahin si vous le comptez. Votre épargne provident fund reste à vous, juste bloquée.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · tax year 2026-27 (1 April 2026 to 31 March 2027)`,
    nl: `Gebruikte regels · belastingjaar 2026-27 (1 april 2026 tot 31 maart 2027)`,
    fr: `Règles utilisées · année fiscale 2026-27 (1er avril 2026 au 31 mars 2027)`,
  },
  'ref.er': {
    en: { h: `1 · Employer`, li: [
      `Provident fund (retirement savings) <span class="num">12%</span> of wages: <span class="num">8.33%</span> to the pension plan on at most ₹25,000 a month, the rest to your EPF savings account. Life insurance (EDLI) <span class="num">0.5%</span> (on at most ₹25,000), running costs <span class="num">0.5%</span>. Required from 20 employees.`,
      `State health insurance (ESI) <span class="num">3.25%</span> of wages (half of gross here) while they are ₹21,000 a month or less, so up to ₹42,000 of gross.`,
    ] },
    nl: { h: `1 · Werkgever`, li: [
      `Provident fund (pensioensparen) <span class="num">12%</span> van het loon: <span class="num">8,33%</span> naar de pensioenregeling op hoogstens ₹ 25.000 per maand, de rest naar je EPF-spaarrekening. Levensverzekering (EDLI) <span class="num">0,5%</span> (op hoogstens ₹ 25.000), beheerskosten <span class="num">0,5%</span>. Verplicht vanaf 20 werknemers.`,
      `Staatsziekteverzekering (ESI) <span class="num">3,25%</span> van het basisloon (hier de helft van het bruto) zolang dat ₹ 21.000 per maand of minder is, dus tot ₹ 42.000 bruto.`,
    ] },
    fr: { h: `1 · Employeur`, li: [
      `Provident fund (épargne retraite) <span class="num">12%</span> du salaire : <span class="num">8,33%</span> au régime de pension sur 25 000 ₹ par mois au plus, le reste sur votre compte d'épargne EPF. Assurance-vie (EDLI) <span class="num">0,5%</span> (sur 25 000 ₹ au plus), frais de gestion <span class="num">0,5%</span>. Obligatoire dès 20 salariés.`,
      `Assurance santé publique (ESI) <span class="num">3,25%</span> du salaire de base (ici la moitié du brut) tant qu'il ne dépasse pas 21 000 ₹ par mois, donc jusqu'à 42 000 ₹ de brut.`,
    ] },
  },
  'ref.ee': {
    en: { h: `2 · Employee contributions`, li: [
      `Provident fund (EPF) <span class="num">12%</span> of wages, on at most ₹25,000 a month unless the employer pays on more. Wages = basic salary, taken as 50% of gross.`,
      `State health insurance (ESI) <span class="num">0.75%</span> of the same wages, up to ₹21,000 a month (₹42,000 of gross here).`,
    ] },
    nl: { h: `2 · Werknemersbijdragen`, li: [
      `Provident fund (EPF) <span class="num">12%</span> van het loon, op hoogstens ₹ 25.000 per maand tenzij de werkgever op meer stort. Loon = basisloon, hier 50% van het bruto.`,
      `Staatsziekteverzekering (ESI) <span class="num">0,75%</span> van hetzelfde loon, tot ₹ 21.000 per maand (hier ₹ 42.000 bruto).`,
    ] },
    fr: { h: `2 · Cotisations salariales`, li: [
      `Provident fund (EPF) <span class="num">12%</span> du salaire, sur 25 000 ₹ par mois au plus sauf si l'employeur cotise sur davantage. Salaire = salaire de base, pris à 50% du brut.`,
      `Assurance santé publique (ESI) <span class="num">0,75%</span> du même salaire, jusqu'à 21 000 ₹ par mois (ici 42 000 ₹ de brut).`,
    ] },
  },
  'ref.ir': {
    en: br => ({ h: `3 · Income tax, new system`, li: [
      `Each slice of taxable income has its own rate, after ₹75,000 of salary is taken off:${br}`,
      `Tax discount (section 156) of up to ₹60,000: no tax up to ₹1,200,000 of taxable income, with a cap just above so the tax doesn't jump.`,
      `Extra tax for high incomes, as a share of the tax: 10% above ₹50 lakh (5 million), 15% above ₹1 crore (10 million), 25% above ₹2 crore, again capped so it doesn't jump. Then an extra 4% for health and education.`,
    ] }),
    nl: br => ({ h: `3 · Inkomstenbelasting, nieuw stelsel`, li: [
      `Elke schijf van het belastbaar inkomen heeft haar eigen tarief, nadat ₹ 75.000 van het loon is afgetrokken:${br}`,
      `Belastingkorting (sectie 156) tot ₹ 60.000: geen belasting tot ₹ 1.200.000 belastbaar inkomen, met een plafond net daarboven zodat de belasting niet springt.`,
      `Extra belasting voor hoge inkomens, als deel van de belasting: 10% boven ₹ 50 lakh (5 miljoen), 15% boven ₹ 1 crore (10 miljoen), 25% boven ₹ 2 crore, weer met een plafond zodat ze niet springt. Daarna een extra 4% voor gezondheid en onderwijs.`,
    ] }),
    fr: br => ({ h: `3 · Impôt sur le revenu, nouveau régime`, li: [
      `Chaque tranche du revenu imposable a son propre taux, après retrait de 75 000 ₹ du salaire :${br}`,
      `Réduction (section 156) jusqu'à 60 000 ₹ : aucun impôt jusqu'à 1 200 000 ₹ de revenu imposable, avec un plafond juste au-dessus pour éviter un saut.`,
      `Supplément pour hauts revenus, en part de l'impôt : 10% au-delà de 50 lakh ₹ (5 millions), 15% au-delà de 1 crore (10 millions), 25% au-delà de 2 crore, là aussi plafonné pour éviter un saut. Puis 4% de plus pour la santé et l'éducation.`,
    ] }),
  },
  'ref.old': {
    en: { h: `4 · Old system`, li: [
      `No tax up to ₹250,000, <span class="num">5%</span> up to ₹500,000, <span class="num">20%</span> up to ₹1,000,000, <span class="num">30%</span> above (under age 60).`,
      `₹50,000 of salary tax-free; professional tax and section 123 (up to ₹150,000, here only your EPF savings) are taken off. Tax discount of up to ₹12,500 for taxable income up to ₹500,000, with no cap above it, so the tax jumps. Extra tax for high incomes as in the new system, plus 37% above ₹5 crore.`,
    ] },
    nl: { h: `4 · Oud stelsel`, li: [
      `Geen belasting tot ₹ 250.000, <span class="num">5%</span> tot ₹ 500.000, <span class="num">20%</span> tot ₹ 1.000.000, <span class="num">30%</span> daarboven (jonger dan 60).`,
      `₹ 50.000 loon belastingvrij; beroepsbelasting en sectie 123 (tot ₹ 150.000, hier enkel je EPF-spaargeld) gaan eraf. Belastingkorting tot ₹ 12.500 voor belastbaar inkomen tot ₹ 500.000, zonder plafond erboven, dus de belasting springt. Extra belasting voor hoge inkomens zoals in het nieuwe stelsel, plus 37% boven ₹ 5 crore.`,
    ] },
    fr: { h: `4 · Ancien régime`, li: [
      `Pas d'impôt jusqu'à 250 000 ₹, <span class="num">5%</span> jusqu'à 500 000 ₹, <span class="num">20%</span> jusqu'à 1 000 000 ₹, <span class="num">30%</span> au-delà (moins de 60 ans).`,
      `50 000 ₹ de salaire exonérés ; taxe professionnelle et section 123 (jusqu'à 150 000 ₹, ici seulement votre épargne EPF) retirées. Réduction jusqu'à 12 500 ₹ pour un revenu imposable jusqu'à 500 000 ₹, sans plafond au-dessus : l'impôt saute. Supplément pour hauts revenus comme dans le nouveau régime, plus 37% au-delà de 5 crore ₹.`,
    ] },
  },
  'ref.pt': {
    en: { h: `5 · Professional tax`, li: [
      `A state tax, at most ₹2,500 a year. Maharashtra: ₹175 a month from ₹7,501, ₹200 above ₹10,000, ₹300 in February. Switch it off for Delhi and other states that don't have it.`,
    ] },
    nl: { h: `5 · Beroepsbelasting`, li: [
      `Een staatsbelasting, hoogstens ₹ 2.500 per jaar. Maharashtra: ₹ 175 per maand vanaf ₹ 7.501, ₹ 200 boven ₹ 10.000, ₹ 300 in februari. Zet ze uit voor Delhi en andere staten die ze niet hebben.`,
    ] },
    fr: { h: `5 · Taxe professionnelle`, li: [
      `Une taxe des États, au plus 2 500 ₹ par an. Maharashtra : 175 ₹ par mois dès 7 501 ₹, 200 ₹ au-delà de 10 000 ₹, 300 ₹ en février. Désactivez-la pour Delhi et les autres États qui ne l'ont pas.`,
    ] },
  },
  'ref.fl': {
    en: { h: `7 · Freelancer`, li: [
      `Half of receipts (section 58, formerly 44ADA): a resident in a listed profession (law, medicine, engineering, architecture, accountancy, technical consultancy, IT and a few others) is taxed on <span class="num">50%</span> of receipts, or on the real profit if they declare more. Limit: ₹5,000,000 a year, ₹7,500,000 if at most 5% comes in cash.`,
      `Real profit: income tax on receipts minus real costs. This page counts no costs, except professional tax.`,
      `Same tax rates and tax discount as an employee, but no flat deduction. No compulsory provident fund or state health insurance. Professional tax: ₹2,500 a year.`,
    ] },
    nl: { h: `7 · Zelfstandige`, li: [
      `Helft van de ontvangsten (sectie 58, vroeger 44ADA): een inwoner met een beroep op de lijst (recht, geneeskunde, ingenieur, architectuur, boekhouding, technisch advies, IT en enkele andere) wordt belast op <span class="num">50%</span> van de ontvangsten, of op de echte winst als hij of zij meer aangeeft. Grens: ₹ 5.000.000 per jaar, ₹ 7.500.000 als hoogstens 5% contant binnenkomt.`,
      `Echte winst: inkomstenbelasting op de ontvangsten min de echte kosten. Deze pagina telt geen kosten, behalve de beroepsbelasting.`,
      `Dezelfde tarieven en belastingkorting als een werknemer, maar geen vaste aftrek. Geen verplicht provident fund of staatsziekteverzekering. Beroepsbelasting: ₹ 2.500 per jaar.`,
    ] },
    fr: { h: `7 · Indépendant`, li: [
      `Moitié des recettes (section 58, ex-44ADA) : un résident exerçant une profession de la liste (droit, médecine, ingénierie, architecture, comptabilité, conseil technique, informatique et quelques autres) est imposé sur <span class="num">50%</span> de ses recettes, ou sur son bénéfice réel s'il déclare plus. Limite : 5 000 000 ₹ par an, 7 500 000 ₹ si 5% au plus sont reçus en espèces.`,
      `Bénéfice réel : impôt sur les recettes moins les vrais frais. Cette page ne compte aucun frais, sauf la taxe professionnelle.`,
      `Mêmes taux et même réduction d'impôt qu'un salarié, mais pas d'abattement fixe. Ni provident fund ni assurance santé publique obligatoires. Taxe professionnelle : 2 500 ₹ par an.`,
    ] },
  },
  'ref.vat': {
    en: { h: `8 · GST on spending`, li: [
      `Standard rate <span class="num">18%</span>, applied to all of your net pay as if you spent all of it. Use the slider to try 5% or other rates.`,
      `The GST hidden in a price = price × r / (100 + r). At 18% that is 18 / 118 = <span class="num">15.25%</span> of what you pay.`,
    ] },
    nl: { h: `8 · GST op uitgaven`, li: [
      `Normaal tarief <span class="num">18%</span>, toegepast op je hele nettoloon alsof je het helemaal uitgeeft. Gebruik de schuifregelaar om 5% of andere tarieven te proberen.`,
      `De GST verstopt in een prijs = prijs × r / (100 + r). Bij 18% is dat 18 / 118 = <span class="num">15,25%</span> van wat je betaalt.`,
    ] },
    fr: { h: `8 · GST sur les dépenses`, li: [
      `Taux normal <span class="num">18%</span>, appliqué à tout votre salaire net comme si vous le dépensiez entièrement. Utilisez le curseur pour essayer 5% ou d'autres taux.`,
      `La GST cachée dans un prix = prix × r / (100 + r). À 18%, cela fait 18 / 118 = <span class="num">15,25%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `9 · Government and Parliament`, li: [
      `MP salary <span class="num">₹124,000</span> a month. Ministers add a small hospitality allowance: Prime Minister ₹3,000, Cabinet ₹2,000, Minister of State ₹1,000.`,
      `Taxed as "other income" (no flat deduction), old system, because the new one also taxes the constituency and daily allowances. Tax-free money, housing and pension not counted.`,
    ] },
    nl: { h: `9 · Regering en parlement`, li: [
      `Loon parlementslid <span class="num">₹ 124.000</span> per maand. Ministers krijgen er een kleine representatievergoeding bij: premier ₹ 3.000, kabinet ₹ 2.000, staatsminister ₹ 1.000.`,
      `Belast als "ander inkomen" (geen vaste aftrek), oud stelsel, omdat het nieuwe ook de vergoedingen voor kiesdistrict en dagelijkse kosten belast. Belastingvrij geld, woning en pensioen niet meegeteld.`,
    ] },
    fr: { h: `9 · Gouvernement et Parlement`, li: [
      `Salaire de député <span class="num">124 000 ₹</span> par mois. Les ministres ajoutent une petite indemnité de représentation : Premier ministre 3 000 ₹, Cabinet 2 000 ₹, ministre d'État 1 000 ₹.`,
      `Imposés comme « autre revenu » (sans abattement fixe), ancien régime, car le nouveau impose aussi les indemnités de circonscription et journalières. Argent exonéré, logement et pension non comptés.`,
    ] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Gratuity (a lump sum the employer owes you when you leave after 5 years), the NPS pension plan, rent allowance and other old-system tax breaks, health insurance (80D), perks, and the tax on employer retirement payments above ₹750,000.`,
      `Ration cards, given only to families far below a full-time wage, and cash payments to women in other states. Lower rates for people over 60, income taxed at special rates, and smaller state charges. The figures are the year's tax for the same pay every month, not rounded to ₹10.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Gratuity (een bedrag dat de werkgever je verschuldigd is als je na 5 jaar vertrekt), het NPS-pensioenplan, huurtoelage en andere voordelen van het oude stelsel, ziekteverzekering (80D), voordelen in natura, en de belasting op pensioenbijdragen van de werkgever boven ₹ 750.000.`,
      `Rantsoenkaarten, enkel voor gezinnen ver onder een voltijds loon, en uitkeringen aan vrouwen in andere staten. Lagere tarieven voor 60-plussers, inkomen tegen bijzondere tarieven, en kleinere staatsheffingen. De bedragen zijn de belasting van het jaar bij elke maand hetzelfde loon, niet afgerond op ₹ 10.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Gratuity (une somme que l'employeur vous doit quand vous partez après 5 ans), le plan de retraite NPS, l'allocation logement et les autres avantages de l'ancien régime, l'assurance santé (80D), les avantages en nature, et l'impôt sur les versements retraite de l'employeur au-delà de 750 000 ₹.`,
      `Les cartes de rationnement, réservées aux familles bien en dessous d'un salaire à temps plein, et les versements aux femmes dans d'autres États. Taux réduits pour les plus de 60 ans, revenus à taux spéciaux, et petites taxes des États. Les montants sont l'impôt de l'année pour la même paie chaque mois, sans arrondi à 10 ₹.`,
    ] },
  },

  inheritLink: {
    en: `What an estate pays when it's passed on, by who inherits →`,
    nl: `Wat een nalatenschap betaalt bij overdracht, volgens wie erft →`,
    fr: `Ce que paie une succession, selon qui hérite →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your payslip and the Income Tax Department decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je loonstrook en het Income Tax Department zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls votre fiche de paie et l'Income Tax Department font foi.`,
  },

  'src.act': { en: `Income-tax Act, 2025 (Gazette)`, nl: `Income-tax Act, 2025 (staatsblad)`, fr: `Income-tax Act, 2025 (journal officiel)` },
  'src.fa': { en: `Finance Act 2026: surcharge and cess`, nl: `Finance Act 2026: toeslag en cess`, fr: `Finance Act 2026 : surtaxe et cess` },
  'src.pres': { en: `TaxGuru: section 58 for professionals`, nl: `TaxGuru: sectie 58 voor vrije beroepen`, fr: `TaxGuru : section 58 pour les professions` },
  'src.flCheck': { en: `Worked example for a freelance developer`, nl: `Rekenvoorbeeld voor een freelance ontwikkelaar`, fr: `Exemple chiffré pour un développeur indépendant` },
  'src.wages': { en: `Labour force survey 2025 (PLFS)`, nl: `Arbeidskrachtenenquête 2025 (PLFS)`, fr: `Enquête sur l'emploi 2025 (PLFS)` },
  'src.minister': { en: `MPs' and ministers' allowances`, nl: `Vergoedingen parlementsleden en ministers`, fr: `Indemnités des députés et ministres` },
  'src.rates': { en: `Income Tax Department: rates and surcharge`, nl: `Income Tax Department: tarieven en toeslag`, fr: `Income Tax Department : taux et surtaxe` },
  'src.pf': { en: `Provident fund contributions at the new ceiling`, nl: `Bijdragen provident fund met het nieuwe plafond`, fr: `Cotisations provident fund au nouveau plafond` },
  'src.ceiling': { en: `Government: ₹25,000 wage ceiling (Sept 2026)`, nl: `Regering: loonplafond ₹ 25.000 (sept. 2026)`, fr: `Gouvernement : plafond de 25 000 ₹ (sept. 2026)` },
  'src.codes': { en: `Labour Ministry: questions on the labour codes`, nl: `Ministerie van Arbeid: vragen over de arbeidswetten`, fr: `Ministère du Travail : questions sur les codes du travail` },
  'src.esi': { en: `ESIC: new definition of wages`, nl: `ESIC: nieuwe definitie van loon`, fr: `ESIC : nouvelle définition du salaire` },
  'src.pt': { en: `Professional tax in Maharashtra`, nl: `Beroepsbelasting in Maharashtra`, fr: `Taxe professionnelle au Maharashtra` },
  'src.minWage': { en: `Delhi minimum wages, April 2025`, nl: `Minimumlonen Delhi, april 2025`, fr: `Salaires minimums de Delhi, avril 2025` },
  'src.mp': { en: `MPs' pay`, nl: `loon parlementsleden`, fr: `salaire des députés` },
  'src.vat': { en: `ClearTax: GST rates`, nl: `ClearTax: GST-tarieven`, fr: `ClearTax : taux de GST` },

  // Known gaps and caveats
  'gap.check': {
    en: `The rebate, surcharge and freelance tax match worked examples published by third parties (₹109,200 of tax on ₹3,000,000 of receipts). No take-home pay was checked with the tax office's own calculator.`,
    nl: `De belastingkorting, de toeslag en de belasting voor zelfstandigen kloppen met rekenvoorbeelden van derden (₹ 109.200 belasting op ₹ 3.000.000 ontvangsten). Geen enkel nettoloon is nagerekend met de rekentool van de belastingdienst zelf.`,
    fr: `La réduction, la surtaxe et l'impôt des indépendants correspondent à des exemples publiés par des tiers (109 200 ₹ d'impôt sur 3 000 000 ₹ de recettes). Aucun salaire net n'a été vérifié avec le simulateur du fisc lui-même.`,
  },
  'gap.pfYear': {
    en: `The provident fund ceiling rose from ₹15,000 to ₹25,000 a month on 17 September 2026. We apply ₹25,000 to the whole year. Someone who starts a first job with a basic salary above it can stay out of the fund.`,
    nl: `Het plafond van het provident fund steeg op 17 september 2026 van ₹ 15.000 naar ₹ 25.000 per maand. We passen ₹ 25.000 toe op het hele jaar. Wie een eerste job begint met een basisloon daarboven, kan buiten het fonds blijven.`,
    fr: `Le plafond du provident fund est passé de 15 000 ₹ à 25 000 ₹ par mois le 17 septembre 2026. On applique 25 000 ₹ à toute l'année. Une personne qui commence un premier emploi avec un salaire de base supérieur peut rester hors du fonds.`,
  },
  'gap.act2025': {
    en: `Income tax slabs, the tax discount, deductions and section 58 were read in the Income-tax Act, 2025 as passed. We did not get the version updated by the Finance Act 2026: the surcharge and the lack of changes come from secondary sources.`,
    nl: `De belastingschijven, de belastingkorting, de aftrekken en sectie 58 zijn nagelezen in de Income-tax Act, 2025 zoals goedgekeurd. De versie die de Finance Act 2026 bijwerkte, konden we niet inkijken: de toeslag en het uitblijven van wijzigingen komen uit secundaire bronnen.`,
    fr: `Les tranches, la réduction d'impôt, les déductions et la section 58 ont été lues dans l'Income-tax Act, 2025 telle que votée. Nous n'avons pas pu lire la version mise à jour par le Finance Act 2026 : la surtaxe et l'absence de changements viennent de sources secondaires.`,
  },
  'gap.pt': {
    en: `Professional tax uses Maharashtra's rates (₹2,500 a year at most) for men. Women there pay nothing up to ₹25,000 a month. Other states charge different amounts, and some charge nothing.`,
    nl: `De beroepsbelasting gebruikt de tarieven van Maharashtra (hoogstens ₹ 2.500 per jaar) voor mannen. Vrouwen betalen er niets tot ₹ 25.000 per maand. Andere staten rekenen andere bedragen aan, en sommige niets.`,
    fr: `La taxe professionnelle utilise les taux du Maharashtra (2 500 ₹ par an au plus) pour les hommes. Les femmes n'y paient rien jusqu'à 25 000 ₹ par mois. Les autres États demandent d'autres montants, et certains rien.`,
  },
  'gap.basic': {
    en: `Provident fund and state health insurance are worked out on a basic salary of 50% of gross, the lowest the labour codes allow. A higher basic means larger payments, and both limits come at a lower gross. At the minimum wage, basic is often the whole pay.`,
    nl: `Het provident fund en de staatsziekteverzekering worden berekend op een basisloon van 50% van het bruto, het laagste dat de arbeidswetten toelaten. Een hoger basisloon betekent hogere bijdragen, en beide grenzen komen dan bij een lager bruto. Bij het minimumloon is het basisloon vaak het hele loon.`,
    fr: `Le provident fund et l'assurance santé publique sont calculés sur un salaire de base de 50% du brut, le minimum permis par les codes du travail. Un salaire de base plus élevé donne des cotisations plus fortes, et les deux plafonds arrivent à un brut plus bas. Au salaire minimum, le salaire de base est souvent toute la paie.`,
  },
  'gap.esi': {
    en: `State health insurance is counted for everyone under the limit, but it only covers firms with 10 or more staff in areas where the scheme runs. If your pay passes ₹21,000 of wages during a half-year period, you keep paying until that period ends. A rise of the limit to ₹30,000 has been discussed, not decided.`,
    nl: `De staatsziekteverzekering telt hier voor iedereen onder de grens, maar geldt enkel voor bedrijven met 10 of meer werknemers in gebieden waar het stelsel loopt. Gaat je loon tijdens een halfjaarperiode boven de ₹ 21.000, dan betaal je door tot die periode eindigt. Een verhoging van de grens naar ₹ 30.000 is besproken, niet beslist.`,
    fr: `L'assurance santé publique est comptée pour tous sous le plafond, mais elle ne couvre que les entreprises de 10 salariés ou plus dans les zones où le régime existe. Si votre salaire dépasse 21 000 ₹ pendant une période de six mois, vous cotisez jusqu'à la fin de celle-ci. Un relèvement du plafond à 30 000 ₹ a été évoqué, pas décidé.`,
  },
  'gap.mp': {
    en: `That MPs and ministers are taxed on "other income" and pick the old system is our assumption. The ministers' hospitality allowance (₹3,000, ₹2,000 or ₹1,000 a month) comes from a secondary source, and we assume it is taxed.`,
    nl: `Dat parlementsleden en ministers belast worden op "ander inkomen" en het oude stelsel kiezen, is onze aanname. De representatievergoeding van ministers (₹ 3.000, ₹ 2.000 of ₹ 1.000 per maand) komt uit een secundaire bron, en we nemen aan dat ze belast wordt.`,
    fr: `Que les députés et ministres soient imposés sur un « autre revenu » et choisissent l'ancien régime est notre hypothèse. L'indemnité de représentation des ministres (3 000 ₹, 2 000 ₹ ou 1 000 ₹ par mois) vient d'une source secondaire, et on suppose qu'elle est imposée.`,
  },
  'gap.da': {
    en: `The cost-of-living allowance for the Chief Justice and the Cabinet Secretary is 63%, the rate since July 2026. The 8th Pay Commission, which will reset civil service pay, has not reported yet.`,
    nl: `De toelage voor de levensduurte van de opperrechter en de Cabinet Secretary is 63%, het tarief sinds juli 2026. De 8e Pay Commission, die de ambtenarenlonen opnieuw zal vastleggen, heeft nog geen verslag uitgebracht.`,
    fr: `L'indemnité de vie chère du président de la Cour suprême et du Cabinet Secretary est de 63%, le taux depuis juillet 2026. La 8e Pay Commission, qui refixera les salaires publics, n'a pas encore rendu son rapport.`,
  },
  'gap.wages': {
    en: `The minimum wage is Delhi's for unskilled work, set in April 2025 (₹18,456 a month). We found no reliable newer order. Minimum wages differ by state and no national floor has been set. The average (₹22,699) is for regular salaried workers in the 2025 labour force survey, which publishes no median.`,
    nl: `Het minimumloon is dat voor ongeschoold werk in Delhi, vastgelegd in april 2025 (₹ 18.456 per maand). We vonden geen betrouwbaar recenter besluit. Minimumlonen verschillen per staat en er is geen nationale ondergrens vastgelegd. Het gemiddelde (₹ 22.699) geldt voor vaste werknemers in de arbeidskrachtenenquête van 2025, die geen mediaan publiceert.`,
    fr: `Le salaire minimum est celui de Delhi pour un travail non qualifié, fixé en avril 2025 (18 456 ₹ par mois). Nous n'avons trouvé aucun arrêté plus récent et fiable. Les minimums varient selon l'État et aucun plancher national n'est fixé. La moyenne (22 699 ₹) concerne les salariés réguliers dans l'enquête sur l'emploi 2025, qui ne publie pas de médiane.`,
  },
  'gap.oldRegime': {
    en: `The old system only gets the ₹50,000 flat deduction, professional tax and your provident fund under section 123. Rent allowance and the rest of "What's not included" are left out, so it often looks worse than it really is.`,
    nl: `Het oude stelsel krijgt alleen de vaste aftrek van ₹ 50.000, de beroepsbelasting en je provident fund onder sectie 123. De huurtoelage en de rest van "Wat niet is meegerekend" ontbreken, dus het lijkt vaak slechter dan het echt is.`,
    fr: `L'ancien régime n'a que l'abattement fixe de 50 000 ₹, la taxe professionnelle et votre provident fund en section 123. L'allocation logement et le reste de « Ce qui n'est pas inclus » sont laissés de côté : il paraît souvent moins bon qu'il n'est vraiment.`,
  },
  'gap.flExp': {
    en: `Freelancers: "real profit" counts no business costs, so it shows the highest tax you could pay. Accountant and audit fees are not counted (an audit is required above ₹5,000,000 of receipts unless you use the half-of-receipts scheme). Someone in a first year of practice may not owe professional tax.`,
    nl: `Zelfstandigen: "echte winst" telt geen beroepskosten en toont dus de hoogste belasting die je kunt betalen. De kosten van een boekhouder of audit tellen niet mee (een audit is verplicht boven ₹ 5.000.000 ontvangsten, tenzij je belast wordt op de helft van je ontvangsten). In het eerste jaar van je beroep ben je misschien geen beroepsbelasting verschuldigd.`,
    fr: `Indépendants : « bénéfice réel » ne compte aucun frais, et montre donc l'impôt le plus élevé possible. Les honoraires de comptable et d'audit ne sont pas comptés (un audit est obligatoire au-delà de 5 000 000 ₹ de recettes, sauf si vous êtes imposé sur la moitié des recettes). La première année d'exercice, la taxe professionnelle peut ne pas être due.`,
  },
  'gap.flSocial': {
    en: `Freelancers have no compulsory pension or health insurance, so what you keep must also pay for those. The new fund for app-based gig workers is paid by the platforms and is not counted.`,
    nl: `Zelfstandigen hebben geen verplicht pensioen of ziekteverzekering, dus wat je overhoudt moet dat ook betalen. Het nieuwe fonds voor platformwerkers wordt door de platformen betaald en telt niet mee.`,
    fr: `Les indépendants n'ont ni retraite ni assurance santé obligatoires : ce que vous gardez doit aussi payer cela. Le nouveau fonds pour les travailleurs des plateformes est payé par celles-ci et n'est pas compté.`,
  },

  // Freelance
  'fl.pres': {
    en: `Taxed on half`,
    nl: `Belast op de helft`,
    fr: `Imposé sur la moitié`,
  },
  'fl.books': {
    en: `Real profit`,
    nl: `Echte winst`,
    fr: `Bénéfice réel`,
  },
  'flHint.pres': {
    en: `Section 58 (formerly 44ADA): only half of your receipts is taxed. Up to ₹7,500,000 a year, for listed professions.`,
    nl: `Sectie 58 (vroeger 44ADA): enkel de helft van je ontvangsten wordt belast. Tot ₹ 7.500.000 per jaar, voor beroepen op de lijst.`,
    fr: `Section 58 (ex-44ADA) : seule la moitié de vos recettes est imposée. Jusqu'à 7 500 000 ₹ par an, pour les professions de la liste.`,
  },
  'flHint.books': {
    en: `Taxed on receipts minus real costs, with full accounts. Here without any costs.`,
    nl: `Belast op ontvangsten min echte kosten, met een volledige boekhouding. Hier zonder kosten.`,
    fr: `Imposé sur les recettes moins les vrais frais, avec une comptabilité complète. Ici sans aucun frais.`,
  },
  'flTip.pres': {
    en: `The usual choice for consultants, developers, doctors, lawyers, engineers, architects and accountants. The law treats half of your receipts as costs, without proof, so you pay income tax on the other half only. The limit is ₹5,000,000 a year, or ₹7,500,000 if at most 5% of it reaches you in cash. If your profit is higher than half and you declare it, that amount is taxed. Above ₹2,000,000 of turnover you normally register for GST and add it to your invoices: your clients pay it, so it is not counted here.`,
    nl: `De gewone keuze voor consultants, ontwikkelaars, artsen, advocaten, ingenieurs, architecten en boekhouders. De wet ziet de helft van je ontvangsten als kosten, zonder bewijs, dus je betaalt enkel inkomstenbelasting op de andere helft. De grens is ₹ 5.000.000 per jaar, of ₹ 7.500.000 als je er hoogstens 5% van contant krijgt. Ligt je winst boven de helft en geef je die aan, dan wordt dat bedrag belast. Boven ₹ 2.000.000 omzet registreer je je normaal voor GST en zet je die op je facturen: je klanten betalen ze, dus telt ze hier niet mee.`,
    fr: `Le choix habituel des consultants, développeurs, médecins, avocats, ingénieurs, architectes et comptables. La loi considère la moitié de vos recettes comme des frais, sans justificatif : vous ne payez l'impôt que sur l'autre moitié. La limite est de 5 000 000 ₹ par an, ou 7 500 000 ₹ si 5% au plus vous arrivent en espèces. Si votre bénéfice dépasse la moitié et que vous le déclarez, c'est lui qui est imposé. Au-delà de 2 000 000 ₹ de chiffre d'affaires, vous vous inscrivez en principe à la GST et l'ajoutez à vos factures : vos clients la paient, elle n'est donc pas comptée ici.`,
  },
  'flTip.books': {
    en: `For anyone above the limit of the half-of-receipts scheme, or whose profession is not on the list. You keep full accounts and pay income tax on what is left after real costs. This page assumes you have none. If you do, take them off your turnover first.`,
    nl: `Voor wie boven de grens zit om op de helft belast te worden, of een beroep heeft dat niet op de lijst staat. Je houdt een volledige boekhouding bij en betaalt inkomstenbelasting op wat overblijft na de echte kosten. Deze pagina gaat ervan uit dat je er geen hebt. Heb je er wel, trek ze dan eerst van je omzet af.`,
    fr: `Pour ceux qui dépassent la limite de l'imposition sur la moitié, ou dont la profession n'est pas sur la liste. Vous tenez une comptabilité complète et payez l'impôt sur ce qui reste après les vrais frais. Cette page suppose que vous n'en avez pas. Si vous en avez, retirez-les d'abord de votre chiffre d'affaires.`,
  },
  'f.bd.taxable': {
    en: `Taxable profit`,
    nl: `Belastbare winst`,
    fr: `Bénéfice imposable`,
  },
  'f.tip.taxable': {
    en: (k, share) => k === 'pres' ? `${share} of your receipts. The rest is treated as costs, so you can deduct nothing else, not even professional tax. The flat deduction for salaries does not apply.` : `Your receipts minus professional tax, which counts as a business cost. The flat deduction for salaries does not apply.`,
    nl: (k, share) => k === 'pres' ? `${share} van je ontvangsten. De rest geldt als kosten, dus je kunt niets anders aftrekken, ook geen beroepsbelasting. De vaste aftrek voor lonen geldt niet.` : `Je ontvangsten min de beroepsbelasting, die als beroepskost telt. De vaste aftrek voor lonen geldt niet.`,
    fr: (k, share) => k === 'pres' ? `${share} de vos recettes. Le reste est considéré comme des frais : vous ne pouvez rien déduire d'autre, pas même la taxe professionnelle. L'abattement fixe des salaires ne s'applique pas.` : `Vos recettes moins la taxe professionnelle, qui compte comme un frais. L'abattement fixe des salaires ne s'applique pas.`,
  },
  'f.tip.reg': {
    en: `The new system is the default: lower rates and no tax up to ₹1,200,000 of taxable profit. You can choose the old one before your tax return is due, but unlike an employee you cannot switch every year: once you go back to the new system, you stay there for as long as you have a business. With nothing else to deduct, the old system costs more.`,
    nl: `Het nieuwe stelsel is de standaard: lagere tarieven en geen belasting tot ₹ 1.200.000 belastbare winst. Je kunt het oude kiezen voor je aangifte binnen moet zijn, maar anders dan een werknemer kun je niet elk jaar wisselen: keer je terug naar het nieuwe, dan blijf je daar zolang je een zaak hebt. Zonder andere aftrekposten kost het oude stelsel meer.`,
    fr: `Le nouveau régime est celui par défaut : taux plus bas et aucun impôt jusqu'à 1 200 000 ₹ de bénéfice imposable. Vous pouvez choisir l'ancien avant la date limite de votre déclaration, mais contrairement à un salarié, vous ne pouvez pas changer chaque année : une fois revenu au nouveau, vous y restez tant que vous avez une activité. Sans autre déduction, l'ancien régime coûte plus cher.`,
  },
  'f.tip.pt': {
    en: k => `A small state tax on practising a profession. In Maharashtra a self-employed professional pays a flat ₹2,500 a year, whatever the turnover. Switch it off for Delhi and other states that don't have it.${k === 'books' ? ' It counts as a business cost.' : ''}`,
    nl: k => `Een kleine staatsbelasting op het uitoefenen van een beroep. In Maharashtra betaalt een zelfstandige vast ₹ 2.500 per jaar, welke omzet ook. Zet ze uit voor Delhi en andere staten die ze niet hebben.${k === 'books' ? ' Ze telt als beroepskost.' : ''}`,
    fr: k => `Une petite taxe des États sur l'exercice d'une profession. Au Maharashtra, un indépendant paie un forfait de 2 500 ₹ par an, quel que soit son chiffre d'affaires. Désactivez-la pour Delhi et les autres États qui ne l'ont pas.${k === 'books' ? ' Elle compte comme un frais.' : ''}`,
  },
  'f.tip.net': {
    en: `What is left once professional tax and income tax are paid. Nothing goes to a pension or health insurance: India has no compulsory one for the self-employed.`,
    nl: `Wat overblijft als beroepsbelasting en inkomstenbelasting betaald zijn. Er gaat niets naar een pensioen of ziekteverzekering: India heeft er geen verplichte voor zelfstandigen.`,
    fr: `Ce qui reste une fois la taxe professionnelle et l'impôt payés. Rien ne va à une retraite ou une assurance santé : l'Inde n'en a pas d'obligatoire pour les indépendants.`,
  },

  // Chart zones
  'zone.rebate': {
    en: `Tax discount ends`,
    nl: `Belastingkorting stopt`,
    fr: `Fin de la réduction`,
  },
  'zoneTitle.rebate': {
    en: z => `Why so high between ${z.from} and ${z.to}?`,
    nl: z => `Waarom zo hoog tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi si élevé entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.rebate': {
    en: (z, limit, year, fl) => `A tax discount wipes out income tax up to ${limit} of taxable income, which is ${year} of ${fl ? 'turnover' : 'gross salary'} a year. Just above, a rule stops the tax from jumping all at once: it can never be more than what you ${fl === 'pres' ? 'have in taxable income' : 'earn'} above that line. So every extra rupee of taxable income goes to tax, plus the 4% extra charge, until the normal tax becomes lower at ${z.to}.${fl === 'pres' ? ' Only half of your turnover is taxable, so you still keep about half of each extra rupee.' : ''}`,
    nl: (z, limit, year, fl) => `Een belastingkorting veegt de inkomstenbelasting weg tot ${limit} belastbaar inkomen, dat is ${year} ${fl ? 'omzet' : 'brutoloon'} per jaar. Net daarboven voorkomt een regel dat de belasting in één keer springt: ze is nooit hoger dan ${fl === 'pres' ? 'je belastbaar inkomen' : 'wat je verdient'} boven die grens. Dus gaat elke extra roepie belastbaar inkomen naar belasting, plus de extra heffing van 4%, tot de gewone belasting lager wordt bij ${z.to}.${fl === 'pres' ? ' Enkel de helft van je omzet is belastbaar, dus je houdt nog ongeveer de helft van elke extra roepie.' : ''}`,
    fr: (z, limit, year, fl) => `Une réduction efface l'impôt jusqu'à ${limit} de revenu imposable, soit ${year} de ${fl ? "chiffre d'affaires" : 'salaire brut'} par an. Juste au-dessus, une règle évite que l'impôt saute d'un coup : il ne dépasse jamais ${fl === 'pres' ? 'votre revenu imposable' : 'ce que vous gagnez'} au-delà de ce seuil. Chaque roupie de revenu imposable en plus part donc à l'impôt, avec le supplément de 4%, jusqu'à ce que l'impôt normal devienne plus bas à ${z.to}.${fl === 'pres' ? " Seule la moitié de votre chiffre d'affaires est imposable : vous gardez donc encore environ la moitié de chaque roupie en plus." : ''}`,
  },
  'zone.rebateOld': {
    en: `Tax discount ends`,
    nl: `Belastingkorting stopt`,
    fr: `Fin de la réduction`,
  },
  'zoneTitle.rebateOld': {
    en: z => `What happens at ${z.from}?`,
    nl: z => `Wat gebeurt er bij ${z.from}?`,
    fr: z => `Que se passe-t-il à ${z.from} ?`,
  },
  'zoneBody.rebateOld': {
    en: (z, limit, due) => `In the old system, a tax discount wipes out income tax up to ${limit} of taxable income a year, then disappears all at once. Earn one rupee more and ${due} of tax is due for the year. Nothing softens that jump, unlike in the new system. Past it, extra income falls in the 20% slice.`,
    nl: (z, limit, due) => `In het oude stelsel veegt een belastingkorting de inkomstenbelasting weg tot ${limit} belastbaar inkomen per jaar, en verdwijnt dan in één keer. Verdien één roepie meer en er is ${due} belasting verschuldigd voor het jaar. Niets verzacht die sprong, anders dan in het nieuwe stelsel. Daarboven valt extra inkomen in de schijf van 20%.`,
    fr: (z, limit, due) => `Dans l'ancien régime, une réduction efface l'impôt jusqu'à ${limit} de revenu imposable par an, puis disparaît d'un coup. Gagnez une roupie de plus et ${due} d'impôt sont dus pour l'année. Rien n'adoucit ce saut, contrairement au nouveau régime. Au-delà, le revenu en plus tombe dans la tranche à 20%.`,
  },
  'zone.pf': {
    en: `Provident fund ceiling`,
    nl: `Plafond provident fund`,
    fr: `Plafond du provident fund`,
  },
  'zoneTitle.pf': {
    en: z => `Why does a raise cost less from ${z.from}?`,
    nl: z => `Waarom kost opslag minder vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle moins à partir de ${z.from} ?`,
  },
  'zoneBody.pf': {
    en: (z, cap, max) => `The provident fund counts wages up to ${cap} a month. With basic salary at half of gross, you reach that at ${z.from}. From there you keep paying ${max} a month and your employer's share stops growing too. If your employer pays on your full basic salary, this drop does not exist.`,
    nl: (z, cap, max) => `Het provident fund telt loon tot ${cap} per maand. Met een basisloon van de helft van het bruto bereik je dat bij ${z.from}. Vanaf daar blijf je ${max} per maand betalen, en ook het deel van je werkgever stijgt niet meer. Stort je werkgever op je volledige basisloon, dan is er geen daling.`,
    fr: (z, cap, max) => `Le provident fund compte le salaire jusqu'à ${cap} par mois. Avec un salaire de base égal à la moitié du brut, vous y arrivez à ${z.from}. À partir de là, vous continuez à payer ${max} par mois et la part de l'employeur n'augmente plus non plus. Si l'employeur cotise sur tout votre salaire de base, cette baisse n'existe pas.`,
  },
  'zone.esi': {
    en: `State insurance ends`,
    nl: `Staatsverzekering stopt`,
    fr: `Fin de l'assurance d'État`,
  },
  'zoneTitle.esi': {
    en: z => `Why the dip at ${z.from}?`,
    nl: z => `Waarom de dip bij ${z.from}?`,
    fr: z => `Pourquoi ce creux à ${z.from} ?`,
  },
  'zoneBody.esi': {
    en: (z, limit, amt) => `State health insurance (ESI) covers you while your basic salary is ${limit} a month or less, so up to ${z.from} of gross here. One rupee above and it stops: you and your employer save ${amt} a month together, which is why a raise around this point costs less. But you also lose the sick pay and the free care that came with it, for you and your family.`,
    nl: (z, limit, amt) => `De staatsziekteverzekering (ESI) dekt je zolang je basisloon ${limit} per maand of minder is, hier dus tot ${z.from} bruto. Eén roepie meer en ze stopt: jij en je werkgever sparen samen ${amt} per maand uit, en daarom kost opslag rond dit punt minder. Maar je verliest ook het ziektegeld en de gratis zorg die erbij hoorden, voor jou en je gezin.`,
    fr: (z, limit, amt) => `L'assurance santé publique (ESI) vous couvre tant que votre salaire de base est de ${limit} par mois ou moins, donc ici jusqu'à ${z.from} de brut. Une roupie de plus et elle s'arrête : vous et l'employeur économisez ensemble ${amt} par mois, et c'est pourquoi une hausse autour de ce point coûte moins. Mais vous perdez aussi les indemnités maladie et les soins gratuits qui allaient avec, pour vous et votre famille.`,
  },
  'zone.top': {
    en: `Top tax slice`,
    nl: `Hoogste schijf`,
    fr: `Tranche la plus haute`,
  },
  'zoneTitle.top': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de stap bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.top': {
    en: (z, limit, r0, r1, fl) => `The last tax slice starts here. Above ${limit} of taxable income a year, the rate goes from ${r0} to ${r1}, plus the 4% extra charge on the tax.${fl === 'pres' ? ' Half of your turnover is taxed, so the step is half as big.' : ''} Only the part above the line pays the higher rate.`,
    nl: (z, limit, r0, r1, fl) => `Hier begint de laatste belastingschijf. Boven ${limit} belastbaar inkomen per jaar gaat het tarief van ${r0} naar ${r1}, plus de extra heffing van 4% op de belasting.${fl === 'pres' ? ' De helft van je omzet wordt belast, dus de stap is half zo groot.' : ''} Enkel het deel boven de grens betaalt het hogere tarief.`,
    fr: (z, limit, r0, r1, fl) => `La dernière tranche commence ici. Au-delà de ${limit} de revenu imposable par an, le taux passe de ${r0} à ${r1}, plus le supplément de 4% sur l'impôt.${fl === 'pres' ? " La moitié de votre chiffre d'affaires est imposée : la marche est donc deux fois plus petite." : ''} Seule la part au-dessus du seuil paie le taux plus élevé.`,
  },
  'zone.sur10': {
    en: `10% surcharge`,
    nl: `Toeslag van 10%`,
    fr: `Surtaxe de 10%`,
  },
  'zoneTitle.sur10': {
    en: z => `Why the jump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de sprong tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi la hausse entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.sur10': {
    en: (z, line, rate, was) => `${was ? `Above ${line} of taxable income a year, the extra tax for high incomes goes from ${was} to ${rate} of your whole tax, not just of the part above.` : `Above ${line} of taxable income a year, an extra ${rate} is added to your whole tax, not just to the part above.`} To avoid a sudden jump, your tax can't grow by more than what you earn above the line. So each extra rupee goes to tax, plus the 4% extra charge, until the full ${rate} is reached at ${z.to}.`,
    nl: (z, line, rate, was) => `${was ? `Boven ${line} belastbaar inkomen per jaar gaat de extra belasting voor hoge inkomens van ${was} naar ${rate} van je hele belasting, niet enkel van het deel erboven.` : `Boven ${line} belastbaar inkomen per jaar komt er ${rate} bij op je hele belasting, niet enkel op het deel erboven.`} Om een plotse sprong te vermijden, kan je belasting niet meer stijgen dan wat je boven de grens verdient. Dus gaat elke extra roepie naar belasting, plus de extra heffing van 4%, tot de volle ${rate} bereikt is bij ${z.to}.`,
    fr: (z, line, rate, was) => `${was ? `Au-delà de ${line} de revenu imposable par an, le supplément pour hauts revenus passe de ${was} à ${rate} de tout votre impôt, pas seulement de la part au-dessus.` : `Au-delà de ${line} de revenu imposable par an, ${rate} s'ajoutent à tout votre impôt, pas seulement à la part au-dessus.`} Pour éviter un saut brutal, votre impôt ne peut pas augmenter de plus que ce que vous gagnez au-delà du seuil. Chaque roupie en plus part donc à l'impôt, avec le supplément de 4%, jusqu'à atteindre les ${rate} pleins à ${z.to}.`,
  },
  'zone.sur15': {
    en: `15% surcharge`,
    nl: `Toeslag van 15%`,
    fr: `Surtaxe de 15%`,
  },
  'zoneTitle.sur15': {
    en: z => `Why the jump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de sprong tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi la hausse entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.sur15': {
    en: (z, line, rate, was) => `${was ? `Above ${line} of taxable income a year, the extra tax for high incomes goes from ${was} to ${rate} of your whole tax, not just of the part above.` : `Above ${line} of taxable income a year, an extra ${rate} is added to your whole tax, not just to the part above.`} To avoid a sudden jump, your tax can't grow by more than what you earn above the line. So each extra rupee goes to tax, plus the 4% extra charge, until the full ${rate} is reached at ${z.to}.`,
    nl: (z, line, rate, was) => `${was ? `Boven ${line} belastbaar inkomen per jaar gaat de extra belasting voor hoge inkomens van ${was} naar ${rate} van je hele belasting, niet enkel van het deel erboven.` : `Boven ${line} belastbaar inkomen per jaar komt er ${rate} bij op je hele belasting, niet enkel op het deel erboven.`} Om een plotse sprong te vermijden, kan je belasting niet meer stijgen dan wat je boven de grens verdient. Dus gaat elke extra roepie naar belasting, plus de extra heffing van 4%, tot de volle ${rate} bereikt is bij ${z.to}.`,
    fr: (z, line, rate, was) => `${was ? `Au-delà de ${line} de revenu imposable par an, le supplément pour hauts revenus passe de ${was} à ${rate} de tout votre impôt, pas seulement de la part au-dessus.` : `Au-delà de ${line} de revenu imposable par an, ${rate} s'ajoutent à tout votre impôt, pas seulement à la part au-dessus.`} Pour éviter un saut brutal, votre impôt ne peut pas augmenter de plus que ce que vous gagnez au-delà du seuil. Chaque roupie en plus part donc à l'impôt, avec le supplément de 4%, jusqu'à atteindre les ${rate} pleins à ${z.to}.`,
  },
  'zone.sur25': {
    en: `25% surcharge`,
    nl: `Toeslag van 25%`,
    fr: `Surtaxe de 25%`,
  },
  'zoneTitle.sur25': {
    en: z => `Why the jump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de sprong tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi la hausse entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.sur25': {
    en: (z, line, rate, was) => `${was ? `Above ${line} of taxable income a year, the extra tax for high incomes goes from ${was} to ${rate} of your whole tax, not just of the part above.` : `Above ${line} of taxable income a year, an extra ${rate} is added to your whole tax, not just to the part above.`} To avoid a sudden jump, your tax can't grow by more than what you earn above the line. So each extra rupee goes to tax, plus the 4% extra charge, until the full ${rate} is reached at ${z.to}.`,
    nl: (z, line, rate, was) => `${was ? `Boven ${line} belastbaar inkomen per jaar gaat de extra belasting voor hoge inkomens van ${was} naar ${rate} van je hele belasting, niet enkel van het deel erboven.` : `Boven ${line} belastbaar inkomen per jaar komt er ${rate} bij op je hele belasting, niet enkel op het deel erboven.`} Om een plotse sprong te vermijden, kan je belasting niet meer stijgen dan wat je boven de grens verdient. Dus gaat elke extra roepie naar belasting, plus de extra heffing van 4%, tot de volle ${rate} bereikt is bij ${z.to}.`,
    fr: (z, line, rate, was) => `${was ? `Au-delà de ${line} de revenu imposable par an, le supplément pour hauts revenus passe de ${was} à ${rate} de tout votre impôt, pas seulement de la part au-dessus.` : `Au-delà de ${line} de revenu imposable par an, ${rate} s'ajoutent à tout votre impôt, pas seulement à la part au-dessus.`} Pour éviter un saut brutal, votre impôt ne peut pas augmenter de plus que ce que vous gagnez au-delà du seuil. Chaque roupie en plus part donc à l'impôt, avec le supplément de 4%, jusqu'à atteindre les ${rate} pleins à ${z.to}.`,
  },
  'zone.sur37': {
    en: `37% surcharge`,
    nl: `Toeslag van 37%`,
    fr: `Surtaxe de 37%`,
  },
  'zoneTitle.sur37': {
    en: z => `Why the jump between ${z.from} and ${z.to}?`,
    nl: z => `Waarom de sprong tussen ${z.from} en ${z.to}?`,
    fr: z => `Pourquoi la hausse entre ${z.from} et ${z.to} ?`,
  },
  'zoneBody.sur37': {
    en: (z, line, rate, was) => `${was ? `Above ${line} of taxable income a year, the extra tax for high incomes goes from ${was} to ${rate} of your whole tax, not just of the part above.` : `Above ${line} of taxable income a year, an extra ${rate} is added to your whole tax, not just to the part above.`} To avoid a sudden jump, your tax can't grow by more than what you earn above the line. So each extra rupee goes to tax, plus the 4% extra charge, until the full ${rate} is reached at ${z.to}.`,
    nl: (z, line, rate, was) => `${was ? `Boven ${line} belastbaar inkomen per jaar gaat de extra belasting voor hoge inkomens van ${was} naar ${rate} van je hele belasting, niet enkel van het deel erboven.` : `Boven ${line} belastbaar inkomen per jaar komt er ${rate} bij op je hele belasting, niet enkel op het deel erboven.`} Om een plotse sprong te vermijden, kan je belasting niet meer stijgen dan wat je boven de grens verdient. Dus gaat elke extra roepie naar belasting, plus de extra heffing van 4%, tot de volle ${rate} bereikt is bij ${z.to}.`,
    fr: (z, line, rate, was) => `${was ? `Au-delà de ${line} de revenu imposable par an, le supplément pour hauts revenus passe de ${was} à ${rate} de tout votre impôt, pas seulement de la part au-dessus.` : `Au-delà de ${line} de revenu imposable par an, ${rate} s'ajoutent à tout votre impôt, pas seulement à la part au-dessus.`} Pour éviter un saut brutal, votre impôt ne peut pas augmenter de plus que ce que vous gagnez au-delà du seuil. Chaque roupie en plus part donc à l'impôt, avec le supplément de 4%, jusqu'à atteindre les ${rate} pleins à ${z.to}.`,
  },

  // Ladki Bahin
  'opt.ladki': {
    en: `Ladki Bahin (Maharashtra)`,
    nl: `Ladki Bahin (Maharashtra)`,
    fr: `Ladki Bahin (Maharashtra)`,
  },
  'comp.lb': {
    en: `Ladki Bahin`,
    nl: `Ladki Bahin`,
    fr: `Ladki Bahin`,
  },
  'lbReceived': {
    en: `+ Ladki Bahin, paid to a woman at home`,
    nl: `+ Ladki Bahin, betaald aan een vrouw in het gezin`,
    fr: `+ Ladki Bahin, versé à une femme du foyer`,
  },
  'lbLost': {
    en: `Ladki Bahin your pay costs the family`,
    nl: `Ladki Bahin dat je loon het gezin kost`,
    fr: `Ladki Bahin que votre salaire fait perdre à la famille`,
  },
  'tip.paToggle': {
    en: `India has few payments that depend on your pay. The page can count one: Ladki Bahin, a monthly payment to women in the state of Maharashtra. Switch it on below if it applies to you.`,
    nl: `India heeft weinig uitkeringen die van je loon afhangen. De pagina kan er één meetellen: Ladki Bahin, een maandelijkse uitkering voor vrouwen in de staat Maharashtra. Zet ze hieronder aan als ze voor jou geldt.`,
    fr: `L'Inde a peu d'aides qui dépendent du salaire. La page peut en compter une : Ladki Bahin, un versement mensuel aux femmes de l'État du Maharashtra. Activez-la ci-dessous si elle vous concerne.`,
  },
  'tip.lb': {
    en: (pay, max) => `The state of Maharashtra pays ${pay} a month to a woman aged 21 to 65, straight to her bank account. She has to apply. The income of the whole family may not pass ${max} a year. One rupee more and the payment is gone. Families that pay income tax, own a car or have someone in a permanent government job don't get it.`,
    nl: (pay, max) => `De staat Maharashtra betaalt ${pay} per maand aan een vrouw van 21 tot 65, rechtstreeks op haar rekening. Ze moet het aanvragen. Het inkomen van het hele gezin mag niet boven ${max} per jaar komen. Eén roepie meer en de uitkering is weg. Gezinnen die inkomstenbelasting betalen, een auto hebben of iemand met een vaste overheidsbaan tellen, krijgen ze niet.`,
    fr: (pay, max) => `L'État du Maharashtra verse ${pay} par mois à une femme de 21 à 65 ans, directement sur son compte. Elle doit en faire la demande. Le revenu de toute la famille ne peut pas dépasser ${max} par an. Une roupie de plus et l'aide disparaît. Les familles qui paient l'impôt sur le revenu, ont une voiture ou comptent quelqu'un dans un emploi public permanent n'y ont pas droit.`,
  },
  'tip.lbFamily': {
    en: `Income of the family, per year`,
    nl: `Inkomen van het gezin, per jaar`,
    fr: `Revenu de la famille, par an`,
  },
  'tip.lbPaid': {
    en: `Ladki Bahin for the year`,
    nl: `Ladki Bahin voor het jaar`,
    fr: `Ladki Bahin sur l'année`,
  },
  'tip.lbWithout': {
    en: `What the family would get without your pay`,
    nl: `Wat het gezin zonder jouw loon zou krijgen`,
    fr: `Ce que la famille toucherait sans votre salaire`,
  },
  'tip.lbYear': {
    en: `Your share, per year`,
    nl: `Jouw deel, per jaar`,
    fr: `Votre part, par an`,
  },
  'zone.lb': {
    en: `Ladki Bahin stops`,
    nl: `Ladki Bahin stopt`,
    fr: `Fin de Ladki Bahin`,
  },
  'zoneTitle.lb': {
    en: z => `Why does a raise cost so much at ${z.from}?`,
    nl: z => `Waarom kost opslag zoveel bij ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle si cher à ${z.from} ?`,
  },
  'zoneBody.lb': {
    en: (z, pay, max, two) => `Ladki Bahin pays a woman in the family ${pay} a month, as long as the whole family earns no more than ${max} a year. One rupee more and it stops completely.${two ? ' Your partner\'s pay counts too, so this comes at a lower pay for you.' : ''} After that, a raise costs what it did before.`,
    nl: (z, pay, max, two) => `Ladki Bahin betaalt een vrouw in het gezin ${pay} per maand, zolang het hele gezin niet meer dan ${max} per jaar verdient. Eén roepie meer en het stopt helemaal.${two ? ' Het loon van je partner telt ook mee, dus voor jou komt dit bij een lager loon.' : ''} Daarna kost opslag weer wat hij daarvoor kostte.`,
    fr: (z, pay, max, two) => `Ladki Bahin verse ${pay} par mois à une femme de la famille, tant que toute la famille ne gagne pas plus de ${max} par an. Une roupie de plus et tout s'arrête.${two ? ' Le salaire de votre partenaire compte aussi : pour vous, cela arrive donc à un salaire plus bas.' : ''} Ensuite, une hausse coûte la même part qu'avant.`,
  },
  'ref.lb': {
    en: { h: `6 · Ladki Bahin (Maharashtra, optional)`, li: [`<span class="num">₹1,500</span> a month for a woman aged 21 to 65, while the family earns up to <span class="num">₹250,000</span> a year. Off unless you switch it on.`] },
    nl: { h: `6 · Ladki Bahin (Maharashtra, optioneel)`, li: [`<span class="num">₹ 1.500</span> per maand voor een vrouw van 21 tot 65, zolang het gezin tot <span class="num">₹ 250.000</span> per jaar verdient. Staat uit tot je het aanzet.`] },
    fr: { h: `6 · Ladki Bahin (Maharashtra, en option)`, li: [`<span class="num">1 500 ₹</span> par mois pour une femme de 21 à 65 ans, tant que la famille gagne jusqu'à <span class="num">250 000 ₹</span> par an. Désactivé tant que vous ne l'activez pas.`] },
  },
  'src.lb': {
    en: `Ladki Bahin: amount, limit and who is left out (2026)`,
    nl: `Ladki Bahin: bedrag, grens en wie buiten de boot valt (2026)`,
    fr: `Ladki Bahin : montant, plafond et exclusions (2026)`,
  },
  'src.lbCheck': {
    en: `Lokmat Times: Ladki Bahin checked against tax data`,
    nl: `Lokmat Times: Ladki Bahin nagekeken met belastinggegevens`,
    fr: `Lokmat Times : Ladki Bahin vérifié avec les données fiscales`,
  },
  'gap.lb': {
    en: `The Ladki Bahin amount and limit come from the press and guides: the state's own site couldn't be read. We count one eligible woman per family and take this year's gross pay as the family's income. A rise to ₹2,100 a month was promised, but we found no sign that it is paid.`,
    nl: `Het bedrag en de grens van Ladki Bahin komen uit de pers en gidsen: de site van de staat zelf was niet leesbaar. We tellen één vrouw per gezin en nemen het brutoloon van dit jaar als gezinsinkomen. Een verhoging naar ₹ 2.100 per maand is beloofd, maar we vonden geen teken dat ze betaald wordt.`,
    fr: `Le montant et le plafond de Ladki Bahin viennent de la presse et de guides : le site de l'État n'a pas pu être lu. Nous comptons une seule femme par famille et prenons le salaire brut de cette année comme revenu familial. Une hausse à 2 100 ₹ par mois a été promise, mais rien n'indique qu'elle soit versée.`,
  },
  'gap.lbOther': {
    en: `Other states also pay women a monthly amount, each with its own rules and income limit. Only the one in Maharashtra is counted.`,
    nl: `Ook andere staten betalen vrouwen een maandelijks bedrag, elk met eigen regels en inkomensgrens. Enkel dat van Maharashtra telt mee.`,
    fr: `D'autres États versent aussi une somme mensuelle aux femmes, chacun avec ses règles et son plafond. Seule celle du Maharashtra est comptée.`,
  },
  'gap.ration': {
    en: `Ration cards (cheap or free grain) are not counted. In Maharashtra the income limit is about ₹59,000 a year in towns, and ₹100,000 for the saffron card. That is less than ₹8,500 a month, far below a full-time wage.`,
    nl: `Rantsoenkaarten (goedkoop of gratis graan) tellen niet mee. In Maharashtra ligt de inkomensgrens rond ₹ 59.000 per jaar in steden, en ₹ 100.000 voor de saffraankleurige kaart. Dat is minder dan ₹ 8.500 per maand, ver onder een voltijds loon.`,
    fr: `Les cartes de rationnement (céréales gratuites ou à bas prix) ne sont pas comptées. Au Maharashtra, le plafond de revenu est d'environ 59 000 ₹ par an en ville, et de 100 000 ₹ pour la carte safran. C'est moins de 8 500 ₹ par mois, bien en dessous d'un salaire à temps plein.`,
  },

  // Notes of the social benefits
  'social.minIncome': {
    en: `India has no minimum income for adults who can work. Not counted: since September 2026 Delhi's Lakshmi Yojana gives ₹2,500 a month to one woman aged 21 to 60 per family with up to ₹2.5 lakh a year, locked in a deposit until January 2027.`,
    nl: `India heeft geen minimuminkomen voor volwassenen die kunnen werken. Niet meegeteld: sinds september 2026 geeft de Lakshmi Yojana van Delhi ₹ 2.500 per maand aan één vrouw van 21 tot 60 per gezin met hoogstens ₹ 2,5 lakh per jaar, vastgezet op een deposito tot januari 2027.`,
    fr: `L'Inde n'a pas de revenu minimum pour les adultes capables de travailler. Non compté : depuis septembre 2026, la Lakshmi Yojana de Delhi donne 2 500 ₹ par mois à une femme de 21 à 60 ans par famille ayant jusqu'à 2,5 lakhs ₹ par an, bloqués sur un dépôt jusqu'en janvier 2027.`,
  },
  'social.unemployment': {
    en: `Only for workers in the ESI state insurance (insured wage up to ₹21,000) laid off by a closure or job cuts, for 24 months in a lifetime. Other job losses give 50% for at most 90 days. The amount assumes that half of the average pay is insured wage.`,
    nl: `Enkel voor werknemers in de staatsverzekering ESI (verzekerd loon tot ₹ 21.000) die hun baan verliezen door een sluiting of afvloeiing, samen 24 maanden in een heel leven. Bij ander baanverlies is het 50% gedurende hoogstens 90 dagen. Het bedrag gaat ervan uit dat de helft van het gemiddelde loon verzekerd is.`,
    fr: `Seulement pour les salariés de l'assurance publique ESI (salaire assuré jusqu'à 21 000 ₹) licenciés lors d'une fermeture ou d'une suppression de postes, 24 mois au total dans une vie. Les autres pertes d'emploi donnent 50 % pendant 90 jours au plus. Le montant suppose que la moitié du salaire moyen est assurée.`,
  },
  'social.child': {
    en: `India has no general child benefit. Some states and schemes pay small sums to poor families or for girls.`,
    nl: `India heeft geen algemene kinderbijslag. Sommige staten en programma's betalen kleine bedragen aan arme gezinnen of voor meisjes.`,
    fr: `L'Inde n'a pas d'allocations familiales générales. Certains États et programmes versent de petites sommes aux familles pauvres ou pour les filles.`,
  },
  'social.leave': {
    en: `26 weeks for the first two children, 12 weeks from the third. The insured wage is paid in full, by the ESI insurance for its members, otherwise by the employer. 50% assumes that this wage is half of total pay, the legal minimum share: often it is more. The law gives private sector fathers no paid leave.`,
    nl: `26 weken voor de eerste twee kinderen, 12 weken vanaf het derde. Het verzekerde loon wordt volledig betaald, door de verzekering ESI voor haar leden, anders door de werkgever. 50% gaat ervan uit dat dit loon de helft van de totale beloning is, het wettelijke minimum: vaak is het meer. De wet geeft vaders in de privésector geen betaald verlof.`,
    fr: `26 semaines pour les deux premiers enfants, 12 à partir du troisième. Le salaire assuré est payé en entier, par l'assurance ESI pour ses membres, sinon par l'employeur. 50 % suppose que ce salaire est la moitié de la paie totale, la part légale minimale : c'est souvent plus. La loi ne donne aucun congé payé aux pères du secteur privé.`,
  },
  'social.sick': {
    en: `This is the ESI insurance: 70% of the insured wage after 2 days, for up to 91 days a year. 33% assumes that the insured wage is half of total pay. In Delhi, shops and offices owe at least 12 paid days a year of sick or casual leave, and staff above the ESI limit often have only that.`,
    nl: `Dit is de verzekering ESI: 70% van het verzekerde loon na 2 dagen, hoogstens 91 dagen per jaar. 33% gaat ervan uit dat het verzekerde loon de helft van de totale beloning is. In Delhi moeten winkels en kantoren minstens 12 betaalde ziekte- of verlofdagen per jaar geven, en wie boven de ESI-grens verdient, heeft vaak alleen dat.`,
    fr: `Il s'agit de l'assurance ESI : 70 % du salaire assuré après 2 jours, jusqu'à 91 jours par an. 33 % suppose que le salaire assuré est la moitié de la paie totale. À Delhi, commerces et bureaux doivent au moins 12 jours payés par an pour maladie ou convenance, et au-dessus du plafond ESI on n'a souvent que cela.`,
  },
  'social.pension': {
    en: `58 is the age for the private sector pension (EPS). The floor is Delhi's aid for people aged 60 to 69 with a family income below ₹1 lakh a year, ₹2,500 from age 70. The central scheme alone pays only ₹200, and places in Delhi are limited.`,
    nl: `58 is de leeftijd voor het pensioen van de privésector (EPS). De bodem is de steun van Delhi voor wie 60 tot 69 is met een gezinsinkomen onder ₹ 1 lakh per jaar, ₹ 2.500 vanaf 70. Het nationale stelsel alleen betaalt maar ₹ 200, en de plaatsen in Delhi zijn beperkt.`,
    fr: `58 ans est l'âge de la pension du secteur privé (EPS). Le plancher est l'aide de Delhi pour les 60 à 69 ans dont le revenu familial est sous 1 lakh ₹ par an, 2 500 ₹ dès 70 ans. Le régime national seul ne verse que 200 ₹, et les places à Delhi sont limitées.`,
  },
  'social.health': {
    en: `Public hospitals are open to everyone at little or no cost, but many people pay private care themselves. ESI members and their families are treated free of charge in the ESI network.`,
    nl: `Openbare ziekenhuizen staan open voor iedereen en kosten weinig of niets, maar velen betalen zelf voor private zorg. Leden van ESI en hun gezin worden gratis behandeld in het ESI-netwerk.`,
    fr: `Les hôpitaux publics sont ouverts à tous pour peu ou rien, mais beaucoup paient eux-mêmes des soins privés. Les membres de l'ESI et leur famille sont soignés gratuitement dans le réseau ESI.`,
  },
};
