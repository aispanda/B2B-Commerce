import json,csv,io,pathlib
source_dir = pathlib.Path(__file__).resolve().parent
files={}
def add(key,label,ext,body):
 files[key]=[label,ext,body.strip()+'\n']
def table(key,label,header,row=None):
 s=io.StringIO()
 w=csv.writer(s)
 w.writerow(header.split())
 if row:w.writerow(row.split('|'))
 add(key,label,'csv',s.getvalue())
table('docsources','Sources','id source versionOrState lastChecked supports limits','S01|Fictional catalogue|Current edition|2026-12-31|Quantity rules can set minimum, maximum and increment.|Documentation only; configured behaviour still needs verification.')
table('stages','Stages','id stage exit','P01|Select supplies|Valid quantity chosen')
table('journeys','Journeys','id stage actor goal','J01|P01|Buyer|Choose a valid quantity')
table('steps','Journey steps','journey sequence action next','J01|1|Open product|Enter quantity')
table('capabilities','Capabilities','id journey outcome','C01|J01|Choose a valid quantity')
table('requirements','Requirements','id capability source rule','R01|C01|S01|2 to 10 in steps of 2')
table('stories','User stories','id requirement actor goal reason','U01|R01|Buyer|Select a valid quantity|Order can be filled')
table('acceptance','Acceptance criteria','id story given when then status','A01|U01|Rule R01 active|Enter 7 then 10|Guidance appears then clears|NOT RUN')
table('kpis','KPIs','id story numerator denominator period','K01|U01|Corrected entries|Invalid attempts|Weekly')
table('screens','Screens','id journey criterion section field states','V01|J01|A01|Purchase|Quantity|Ready and invalid')
table('components','Components','id screen name criterion','W01|V01|Quantity control|A01')
table('states','Screen states','screen state trigger message recovery','V01|Invalid|Enter 7|Order 2 to 10 in steps of 2|Enter 10')
table('data','Data points','id component field type source','D01|W01|Quantity increment|Integer|S01')
table('integration','Integrations','name field source fallback','Catalogue|D01|S01|Pause and request rule')
table('decisions','Decisions','id question role status evidence','Q01|Missing quantity rule|Approver|Open|')
table('raid','Blank RAID register','id type_risk_assumption_issue_dependency description role impact likelihood status next_action due_date linked_task evidence closed_on')
table('tracker','Blank task checklist','id task role status depends_on parallel_group job_sheet proof next_action')
add('project','Blank project tracker','yaml','updated: null\n# Each task needs id, task, role, status, depends_on, parallel_group, job_sheet and proof.\ntasks: []')
add('job','Job sheet','yaml','''task: T01
role: implementer
base: REPLACE_WITH_REVISION
goal: Show quantity guidance for A01
allowed_files: [ui/quantity.js]
checks: [enter_7_then_10, keyboard_navigation]
stop_if: [missing_rule, stale_revision, outside_scope]
evidence: run-report.md
reviewer: reviewer
release_authority: approver''')
add('tokens','Design tokens','json',json.dumps({'error':{'$type':'color','$value':{'colorSpace':'srgb','components':[0.6,0.05,0.2]}},'gap':{'$type':'dimension','$value':{'value':8,'unit':'px'}}},indent=2))
for key,label,fields in [
('rules','Role rules','Approver|Allowed actions by role|Prohibited actions|Escalation path'),
('review','Job review checklist','Revision confirmed|Scope bounded|Checks specified|Stop conditions agreed'),
('handover','Handover','Task ID|Sender|Recipient|Revision|Evidence|Next action|Stop conditions'),
('receipt','Acknowledgement','Task ID|Recipient|Received at|Scope understood|Blockers'),
('build','Build specification','Requirement|Criterion|Files|Data contract|States|Failure behaviour|Checks'),
('checks','Check plan','Criterion|Preconditions|Action|Expected result|Command|Evidence location'),
('report','Run report','Job ID|Base and final revisions|Changed files|Checks and observed results|Status (NOT RUN by default)|Evidence|Open risks|Reviewer decision'),
('lessons','Lessons','Run ID|Observation|Cause|Proposed change|Reviewer|Next job check')]:
 add(key,label,'md','# '+label+'\n\n'+'\n\n'.join('## '+x+'\n' for x in fields.split('|')))
table('personas','Personas','id role goal','B01|Buyer|Choose a valid quantity')
table('entities','Data entities','id entity source','E01|Product|S01')
table('copy','Interface copy','id state text','M01|Invalid|Order 2 to 10 in steps of 2')
table('dashboards','Dashboards','id kpi view','H01|K01|Weekly correction rate')
table('enablers','Enablers','id criterion mechanism','N01|A01|Quantity validation')
table('mapping','Order management mapping','templateId name disposition capabilityId storyIds decisionId sourceIds reason')
data=json.loads((source_dir / 'content.json').read_text(encoding='utf-8'))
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
