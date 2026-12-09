'use strict'

const assert = require('assert')
const path = require('path')
const {
  DEFAULT_BEDROCK_VERSION,
  bedrockRegistryName,
  bedrockVersionFromEnv,
  minecraftDataBedrockDir,
  normalizeBedrockVersion
} = require('../../src/version')

describe('Bedrock version helpers', function () {
  it('normalizes minecraft-data shorthand versions for protocol consumers', function () {
    assert.strictEqual(DEFAULT_BEDROCK_VERSION, '1.26.60')
    assert.strictEqual(normalizeBedrockVersion('26.60'), '1.26.60')
    assert.strictEqual(normalizeBedrockVersion('1.26.60'), '1.26.60')
  })

  it('builds registry and schema paths from the same version source', function () {
    assert.strictEqual(bedrockRegistryName('26.60'), 'bedrock_1.26.60')
    assert.strictEqual(bedrockVersionFromEnv({ MC_VERSION: '26.60' }), '1.26.60')
    assert.strictEqual(
      minecraftDataBedrockDir('26.60', 'repo-root'),
      path.join('repo-root', 'node_modules', 'minecraft-data', 'minecraft-data', 'data', 'bedrock', '1.26.60')
    )
  })
})
