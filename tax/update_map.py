#!/usr/bin/env python3
"""Rebuilds compare/map/geo.js, the shapes of the map page: python3 tax/update_map.py [folder with the downloads]

Natural Earth 1:10m (public domain), cut to the countries and the regions whose tax rules we model.
Needs node (npx mapshaper). Countries and regions go through one topology, so their borders match.
"""
import json
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson'
OUT = Path(__file__).resolve().parent / 'compare' / 'map' / 'geo.js'
A0, A1 = 'ne_10m_admin_0_countries', 'ne_10m_admin_1_states_provinces'

# Region code used by the country module: (names en, nl, fr), and which Natural Earth provinces it covers.
NAMED = {
    'be': {'vl': ('Flanders', 'Vlaanderen', 'Flandre'), 'wal': ('Wallonia', 'Wallonië', 'Wallonie'), 'bru': ('Brussels', 'Brussel', 'Bruxelles')},
    'es': {
        'and': ('Andalusia', 'Andalusië', 'Andalousie'), 'ara': ('Aragon', 'Aragon', 'Aragon'), 'ast': ('Asturias', 'Asturië', 'Asturies'),
        'bal': ('Balearic Islands', 'Balearen', 'Baléares'), 'can': ('Canary Islands', 'Canarische Eilanden', 'Canaries'),
        'cnt': ('Cantabria', 'Cantabrië', 'Cantabrie'), 'cyl': ('Castile and León', 'Castilië en León', 'Castille-et-León'),
        'clm': ('Castilla-La Mancha', 'Castilië-La Mancha', 'Castille-La Manche'), 'cat': ('Catalonia', 'Catalonië', 'Catalogne'),
        'ext': ('Extremadura', 'Extremadura', 'Estrémadure'), 'gal': ('Galicia', 'Galicië', 'Galice'), 'mad': ('Madrid', 'Madrid', 'Madrid'),
        'mur': ('Murcia', 'Murcia', 'Murcie'), 'rio': ('La Rioja', 'La Rioja', 'La Rioja'), 'val': ('Valencia', 'Valencia', 'Valence'),
        'pv': ('Basque Country', 'Baskenland', 'Pays basque'), 'nav': ('Navarre', 'Navarra', 'Navarre'), 'cm': ('Ceuta and Melilla', 'Ceuta en Melilla', 'Ceuta et Melilla'),
    },
    'gb': {'ruk': ('England, Wales and Northern Ireland', 'Engeland, Wales en Noord-Ierland', 'Angleterre, Galles et Irlande du Nord'), 'scot': ('Scotland', 'Schotland', 'Écosse')},
    'pt': {'cont': ('Mainland', 'Vasteland', 'Continent'), 'mad': ('Madeira', 'Madeira', 'Madère'), 'acor': ('Azores', 'Azoren', 'Açores')},
    'it': {
        'pie': ('Piedmont', 'Piëmont', 'Piémont'), 'vda': ('Aosta Valley', 'Valle d’Aosta', 'Vallée d’Aoste'), 'lom': ('Lombardy', 'Lombardije', 'Lombardie'),
        'bz': ('South Tyrol', 'Zuid-Tirol', 'Haut-Adige'), 'tn': ('Trentino', 'Trentino', 'Trentin'), 'ven': ('Veneto', 'Veneto', 'Vénétie'),
        'fvg': ('Friuli-Venezia Giulia', 'Friuli-Venezia Giulia', 'Frioul-Vénétie Julienne'), 'lig': ('Liguria', 'Ligurië', 'Ligurie'),
        'emr': ('Emilia-Romagna', 'Emilia-Romagna', 'Émilie-Romagne'), 'tos': ('Tuscany', 'Toscane', 'Toscane'), 'umb': ('Umbria', 'Umbrië', 'Ombrie'),
        'mar': ('Marche', 'Marche', 'Marches'), 'laz': ('Lazio', 'Lazio', 'Latium'), 'abr': ('Abruzzo', 'Abruzzen', 'Abruzzes'), 'mol': ('Molise', 'Molise', 'Molise'),
        'cam': ('Campania', 'Campanië', 'Campanie'), 'pug': ('Apulia', 'Apulië', 'Pouilles'), 'bas': ('Basilicata', 'Basilicata', 'Basilicate'),
        'cal': ('Calabria', 'Calabrië', 'Calabre'), 'sic': ('Sicily', 'Sicilië', 'Sicile'), 'sar': ('Sardinia', 'Sardinië', 'Sardaigne'),
    },
}
ES = {'ES.AN': 'and', 'ES.AR': 'ara', 'ES.AS': 'ast', 'ES.PM': 'bal', 'ES.CN': 'can', 'ES.CB': 'cnt', 'ES.CL': 'cyl', 'ES.CM': 'clm', 'ES.CT': 'cat',
      'ES.EX': 'ext', 'ES.GA': 'gal', 'ES.MD': 'mad', 'ES.MU': 'mur', 'ES.LO': 'rio', 'ES.VC': 'val', 'ES.PV': 'pv', 'ES.NA': 'nav'}
