import csv
import io
import json
import pathlib

source_dir = pathlib.Path(__file__).resolve().parent
data = json.loads((source_dir / 'content.json').read_text(encoding='utf-8'))
templates = data.pop('downloads')
files = {}
for key, template in templates.items():
    if template['type'] == 'csv':
        output = io.StringIO()
        rows = template['rows']
        if any(len(row) != len(rows[0]) for row in rows):
            raise ValueError(f'CSV column count mismatch: {key}')
        csv.writer(output).writerows(rows)
        body = output.getvalue()
    else:
        body = template['body']
    files[key] = [template['label'], template['type'], body]
for step in data['steps']:
    primary = step[4]
    for key in [primary, *data['methodDownloads'].get(primary, [])]:
        if key not in files:
            raise ValueError(f'Method step refers to an unknown download: {key}')

source_columns, source_values = templates['docsources']['rows']
source_record = dict(zip(source_columns, source_values))
source_preview = data['artifactPreviews']['docsources']
source_preview[1] = [[label, source_record[key]] for label, key in source_preview[1]]
data['sourceExample']['url'] = source_record['url']

# Resolve only declared preview references. Never supply substitute copy or patterns.
demo=data['quantityDemo']
bindings=data.pop('previewBindings')
rules=bindings['rules']
def resolve(group,key):
 value=bindings[group].get(key)
 if not value:
  raise ValueError(f'Unknown preview reference: {group}/{key}')
 return value
if len(set(demo['states']))!=len(demo['states']) or len(demo['states'])<rules['minimumStates']:
 raise ValueError('Duplicate or missing preview states')
if len(demo['views'])<rules['minimumViews']:
 raise ValueError('Missing preview views')
demo['states']=[[resolve('states',key),key] for key in demo['states']]
for view in demo['views']:
 if not all(view.get(key) is not None for key in rules['requiredViewFields']):
  raise ValueError('Incomplete preview view')
 view['story']=resolve('stories',view['story'])
 pattern=demo['patterns'].get(view['pattern'])
 if not pattern or not all(key in pattern for key in rules['requiredPatternFields']):
  raise ValueError('Unknown or incomplete preview pattern')
for row in data['architecture']['configuration']['items']:
 row[0]=resolve('icons',row[0])
data['files']=files
data['sets']=[
 ('Direction',['personas','kpis','decisions']),
 ('Design',['stages','capabilities','journeys','steps','requirements','stories','acceptance']),
 ('Build',['docsources','screens','components','states','entities','data','copy','dashboards','enablers','mapping','tokens','integration','build']),
 ('Governance',['tracker','project','raid','job','rules','review','handover','receipt','checks','report','lessons'])]
listed=[key for _,group in data['sets'] for key in group]
if sorted(listed)!=sorted(files):
 raise ValueError('Each download must be listed once')
registers=[name for group in data['gate']['registers']['groups'] for name in group['items']]
source=source_dir.parents[1]/'DeliveryGuide/data/source'
if source.is_dir() and sorted(registers)!=sorted(p.name for p in source.glob('*.csv')):
 raise ValueError('Review register map against guide CSV files')
html = (
    (source_dir / "page.html").read_text(encoding="utf-8")
    .replace("ARTHERE", (source_dir / "diagram.svg").read_text(encoding="utf-8"))
    .replace("DATAHERE", json.dumps(data, ensure_ascii=False, indent=2).replace("<", "\\u003c"))
)
(source_dir.parent / "index.html").write_text(html, encoding="utf-8")
