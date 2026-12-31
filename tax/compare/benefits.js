// The social benefits section of the compare page. Figures come from `social` in each country's salary.js.
// `rows`: [{ cc, name, flag, L, wage }], L being the loaded country and wage the monthly gross median (or average) wage in the country's own money.
window.TaxBenefits = ({ t, lang, num, eur, money }) => {
  const TOPICS = ['minIncome', 'unemployment', 'child', 'leave', 'sick', 'pension', 'health'];
  const KINDS = { minIncome: ['single', 'couple', 'couple2'], child: ['one', 'two'], leave: ['weeks', 'fullWeeks'] };
  const MONEY = ['minIncome', 'unemployment', 'child', 'pension'];
  const r1 = v => Number.isInteger(v) || Math.abs(v - Math.round(v)) < .05 ? num(Math.round(v)) : num(v, 1);
  const pc = v => (v == null ? '' : r1(v) + '%');

  return {
    props: ['rows', 'hl'], emits: ['hl'],
    setup(props) {
      const { ref, computed, watch } = Vue, q = new URLSearchParams(location.search);
      const topic = ref(TOPICS.includes(q.get('ben')) ? q.get('ben') : 'minIncome');
      const kind = ref((KINDS[topic.value] || []).includes(q.get('benfor')) ? q.get('benfor') : (KINDS[topic.value] || [''])[0]);
      const unit = ref(q.get('benunit') === 'pct' ? 'pct' : 'amt'), open = ref('');
      const setTopic = k => { topic.value = k; kind.value = (KINDS[k] || [''])[0]; open.value = ''; };
      const isMoney = computed(() => MONEY.includes(topic.value));

      // Always per month: many benefits stop before a year is over.
      const show = (v, cur) => v == null ? '' : eur(TaxI18n.fx(v, cur, 'EUR'));
      const age = a => t('ben.years', Math.floor(a), Math.round((a - Math.floor(a)) * 12));
      const long = m => m == null ? t('ben.noLimit') : t('ben.months', r1(m));

      // One line per country: the bar, its number, and the two or three facts that change what the number means.
      function lineOf(row) {
        const d = row.L.C.social, cur = row.L.cur, b = d && d[topic.value], T = topic.value, k = kind.value;
        if (!b) return null;
        const o = { ...row, d, cur, b, v: null, parts: [], text: '', facts: [], unsure: false };
        const doubt = (...f) => { if (f.some(x => (d.unsure || []).includes(`${T}.${x}`))) o.unsure = true; };
        const val = (v, color = 'main') => { o.v = v; o.parts = [{ v, color }]; };
        const cash = v => { const pct = row.wage > 0 ? v / row.wage * 100 : null; val(v == null ? null : unit.value === 'pct' ? pct : TaxI18n.fx(v, cur, 'EUR')); o.text = v == null ? t('ben.unknown') : v === 0 ? t('ben.none') : unit.value === 'pct' ? pc(pct) : show(v, cur); };
        if (T === 'minIncome') {
          cash(b[k]); doubt(k);
          if (b[k] && k === 'single' && b.housingSingle) {
            const h = unit.value === 'pct' ? b.housingSingle / row.wage * 100 : TaxI18n.fx(b.housingSingle, cur, 'EUR');
            o.parts.push({ v: h, color: 'soft' }); doubt('housingSingle');
            o.facts.push(t('ben.rentPlus', unit.value === 'pct' ? pc(b.housingSingle / row.wage * 100) : show(b.housingSingle, cur)));
          } else if (b[k]) o.facts.push(t({ included: 'ben.rentIn', separate: 'ben.rentSep', none: 'ben.rentNone' }[b.housing]));
        } else if (T === 'unemployment') {
          cash(b.atMedian); doubt('atMedian', 'months');
          if (b.atMedian === 0) o.facts.push(t(d.minIncome.single > 0 ? 'ben.onlyTested' : 'ben.noInsurance'));
          if (b.atMedian) o.facts.push(t('ben.upTo', long(b.months)), b.base === 'flat' ? t('ben.f.flat') : `${pc(b.rate)} ${t(b.base === 'net' ? 'ben.f.net' : 'ben.f.gross')}`);
        } else if (T === 'child') {
          cash(b[k]); doubt(k);
          if (b.one || b.two) o.facts.push(t(b.tested ? 'ben.tested' : 'ben.all'), ...(b.until ? [t('ben.until', r1(b.until))] : []));
        } else if (T === 'leave') {
          const w = (weeks, pay) => (weeks || 0) * (k === 'fullWeeks' ? (pay || 0) / 100 : 1);
          o.parts = [{ v: w(b.motherWeeks, b.motherPay), color: 'mother' }, { v: w(b.fatherWeeks, b.fatherPay), color: 'father' }, { v: w(b.sharedWeeks, b.sharedPay), color: 'shared' }];
          o.v = o.parts.reduce((a, p) => a + p.v, 0); o.text = o.v ? t('ben.w', r1(o.v)) : t('ben.none');
          doubt('motherWeeks', 'fatherWeeks', 'sharedWeeks', ...(k === 'fullWeeks' ? ['motherPay', 'fatherPay', 'sharedPay'] : []));
          if (b.fatherReserved) o.facts.push(t('ben.fatherOnly', r1(b.fatherReserved)));
        } else if (T === 'sick') {
          val(b.pay); o.text = b.pay == null ? t('ben.unknown') : b.pay === 0 ? t('ben.none') : pc(b.pay); doubt('pay');
          if (b.pay) o.facts.push(b.waitDays ? t('ben.wait', r1(b.waitDays)) : t('ben.noWait'), b.maxWeeks == null ? t('ben.noLimit') : t('ben.upTo', t('ben.w', r1(b.maxWeeks))));
        } else if (T === 'pension') {
          cash(b.floor); doubt('floor');
          o.facts.push(b.ageMen === b.ageWomen ? t('ben.age', age(b.ageMen)) : t('ben.age2', age(b.ageMen), age(b.ageWomen)));
        } else { o.text = t('ben.kind.' + b.kind); o.v = 0; }
        return o;
      }
      const lines = computed(() => {
        const list = props.rows.map(lineOf).filter(Boolean);
        return topic.value === 'health' ? list.sort((a, b) => a.name.localeCompare(b.name, lang.value)) : list.sort((a, b) => (b.v ?? -1) - (a.v ?? -1));
      });
      const top = computed(() => Math.max(1e-9, ...lines.value.map(l => l.parts.reduce((a, p) => a + (p.v || 0), 0))));
      const anyUnsure = computed(() => lines.value.some(l => l.unsure));

      // The opened country: every figure we have on this topic.
      function details(l) {
        const { b, d, cur } = l, T = topic.value, out = [], un = f => (d.unsure || []).includes(`${T}.${f}`) ? '≈ ' : '';
        const add = (label, v, f = '') => { if (v !== '' && v != null) out.push([label, un(f) + v]); };
        if (b.name) add(t('ben.f.name'), b.name);
        if (T === 'minIncome') { for (const k of KINDS.minIncome) add(t('ben.' + k), show(b[k], cur), k); add(t('ben.f.rent'), show(b.housingSingle, cur), 'housingSingle'); }
        if (T === 'unemployment' && b.atMedian) {
          add(t('ben.f.rate'), b.base === 'flat' ? t('ben.f.flat') : `${pc(b.rate)} ${t(b.base === 'net' ? 'ben.f.net' : 'ben.f.gross')}`, 'rate');
          if (b.rateLater != null && b.laterFrom != null) add(t('ben.f.later', r1(b.laterFrom)), pc(b.rateLater), 'rateLater');
          add(t('ben.f.atMedian'), show(b.atMedian, cur), 'atMedian'); add(t('ben.f.min'), show(b.min, cur), 'min'); add(t('ben.f.max'), show(b.max, cur), 'max');
          add(t('ben.f.months'), long(b.months), 'months');
          if (b.needMonths) add(t('ben.f.need'), b.needWithin ? t('ben.f.needIn', r1(b.needMonths), r1(b.needWithin)) : t('ben.months', r1(b.needMonths)), 'needMonths');
        }
        if (T === 'child') { add(t('ben.one'), show(b.one, cur), 'one'); add(t('ben.two'), show(b.two, cur), 'two'); }
        if (T === 'leave') for (const [k, w, p] of [['mother', b.motherWeeks, b.motherPay], ['father', b.fatherWeeks, b.fatherPay], ['shared', b.sharedWeeks, b.sharedPay]]) if (w) add(t('ben.' + k), `${t('ben.w', r1(w))}, ${pc(p)}`, k + 'Weeks');
        if (T === 'sick' && b.pay) { add(t('ben.f.first'), pc(b.pay), 'pay'); add(t('ben.f.employer'), b.employerWeeks ? t('ben.w', r1(b.employerWeeks)) : '', 'employerWeeks'); add(t('ben.f.months'), b.maxWeeks == null ? t('ben.noLimit') : t('ben.w', r1(b.maxWeeks)), 'maxWeeks'); }
        if (T === 'pension') { add(t('ben.f.floor'), show(b.floor, cur), 'floor'); add(t('ben.f.minFull'), show(b.minFull, cur), 'minFull'); add(t('ben.f.men'), age(b.ageMen), 'ageMen'); add(t('ben.f.women'), age(b.ageWomen), 'ageWomen'); }
        const key = 'social.' + T, note = l.L.t(key), from = /^\d{4}(-\d{2})?/.exec(b.from || '');
        return { rows: out, note: note === key ? '' : note, since: from ? t('ben.since', from[0].length > 4 ? new Intl.DateTimeFormat(lang.value, { month: 'long', year: 'numeric' }).format(new Date(from[0] + '-15')) : from[0]) : '', src: (b.src || []).map(u => ({ u, host: u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] })) };
      }
      watch([topic, kind, unit], () => {
        const p = new URLSearchParams(location.search), set = (k, v, d) => v && v !== d ? p.set(k, v) : p.delete(k);
        set('ben', topic.value, 'minIncome'); set('benfor', kind.value, (KINDS[topic.value] || [''])[0]); set('benunit', isMoney.value ? unit.value : '', 'amt');
        try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash); } catch (e) {}
      });
      return { t, TOPICS, KINDS, topic, kind, unit, open, setTopic, isMoney, lines, top, anyUnsure, details };
    },
    template: `<section class="panel benefits" id="benefits" v-if="rows.length">
      <h2>{{ t('ben.title') }}</h2>
      <p class="lead2">{{ t('ben.lead') }}</p>
      <div class="seg ben-topics" role="group"><button v-for="k in TOPICS" :key="k" type="button" :class="{on: topic === k}" :aria-pressed="topic === k" @click="setTopic(k)">{{ t('ben.' + k) }}</button></div>
      <p class="ben-what">{{ t('benTip.' + topic) }}</p>
      <div class="row" style="gap:8px 14px" v-if="KINDS[topic] || isMoney">
        <div class="seg" v-if="KINDS[topic]"><button v-for="k in KINDS[topic]" :key="k" type="button" :class="{on: kind === k}" :aria-pressed="kind === k" @click="kind = k">{{ t('ben.' + k) }}</button></div>
        <div class="seg" v-if="isMoney"><button v-for="k in ['amt', 'pct']" :key="k" type="button" :class="{on: unit === k}" :aria-pressed="unit === k" @click="unit = k">{{ k === 'amt' ? t('ben.amt') + ' / ' + t('unit.month') : t('ben.pct') }}</button></div>
      </div>
      <div class="legend" v-if="topic === 'leave'"><span><i class="b-mother"></i>{{ t('ben.mother') }}</span><span><i class="b-father"></i>{{ t('ben.father') }}</span><span><i class="b-shared"></i>{{ t('ben.shared') }}</span></div>
      <div class="legend" v-if="topic === 'minIncome' && kind === 'single'"><span><i class="b-main"></i>{{ t('ben.minIncome') }}</span><span><i class="b-soft"></i>{{ t('ben.rent') }}</span></div>
      <ul class="ben-list">
        <li v-for="l in lines" :key="l.cc" :class="{hl: hl === l.cc, open: open === l.cc}" @mouseenter="$emit('hl', l.cc)" @mouseleave="$emit('hl', null)">
          <button type="button" class="ben-row" :class="{words: topic === 'health'}" :aria-expanded="open === l.cc" @click="open = open === l.cc ? '' : l.cc">
            <span class="n">{{ l.flag }} {{ l.name }}</span>
            <span class="track" v-if="topic !== 'health'"><i v-for="(p, i) in l.parts" :key="i" v-show="p.v > 0" :class="'b-' + p.color" :style="{width: p.v / top * 100 + '%'}"></i></span>
            <b>{{ l.unsure ? '≈ ' : '' }}{{ l.text }}</b>
            <span class="f">{{ l.facts.join(' · ') }}</span>
            <span class="ch" aria-hidden="true">{{ open === l.cc ? '▴' : '▾' }}</span>
          </button>
          <div class="ben-more" v-if="open === l.cc"><template v-for="x in [details(l)]" :key="topic">
            <table v-if="x.rows.length"><tbody><tr v-for="r in x.rows" :key="r[0]"><td>{{ r[0] }}</td><td>{{ r[1] }}</td></tr></tbody></table>
            <div><p v-if="x.note">{{ x.note }}</p><p class="hint">{{ x.since }} <template v-if="x.src.length">{{ t('ben.sources') }}: <template v-for="(s, i) in x.src" :key="s.u"><a :href="s.u" target="_blank" rel="noopener">{{ s.host }}</a>{{ i < x.src.length - 1 ? ', ' : '' }}</template></template></p></div>
          </template></div>
        </li>
      </ul>
      <p class="hint" v-if="anyUnsure">{{ t('ben.unsure') }}</p>
      <p class="hint" v-if="topic !== 'health'">{{ t('ben.foot') }}</p>
    </section>`,
  };
};
