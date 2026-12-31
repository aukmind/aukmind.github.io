window.TAX_STRINGS = {
  title: { en: `Andorran Buying Power`, nl: `Andorrese koopkracht`, fr: `Pouvoir d'achat en Andorre` },
  eyebrow: { en: `Andorra · income year 2026 · employee`, nl: `Andorra · inkomstenjaar 2026 · werknemer`, fr: `Andorre · revenus 2026 · salarié` },
  eyebrowMinister: { en: `Andorra · income year 2026 · minister`, nl: `Andorra · inkomstenjaar 2026 · minister`, fr: `Andorre · revenus 2026 · ministre` },
  lead: {
    en: `Every tax on an Andorran salary in 2026, from what your employer pays to what you can buy: CASS social security, income tax (IRPF) with its 24,000 € exempt minimum, the child reduction and IGI, Andorra's 4.5% VAT.`,
    nl: `Alle belastingen op een Andorrees loon in 2026, van wat je werkgever betaalt tot wat jij ermee kunt kopen: sociale zekerheid (CASS), inkomstenbelasting (IRPF) met haar vrijgesteld minimum van 24.000 €, de aftrek voor kinderen en IGI, de Andorrese btw van 4,5%.`,
    fr: `Tous les prélèvements sur un salaire andorran en 2026, de ce que paie votre employeur à ce que vous pouvez acheter : sécurité sociale (CASS), impôt sur le revenu (IRPF) avec son minimum exonéré de 24 000 €, la réduction pour enfants et l'IGI, la TVA andorrane de 4,5%.`,
  },

  // Inputs panel
  coupleHint: {
    en: `Married or registered partners who live together. Each one is taxed separately. But if one partner earns little or nothing, the other can use the part of their 24,000 € tax-free amount they don't need, up to 40,000 € for the two. The child reduction is split half and half.`,
    nl: `Gehuwd of geregistreerde partners die samenwonen. Elk wordt apart belast. Maar verdient een partner weinig of niets, dan mag de ander het deel van diens belastingvrije 24.000 € gebruiken dat die zelf niet nodig heeft, tot 40.000 € voor beiden samen. De aftrek voor kinderen wordt half-half verdeeld.`,
    fr: `Mariés ou partenaires stables vivant ensemble. Chacun est imposé séparément. Mais si l'un gagne peu ou rien, l'autre peut utiliser la part de ses 24 000 € non imposés dont il n'a pas besoin, jusqu'à 40 000 € pour les deux. La réduction pour enfants est partagée moitié-moitié.`,
  },
  vatStandard: { en: `(Andorra's general IGI rate is 4.5%)`, nl: `(het algemene IGI-tarief in Andorra is 4,5%)`, fr: `(le taux général de l'IGI andorran est de 4,5%)` },

  // Minister mode
  ministerOn: { en: `💼 I AM A MINISTER`, nl: `💼 IK BEN MINISTER`, fr: `💼 JE SUIS MINISTRE` },
  'minRole.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'minRole.pm': { en: `Head of Government`, nl: `Regeringsleider`, fr: `Chef du gouvernement` },
  ministerHint: {
    en: `The pay that comes with the job. It is taxed like any worker's pay: CASS (social security) and IRPF (income tax), with the same tax-free amount and the same tax discount.`,
    nl: `Het loon dat bij de functie hoort. Het wordt belast zoals elk werknemersloon: CASS (sociale zekerheid) en IRPF (inkomstenbelasting), met hetzelfde belastingvrije bedrag en dezelfde belastingkorting.`,
    fr: `Le salaire lié à la fonction. Il est imposé comme celui de tout salarié : CASS (sécurité sociale) et IRPF (impôt sur le revenu), avec le même montant non imposé et la même remise d'impôt.`,
  },
  'minSalaryHint': {
    en: `Yearly pay from the government's transparency site: 13 payments a year.`,
    nl: `Jaarloon volgens de transparantiesite van de regering: 13 betalingen per jaar.`,
    fr: `Salaire annuel selon le site de transparence du gouvernement : 13 versements par an.`,
  },
  'tip.ministerRules': {
    en: (pm, min) => `The government's transparency site shows ${pm} gross a month for the Head of Government and ${min} for a minister, paid 13 times a year. The site gives no date. The amounts match the 2024 pay level, so pay in 2026 is probably a few percent higher. This pay is taxed like a normal salary: 6.5% CASS (social security) and IRPF (income tax), like anyone else.`,
    nl: (pm, min) => `De transparantiesite van de regering toont ${pm} bruto per maand voor de regeringsleider en ${min} voor een minister, 13 keer per jaar betaald. De site vermeldt geen datum. De bedragen passen bij het loonpeil van 2024, dus het loon in 2026 ligt waarschijnlijk enkele procenten hoger. Dit loon wordt belast zoals een gewoon loon: 6,5% CASS (sociale zekerheid) en IRPF (inkomstenbelasting), zoals voor iedereen.`,
    fr: (pm, min) => `Le site de transparence du gouvernement indique ${pm} bruts par mois pour le chef du gouvernement et ${min} pour un ministre, versés 13 fois par an. Le site ne donne pas de date. Les montants correspondent au niveau de 2024 : la paie de 2026 est sans doute plus haute de quelques pour cent. Ce salaire est imposé comme un salaire ordinaire : 6,5% de CASS (sécurité sociale) et l'IRPF (impôt sur le revenu), comme pour tout le monde.`,
  },
  'bd.minGross': { en: `Salary of the office`, nl: `Loon van de functie`, fr: `Salaire de la fonction` },
  'bd.stateCost': { en: `Total paid by the State`, nl: `Totaal betaald door de staat`, fr: `Total payé par l'État` },
  'tip.minGross': {
    en: `What the job pays each month, 13 times a year (extra payment in December).`,
    nl: `Wat de functie elke maand betaalt, 13 keer per jaar (extra betaling in december).`,
    fr: `Ce que la fonction rapporte chaque mois, 13 fois par an (versement en plus en décembre).`,
  },
  'tip.stateCost': {
    en: `The salary plus the 15.5% CASS (social security) the State pays on top, as the employer. The tax rates on work and the total tax rate are worked out as a share of this amount.`,
    nl: `Het loon plus de 15,5% CASS (sociale zekerheid) die de staat als werkgever erbovenop betaalt. De belasting op arbeid en de totale belasting worden berekend als deel van dit bedrag.`,
    fr: `Le salaire plus les 15,5% de CASS (sécurité sociale) que l'État paie en plus, comme employeur. Les taux d'imposition du travail et le taux total se calculent en part de ce montant.`,
  },

  // Politicians on the chart
  'stat.pm': { en: `Head of Government`, nl: `Regeringsleider`, fr: `Chef du gouvernement` },
  'stat.minister': { en: `Minister`, nl: `Minister`, fr: `Ministre` },
  'polNote': {
    en: links => `Hover over a name to see details, click to zoom in. Gross pay per year, placed on the chart as the yearly amount ÷ 12. We found no pay figures for the heads of public companies. Source: ${links}.`,
    nl: links => `Beweeg over een naam voor details, klik om in te zoomen. Bruto per jaar, op de grafiek gezet als jaarbedrag ÷ 12. Van de bazen van de overheidsbedrijven vonden we geen lonen. Bron: ${links}.`,
    fr: links => `Survolez un nom pour voir les détails, cliquez pour zoomer. Brut par an, placé sur le graphique en montant annuel ÷ 12. Nous n'avons pas trouvé la paie des dirigeants d'entreprises publiques. Source : ${links}.`,
  },
  'pol.stat.sindic': {
    en: `Gross salary, 13 payments a year`,
    nl: `Brutoloon, 13 betalingen per jaar`,
    fr: `Salaire brut, 13 versements par an`,
  },
  'polNote.sindic': {
    en: `Taxed like any worker's pay, with CASS (social security) and IRPF (income tax). The head marks the employee salary that would leave the same net pay, for a household like yours. The dot marks what they really earn gross. Figure for 2025, the latest table published.`,
    nl: `Belast zoals elk werknemersloon, met CASS (sociale zekerheid) en IRPF (inkomstenbelasting). Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor een gezin zoals het jouwe. Het bolletje toont wat ze echt bruto verdienen. Cijfer voor 2025, de laatst gepubliceerde tabel.`,
    fr: `Imposé comme le salaire de n'importe quel salarié, avec CASS (sécurité sociale) et IRPF (impôt sur le revenu). La tête marque le salaire d'un salarié qui laisserait le même net, pour un foyer comme le vôtre. Le point montre ce qu'ils gagnent vraiment en brut. Chiffre de 2025, le dernier tableau publié.`,
  },
  'pol.stat.pm': {
    en: `Gross salary, 13 payments a year`,
    nl: `Brutoloon, 13 betalingen per jaar`,
    fr: `Salaire brut, 13 versements par an`,
  },
  'polNote.pm': {
    en: `Taxed like any worker's pay, with CASS (social security) and IRPF (income tax). The head marks the employee salary that would leave the same net pay, for a household like yours. The dot marks what they really earn gross. Undated figure from the government's site, at the 2024 level.`,
    nl: `Belast zoals elk werknemersloon, met CASS (sociale zekerheid) en IRPF (inkomstenbelasting). Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor een gezin zoals het jouwe. Het bolletje toont wat ze echt bruto verdienen. Cijfer zonder datum van de regeringssite, op het peil van 2024.`,
    fr: `Imposé comme le salaire de n'importe quel salarié, avec CASS (sécurité sociale) et IRPF (impôt sur le revenu). La tête marque le salaire d'un salarié qui laisserait le même net, pour un foyer comme le vôtre. Le point montre ce qu'ils gagnent vraiment en brut. Chiffre non daté du site du gouvernement, au niveau de 2024.`,
  },
  'pol.stat.minister': {
    en: `Gross salary, 13 payments a year`,
    nl: `Brutoloon, 13 betalingen per jaar`,
    fr: `Salaire brut, 13 versements par an`,
  },
  'polNote.minister': {
    en: `Taxed like any worker's pay, with CASS (social security) and IRPF (income tax). The head marks the employee salary that would leave the same net pay, for a household like yours. The dot marks what they really earn gross. Undated figure from the government's site, at the 2024 level.`,
    nl: `Belast zoals elk werknemersloon, met CASS (sociale zekerheid) en IRPF (inkomstenbelasting). Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor een gezin zoals het jouwe. Het bolletje toont wat ze echt bruto verdienen. Cijfer zonder datum van de regeringssite, op het peil van 2024.`,
    fr: `Imposé comme le salaire de n'importe quel salarié, avec CASS (sécurité sociale) et IRPF (impôt sur le revenu). La tête marque le salaire d'un salarié qui laisserait le même net, pour un foyer comme le vôtre. Le point montre ce qu'ils gagnent vraiment en brut. Chiffre non daté du site du gouvernement, au niveau de 2024.`,
  },
  'pol.stat.mpFull': {
    en: `Gross salary, 13 payments a year`,
    nl: `Brutoloon, 13 betalingen per jaar`,
    fr: `Salaire brut, 13 versements par an`,
  },
  'polNote.mpFull': {
    en: `Taxed like any worker's pay, with CASS (social security) and IRPF (income tax). The head marks the employee salary that would leave the same net pay, for a household like yours. The dot marks what they really earn gross. Figure for 2025, the latest table published.`,
    nl: `Belast zoals elk werknemersloon, met CASS (sociale zekerheid) en IRPF (inkomstenbelasting). Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor een gezin zoals het jouwe. Het bolletje toont wat ze echt bruto verdienen. Cijfer voor 2025, de laatst gepubliceerde tabel.`,
    fr: `Imposé comme le salaire de n'importe quel salarié, avec CASS (sécurité sociale) et IRPF (impôt sur le revenu). La tête marque le salaire d'un salarié qui laisserait le même net, pour un foyer comme le vôtre. Le point montre ce qu'ils gagnent vraiment en brut. Chiffre de 2025, le dernier tableau publié.`,
  },
  'pol.stat.mp': {
    en: `Gross salary, 13 payments a year`,
    nl: `Brutoloon, 13 betalingen per jaar`,
    fr: `Salaire brut, 13 versements par an`,
  },
  'polNote.mp': {
    en: `Taxed like any worker's pay, with CASS (social security) and IRPF (income tax). The head marks the employee salary that would leave the same net pay, for a household like yours. The dot marks what they really earn gross. Figure for 2025, the latest table published.`,
    nl: `Belast zoals elk werknemersloon, met CASS (sociale zekerheid) en IRPF (inkomstenbelasting). Het hoofdje staat bij het werknemersloon dat hetzelfde netto oplevert, voor een gezin zoals het jouwe. Het bolletje toont wat ze echt bruto verdienen. Cijfer voor 2025, de laatst gepubliceerde tabel.`,
    fr: `Imposé comme le salaire de n'importe quel salarié, avec CASS (sécurité sociale) et IRPF (impôt sur le revenu). La tête marque le salaire d'un salarié qui laisserait le même net, pour un foyer comme le vôtre. Le point montre ce qu'ils gagnent vraiment en brut. Chiffre de 2025, le dernier tableau publié.`,
  },
  'stat.sindic': {
    en: `Speaker of parliament (síndic general)`,
    nl: `Parlementsvoorzitter (síndic general)`,
    fr: `Président du parlement (síndic general)`,
  },
  'stat.mpFull': {
    en: `Member of parliament, full time`,
    nl: `Parlementslid, voltijds`,
    fr: `Député à temps plein`,
  },
  'stat.mp': {
    en: `Member of parliament, part time`,
    nl: `Parlementslid, deeltijds`,
    fr: `Député à temps partiel`,
  },

  // Chart zones
  'zone.taxStart': {
    en: `Income tax starts`,
    nl: `Belasting begint`,
    fr: `Début de l'impôt`,
  },
  'zoneTitle.taxStart': {
    en: z => `Why the step at ${z.from}?`,
    nl: z => `Waarom de sprong bij ${z.from}?`,
    fr: z => `Pourquoi la marche à ${z.from} ?`,
  },
  'zoneBody.taxStart': {
    en: (z, free, half) => `Your tax-free amount is ${free}, child reduction included. ${half ? 'From here you pay income tax. The rate is 10%, but a discount gives half of it back, so an extra euro of taxable income costs 5%.' : 'The tax discount covers the first tax above it. Here the discount is used up, so tax starts straight away at the full 10%.'} Below this point you only pay CASS, at the same rate on every euro if you are an employee.`,
    nl: (z, free, half) => `Je belastingvrije bedrag is ${free}, de aftrek voor kinderen meegerekend. ${half ? 'Vanaf hier betaal je inkomstenbelasting. Het tarief is 10%, maar een korting geeft de helft terug, dus een extra euro belastbaar inkomen kost 5%.' : 'De belastingkorting dekt de eerste belasting daarboven. Hier is die korting op, dus de belasting begint meteen aan de volle 10%.'} Onder dit punt betaal je alleen CASS, als werknemer aan hetzelfde tarief op elke euro.`,
    fr: (z, free, half) => `Votre montant non imposé est de ${free}, réduction pour enfants comprise. ${half ? "À partir d'ici, vous payez l'impôt sur le revenu. Le taux est de 10%, mais une remise en rend la moitié : un euro imposable en plus coûte donc 5%." : "La remise d'impôt couvre le premier impôt au-delà. Ici, elle est épuisée : l'impôt commence donc directement aux 10% pleins."} En dessous, vous ne payez que la CASS, au même taux sur chaque euro si vous êtes salarié.`,
  },
  'zone.fullRate': {
    en: `Full 10% rate`,
    nl: `Vol tarief van 10%`,
    fr: `Taux plein de 10%`,
  },
  'zoneTitle.fullRate': {
    en: z => `Why does a raise cost more from ${z.from}?`,
    nl: z => `Waarom kost opslag meer vanaf ${z.from}?`,
    fr: z => `Pourquoi une hausse coûte-t-elle plus à partir de ${z.from} ?`,
  },
  'zoneBody.fullRate': {
    en: (z, lo, hi, max) => `Between ${lo} and ${hi} of net income, a discount gives back half of your income tax. It stops growing at ${max}, which you reach here. Above this point each extra euro of taxable income is taxed at the full 10%. That is the top rate: nothing goes up after it.`,
    nl: (z, lo, hi, max) => `Tussen ${lo} en ${hi} netto-inkomen geeft een korting de helft van je inkomstenbelasting terug. Ze stopt bij ${max}, en dat bereik je hier. Daarboven wordt elke extra euro belastbaar inkomen belast aan de volle 10%. Dat is het hoogste tarief: daarna stijgt het niet meer.`,
    fr: (z, lo, hi, max) => `Entre ${lo} et ${hi} de revenu net, une remise vous rend la moitié de l'impôt sur le revenu. Elle s'arrête à ${max}, que vous atteignez ici. Au-delà, chaque euro imposable en plus est taxé aux 10% pleins. C'est le taux le plus haut : il n'augmente plus ensuite.`,
  },
  'zone.spouse': {
    en: `Partner's tax rises`,
    nl: `Je partner betaalt meer`,
    fr: `L'impôt du conjoint monte`,
  },
  'zoneTitle.spouse': {
    en: z => `Why do your first euros cost more, up to ${z.to}?`,
    nl: z => `Waarom kosten je eerste euro's meer, tot ${z.to}?`,
    fr: z => `Pourquoi vos premiers euros coûtent-ils plus, jusqu'à ${z.to} ?`,
  },
  'zoneBody.spouse': {
    en: (z, min, cost) => `When you earn little, your partner uses the part of your ${min} tax-free amount that you don't need. Each euro you earn here takes a euro of it away, and your partner pays 10% tax on that euro. In total it costs your household ${cost} a year. After this zone your partner is back to their own ${min}, and there is nothing left to lose.`,
    nl: (z, min, cost) => `Verdien je weinig, dan gebruikt je partner het deel van jouw belastingvrije ${min} dat je niet nodig hebt. Elke euro die je hier verdient, neemt er een euro van weg, en je partner betaalt daar 10% belasting op. In totaal kost dat je gezin ${cost} per jaar. Na deze zone heeft je partner weer alleen de eigen ${min}, en valt er niets meer te verliezen.`,
    fr: (z, min, cost) => `Quand vous gagnez peu, votre conjoint utilise la part de vos ${min} non imposés dont vous n'avez pas besoin. Chaque euro gagné ici lui en retire un, et il paie 10% d'impôt dessus. Au total, cela coûte ${cost} par an à votre foyer. Après cette zone, votre conjoint n'a plus que ses propres ${min}, et il n'y a plus rien à perdre.`,
  },
  'zone.floor': {
    en: `Minimum CASS`,
    nl: `Minimale CASS`,
    fr: `CASS minimum`,
  },
  'zoneTitle.floor': {
    en: z => `Why does everything go to CASS up to ${z.to}?`,
    nl: z => `Waarom gaat alles naar CASS tot ${z.to}?`,
    fr: z => `Pourquoi tout part-il à la CASS jusqu'à ${z.to} ?`,
  },
  'zoneBody.floor': {
    en: (z, fee) => `A full-time freelancer pays at least ${fee} of CASS a year, worked out on the minimum wage, even with almost no turnover. Until you invoice that much, nothing is left for you. In your first 12 months you can ask for a much lower base, which we don't count here.`,
    nl: (z, fee) => `Een voltijdse zelfstandige betaalt minstens ${fee} CASS per jaar, berekend op het minimumloon, zelfs met bijna geen omzet. Zolang je niet zoveel factureert, hou je niets over. In je eerste 12 maanden kan je een veel lagere basis vragen; die tellen we hier niet mee.`,
    fr: (z, fee) => `Un indépendant à temps plein paie au moins ${fee} de CASS par an, calculés sur le salaire minimum, même presque sans chiffre d'affaires. Tant que vous ne facturez pas autant, il ne vous reste rien. Les 12 premiers mois, vous pouvez demander une base bien plus basse, non comptée ici.`,
  },
  'zone.tier1': {
    en: `CASS step 1`,
    nl: `CASS-trap 1`,
    fr: `Palier CASS 1`,
  },
  'zoneTitle.tier1': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.tier1': {
    en: (z, limit, old, now, tax) => `CASS for a freelancer is a fixed yearly amount that goes up in steps with your net business income. When that income passes ${limit}, the amount jumps from ${old} to ${now} for the whole year. So just past this point you keep less than just before it.${tax === 'taxStart' ? ' Income tax also starts around here, so the line stays a bit higher afterwards.' : tax === 'fullRate' ? ' Income tax also goes to its full 10% around here, so the line stays a bit higher afterwards.' : ''}`,
    nl: (z, limit, old, now, tax) => `CASS is voor een zelfstandige een vast bedrag per jaar, dat in trappen stijgt met je netto-inkomen uit de zaak. Komt dat inkomen boven ${limit}, dan springt het bedrag van ${old} naar ${now} voor het hele jaar. Net voorbij dit punt hou je dus minder over dan net ervoor.${tax === 'taxStart' ? ' Rond dit punt begint ook de inkomstenbelasting, dus de lijn blijft daarna wat hoger.' : tax === 'fullRate' ? ' Rond dit punt gaat ook de inkomstenbelasting naar de volle 10%, dus de lijn blijft daarna wat hoger.' : ''}`,
    fr: (z, limit, old, now, tax) => `Pour un indépendant, la CASS est un montant annuel fixe, qui monte par paliers avec le revenu net de l'activité. Quand ce revenu dépasse ${limit}, le montant passe de ${old} à ${now} pour toute l'année. Juste après ce point, vous gardez donc moins que juste avant.${tax === 'taxStart' ? " L'impôt sur le revenu commence aussi vers ce point : la courbe reste ensuite un peu plus haute." : tax === 'fullRate' ? " L'impôt sur le revenu passe aussi à ses 10% pleins vers ce point : la courbe reste ensuite un peu plus haute." : ''}`,
  },
  'zone.tier2': {
    en: `CASS step 2`,
    nl: `CASS-trap 2`,
    fr: `Palier CASS 2`,
  },
  'zoneTitle.tier2': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.tier2': {
    en: (z, limit, old, now, tax) => `CASS for a freelancer is a fixed yearly amount that goes up in steps with your net business income. When that income passes ${limit}, the amount jumps from ${old} to ${now} for the whole year. So just past this point you keep less than just before it.${tax === 'taxStart' ? ' Income tax also starts around here, so the line stays a bit higher afterwards.' : tax === 'fullRate' ? ' Income tax also goes to its full 10% around here, so the line stays a bit higher afterwards.' : ''}`,
    nl: (z, limit, old, now, tax) => `CASS is voor een zelfstandige een vast bedrag per jaar, dat in trappen stijgt met je netto-inkomen uit de zaak. Komt dat inkomen boven ${limit}, dan springt het bedrag van ${old} naar ${now} voor het hele jaar. Net voorbij dit punt hou je dus minder over dan net ervoor.${tax === 'taxStart' ? ' Rond dit punt begint ook de inkomstenbelasting, dus de lijn blijft daarna wat hoger.' : tax === 'fullRate' ? ' Rond dit punt gaat ook de inkomstenbelasting naar de volle 10%, dus de lijn blijft daarna wat hoger.' : ''}`,
    fr: (z, limit, old, now, tax) => `Pour un indépendant, la CASS est un montant annuel fixe, qui monte par paliers avec le revenu net de l'activité. Quand ce revenu dépasse ${limit}, le montant passe de ${old} à ${now} pour toute l'année. Juste après ce point, vous gardez donc moins que juste avant.${tax === 'taxStart' ? " L'impôt sur le revenu commence aussi vers ce point : la courbe reste ensuite un peu plus haute." : tax === 'fullRate' ? " L'impôt sur le revenu passe aussi à ses 10% pleins vers ce point : la courbe reste ensuite un peu plus haute." : ''}`,
  },
  'zone.tier3': {
    en: `CASS step 3`,
    nl: `CASS-trap 3`,
    fr: `Palier CASS 3`,
  },
  'zoneTitle.tier3': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.tier3': {
    en: (z, limit, old, now, tax) => `CASS for a freelancer is a fixed yearly amount that goes up in steps with your net business income. When that income passes ${limit}, the amount jumps from ${old} to ${now} for the whole year. So just past this point you keep less than just before it.${tax === 'taxStart' ? ' Income tax also starts around here, so the line stays a bit higher afterwards.' : tax === 'fullRate' ? ' Income tax also goes to its full 10% around here, so the line stays a bit higher afterwards.' : ''}`,
    nl: (z, limit, old, now, tax) => `CASS is voor een zelfstandige een vast bedrag per jaar, dat in trappen stijgt met je netto-inkomen uit de zaak. Komt dat inkomen boven ${limit}, dan springt het bedrag van ${old} naar ${now} voor het hele jaar. Net voorbij dit punt hou je dus minder over dan net ervoor.${tax === 'taxStart' ? ' Rond dit punt begint ook de inkomstenbelasting, dus de lijn blijft daarna wat hoger.' : tax === 'fullRate' ? ' Rond dit punt gaat ook de inkomstenbelasting naar de volle 10%, dus de lijn blijft daarna wat hoger.' : ''}`,
    fr: (z, limit, old, now, tax) => `Pour un indépendant, la CASS est un montant annuel fixe, qui monte par paliers avec le revenu net de l'activité. Quand ce revenu dépasse ${limit}, le montant passe de ${old} à ${now} pour toute l'année. Juste après ce point, vous gardez donc moins que juste avant.${tax === 'taxStart' ? " L'impôt sur le revenu commence aussi vers ce point : la courbe reste ensuite un peu plus haute." : tax === 'fullRate' ? " L'impôt sur le revenu passe aussi à ses 10% pleins vers ce point : la courbe reste ensuite un peu plus haute." : ''}`,
  },
  'zone.tier4': {
    en: `CASS step 4`,
    nl: `CASS-trap 4`,
    fr: `Palier CASS 4`,
  },
  'zoneTitle.tier4': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.tier4': {
    en: (z, limit, old, now, tax) => `CASS for a freelancer is a fixed yearly amount that goes up in steps with your net business income. When that income passes ${limit}, the amount jumps from ${old} to ${now} for the whole year. So just past this point you keep less than just before it.${tax === 'taxStart' ? ' Income tax also starts around here, so the line stays a bit higher afterwards.' : tax === 'fullRate' ? ' Income tax also goes to its full 10% around here, so the line stays a bit higher afterwards.' : ''}`,
    nl: (z, limit, old, now, tax) => `CASS is voor een zelfstandige een vast bedrag per jaar, dat in trappen stijgt met je netto-inkomen uit de zaak. Komt dat inkomen boven ${limit}, dan springt het bedrag van ${old} naar ${now} voor het hele jaar. Net voorbij dit punt hou je dus minder over dan net ervoor.${tax === 'taxStart' ? ' Rond dit punt begint ook de inkomstenbelasting, dus de lijn blijft daarna wat hoger.' : tax === 'fullRate' ? ' Rond dit punt gaat ook de inkomstenbelasting naar de volle 10%, dus de lijn blijft daarna wat hoger.' : ''}`,
    fr: (z, limit, old, now, tax) => `Pour un indépendant, la CASS est un montant annuel fixe, qui monte par paliers avec le revenu net de l'activité. Quand ce revenu dépasse ${limit}, le montant passe de ${old} à ${now} pour toute l'année. Juste après ce point, vous gardez donc moins que juste avant.${tax === 'taxStart' ? " L'impôt sur le revenu commence aussi vers ce point : la courbe reste ensuite un peu plus haute." : tax === 'fullRate' ? " L'impôt sur le revenu passe aussi à ses 10% pleins vers ce point : la courbe reste ensuite un peu plus haute." : ''}`,
  },
  'zone.tier5': {
    en: `CASS step 5`,
    nl: `CASS-trap 5`,
    fr: `Palier CASS 5`,
  },
  'zoneTitle.tier5': {
    en: z => `Why the spike at ${z.from}?`,
    nl: z => `Waarom de piek bij ${z.from}?`,
    fr: z => `Pourquoi le pic à ${z.from} ?`,
  },
  'zoneBody.tier5': {
    en: (z, limit, old, now, tax) => `CASS for a freelancer is a fixed yearly amount that goes up in steps with your net business income. When that income passes ${limit}, the amount jumps from ${old} to ${now} for the whole year. So just past this point you keep less than just before it.${tax === 'taxStart' ? ' Income tax also starts around here, so the line stays a bit higher afterwards.' : tax === 'fullRate' ? ' Income tax also goes to its full 10% around here, so the line stays a bit higher afterwards.' : ''}`,
    nl: (z, limit, old, now, tax) => `CASS is voor een zelfstandige een vast bedrag per jaar, dat in trappen stijgt met je netto-inkomen uit de zaak. Komt dat inkomen boven ${limit}, dan springt het bedrag van ${old} naar ${now} voor het hele jaar. Net voorbij dit punt hou je dus minder over dan net ervoor.${tax === 'taxStart' ? ' Rond dit punt begint ook de inkomstenbelasting, dus de lijn blijft daarna wat hoger.' : tax === 'fullRate' ? ' Rond dit punt gaat ook de inkomstenbelasting naar de volle 10%, dus de lijn blijft daarna wat hoger.' : ''}`,
    fr: (z, limit, old, now, tax) => `Pour un indépendant, la CASS est un montant annuel fixe, qui monte par paliers avec le revenu net de l'activité. Quand ce revenu dépasse ${limit}, le montant passe de ${old} à ${now} pour toute l'année. Juste après ce point, vous gardez donc moins que juste avant.${tax === 'taxStart' ? " L'impôt sur le revenu commence aussi vers ce point : la courbe reste ensuite un peu plus haute." : tax === 'fullRate' ? " L'impôt sur le revenu passe aussi à ses 10% pleins vers ce point : la courbe reste ensuite un peu plus haute." : ''}`,
  },

  // Freelance
  'f.eyebrow': {
    en: `Andorra · income year 2026 · freelancer`,
    nl: `Andorra · inkomstenjaar 2026 · zelfstandige`,
    fr: `Andorre · revenus 2026 · indépendant`,
  },
  'f.lead': {
    en: `Every tax on a freelancer's turnover in Andorra in 2026, from what clients pay you to what you can buy: your own CASS social security, income tax (IRPF) with its 24,000 € exempt minimum, the child reduction and IGI, Andorra's 4.5% VAT.`,
    nl: `Alle belastingen op de omzet van een zelfstandige in Andorra in 2026, van wat klanten je betalen tot wat je ermee kunt kopen: je eigen sociale zekerheid (CASS), inkomstenbelasting (IRPF) met haar vrijgesteld minimum van 24.000 €, de aftrek voor kinderen en IGI, de Andorrese btw van 4,5%.`,
    fr: `Tous les prélèvements sur le chiffre d'affaires d'un indépendant en Andorre en 2026, de ce que paient vos clients à ce que vous pouvez acheter : votre propre sécurité sociale (CASS), l'impôt sur le revenu (IRPF) avec son minimum exonéré de 24 000 €, la réduction pour enfants et l'IGI, la TVA andorrane de 4,5%.`,
  },
  'fl.flat': {
    en: `Flat 40% costs`,
    nl: `Forfait 40% kosten`,
    fr: `Frais forfaitaires 40%`,
  },
  'flHint.flat': {
    en: `Self-employed (compte propi), 40% of turnover counts as costs without proof.`,
    nl: `Zelfstandige (compte propi), 40% van de omzet telt als kosten, zonder bewijs.`,
    fr: `Indépendant (compte propi), 40% du chiffre d'affaires compté en frais, sans justificatif.`,
  },
  'flTip.flat': {
    en: `The simplified method (determinació objectiva). The tax office takes 40% off your turnover, whatever you really spend, and taxes the other 60%. For turnover up to 300,000 € a year, or 150,000 € for professions that need a university degree. You must ask for it before the year starts and stay in it for three years. Pure trade in goods gets 80% instead.`,
    nl: `De vereenvoudigde methode (determinació objectiva). De belastingdienst trekt 40% van je omzet af, wat je ook echt uitgeeft, en belast de andere 60%. Voor een omzet tot 300.000 € per jaar, of 150.000 € voor beroepen waarvoor een universitair diploma nodig is. Je moet ze aanvragen voor het jaar begint en je zit er drie jaar aan vast. Pure handel in goederen krijgt 80%.`,
    fr: `La méthode simplifiée (determinació objectiva). L'administration retire 40% de votre chiffre d'affaires, quels que soient vos vrais frais, et impose les 60% restants. Jusqu'à 300 000 € de chiffre d'affaires par an, ou 150 000 € pour les métiers qui exigent un diplôme universitaire. Il faut la demander avant le début de l'année et y rester trois ans. Le pur commerce de biens a droit à 80%.`,
  },
  'fl.real': {
    en: `Real costs`,
    nl: `Echte kosten`,
    fr: `Frais réels`,
  },
  'flHint.real': {
    en: `Self-employed (compte propi), taxed on real profit. No costs counted but CASS.`,
    nl: `Zelfstandige (compte propi), belast op de echte winst. Enkel CASS telt als kost.`,
    fr: `Indépendant (compte propi), imposé sur le bénéfice réel. Seule la CASS est comptée en frais.`,
  },
  'flTip.real': {
    en: `The normal method (determinació directa). You are taxed on turnover minus your real costs, and your CASS is one of them. We assume you have no other costs. Without any, the flat 40% almost always leaves you more.`,
    nl: `De gewone methode (determinació directa). Je wordt belast op de omzet min je echte kosten, en je CASS is er daar een van. We gaan ervan uit dat je geen andere kosten hebt. Zonder kosten hou je met het forfait van 40% bijna altijd meer over.`,
    fr: `La méthode normale (determinació directa). Vous êtes imposé sur le chiffre d'affaires moins vos vrais frais, dont votre CASS. Nous supposons que vous n'avez pas d'autres frais. Sans frais, le forfait de 40% vous laisse presque toujours plus.`,
  },
  'comp.sf': {
    en: `Your own CASS`,
    nl: `Je eigen CASS`,
    fr: `Votre propre CASS`,
  },
  'bd.flatExp': {
    en: `Flat 40% costs, not taxed`,
    nl: `Forfait 40% kosten, onbelast`,
    fr: `Frais forfaitaires de 40%, non imposés`,
  },
  'bd.netBiz': {
    en: `Net business income`,
    nl: `Netto-inkomen uit je zaak`,
    fr: `Revenu net de l'activité`,
  },
  'tip.sfNet': {
    en: `Net business income`,
    nl: `Netto-inkomen uit je zaak`,
    fr: `Revenu net de l'activité`,
  },
  'tip.sfFee': {
    en: `CASS per year`,
    nl: `CASS per jaar`,
    fr: `CASS par an`,
  },
  'tip.sfM': {
    en: `The percentage is the share of the average salary used as the base. Lower shares can't go under the minimum wage. Shares below 100% are not automatic: you must ask CASS for them.`,
    nl: `Het percentage is het deel van het gemiddelde loon dat als basis dient. Bij de lagere trappen kan de basis niet onder het minimumloon zakken. Een trap onder 100% komt niet vanzelf: je moet ze aanvragen bij de CASS.`,
    fr: `Le pourcentage est la part du salaire moyen qui sert de base. Aux paliers bas, la base ne peut pas descendre sous le salaire minimum. Un palier sous 100% n'est pas automatique : il faut le demander à la CASS.`,
  },
  'tip.netBizFlat': {
    en: `Your turnover minus the flat 40%. This number sets both your income tax and your CASS step. CASS itself is not taken off again: the 40% already covers it.`,
    nl: `Je omzet min het forfait van 40%. Dit bedrag bepaalt zowel je inkomstenbelasting als je CASS-trap. De CASS zelf gaat er niet nog eens af: de 40% dekt die al.`,
    fr: `Votre chiffre d'affaires moins le forfait de 40%. Ce montant fixe à la fois votre impôt sur le revenu et votre palier de CASS. La CASS n'est pas retirée en plus : les 40% la couvrent déjà.`,
  },
  'tip.netBizReal': {
    en: `Your turnover minus your CASS. This number sets both your income tax and your CASS step.`,
    nl: `Je omzet min je CASS. Dit bedrag bepaalt zowel je inkomstenbelasting als je CASS-trap.`,
    fr: `Votre chiffre d'affaires moins votre CASS. Ce montant fixe à la fois votre impôt sur le revenu et votre palier de CASS.`,
  },
  'f.tip.net': {
    en: `What is left of your turnover after CASS and income tax, plus the family benefit if you count it.`,
    nl: `Wat er van je omzet overblijft na CASS en inkomstenbelasting, plus de gezinsbijslag als je die meetelt.`,
    fr: `Ce qui reste de votre chiffre d'affaires après la CASS et l'impôt sur le revenu, plus l'allocation familiale si vous la comptez.`,
  },
  'tip.sf': {
    en: avg => `You pay 22% yourself: 10% for health and sick pay, 12% for your pension. It is not worked out on what you invoice but on a share of last year's average salary in Andorra, ${avg} a month. Your net business income decides which share.`,
    nl: avg => `Je betaalt zelf 22%: 10% voor gezondheidszorg en ziekte-uitkering, 12% voor je pensioen. Dat wordt niet berekend op wat je factureert, maar op een deel van het gemiddelde loon van vorig jaar in Andorra, ${avg} per maand. Je netto-inkomen uit je zaak bepaalt welk deel.`,
    fr: avg => `Vous payez vous-même 22% : 10% pour la santé et les indemnités maladie, 12% pour la retraite. Le calcul ne se fait pas sur ce que vous facturez, mais sur une part du salaire moyen de l'an dernier en Andorre, ${avg} par mois. Votre revenu net d'activité décide de cette part.`,
  },
  'tip.sfUpTo': {
    en: v => `up to ${v}`,
    nl: v => `tot ${v}`,
    fr: v => `jusqu'à ${v}`,
  },
  'tip.sfOver': {
    en: v => `above ${v}`,
    nl: v => `boven ${v}`,
    fr: v => `au-delà de ${v}`,
  },
  'tip.flatExp': {
    en: (a, b) => `40% of your turnover counts as costs, with no receipts needed. You don't pay it to anyone: it only lowers the income that is taxed. Allowed up to ${a} of turnover a year, or ${b} for professions that need a university degree.`,
    nl: (a, b) => `40% van je omzet telt als kosten, zonder bewijsstukken. Je betaalt dat aan niemand: het verlaagt alleen het inkomen dat belast wordt. Toegelaten tot ${a} omzet per jaar, of ${b} voor beroepen waarvoor een universitair diploma nodig is.`,
    fr: (a, b) => `40% de votre chiffre d'affaires comptent comme frais, sans justificatif. Vous ne les payez à personne : ils réduisent seulement le revenu imposé. Autorisé jusqu'à ${a} de chiffre d'affaires par an, ou ${b} pour les métiers qui exigent un diplôme universitaire.`,
  },
  'ref.self': {
    en: { h: `3 · Freelancer`, li: [`CASS is <span class="num">22%</span> of a base set by your net business income, as a share of the average salary (<span class="num">2,672.52 €</span> a month for 2026): 50% under 12,000 €, 62.5% under 18,000 €, 75% under 24,000 €, 100% up to 40,000 €, 125% up to 50,000 €, 137.5% above. The base is never below the minimum wage.`, `Income tax works as for an employee, on net business income: turnover minus a flat <span class="num">40%</span>, or minus real costs including CASS.`] },
    nl: { h: `3 · Zelfstandige`, li: [`CASS is <span class="num">22%</span> van een basis die afhangt van je netto-inkomen uit je zaak, als deel van het gemiddelde loon (<span class="num">2.672,52 €</span> per maand voor 2026): 50% onder 12.000 €, 62,5% onder 18.000 €, 75% onder 24.000 €, 100% tot 40.000 €, 125% tot 50.000 €, 137,5% daarboven. De basis is nooit lager dan het minimumloon.`, `De inkomstenbelasting werkt zoals bij een werknemer, op het netto-inkomen uit je zaak: omzet min een forfait van <span class="num">40%</span>, of min de echte kosten, CASS inbegrepen.`] },
    fr: { h: `3 · Indépendant`, li: [`La CASS est de <span class="num">22%</span> d'une base qui dépend de votre revenu net d'activité, en part du salaire moyen (<span class="num">2 672,52 €</span> par mois pour 2026) : 50% sous 12 000 €, 62,5% sous 18 000 €, 75% sous 24 000 €, 100% jusqu'à 40 000 €, 125% jusqu'à 50 000 €, 137,5% au-delà. La base n'est jamais sous le salaire minimum.`, `L'impôt sur le revenu fonctionne comme pour un salarié, sur le revenu net d'activité : chiffre d'affaires moins un forfait de <span class="num">40%</span>, ou moins les frais réels, CASS comprise.`] },
  },

  chartTitle: { en: `Tax and buying power at each salary level`, nl: `Belasting en koopkracht per loonniveau`, fr: `Prélèvements et pouvoir d'achat à chaque niveau de salaire` },
  chartAria: { en: `Tax rate per salary chart`, nl: `Grafiek van het belastingtarief per loon`, fr: `Graphique du taux de prélèvement par salaire` },

  // Tax components
  'comp.er': { en: `Employer CASS`, nl: `CASS werkgever`, fr: `CASS patronale` },
  'comp.ee': { en: `Employee CASS`, nl: `CASS werknemer`, fr: `CASS salariale` },
  'comp.ir': { en: `Income tax (IRPF)`, nl: `Inkomstenbelasting (IRPF)`, fr: `Impôt sur le revenu (IRPF)` },
  'comp.kids': { en: `Child reduction`, nl: `Aftrek voor kinderen`, fr: `Réduction pour enfants` },
  kidsReceived: { en: `+ Child reduction`, nl: `+ Aftrek voor kinderen`, fr: `+ Réduction pour enfants` },
  kidsLost: { en: `Child reduction your pay costs the household`, nl: `Kinderaftrek die je loon het gezin kost`, fr: `Réduction pour enfants que votre salaire fait perdre au foyer` },
  'bd.erGen': { en: `Employer CASS, general branch`, nl: `CASS werkgever, algemene tak`, fr: `CASS patronale, branche générale` },
  'bd.erPen': { en: `Employer CASS, pension branch`, nl: `CASS werkgever, pensioentak`, fr: `CASS patronale, branche retraite` },
  'bd.eeGen': { en: `CASS, general branch`, nl: `CASS, algemene tak`, fr: `CASS, branche générale` },
  'bd.eePen': { en: `CASS, pension branch`, nl: `CASS, pensioentak`, fr: `CASS, branche retraite` },
  'bd.exp': { en: `Flat 3% work expenses`, nl: `Forfaitaire beroepskosten 3%`, fr: `Frais forfaitaires de 3%` },
  'bd.taxable': { en: `Net work income`, nl: `Netto arbeidsinkomen`, fr: `Revenu net du travail` },
  'bd.minimum': { en: `Tax-free amount used`, nl: `Gebruikt belastingvrij bedrag`, fr: `Montant non imposé utilisé` },
  'bd.bonus': { en: `50% tax discount used`, nl: `Gebruikte belastingkorting van 50%`, fr: `Remise d'impôt de 50% utilisée` },

  // Tooltips
  'tip.f12': {
    en: `12 monthly salaries, the most common contract.`,
    nl: `12 maandlonen, het meest gebruikelijke contract.`,
    fr: `12 salaires mensuels, le contrat le plus courant.`,
  },
  'tip.f14': {
    en: `Some sectors pay 14 times a year (two extra payments). The tax stays the same: CASS and IRPF are worked out on the whole year's pay either way.`,
    nl: `Sommige sectoren betalen 14 keer per jaar (twee extra betalingen). De belasting blijft gelijk: CASS en IRPF worden hoe dan ook op het loon van het hele jaar berekend.`,
    fr: `Certains secteurs paient 14 fois par an (deux versements en plus). L'impôt ne change pas : CASS et IRPF se calculent de toute façon sur la paie de toute l'année.`,
  },
  'tip.jointH': { en: `Couples`, nl: `Koppels`, fr: `Couples` },
  'tip.joint': {
    en: (a, b) => `In Andorra each person is taxed on their own. If your spouse or registered partner lives with you and has no income of their own (from work, a business or rent), your tax-free amount goes up from ${a} to ${b}. If they earn less than ${a}, you can use the part they don't need, up to ${b} for the two of you. Each parent takes half of the child reduction. Here, your tax is the household's tax minus what it would pay if you earned nothing. If you earned nothing, your spouse could use your unused tax-free amount; your pay takes that away, so the extra tax counts as yours.`,
    nl: (a, b) => `In Andorra wordt elke persoon apart belast. Woont je echtgeno(o)t(e) of geregistreerde partner bij je en heeft die zelf geen inkomen (uit werk, een zaak of huur), dan stijgt je belastingvrije bedrag van ${a} naar ${b}. Verdient die minder dan ${a}, dan mag jij het deel gebruiken dat die niet nodig heeft, tot ${b} voor jullie twee. Elke ouder krijgt de helft van de aftrek voor kinderen. Hier is jouw belasting de belasting van het gezin min wat het zou betalen als jij niets verdiende. Verdiende jij niets, dan kon je partner jouw ongebruikte belastingvrije bedrag gebruiken; je loon neemt dat weg, dus die extra belasting telt als de jouwe.`,
    fr: (a, b) => `En Andorre, chacun est imposé seul. Si votre conjoint ou partenaire stable vit avec vous et n'a aucun revenu propre (travail, activité ou loyers), votre montant non imposé passe de ${a} à ${b}. S'il gagne moins de ${a}, vous pouvez utiliser la part dont il n'a pas besoin, jusqu'à ${b} pour vous deux. Chaque parent prend la moitié de la réduction pour enfants. Ici, votre impôt est l'impôt du foyer moins ce qu'il paierait si vous ne gagniez rien. Si vous ne gagniez rien, votre conjoint pourrait utiliser votre montant non imposé inutilisé ; votre salaire le lui retire, donc cet impôt en plus compte comme le vôtre.`,
  },
  'tip.costShort': { en: `Gross salary + employer CASS (15.5%).`, nl: `Brutoloon + CASS werkgever (15,5%).`, fr: `Salaire brut + CASS patronale (15,5%).` },
  'tip.er': {
    en: `Your employer pays this on top of your gross salary: 15.5% of all your pay, with no upper limit. 7% goes to the general branch (health care, sick pay, family benefits) and 8.5% to the pension branch.`,
    nl: `Je werkgever betaalt dit bovenop je brutoloon: 15,5% van je hele loon, zonder bovengrens. 7% gaat naar de algemene tak (gezondheidszorg, ziekte-uitkering, gezinsbijslag) en 8,5% naar de pensioentak.`,
    fr: `Votre employeur paie ceci en plus de votre salaire brut : 15,5% de toute votre paie, sans plafond. 7% vont à la branche générale (soins, indemnités maladie, prestations familiales) et 8,5% à la branche retraite.`,
  },
  'tip.erGen': {
    en: `7% of gross pay, with no upper limit. It pays for health care, sick and maternity pay, and family benefits.`,
    nl: `7% van het brutoloon, zonder bovengrens. Het betaalt gezondheidszorg, ziekte- en moederschapsuitkeringen en gezinsbijslag.`,
    fr: `7% du salaire brut, sans plafond. Cela finance les soins de santé, les indemnités maladie et maternité, et les prestations familiales.`,
  },
  'tip.erPen': {
    en: `8.5% of gross pay, with no upper limit. This money buys pension points; your pension later depends on how many points you have.`,
    nl: `8,5% van het brutoloon, zonder bovengrens. Met dit geld koop je pensioenpunten; je latere pensioen hangt af van hoeveel punten je hebt.`,
    fr: `8,5% du salaire brut, sans plafond. Cet argent achète des points de retraite ; votre retraite dépendra du nombre de points que vous avez.`,
  },
  'tip.ee': {
    en: `Taken from your pay: 6.5% of all your pay, with no upper limit (3% general branch, 3.5% pension branch). You pay no income tax on this part, because it is subtracted from your income first.`,
    nl: `Ingehouden op je loon: 6,5% van je hele loon, zonder bovengrens (3% algemene tak, 3,5% pensioentak). Op dit deel betaal je geen inkomstenbelasting, want het wordt eerst van je inkomen afgetrokken.`,
    fr: `Prélevée sur votre paie : 6,5% de toute votre paie, sans plafond (3% branche générale, 3,5% branche retraite). Vous ne payez pas d'impôt sur le revenu sur cette part, car elle est d'abord retirée de votre revenu.`,
  },
  'tip.eeGen': {
    en: `3% of gross pay, with no upper limit. It pays for health care, sick and maternity pay, and family benefits.`,
    nl: `3% van het brutoloon, zonder bovengrens. Het betaalt gezondheidszorg, ziekte- en moederschapsuitkeringen en gezinsbijslag.`,
    fr: `3% du salaire brut, sans plafond. Cela finance les soins de santé, les indemnités maladie et maternité, et les prestations familiales.`,
  },
  'tip.eePen': {
    en: `3.5% of gross pay, with no upper limit. It buys your pension points.`,
    nl: `3,5% van het brutoloon, zonder bovengrens. Het koopt je pensioenpunten.`,
    fr: `3,5% du salaire brut, sans plafond. Cela achète vos points de retraite.`,
  },
  'tip.exp': {
    en: max => `Every employee may subtract 3% of gross pay for work costs, up to ${max} a year. This comes on top of the CASS already subtracted.`,
    nl: max => `Elke werknemer mag 3% van het brutoloon aftrekken voor beroepskosten, tot ${max} per jaar. Dat komt bovenop de CASS die al afgetrokken is.`,
    fr: max => `Chaque salarié peut retirer 3% du salaire brut pour ses frais professionnels, jusqu'à ${max} par an. Cela s'ajoute à la CASS déjà retirée.`,
  },
  'tip.taxable': {
    en: max => `Gross pay, minus your CASS, minus 3% for work costs (up to ${max}). The tax-free amount and the tax discount are worked out from this number.`,
    nl: max => `Brutoloon, min je CASS, min 3% voor beroepskosten (tot ${max}). Het belastingvrije bedrag en de belastingkorting worden op dit bedrag berekend.`,
    fr: max => `Salaire brut, moins votre CASS, moins 3% de frais professionnels (jusqu'à ${max}). Le montant non imposé et la remise d'impôt se calculent sur ce chiffre.`,
  },
  'tip.minimum': {
    en: (a, b) => `You pay no income tax on the first ${a} of this income (30,000 € if you have a recognised disability). It goes up to ${b} when your spouse or partner has little or no income.`,
    nl: (a, b) => `Op de eerste ${a} van dit inkomen betaal je geen inkomstenbelasting (30.000 € bij een erkende handicap). Dat stijgt tot ${b} als je partner weinig of geen inkomen heeft.`,
    fr: (a, b) => `Vous ne payez pas d'impôt sur les premiers ${a} de ce revenu (30 000 € avec un handicap reconnu). Ce montant monte jusqu'à ${b} quand votre conjoint a peu ou pas de revenus.`,
  },
  'tip.bonus': {
    en: (a, max, end) => `You get back half of the 10% tax on your net work income above ${a}, up to ${max}. In practice you pay 5% instead of 10% up to ${end}. It is always worked out from the normal ${a}, even when your spouse's unused tax-free amount raises yours. It can bring your tax down to zero, not below.`,
    nl: (a, max, end) => `Je krijgt de helft terug van de 10% belasting op je netto arbeidsinkomen boven ${a}, tot ${max}. In de praktijk betaal je 5% in plaats van 10% tot ${end}. Er wordt altijd gerekend met de gewone ${a}, ook als het ongebruikte belastingvrije bedrag van je partner het jouwe verhoogt. Je belasting kan erdoor tot nul dalen, niet lager.`,
    fr: (a, max, end) => `Vous récupérez la moitié des 10% d'impôt sur votre revenu net du travail au-delà de ${a}, jusqu'à ${max}. En pratique, vous payez 5% au lieu de 10% jusqu'à ${end}. Elle se calcule toujours avec les ${a} normaux, même quand le montant non imposé inutilisé de votre conjoint augmente le vôtre. Elle peut ramener votre impôt à zéro, pas en dessous.`,
  },
  'tip.irShort': {
    en: (a, b) => `10% on net work income above the ${a} tax-free amount, minus a discount of half that tax (up to 800 €). In practice: 0% up to ${a}, 5% up to ${b}, 10% above that.`,
    nl: (a, b) => `10% op het netto arbeidsinkomen boven het belastingvrije bedrag van ${a}, min een korting van de helft van die belasting (tot 800 €). In de praktijk: 0% tot ${a}, 5% tot ${b}, 10% daarboven.`,
    fr: (a, b) => `10% sur le revenu net du travail au-delà des ${a} non imposés, moins une remise de la moitié de cet impôt (jusqu'à 800 €). En pratique : 0% jusqu'à ${a}, 5% jusqu'à ${b}, 10% au-delà.`,
  },
  'tip.irM': {
    en: `This is before the child reduction, which has its own line.`,
    nl: `Dit is vóór de aftrek voor kinderen, die een eigen regel heeft.`,
    fr: `C'est avant la réduction pour enfants, qui a sa propre ligne.`,
  },
  'tip.irPre': { en: `Tax`, nl: `Belasting`, fr: `Impôt` },
  'tip.irYou': { en: `You`, nl: `Jij`, fr: `Vous` },
  'tip.irPartner': { en: `Your spouse`, nl: `Je partner`, fr: `Votre conjoint` },
  'tip.irHousehold': { en: `Household tax`, nl: `Belasting van het gezin`, fr: `Impôt du foyer` },
  'tip.irWithout': { en: `Household tax if you earned nothing`, nl: `Belasting als jij niets verdiende`, fr: `Impôt du foyer sans vos revenus` },
  'tip.irYours': { en: `Your share`, nl: `Jouw deel`, fr: `Votre part` },
  'tip.kids': {
    en: (a, v) => `For each child under 25 who lives with you and earns no more than the minimum wage, ${a} of your income is not taxed. That saves up to ${v} of tax. The two parents share it half and half. It only helps if you pay income tax in the first place.`,
    nl: (a, v) => `Voor elk kind jonger dan 25 dat bij je woont en niet meer dan het minimumloon verdient, wordt ${a} van je inkomen niet belast. Dat bespaart tot ${v} belasting. De twee ouders delen het half-half. Het helpt alleen als je al inkomstenbelasting betaalt.`,
    fr: (a, v) => `Pour chaque enfant de moins de 25 ans qui vit avec vous et ne gagne pas plus que le salaire minimum, ${a} de votre revenu ne sont pas imposés. Cela économise jusqu'à ${v} d'impôt. Les deux parents se la partagent moitié-moitié. Elle n'aide que si vous payez déjà de l'impôt sur le revenu.`,
  },
  'tip.kidsBase': { en: n => `Reduction for ${n} child${n > 1 ? 'ren' : ''}, your part`, nl: n => `Aftrek voor ${n} kind${n > 1 ? 'eren' : ''}, jouw deel`, fr: n => `Réduction pour ${n} enfant${n > 1 ? 's' : ''}, votre part` },
  'tip.kidsUsedMe': { en: `Used against your income`, nl: `Door jou gebruikt`, fr: `Utilisée sur vos revenus` },
  'tip.kidsUsedThem': { en: `Used by your spouse`, nl: `Door je partner gebruikt`, fr: `Utilisée par votre conjoint` },
  'tip.vatM': {
    en: `Food, water and books are taxed at only 1%, and health and education at 0%. So for most people the real amount is lower than this.`,
    nl: `Voeding, water en boeken worden maar aan 1% belast, gezondheid en onderwijs aan 0%. Voor de meeste mensen ligt het echte bedrag dus lager.`,
    fr: `L'alimentation, l'eau et les livres ne sont taxés qu'à 1%, la santé et l'enseignement à 0%. Pour la plupart des gens, le vrai montant est donc plus bas.`,
  },
  'tip.net': {
    en: calc => `The money that reaches your bank account over the year${calc}. It is gross pay minus CASS minus income tax, after the child reduction, plus the family benefit if you count it. In Andorra, most of the income tax is settled once a year, with the tax return.`,
    nl: calc => `Het geld dat over het jaar op je rekening komt${calc}. Het is brutoloon min CASS min inkomstenbelasting, na de aftrek voor kinderen, plus de gezinsbijslag als je die meetelt. In Andorra wordt de inkomstenbelasting grotendeels één keer per jaar geregeld, met de aangifte.`,
    fr: calc => `L'argent qui arrive sur votre compte sur l'année${calc}. C'est le brut moins la CASS moins l'impôt sur le revenu, après la réduction pour enfants, plus l'allocation familiale si vous la comptez. En Andorre, l'impôt sur le revenu se règle surtout une fois par an, avec la déclaration.`,
  },

  // Rules used
  refEyebrow: {
    en: `Rules used · income year 2026`,
    nl: `Gebruikte regels · inkomstenjaar 2026`,
    fr: `Règles utilisées · revenus 2026`,
  },
  'ref.er': {
    en: { h: `1 · Employer`, li: [`Your employer pays CASS (social security) of <span class="num">15.5%</span> on all your pay: 7% general branch, 8.5% pension branch. There is no upper limit.`] },
    nl: { h: `1 · Werkgever`, li: [`Je werkgever betaalt CASS (sociale zekerheid) van <span class="num">15,5%</span> op je hele loon: 7% algemene tak, 8,5% pensioentak. Er is geen bovengrens.`] },
    fr: { h: `1 · Employeur`, li: [`Votre employeur paie une CASS (sécurité sociale) de <span class="num">15,5%</span> sur toute votre paie : 7% branche générale, 8,5% branche retraite. Il n'y a pas de plafond.`] },
  },
  'ref.ee': {
    en: { h: `2 · Employee`, li: [`You pay CASS of <span class="num">6.5%</span>: 3% general branch, 3.5% pension branch. There is no upper limit. If you earn less than the minimum wage, you pay extra to reach the CASS due on the minimum wage (not counted here).`] },
    nl: { h: `2 · Werknemer`, li: [`Je betaalt CASS van <span class="num">6,5%</span>: 3% algemene tak, 3,5% pensioentak. Er is geen bovengrens. Verdien je minder dan het minimumloon, dan betaal je bij tot de CASS op het minimumloon (hier niet meegerekend).`] },
    fr: { h: `2 · Salarié`, li: [`Vous payez une CASS de <span class="num">6,5%</span> : 3% branche générale, 3,5% branche retraite. Il n'y a pas de plafond. Si vous gagnez moins que le salaire minimum, vous complétez jusqu'à la CASS due sur le salaire minimum (non compté ici).`] },
  },
  'ref.ir': {
    en: br => ({ h: `4 · Income tax (IRPF)`, li: [
      `Net work income = gross pay − your CASS − 3% of gross for work costs (at most <span class="num">2,500 €</span>).`,
      `The first <span class="num">24,000 €</span> is tax-free, or up to <span class="num">40,000 €</span> if your spouse or partner has no income. Above that the rate is <span class="num">10%</span>, but you get back half of the tax on income above 24,000 €, up to <span class="num">800 €</span>. What a single person really pays, as a share of income:${br}`,
      `Nothing changed for 2026. A July 2026 proposal to study a tax-free amount of 40,000 € for everyone has not become law.`,
    ] }),
    nl: br => ({ h: `4 · Inkomstenbelasting (IRPF)`, li: [
      `Netto arbeidsinkomen = brutoloon − je CASS − 3% van het bruto voor beroepskosten (hoogstens <span class="num">2.500 €</span>).`,
      `De eerste <span class="num">24.000 €</span> is belastingvrij, of tot <span class="num">40.000 €</span> als je partner geen inkomen heeft. Daarboven is het tarief <span class="num">10%</span>, maar je krijgt de helft terug van de belasting op het inkomen boven 24.000 €, tot <span class="num">800 €</span>. Wat een alleenstaande echt betaalt, als deel van het inkomen:${br}`,
      `Niets veranderd voor 2026. Een voorstel van juli 2026 om een belastingvrij bedrag van 40.000 € voor iedereen te onderzoeken, is geen wet geworden.`,
    ] }),
    fr: br => ({ h: `4 · Impôt sur le revenu (IRPF)`, li: [
      `Revenu net du travail = salaire brut − votre CASS − 3% du brut pour frais professionnels (au plus <span class="num">2 500 €</span>).`,
      `Les premiers <span class="num">24 000 €</span> ne sont pas imposés, ou jusqu'à <span class="num">40 000 €</span> si votre conjoint n'a pas de revenu. Au-delà, le taux est de <span class="num">10%</span>, mais vous récupérez la moitié de l'impôt sur le revenu au-delà de 24 000 €, jusqu'à <span class="num">800 €</span>. Ce qu'une personne seule paie vraiment, en part du revenu :${br}`,
      `Rien n'a changé pour 2026. Une proposition de juillet 2026 d'étudier un montant non imposé de 40 000 € pour tous n'est pas devenue loi.`,
    ] }),
  },
  'ref.kids': {
    en: { h: `5 · Children`, li: [`For each child under 25 who lives at home and earns at most the minimum wage, <span class="num">1,000 €</span> of your income is not taxed (1.5 times as much for a child with a disability, at any age). The parents split it. Law 5/2025 raised it from 750 €.`] },
    nl: { h: `5 · Kinderen`, li: [`Voor elk kind jonger dan 25 dat thuis woont en hoogstens het minimumloon verdient, wordt <span class="num">1.000 €</span> van je inkomen niet belast (1,5 keer zoveel voor een kind met een handicap, op elke leeftijd). De ouders verdelen het. Wet 5/2025 verhoogde het van 750 €.`] },
    fr: { h: `5 · Enfants`, li: [`Pour chaque enfant de moins de 25 ans vivant au foyer et gagnant au plus le salaire minimum, <span class="num">1 000 €</span> de votre revenu ne sont pas imposés (1,5 fois plus pour un enfant handicapé, à tout âge). Les parents se la partagent. La loi 5/2025 l'a relevée de 750 €.`] },
  },
  'ref.vat': {
    en: { h: `6 · IGI on spending`, li: [
      `IGI is Andorra's sales tax, like VAT. Its normal rate is <span class="num">4.5%</span>. We apply it to all your net pay, as if you spent all of it. Lower rates: 1% (food, water, books) and 0% (health, education). There is also 2.5% for some goods and services, and 9.5% for banking. Move the slider to try other rates.`,
      `How much of a price is IGI: price × r / (100 + r). At 4.5% that is 4.5 / 104.5 = <span class="num">4.31%</span> of what you pay.`,
    ] },
    nl: { h: `6 · IGI op uitgaven`, li: [
      `IGI is de Andorrese verkoopbelasting, zoals btw. Het gewone tarief is <span class="num">4,5%</span>. We passen het toe op je hele nettoloon, alsof je alles uitgeeft. Lagere tarieven: 1% (voeding, water, boeken) en 0% (gezondheid, onderwijs). Er is ook 2,5% voor sommige goederen en diensten, en 9,5% voor bankdiensten. Schuif met de regelaar om andere tarieven te proberen.`,
      `Hoeveel van een prijs IGI is: prijs × r / (100 + r). Bij 4,5% is dat 4,5 / 104,5 = <span class="num">4,31%</span> van wat je betaalt.`,
    ] },
    fr: { h: `6 · IGI sur les dépenses`, li: [
      `L'IGI est la taxe andorrane sur les achats, comme la TVA. Son taux normal est de <span class="num">4,5%</span>. Nous l'appliquons à tout votre salaire net, comme si vous le dépensiez entièrement. Taux plus bas : 1% (alimentation, eau, livres) et 0% (santé, enseignement). Il y a aussi 2,5% pour certains biens et services, et 9,5% pour la banque. Déplacez le curseur pour essayer d'autres taux.`,
      `Part de l'IGI dans un prix : prix × r / (100 + r). À 4,5%, cela fait 4,5 / 104,5 = <span class="num">4,31%</span> de ce que vous payez.`,
    ] },
  },
  'ref.minister': {
    en: { h: `7 · Government and parliament`, li: [`Gross pay per month, 13 times a year: Head of Government <span class="num">€7,474.88</span>, minister <span class="num">€6,354.85</span> (government site, 2024 level). Speaker <span class="num">€7,669.45</span>, full-time member of parliament <span class="num">€4,689.44</span>, part-time member <span class="num">€2,344.72</span> (2025). Taxed like a normal salary, with CASS and IRPF.`] },
    nl: { h: `7 · Regering en parlement`, li: [`Bruto per maand, 13 keer per jaar: regeringsleider <span class="num">€ 7.474,88</span>, minister <span class="num">€ 6.354,85</span> (regeringssite, peil 2024). Parlementsvoorzitter <span class="num">€ 7.669,45</span>, voltijds parlementslid <span class="num">€ 4.689,44</span>, deeltijds parlementslid <span class="num">€ 2.344,72</span> (2025). Belast zoals een gewoon loon, met CASS en IRPF.`] },
    fr: { h: `7 · Gouvernement et parlement`, li: [`Brut par mois, 13 fois par an : chef du gouvernement <span class="num">7 474,88 €</span>, ministre <span class="num">6 354,85 €</span> (site du gouvernement, niveau 2024). Président du parlement <span class="num">7 669,45 €</span>, député à temps plein <span class="num">4 689,44 €</span>, à temps partiel <span class="num">2 344,72 €</span> (2025). Imposé comme un salaire ordinaire, avec CASS et IRPF.`] },
  },
  'ref.notIncl': {
    en: { h: `What's not included`, li: [
      `Tax cuts for: parents over 65 you support, buying or renting your main home (50% up to 5,000 €), pension savings plans (up to 5,000 €), gifts to charity, and disability. Tax on savings income (first 3,000 € tax-free, then 10%). The special rules for cross-border and seasonal workers. The extra CASS paid below the minimum wage. Rent help, one-off help and other social benefits, except the family benefit per child.`,
      `Amounts are the final tax for the whole year, as in the yearly tax return, assuming the same pay every month.`,
    ] },
    nl: { h: `Wat niet is meegerekend`, li: [
      `Belastingverminderingen voor: ouders boven 65 die je onderhoudt, het kopen of huren van je hoofdwoning (50% tot 5.000 €), pensioenspaarplannen (tot 5.000 €), giften aan goede doelen en handicap. Belasting op spaarinkomsten (eerste 3.000 € vrij, daarna 10%). De aparte regels voor grens- en seizoenarbeiders. De extra CASS onder het minimumloon. Huursteun, eenmalige hulp en andere sociale uitkeringen, behalve de gezinsbijslag per kind.`,
      `De bedragen zijn de uiteindelijke belasting voor het hele jaar, zoals in de jaarlijkse aangifte, met elke maand hetzelfde loon.`,
    ] },
    fr: { h: `Ce qui n'est pas inclus`, li: [
      `Les réductions d'impôt pour : parents de plus de 65 ans à votre charge, achat ou location de votre résidence principale (50% jusqu'à 5 000 €), plans d'épargne retraite (jusqu'à 5 000 €), dons et handicap. L'impôt sur les revenus de l'épargne (3 000 € non imposés, puis 10%). Les règles à part des travailleurs frontaliers et saisonniers. Le complément de CASS sous le salaire minimum. L'aide au loyer, les aides ponctuelles et les autres aides sociales, sauf l'allocation familiale par enfant.`,
      `Les montants sont l'impôt final de toute l'année, comme dans la déclaration annuelle, avec le même salaire chaque mois.`,
    ] },
  },

  inheritLink: {
    en: `What heirs pay when they inherit, or receive a gift →`,
    nl: `Wat erfgenamen betalen bij een erfenis of schenking →`,
    fr: `Ce que paient les héritiers, ou les bénéficiaires d'un don →`,
  },
  disclaimer: {
    en: `This is an estimate for orientation only. Your payslip and the Departament de Tributs i de Fronteres decide.`,
    nl: `Dit is enkel een schatting ter oriëntatie. Je loonstrook en de belastingdienst (Departament de Tributs i de Fronteres) zijn bepalend.`,
    fr: `Ceci n'est qu'une estimation indicative. Seuls votre fiche de paie et le Departament de Tributs i de Fronteres font foi.`,
  },

  'src.law': { en: `Law 5/2014 on IRPF`, nl: `Wet 5/2014 op de IRPF`, fr: `Loi 5/2014 sur l'IRPF` },
  'src.guide': { en: `Govern: IRPF guide (Renda 2025)`, nl: `Govern: IRPF-gids (Renda 2025)`, fr: `Govern : guide de l'IRPF (Renda 2025)` },
  'src.cass': { en: `Law 17/2008 on social security`, nl: `Wet 17/2008 op de sociale zekerheid`, fr: `Loi 17/2008 sur la sécurité sociale` },
  'src.minWage': {
    en: `CASS: minimum wage from July 2026`,
    nl: `CASS: minimumloon vanaf juli 2026`,
    fr: `CASS : salaire minimum dès juillet 2026`,
  },
  'src.wages': {
    en: `Diari d'Andorra: wages, September 2026`,
    nl: `Diari d'Andorra: lonen, september 2026`,
    fr: `Diari d'Andorra : salaires, septembre 2026`,
  },
  'src.vat': {
    en: `Govern: IGI rates`,
    nl: `Govern: IGI-tarieven`,
    fr: `Govern : taux de l'IGI`,
  },
  'src.polPay': {
    en: `Govern d'Andorra: transparency site`,
    nl: `Govern d'Andorra: transparantiesite`,
    fr: `Govern d'Andorra : site de transparence`,
  },
  'src.mpPay': {
    en: `Consell General: pay table 2025`,
    nl: `Consell General: loontabel 2025`,
    fr: `Consell General : grille des salaires 2025`,
  },
  'src.selfTiers': {
    en: `CASS: self-employed bases`,
    nl: `CASS: basissen voor zelfstandigen`,
    fr: `CASS : bases des indépendants`,
  },
  'src.selfLaw': {
    en: `Law 11/2023 on the self-employed`,
    nl: `Wet 11/2023 over zelfstandigen`,
    fr: `Loi 11/2023 sur les indépendants`,
  },
  'src.selfBase': {
    en: `CASS: 2026 base for the self-employed`,
    nl: `CASS: basis 2026 voor zelfstandigen`,
    fr: `CASS : base 2026 des indépendants`,
  },

  // Known gaps and caveats
  'gap.rules2025': {
    en: `Income tax follows the official guide for the 2025 tax return (Renda 2025). We found no change for 2026: the 2026 budget law leaves income tax alone. A July 2026 proposal to study a tax-free amount of 40,000 for everyone has not become law.`,
    nl: `De inkomstenbelasting volgt de officiële gids voor de aangifte 2025 (Renda 2025). We vonden geen wijziging voor 2026: de begrotingswet 2026 raakt niet aan de inkomstenbelasting. Een voorstel van juli 2026 om een belastingvrij bedrag van 40.000 voor iedereen te onderzoeken, is geen wet geworden.`,
    fr: `L'impôt sur le revenu suit le guide officiel de la déclaration 2025 (Renda 2025). Nous n'avons trouvé aucun changement pour 2026 : la loi de budget 2026 ne touche pas à l'impôt sur le revenu. Une proposition de juillet 2026 d'étudier un montant non imposé de 40 000 pour tous n'est pas devenue loi.`,
  },
  'gap.singleParent': {
    en: `We give a single parent the full €1,000 per child. The official guide only shows two parents sharing it 50/50; the full amount for a parent alone is our own assumption.`,
    nl: `We geven een alleenstaande ouder de volle € 1.000 per kind. De officiële gids toont alleen twee ouders die het 50/50 delen; het volle bedrag voor een ouder alleen is onze eigen aanname.`,
    fr: `Nous accordons à un parent seul les 1 000 € entiers par enfant. Le guide officiel ne montre que deux parents qui partagent 50/50 ; le montant entier pour un parent seul est notre propre hypothèse.`,
  },
  'gap.kidsAge': {
    en: `Every child you enter counts for the €1,000 reduction. By law, the child must be under 25 and earn no more than the minimum wage.`,
    nl: `Elk kind dat je invoert, telt mee voor de vermindering van € 1.000. Volgens de wet moet het kind jonger zijn dan 25 en niet meer verdienen dan het minimumloon.`,
    fr: `Chaque enfant saisi compte pour la réduction de 1 000 €. Selon la loi, l'enfant doit avoir moins de 25 ans et ne pas gagner plus que le salaire minimum.`,
  },
  'gap.minWage': {
    en: `The minimum wage line is €1,568.67 a month, the amount since 1 July 2026 (Decree 253/2026). From January to June it was €1,525.33, so the average over the year is a bit lower.`,
    nl: `De lijn van het minimumloon is € 1.568,67 per maand, het bedrag sinds 1 juli 2026 (decreet 253/2026). Van januari tot juni was het € 1.525,33, dus het gemiddelde over het jaar ligt iets lager.`,
    fr: `La ligne du salaire minimum est à 1 568,67 € par mois, le montant depuis le 1er juillet 2026 (décret 253/2026). De janvier à juin, il était de 1 525,33 € : la moyenne sur l'année est donc un peu plus basse.`,
  },
  'gap.wages': {
    en: `The median (€2,278.67: half of employees earn more, half earn less) and the average (€2,753.71) are almost final figures for September 2026 only, as the press reported them from the Statistics Department. Part-time jobs are included.`,
    nl: `De mediaan (€ 2.278,67: de helft van de werknemers verdient meer, de helft minder) en het gemiddelde (€ 2.753,71) zijn bijna definitieve cijfers voor alleen september 2026, zoals de pers ze overnam van het departement Statistiek. Deeltijds werk telt mee.`,
    fr: `La médiane (2 278,67 € : la moitié des salariés gagne plus, l'autre moitié moins) et la moyenne (2 753,71 €) sont des chiffres presque définitifs pour le seul mois de septembre 2026, repris par la presse auprès du département de la Statistique. Le temps partiel est compris.`,
  },
  'gap.next': {
    en: `From 1 January 2027 the minimum wage goes up to €1,641.47 a month, according to one press report on the decree of 16 December 2026.`,
    nl: `Vanaf 1 januari 2027 stijgt het minimumloon naar € 1.641,47 per maand, volgens één artikel over het decreet van 16 december 2026.`,
    fr: `Au 1er janvier 2027, le salaire minimum passe à 1 641,47 € par mois, selon un seul article sur le décret du 16 décembre 2026.`,
  },
  'gap.flYear': {
    en: `Freelance: CASS looks at last year's net business income, and the limit of the flat 40% at last year's turnover. We assume last year was the same as this one. We also assume you ask for the lower CASS steps when you qualify: without that request you pay the 100% step.`,
    nl: `Zelfstandige: de CASS kijkt naar je netto-inkomen uit je zaak van vorig jaar, en de grens van het forfait van 40% naar de omzet van vorig jaar. We gaan ervan uit dat vorig jaar gelijk was aan dit jaar. We nemen ook aan dat je de lagere CASS-trappen aanvraagt als je er recht op hebt: zonder aanvraag betaal je de trap van 100%.`,
    fr: `Indépendant : la CASS regarde le revenu net d'activité de l'an dernier, et la limite du forfait de 40% le chiffre d'affaires de l'an dernier. Nous supposons que l'an dernier était identique. Nous supposons aussi que vous demandez les paliers bas de CASS quand vous y avez droit : sans demande, vous payez le palier de 100%.`,
  },
  'gap.flFlat': {
    en: `The flat 40% stops at €150,000 of turnover for professions that need a university degree (doctor, lawyer, architect). The page only warns at €300,000, the limit for all others. Pure trade in goods gets 80% instead of 40%, which we don't show.`,
    nl: `Het forfait van 40% stopt bij € 150.000 omzet voor beroepen waarvoor een universitair diploma nodig is (arts, advocaat, architect). De pagina waarschuwt pas bij € 300.000, de grens voor alle anderen. Pure handel in goederen krijgt 80% in plaats van 40%, en dat tonen we niet.`,
    fr: `Le forfait de 40% s'arrête à 150 000 € de chiffre d'affaires pour les métiers qui exigent un diplôme universitaire (médecin, avocat, architecte). La page n'avertit qu'à 300 000 €, la limite pour tous les autres. Le pur commerce de biens a droit à 80% au lieu de 40%, ce que nous ne montrons pas.`,
  },
  'gap.flLeft': {
    en: `Freelance, left out: the 25% CASS base for the first 12 months or next to a job, the base for people under 35, company directors (their company's turnover also counts), the parish business tax, and the small extra deduction linked to CASS above the 100% step.`,
    nl: `Zelfstandige, niet meegerekend: de CASS-basis van 25% voor de eerste 12 maanden of naast een job, de basis voor min-35-jarigen, bestuurders van een vennootschap (de omzet van hun vennootschap telt ook mee), de bedrijfsbelasting van de parochie, en de kleine extra aftrek op CASS boven de trap van 100%.`,
    fr: `Indépendant, non compté : la base CASS de 25% des 12 premiers mois ou à côté d'un emploi, celle des moins de 35 ans, les administrateurs de société (le chiffre d'affaires de leur société compte aussi), la taxe professionnelle de la paroisse, et la petite déduction en plus liée à la CASS au-delà du palier de 100%.`,
  },
  'gap.govPay': {
    en: `Government pay (€7,474.88 and €6,354.85 a month) comes from the government's own site, which gives no date. It matches the 2024 level. Pay rose with inflation in 2025 and 2026, so today's amounts are probably about 5% higher.`,
    nl: `De regeringslonen (€ 7.474,88 en € 6.354,85 per maand) komen van de site van de regering zelf, die geen datum geeft. Ze passen bij het peil van 2024. De lonen stegen in 2025 en 2026 mee met de inflatie, dus de bedragen liggen nu waarschijnlijk zo'n 5% hoger.`,
    fr: `La paie du gouvernement (7 474,88 € et 6 354,85 € par mois) vient du site du gouvernement lui-même, qui ne donne pas de date. Elle correspond au niveau de 2024. Elle a suivi l'inflation en 2025 et 2026 : les montants actuels sont sans doute plus hauts d'environ 5%.`,
  },
  'gap.mpPay': {
    en: `Parliament pay is the 2025 table, the latest one published. We assume members pay CASS and income tax like employees.`,
    nl: `De lonen van het parlement komen uit de tabel van 2025, de laatst gepubliceerde. We gaan ervan uit dat de leden CASS en inkomstenbelasting betalen zoals werknemers.`,
    fr: `La paie du parlement vient du tableau de 2025, le dernier publié. Nous supposons que ses membres paient la CASS et l'impôt comme des salariés.`,
  },
  'gap.notIncl': {
    en: `Some things are left out: other tax cuts, tax on savings, cross-border and seasonal workers, the extra CASS below the minimum wage, and most social benefits. See "What's not included".`,
    nl: `Een paar dingen zijn weggelaten: andere belastingverminderingen, belasting op spaargeld, grens- en seizoenarbeiders, de extra CASS onder het minimumloon en de meeste sociale uitkeringen. Zie "Wat niet is meegerekend".`,
    fr: `Certaines choses sont laissées de côté : les autres réductions d'impôt, l'impôt sur l'épargne, les travailleurs frontaliers et saisonniers, le complément de CASS sous le salaire minimum et la plupart des aides sociales. Voir « Ce qui n'est pas inclus ».`,
  },

  // Family benefit
  'comp.ben': {
    en: `Family benefit`,
    nl: `Gezinsbijslag`,
    fr: `Allocation familiale`,
  },
  benReceived: {
    en: `+ Family benefit, paid to the household`,
    nl: `+ Gezinsbijslag, betaald aan het gezin`,
    fr: `+ Allocation familiale, versée au foyer`,
  },
  benLost: {
    en: `Family benefit your pay costs the household`,
    nl: `Gezinsbijslag die je loon het gezin kost`,
    fr: `Allocation familiale que votre salaire fait perdre au foyer`,
  },
  includePa: {
    en: `Count the family benefit for children`,
    nl: `Gezinsbijslag voor kinderen meetellen`,
    fr: `Compter l'allocation familiale pour enfants`,
  },
  'tip.paToggle': {
    en: `Counts the monthly benefit Andorra pays per child to families under an income limit. Turn it off if you don't get it, for example because you have lived in Andorra for less than 7 years.`,
    nl: `Telt de maandelijkse bijslag per kind die Andorra betaalt aan gezinnen onder een inkomensgrens. Zet dit uit als je die niet krijgt, bijvoorbeeld omdat je minder dan 7 jaar in Andorra woont.`,
    fr: `Compte l'allocation mensuelle par enfant que l'Andorre verse aux familles sous un plafond de revenu. Désactivez si vous ne la touchez pas, par exemple parce que vous vivez en Andorre depuis moins de 7 ans.`,
  },
  'tip.ben': {
    en: (m, lecs) => `${m} a month per child (Prestació familiar per fill a càrrec), if the household's income is under a limit. The limit is ${lecs} (the average minimum wage of 2026), plus 70% of that for a partner and 50% for each child under 14. A single parent gets 20% more. It is all or nothing.`,
    nl: (m, lecs) => `${m} per maand per kind (Prestació familiar per fill a càrrec), als het gezinsinkomen onder een grens ligt. Die grens is ${lecs} (het gemiddelde minimumloon van 2026), plus 70% daarvan voor een partner en 50% voor elk kind jonger dan 14. Een alleenstaande ouder krijgt 20% extra. Het is alles of niets.`,
    fr: (m, lecs) => `${m} par mois et par enfant (Prestació familiar per fill a càrrec), si le revenu du foyer est sous un plafond. Ce plafond est de ${lecs} (le salaire minimum moyen de 2026), plus 70% de ce montant pour un partenaire et 50% par enfant de moins de 14 ans. Un parent isolé a 20% de plus. C'est tout ou rien.`,
  },
  'tip.benM': {
    en: `Calculated for children under 14, at least 7 years of residence and modest savings. You have to apply for it.`,
    nl: `Berekend voor kinderen jonger dan 14, minstens 7 jaar verblijf en weinig spaargeld. Je moet het aanvragen.`,
    fr: `Calculé pour des enfants de moins de 14 ans, au moins 7 ans de résidence et une épargne modeste. Il faut la demander.`,
  },
  'tip.benIncome': {
    en: `Household income that counts, per month`,
    nl: `Gezinsinkomen dat meetelt, per maand`,
    fr: `Revenu du foyer pris en compte, par mois`,
  },
  'tip.benLimit': {
    en: `Limit for this household, per month`,
    nl: `Grens voor dit gezin, per maand`,
    fr: `Plafond pour ce foyer, par mois`,
  },
  'tip.benYear': {
    en: `Family benefit per year`,
    nl: `Gezinsbijslag per jaar`,
    fr: `Allocation familiale par an`,
  },
  'zone.ben': {
    en: `Family benefit lost`,
    nl: `Gezinsbijslag weg`,
    fr: `Allocation perdue`,
  },
  'zoneTitle.ben': {
    en: z => `Why does the household lose money at ${z.from}?`,
    nl: z => `Waarom verliest het gezin geld bij ${z.from}?`,
    fr: z => `Pourquoi le foyer perd-il de l'argent à ${z.from} ?`,
  },
  'zoneBody.ben': {
    en: (z, year, lim, two) => `The family benefit for children is all or nothing. Here ${two ? 'your two incomes together reach' : 'your income reaches'} the limit for your household, ${lim} a month after CASS. One euro more, and the whole ${year} a year is gone.`,
    nl: (z, year, lim, two) => `De gezinsbijslag voor kinderen is alles of niets. Hier ${two ? 'bereiken jullie twee inkomens samen' : 'bereikt je inkomen'} de grens voor jullie gezin, ${lim} per maand na CASS. Eén euro meer, en de hele ${year} per jaar is weg.`,
    fr: (z, year, lim, two) => `L'allocation familiale pour enfants, c'est tout ou rien. Ici, ${two ? 'vos deux revenus réunis atteignent' : 'votre revenu atteint'} le plafond de votre foyer, ${lim} par mois après la CASS. Un euro de plus, et les ${year} par an disparaissent.`,
  },
  'gap.benRule': {
    en: `The family benefit follows Law 6/2014 and a 2024 summary by the French body Cleiss. We didn't find the current detailed rules (decree of 7 October 2020). That income is counted after CASS and before income tax comes from the older 2009 rules. If gross pay counts instead, the benefit stops at a gross pay about 6.5% lower. For freelancers we count turnover minus CASS. The real test looks at the 12 months before you apply, and all income counts, savings and rent too. We use the average of the two 2026 minimum wages, €1,547.`,
    nl: `De gezinsbijslag volgt wet 6/2014 en een samenvatting uit 2024 van de Franse dienst Cleiss. De huidige gedetailleerde regels (decreet van 7 oktober 2020) hebben we niet gevonden. Dat het inkomen na CASS en vóór inkomstenbelasting telt, komt uit de oudere regels van 2009. Telt het brutoloon, dan stopt de bijslag bij een brutoloon dat zo'n 6,5% lager ligt. Voor zelfstandigen tellen we de omzet min CASS. De echte toets kijkt naar de 12 maanden vóór je aanvraag, en alle inkomsten tellen, ook uit spaargeld en huur. We nemen het gemiddelde van de twee minimumlonen van 2026, € 1.547.`,
    fr: `L'allocation familiale suit la loi 6/2014 et un résumé de 2024 du Cleiss (France). Nous n'avons pas trouvé les règles détaillées actuelles (décret du 7 octobre 2020). Que le revenu compte après la CASS et avant impôt vient des anciennes règles de 2009. Si c'est le brut qui compte, l'allocation s'arrête à un brut plus bas d'environ 6,5%. Pour les indépendants, nous comptons le chiffre d'affaires moins la CASS. Le vrai contrôle porte sur les 12 mois avant la demande, et tous les revenus comptent, épargne et loyers compris. Nous prenons la moyenne des deux salaires minimums de 2026, 1 547 €.`,
  },
  'gap.benRent': {
    en: `Rent help isn't counted. The government site says it covers 30% or 35% of the rent, up to an income of 1.2 times the limit used here. Its own statistics show 40% for some, and a new, wider programme was announced in 2026. We couldn't find the highest rent that counts or the exact rules, so we can't say where it stops. Around that point a raise can cost a few hundred euros a month.`,
    nl: `Huursteun telt niet mee. Volgens de regeringssite dekt die 30% of 35% van de huur, tot een inkomen van 1,2 keer de grens die we hier gebruiken. De eigen statistieken tonen voor sommigen 40%, en in 2026 werd een nieuw, ruimer programma aangekondigd. De hoogste huur die meetelt en de precieze regels vonden we niet, dus kunnen we niet zeggen waar de steun stopt. Rond dat punt kan opslag een paar honderd euro per maand kosten.`,
    fr: `L'aide au loyer n'est pas comptée. Selon le site du gouvernement, elle couvre 30% ou 35% du loyer, jusqu'à un revenu de 1,2 fois le plafond utilisé ici. Ses propres statistiques montrent 40% pour certains, et un nouveau programme plus large a été annoncé en 2026. Nous n'avons trouvé ni le loyer maximal pris en compte ni les règles exactes, donc nous ne pouvons pas dire où elle s'arrête. Autour de ce point, une hausse peut coûter quelques centaines d'euros par mois.`,
  },
  'ref.ben': {
    en: { h: `8 · Family benefit`, li: [`<span class="num">10%</span> of the minimum wage per child each month (<span class="num">€154.70</span> on average in 2026). Only under an income limit: the minimum wage, <span class="num">+70%</span> for a partner, <span class="num">+50%</span> per child under 14 (<span class="num">70%</span> from 14), <span class="num">+20%</span> for a single parent. You need 7 years of residence.`] },
    nl: { h: `8 · Gezinsbijslag`, li: [`<span class="num">10%</span> van het minimumloon per kind per maand (gemiddeld <span class="num">€ 154,70</span> in 2026). Alleen onder een inkomensgrens: het minimumloon, <span class="num">+70%</span> voor een partner, <span class="num">+50%</span> per kind jonger dan 14 (<span class="num">70%</span> vanaf 14), <span class="num">+20%</span> voor een alleenstaande ouder. Je moet er 7 jaar wonen.`] },
    fr: { h: `8 · Allocation familiale`, li: [`<span class="num">10%</span> du salaire minimum par enfant et par mois (<span class="num">154,70 €</span> en moyenne en 2026). Seulement sous un plafond de revenu : le salaire minimum, <span class="num">+70%</span> pour un partenaire, <span class="num">+50%</span> par enfant de moins de 14 ans (<span class="num">70%</span> dès 14 ans), <span class="num">+20%</span> pour un parent isolé. Il faut 7 ans de résidence.`] },
  },
  'src.fam': { en: `Govern: family benefit`, nl: `Govern: gezinsbijslag`, fr: `Govern : allocation familiale` },
  'src.famRule': { en: `Cleiss: Andorran benefits (2024)`, nl: `Cleiss: Andorrese uitkeringen (2024)`, fr: `Cleiss : prestations andorranes (2024)` },
  'src.famIncome': { en: `Family benefit rules of 2009`, nl: `Regels gezinsbijslag van 2009`, fr: `Règles de l'allocation de 2009` },
  'tip.benWithout': { en: `What the household would get if you earned nothing`, nl: `Wat het gezin zou krijgen als jij niets verdiende`, fr: `Ce que le foyer toucherait si vous ne gagniez rien` },

  // Notes of the social benefits
  'social.minIncome': {
    en: `There is no fixed minimum income. Social services decide case by case on temporary help, for people below a threshold equal to the minimum wage (€1,641.47 for one person). Rent aid is a separate scheme.`,
    nl: `Er is geen vast minimuminkomen. De sociale diensten beslissen per geval over tijdelijke hulp, voor wie onder een drempel zit die gelijk is aan het minimumloon (€ 1.641,47 voor één persoon). Huursteun is een aparte regeling.`,
    fr: `Il n'y a pas de revenu minimum fixe. Les services sociaux décident au cas par cas d'une aide temporaire, pour les personnes sous un seuil égal au salaire minimum (1 641,47 € pour une personne). L'aide au loyer est un dispositif à part.`,
  },
  'social.unemployment': {
    en: `Not an insurance: a social benefit equal to the minimum wage, only if the household's income is below a threshold. In 2025 just 31 requests were accepted. It can last 3 months longer for people over 50 or with dependants. The 72% is only true at the median wage.`,
    nl: `Geen verzekering, maar een sociale uitkering gelijk aan het minimumloon, alleen als het gezinsinkomen onder een drempel ligt. In 2025 werden maar 31 aanvragen goedgekeurd. Voor 50-plussers of wie personen ten laste heeft, kan het 3 maanden langer duren. De 72% klopt alleen bij het mediaanloon.`,
    fr: `Ce n'est pas une assurance mais une aide sociale égale au salaire minimum, seulement si le revenu du foyer est sous un seuil. En 2025, 31 demandes seulement ont été acceptées. Elle peut durer 3 mois de plus après 50 ans ou avec des personnes à charge. Les 72 % ne valent qu'au salaire médian.`,
  },
  'social.child': {
    en: `10% of the minimum wage per child, only if the household earns less than a threshold: €3,611 a month for a couple with one young child, €4,432 with two. Needs 7 years of residence. Runs to 25 for students.`,
    nl: `10% van het minimumloon per kind, alleen als het gezin minder verdient dan een drempel: € 3.611 per maand voor een koppel met één jong kind, € 4.432 met twee. Je moet er 7 jaar wonen. Loopt tot 25 voor studenten.`,
    fr: `10 % du salaire minimum par enfant, seulement si le foyer gagne moins qu'un seuil : 3 611 € par mois pour un couple avec un jeune enfant, 4 432 € avec deux. Il faut 7 ans de résidence. Jusqu'à 25 ans pour les étudiants.`,
  },
  'social.leave': {
    en: `The father's leave is 10 weeks for children born in 2027, up from 6 in 2026. It grows every year until it equals the mother's 20 weeks in 2030.`,
    nl: `Het verlof van de vader is 10 weken voor kinderen geboren in 2027, tegen 6 in 2026. Het groeit elk jaar tot het in 2030 gelijk is aan de 20 weken van de moeder.`,
    fr: `Le congé du père est de 10 semaines pour les enfants nés en 2027, contre 6 en 2026. Il augmente chaque année pour égaler en 2030 les 20 semaines de la mère.`,
  },
  'social.sick': {
    en: `Social security pays 53% from the fourth day and 66% from day 31. It pays for 12 months, which can be extended up to 3 years.`,
    nl: `De sociale zekerheid betaalt 53% vanaf de vierde dag en 66% vanaf dag 31. Ze betaalt 12 maanden, te verlengen tot 3 jaar.`,
    fr: `La sécurité sociale verse 53 % dès le quatrième jour et 66 % à partir du 31e jour. Elle paie 12 mois, prolongeables jusqu'à 3 ans.`,
  },
  'social.pension': {
    en: `The floor is the solidarity pension: it tops up your income to the minimum wage, so only someone with no other income gets it in full. It takes 10 years of residence and depends on your means and those of close family. An ordinary pension takes 15 years of contributions.`,
    nl: `De bodem is het solidariteitspensioen: het vult je inkomen aan tot het minimumloon, dus alleen wie geen ander inkomen heeft, krijgt het volledig. Je moet er 10 jaar wonen en het hangt af van je middelen en die van naaste familie. Een gewoon pensioen vraagt 15 jaar bijdragen.`,
    fr: `Le plancher est la pension de solidarité : elle complète le revenu jusqu'au salaire minimum, donc seule une personne sans autre revenu la touche en entier. Il faut 10 ans de résidence et elle dépend de vos moyens et de ceux de la famille proche. Une pension ordinaire demande 15 ans de cotisations.`,
  },
  'social.health': {
    en: `Workers and their families are covered by the CASS, which pays back 75% of outpatient care and 90% of hospital costs; the patient or a private top-up pays the rest.`,
    nl: `Werkenden en hun gezin zijn verzekerd bij de CASS, die 75% van zorg buiten het ziekenhuis en 90% van ziekenhuiskosten terugbetaalt; de patiënt of een aanvullende verzekering betaalt de rest.`,
    fr: `Les travailleurs et leur famille sont couverts par la CASS, qui rembourse 75 % des soins ambulatoires et 90 % des frais d'hôpital ; le patient ou une complémentaire paie le reste.`,
  },
};