IT = {'Piemonte': 'pie', "Valle d'Aosta": 'vda', 'Lombardia': 'lom', 'Veneto': 'ven', 'Friuli-Venezia Giulia': 'fvg', 'Liguria': 'lig', 'Emilia-Romagna': 'emr',
      'Toscana': 'tos', 'Umbria': 'umb', 'Marche': 'mar', 'Lazio': 'laz', 'Abruzzo': 'abr', 'Molise': 'mol', 'Campania': 'cam', 'Apulia': 'pug', 'Basilicata': 'bas',
      'Calabria': 'cal', 'Sicily': 'sic', 'Sardegna': 'sar'}
AT = {'AT-1': 'b', 'AT-2': 'k', 'AT-3': 'noe', 'AT-4': 'ooe', 'AT-5': 's', 'AT-6': 'st', 'AT-7': 't', 'AT-8': 'v', 'AT-9': 'w'}
AU = {'AU-NSW': 'nsw', 'AU-VIC': 'vic', 'AU-QLD': 'qld', 'AU-WA': 'wa', 'AU-SA': 'sa', 'AU-TAS': 'tas', 'AU-ACT': 'act', 'AU-NT': 'nt', 'AU-X02~': 'nsw'}
# Small places get finer outlines: their own maps zoom in a lot.
SMALL = ['be', 'ch', 'at', 'lu', 'li', 'ad', 'mc', 'mt', 'sg', 'hk']
CODE = {
    'be': lambda p: {'Flemish': 'vl', 'Walloon': 'wal', 'Capital Region': 'bru'}[p['region']],
    'es': lambda p: 'cm' if p['iso_3166_2'] in ('ES-CE', 'ES-ML') else ES.get(p['region_cod']),
    'gb': lambda p: 'scot' if p['gu_a3'] == 'SCT' else 'ruk',
    'pt': lambda p: {'Madeira': 'mad', 'Azores': 'acor'}.get(p['name'], 'cont'),
    'it': lambda p: {'IT-BZ': 'bz', 'IT-TN': 'tn'}.get(p['iso_3166_2']) or IT.get(p['region']),
    'at': lambda p: AT.get(p['iso_3166_2']),
    'au': lambda p: AU.get(p['iso_3166_2']),
    **{cc: (lambda p: p['iso_3166_2'].split('-')[1]) for cc in ('ch', 'us', 'ca', 'br')},
}


