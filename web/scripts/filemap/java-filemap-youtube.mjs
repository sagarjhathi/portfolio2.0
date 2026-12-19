import fs from 'fs'
const files = fs.readFileSync('list.txt','utf8').trim().split('\n')
const src = Object.fromEntries(files.map(f=>[f.split('/').pop().replace('.java',''), fs.readFileSync(f,'utf8')]))
const names = Object.keys(src)
const groups = [['tests','tests'],['setup','setup and data'],['pages','pages and safety'],['utils','utilities'],['infra','infrastructure']]
const G = {
 tests:['YtMasterTests','DataIntegrityTest','AcceptedSideMenuTextsTest','IconOnlyCollapsedMenuTest','NewSideMenuLayoutTest','DetectionTextTest','CanaryTest','RetryRuleTest','ScreenshotNamingTest','ReportListenerTest'],
 setup:['BaseTest','RetryListener','RetryFailedTest','TestListenerUpdated','DataSheets','SheetLookup','FileReader','LinguaHelper'],
 pages:['YtLandingPage','SafeActions','WaitUtility','BasePage'],
 utils:['GenericUtility','LoopGuard','Canary','ScreenshotUtilUpdated','ImageCompressor'],
 infra:['DriverManager','GlobalGridUtility','ConfigManager','PathManager','ReportManager','Attachers','LoggerUtility']}
const role = {YtMasterTests:'language and location checks',DataIntegrityTest:'unit tests: data sheets',AcceptedSideMenuTextsTest:'unit tests: accepted texts',IconOnlyCollapsedMenuTest:'unit tests: icon-only menu',NewSideMenuLayoutTest:'unit tests: new menu layout',DetectionTextTest:'unit tests: text cleaning',CanaryTest:'unit tests: canary switch',RetryRuleTest:'unit tests: retry rule',ScreenshotNamingTest:'unit tests: file names',ReportListenerTest:'unit tests: report listener',
BaseTest:'driver, folders, report',RetryListener:'adds retry to every test',RetryFailedTest:'re-runs a failed test',TestListenerUpdated:'reports pass, fail and skip',DataSheets:'the data sheets, by language',SheetLookup:'one sheet as a lookup',FileReader:'reads Excel workbooks',LinguaHelper:'detects the language of text',
YtLandingPage:'YouTube page and menus',SafeActions:'waits, finds, safe clicks',WaitUtility:'waits for an element',BasePage:'driver and explicit waits',
GenericUtility:'text matching, row helpers',LoopGuard:'keeps loops going on errors',Canary:'spoils a value to prove red',ScreenshotUtilUpdated:'screenshots at key steps',ImageCompressor:'shrinks screenshots',
DriverManager:'one WebDriver per test',GlobalGridUtility:'remote Selenium Grid drivers',ConfigManager:'reads properties',PathManager:'run, log and report paths',ReportManager:'Extent report',Attachers:'attaches logs and images',LoggerUtility:'logger setup'}
const skipTo = new Set(['LoggerUtility','ConfigManager','BasePage'])
const nodes=[], rel=[]
for (const [g,list] of Object.entries(G)) list.forEach(n=>{
  const code = src[n].replace(/\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'')
  const ext = (code.match(/class\s+\w+\s+extends\s+(\w+)/)||[])[1]
  const impl = (code.match(/implements\s+([\w]+)/)||[])[1]
  const tag = ext ? `extends ${ext}` : impl ? `implements ${impl}` : undefined
  if(!role[n]) throw new Error('role '+n)
  nodes.push({id:n,name:n,group:g,role:role[n],...(tag?{tag}:{})})
  const body = code.replace(/^import.*$/gm,'')
  for (const m of names) if (m!==n && new RegExp('\\b'+m+'\\b').test(body)) { if (skipTo.has(m)) continue; rel.push({from:n,to:m,kind: ext===m?'extends':'uses'}) }
})
const missing = names.filter(n=>!nodes.find(x=>x.id===n)); if (missing.length) throw new Error(missing)
fs.writeFileSync('out.json', JSON.stringify({groups,nodes,rel}))
console.log(nodes.length,'files',rel.length,'links')
