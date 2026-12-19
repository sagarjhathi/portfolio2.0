import type { EntitySpec } from '@/components/diagram/EntityDiagram'

// Entity diagrams per project. Every class and method name below is copied from the project's own source.
export const entities: Record<string, EntitySpec> = {
  'amazon-java': {
    title: 'Classes of the Amazon (Java) framework',
    desc:
      'AmazonTests extends BaseTest and uses SharedFilterFlows. SharedFilterFlows uses ProductListingPage and SafeActions. ProductListingPage and SafeActions extend BasePage. BasePage uses DriverManager and ConfigManager.',
    caption: 'classes.diagram',
    range: 'tests..driver',
    nodes: [
      {
        id: 'tests', name: 'AmazonTests', stereotype: 'TestNG test class', col: 0, row: 0,
        rows: [
          { name: 'verifyingTheBrandsFilter…', kind: 'method', type: '(input)' },
          { name: 'verifyingPriceSilderFunctionality', kind: 'method' },
          { name: 'verifyingFreeDeliveryFilter…', kind: 'method', type: '(input)' },
          { name: 'verifyingDisplaySizeFilter…', kind: 'method', type: '(input)' },
          { name: '…', kind: 'more' },
        ],
      },
      {
        id: 'basetest', name: 'BaseTest', stereotype: 'setup and teardown', col: 0, row: 1,
        rows: [
          { name: 'createRunFolder', kind: 'method', type: '()' },
          { name: 'beforeTest', kind: 'method', type: '(result)' },
          { name: 'afterTest', kind: 'method', type: '(result)' },
        ],
      },
      {
        id: 'flows', name: 'SharedFilterFlows', stereotype: 'flow', col: 1, row: 0,
        rows: [
          { name: 'notAppliedOptions', kind: 'field', type: 'List<String>' },
          { name: 'applyFilterAndValidateProductsWithResult', kind: 'method' },
          { name: 'readListingDiscount', kind: 'method', type: '(index, value)' },
        ],
      },
      {
        id: 'safe', name: 'SafeActions', stereotype: 'reliability layer', col: 1, row: 1,
        rows: [
          { name: 'requireElement', kind: 'method', type: '(By)' },
          { name: 'requireClick', kind: 'method', type: '(By)' },
          { name: 'safeClickIfPresent', kind: 'method', type: '(By)' },
          { name: 'safeFindElement', kind: 'method', type: '(By)' },
        ],
      },
      {
        id: 'plp', name: 'ProductListingPage', stereotype: 'page object', col: 2, row: 0,
        rows: [
          { name: 'getfilterByTypeAndName', kind: 'method', type: '(name, option)' },
          { name: 'getMoreButtonByFilterTypeAndName', kind: 'method' },
          { name: 'optionLinksBy', kind: 'method', type: '(name)' },
          { name: 'getProductByIndex', kind: 'method', type: '(index)' },
        ],
      },
      {
        id: 'base', name: 'BasePage', stereotype: 'shared base', col: 2, row: 1,
        rows: [
          { name: 'driver', kind: 'field', type: 'WebDriver' },
          { name: 'wait', kind: 'field', type: 'WebDriverWait' },
          { name: 'pause', kind: 'method', type: '(ms)' },
        ],
      },
      {
        id: 'driver', name: 'DriverManager', stereotype: 'one driver per test', col: 3, row: 0,
        rows: [
          { name: 'initDriver', kind: 'method', type: '()' },
          { name: 'getDriver', kind: 'method', type: '()' },
          { name: 'quitDriver', kind: 'method', type: '()' },
        ],
      },
      {
        id: 'config', name: 'ConfigManager', stereotype: 'properties', col: 3, row: 1,
        rows: [
          { name: 'get', kind: 'method', type: '(key)' },
          { name: 'getInt', kind: 'method', type: '(key, default)' },
          { name: 'getLimit', kind: 'method', type: '(countKey, pageCount)' },
        ],
      },
    ],
    relations: [
      { from: 'tests', to: 'basetest', kind: 'extends' },
      { from: 'tests', to: 'flows', kind: 'uses' },
      { from: 'flows', to: 'plp', kind: 'uses' },
      { from: 'flows', to: 'safe', kind: 'uses' },
      { from: 'safe', to: 'base', kind: 'extends' },
      { from: 'plp', to: 'base', kind: 'extends' },
      { from: 'base', to: 'driver', kind: 'uses' },
      { from: 'base', to: 'config', kind: 'uses' },
    ],
  },
}
