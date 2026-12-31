import base64,json,csv,io,pathlib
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
table('docsources','Sources and Documentation','source versionOrState lastChecked supports limits','Fictional official guide|Current edition|2026-12-31|Quantity rules can set minimum, maximum and increment.|Documentation only; configured behaviour still needs verification.')
table('stages','Stages','id stage exit','P01|Select supplies|Valid quantity chosen')
table('journeys','Journeys','id stage actor goal','J01|P01|Buyer|Choose whole packs')
table('steps','Journey steps','journey sequence action next','J01|1|Open product|Enter quantity')
table('capabilities','Capabilities','id journey outcome','C01|J01|Choose whole packs')
table('requirements','Requirements','id capability source rule','R01|C01|S01|5 to 50 in steps of 5')
table('stories','User stories','id requirement actor goal reason','U01|R01|Buyer|Select whole packs|Order can be filled')
table('acceptance','Acceptance criteria','id story given when then status','A01|U01|Rule R01 active|Enter 7 then 10|Guidance appears then clears|NOT RUN')
table('kpis','KPIs','id story numerator denominator period','K01|U01|Corrected entries|Invalid attempts|Weekly')
table('screens','Screens','id journey criterion section field states','V01|J01|A01|Purchase|Quantity|Ready and invalid')
table('components','Components','id screen name criterion','W01|V01|Quantity control|A01')
table('states','Screen states','screen state trigger message recovery','V01|Invalid|Enter 7|Use multiples of 5|Enter 10')
table('data','Data points','id component field type source','D01|W01|Pack size|Integer|S01')
table('integration','Integrations','name field source fallback','Catalogue|D01|S01|Pause and request rule')
table('decisions','Decisions','id question owner status evidence','Q01|Missing pack size|Decision owner|Open|')
table('raid','Blank RAID register','id type_risk_assumption_issue_dependency description owner impact likelihood status next_action due_date linked_task evidence closed_on')
table('tracker','Blank task checklist','id task owner status depends_on parallel_group job_sheet proof next_action')
add('project','Blank project tracker','yaml','updated: null\n# Each task needs id, task, owner, status, depends_on, parallel_group, job_sheet and proof.\ntasks: []')
add('job','Job sheet','yaml','''task: T01
owner: implementer
base: REPLACE_WITH_REVISION
goal: Show pack guidance for A01
allowed_files: [ui/quantity.js]
checks: [enter_7_then_10, keyboard_navigation]
stop_if: [missing_rule, stale_revision, outside_scope]
evidence: run-report.md
reviewer: reviewer
release_authority: decision_owner''')
add('tokens','Design tokens','json',json.dumps({'error':{'$type':'color','$value':{'colorSpace':'srgb','components':[0.6,0.05,0.2]}},'gap':{'$type':'dimension','$value':{'value':8,'unit':'px'}}},indent=2))
for key,label,fields in [
('rules','Role rules','Decision owner|Allowed actions by role|Prohibited actions|Escalation path'),
('review','Job review checklist','Revision confirmed|Scope bounded|Checks specified|Stop conditions agreed'),
('handover','Handover','Task ID|Sender|Recipient|Revision|Evidence|Next action|Stop conditions'),
('receipt','Acknowledgement','Task ID|Recipient|Received at|Scope understood|Blockers'),
('build','Build specification','Requirement|Criterion|Files|Data contract|States|Failure behaviour|Checks'),
('checks','Check plan','Criterion|Preconditions|Action|Expected result|Command|Evidence location'),
('report','Run report','Job ID|Base and final revisions|Changed files|Checks and observed results|Status (NOT RUN by default)|Evidence|Open risks|Reviewer decision'),
('lessons','Lessons','Run ID|Observation|Cause|Proposed change|Reviewer|Next job check')]:
 add(key,label,'md','# '+label+'\n\n'+'\n\n'.join('## '+x+'\n' for x in fields.split('|')))
data=json.loads((source_dir / 'content.json').read_text(encoding='utf-8'))
data['files']=files
mark_files=[p for p in sorted((source_dir / 'marks').iterdir()) if p.suffix in {'.svg','.png'}]
data['marks']={p.stem: ('data:image/svg+xml;base64,' if p.suffix=='.svg' else 'data:image/png;base64,') + base64.b64encode(p.read_bytes()).decode('ascii') for p in mark_files}
chart_file = source_dir / 'assets' / data['modelOptions']['chart']['asset']
data['modelOptions']['chartImage'] = 'data:image/png;base64,' + base64.b64encode(chart_file.read_bytes()).decode('ascii')
keys=list(files);keys.remove('rules');keys.insert(19,'rules')
data['sets']=[[label,keys[a:b]] for label,a,b in [('Plan the product',0,10),('Connect the registers',10,16),('Track and assign work',16,20),('Build and verify',20,len(keys))]]
html = (
    (source_dir / "page.html").read_text(encoding="utf-8")
    .replace("ARTHERE", (source_dir / "diagram.svg").read_text(encoding="utf-8"))
    .replace("DATAHERE", json.dumps(data, ensure_ascii=False, indent=2).replace("<", "\\u003c"))
)
(source_dir.parent / "index.html").write_text(html, encoding="utf-8")
