# Uso: python scripts/arancel.py   (vuelve a generar src/data/arancel.json desde el Excel)
import json, openpyxl
FIX = {'Blanqueaiento LED': 'Blanqueamiento LED', 'Prevencion': 'Prevención',
       'Rehabilitacion': 'Rehabilitación', 'Estetica Facial': 'Estética Facial'}
TILDES = {'Ferulizacion': 'Ferulización', 'Gingivectomia': 'Gingivectomía', 'protesis': 'prótesis',
          'acrilico': 'acrílico', 'Botulinica': 'Botulínica', 'Acido': 'Ácido', 'Liposuccion': 'Liposucción',
          'Fluor': 'Flúor', 'Bichectomia': 'Bichectomía', 'Odontopediatria': 'Odontopediatría'}
def tildes(s):
    for mal, bien in TILDES.items():
        s = s.replace(mal, bien)
    return s
items, cat = [], ''
for row in openpyxl.load_workbook('Arancel Convenio.xlsx', data_only=True).active.iter_rows(values_only=True):
    vals = [v for v in row if v is not None]
    if not vals: continue
    name = str(vals[0]).strip()
    if len(vals) > 1 and isinstance(vals[1], (int, float)):
        items.append({'categoria': tildes(cat), 'nombre': tildes(FIX.get(name, name)), 'precio': int(vals[1])})
    elif len(vals) == 1 and not name.startswith('ARANCEL'):
        cat = name.split(' (')[0]
        cat = FIX.get(cat, cat)
assert len(items) > 50 and all(i['categoria'] and i['precio'] > 0 for i in items)
json.dump(items, open('src/data/arancel.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(items), 'prestaciones,', len({i['categoria'] for i in items}), 'categorías')