def main(folder):
    for name in (A0, A1):
        f = folder / f'{name}.geojson'
        if not f.exists():
            urllib.request.urlretrieve(f'{BASE}/{f.name}', f)
    names = {}
    pieces = []
    provinces = json.loads((folder / f'{A1}.geojson').read_text())['features']
    for f in provinces:
        p = f['properties']
        cc = p['iso_a2'].lower()
        # Natural Earth gives Crimea to Russia by default; the UN and nearly every country recognise it as Ukrainian.
        if p['iso_3166_2'] in ('UA-43', 'UA-40') or p['name'] in ('Crimea', 'Sevastopol'):
            pieces.append({'type': 'Feature', 'properties': {'cc': 'crimea', 'id': ''}, 'geometry': f['geometry']})
            continue
        if cc not in CODE:
            continue
        code = CODE[cc](p)
        if not code:
            print('no region for', cc, p['iso_3166_2'], p['name'], p['region'])
            continue
        rid = f'{cc}-{code}'
        # Two regions are called Washington.
        p['name_en'] = 'Washington, D.C.' if rid == 'us-DC' else p['name_en']
        names[rid] = NAMED[cc][code] if cc in NAMED else (p['name_en'] or p['name'], p['name_nl'] or p['name'], p['name_fr'] or p['name'])
        pieces.append({'type': 'Feature', 'properties': {'cc': cc, 'id': rid}, 'geometry': f['geometry']})
    whole = set(CODE)
    for f in json.loads((folder / f'{A0}.geojson').read_text())['features']:
        p = f['properties']
        cc = p['ISO_A2_EH'].lower()
        if p['ADM0_A3'] == 'ATA':
            continue
        # Dependencies that share a code with their country (Ashmore Reef, Akrotiri...) stay apart, unnamed.
        cc = p['ADM0_A3'].lower() if cc == '-99' or (cc == 'au' and p['ADM0_A3'] != 'AUS') else cc
        names[cc] = (p['NAME_EN'], p['NAME_NL'], p['NAME_FR'])
        if cc in whole:
            continue
        pieces.append({'type': 'Feature', 'properties': {'cc': cc, 'id': ''}, 'geometry': f['geometry']})
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        rest = [f for f in pieces if f['properties']['cc'] != 'crimea']
        crimea = [f for f in pieces if f['properties']['cc'] == 'crimea']
        assert crimea, 'Crimea not found'
        for f in crimea:
            f['properties']['cc'] = 'ua'
        (tmp / 'land.json').write_text(json.dumps({'type': 'FeatureCollection', 'features': rest}))
        (tmp / 'crimea.json').write_text(json.dumps({'type': 'FeatureCollection', 'features': crimea}))
        subprocess.run(['npx', '-y', 'mapshaper@0.6.102', '-i', 'land.json', 'crimea.json', 'combine-files', 'snap',
                        '-target', 'land', '-erase', 'crimea', '-merge-layers', 'target=land,crimea', 'name=land', 'force',
                        '-dissolve2', 'cc,id', '-simplify', 'visvalingam', 'weighted', 'variable', 'interval=SMALL.indexOf(cc) >= 0 ? 600 : 2500'.replace('SMALL', json.dumps(SMALL)), 'keep-shapes',
                        '-filter-islands', 'min-area=12km2', '-clean', 'gap-fill-area=8km2',
                        '-dissolve', 'cc', '+', 'name=countries', '-filter', 'id != ""', 'target=land', '-rename-layers', 'regions', 'target=land',
                        '-o', 'out.json', 'format=topojson', 'target=*', 'quantization=100000'], cwd=tmp, check=True)
        topo = json.loads((tmp / 'out.json').read_text())
    for layer in topo['objects'].values():
        for g in layer['geometries']:
            p = g.pop('properties')
            g['id'] = p.get('id') or p['cc']
    used = {g['id'] for layer in topo['objects'].values() for g in layer['geometries']}
    topo['names'] = {k: v for k, v in sorted(names.items()) if k in used}
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text('// Built by update_map.py from Natural Earth (public domain).\nwindow.TAX_GEO = ' + json.dumps(topo, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(topo['arcs']), 'arcs,', len(used), 'shapes,', OUT.stat().st_size // 1000, 'kB')


if len(sys.argv) > 1:
    main(Path(sys.argv[1]))
else:
    with tempfile.TemporaryDirectory() as d:
        main(Path(d))
