import fs from 'fs'
const files = fs.readFileSync('list.txt','utf8').trim().split('\n')
const src = Object.fromEntries(files.map(f=>[f.split('/').pop().replace('.java',''), fs.readFileSync(f,'utf8')]))
const names = Object.keys(src)
const groups = [
 ['tests','tests'],['setup','setup and inputs'],['flows','flows'],['pages','pages and safety'],['utils','utilities'],['infra','infrastructure']]
const G = {
 tests:['AmazonTests','CardFilterChecks','TestDataProvider','RetryListener','RetryFailedTest','CardChecksTest','CoverageConsistencyTest','FilterMatcherTest'],
 setup:['BaseTest','TestInputs','ShardPlanner','TestListenerUpdated'],
 flows:['SharedFilterFlows','BrandFilterFlows','DeliveryFilterFlows','OperatingSystemFilterFlows','PriceSliderFlows','CardFilterFlows','ProductPageFlows','Card'],
 pages:['AmazonLandingPage','ProductListingPage','SafeActions','ElementNotFoundException','BlockerHandler','CaptchaHandler','BasePage'],
 utils:['GenericUtility','CardChecks','BrandMatcher','FilterMatcher','ScreenshotUtilUpdated','ImageCompressor'],
 infra:['DriverManager','GlobalGridUtility','ConfigManager','PathManager','ReportManager','Attachers','LoggerUtility']}
const role = {AmazonTests:'one test per filter',CardFilterChecks:'checks on cards and product pages',TestDataProvider:'feeds search terms to tests',RetryListener:'adds retry to every test',RetryFailedTest:'re-runs a failed test',CardChecksTest:'unit tests for card rules',CoverageConsistencyTest:'unit tests: tests match coverage',FilterMatcherTest:'unit tests for filter matching',
BaseTest:'driver, run folder, report setup',TestInputs:'reads test inputs and coverage',ShardPlanner:'splits runs across CI shards',TestListenerUpdated:'reports pass, fail and skip',
SharedFilterFlows:'apply a filter, check products',BrandFilterFlows:'brand filter flow',DeliveryFilterFlows:'delivery filter flow',OperatingSystemFilterFlows:'operating system flow',PriceSliderFlows:'price slider flow',CardFilterFlows:'filters checked on cards',ProductPageFlows:'reads product pages',Card:'one listing card (data)',
AmazonLandingPage:'search box and landing page',ProductListingPage:'filter and product locators',SafeActions:'waits, retries, logging',ElementNotFoundException:'clear error for a missing element',BlockerHandler:'clears pop-ups and blocks',CaptchaHandler:'detects and handles captcha',BasePage:'driver and explicit waits',
GenericUtility:'shared filter helpers',CardChecks:'card verdict rules',BrandMatcher:'brand name in a title',FilterMatcher:'filter against product text',ScreenshotUtilUpdated:'screenshots at key steps',ImageCompressor:'shrinks screenshots',
DriverManager:'one WebDriver per test',GlobalGridUtility:'remote Selenium Grid drivers',ConfigManager:'reads properties',PathManager:'run, log and report paths',ReportManager:'Extent report',Attachers:'attaches logs and images',LoggerUtility:'logger setup'}
const skipTo = new Set(['LoggerUtility','ConfigManager','BasePage'])
const nodes=[], rel=[]
for (const [g,list] of Object.entries(G)) list.forEach((n,i)=>{
  const code = src[n].replace(/\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'')
  const ext = (code.match(/class\s+\w+\s+extends\s+(\w+)/)||[])[1]
  const impl = (code.match(/implements\s+([\w]+)/)||[])[1]
  const tag = ext ? `extends ${ext}` : impl ? `implements ${impl}` : undefined
  nodes.push({id:n,name:n,group:g,role:role[n],...(tag?{tag}:{})})
  const body = code.replace(/^import.*$/gm,'')
  for (const m of names) if (m!==n && new RegExp('\\b'+m+'\\b').test(body)) {
    if (skipTo.has(m)) continue
    rel.push({from:n,to:m,kind: ext===m ? 'extends':'uses'})
  }
})
const missing = names.filter(n=>!nodes.find(x=>x.id===n)); if (missing.length) throw new Error(missing)
const out = `// Generated from the project's source by reading each file's class, extends/implements and the other classes it references.
export const amazonJavaFiles = ${JSON.stringify({nodes,rel},null,1)}\n`
fs.writeFileSync('out.json', JSON.stringify({groups,nodes,rel}))
console.log(nodes.length,'files',rel.length,'links')
