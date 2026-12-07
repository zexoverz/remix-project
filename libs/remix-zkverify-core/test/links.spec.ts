import * as assert from 'assert'
import { describe, it } from 'mocha'
import { getKurierJobsUrl, getZkVerifyExtrinsicUrl } from '../src/utils/links'

const TX_HASH = '0x1f44492c5afbdc72f5f2723fa8688a55789283fbdac04fd9032debe670b4cb0c'

describe('zkVerify links', () => {
  it('points the job to the Kurier jobs page of the network', () => {
    assert.strictEqual(getKurierJobsUrl('testnet'), 'https://testnet.kurier.xyz/jobs')
    assert.strictEqual(getKurierJobsUrl('mainnet'), 'https://kurier.xyz/jobs')
  })

  it('links a transaction hash to the Subscan extrinsic of the network', () => {
    assert.strictEqual(getZkVerifyExtrinsicUrl('testnet', TX_HASH), `https://zkverify-testnet.subscan.io/extrinsic/${TX_HASH}`)
    assert.strictEqual(getZkVerifyExtrinsicUrl('mainnet', TX_HASH), `https://zkverify.subscan.io/extrinsic/${TX_HASH}`)
  })

  it('returns null without a well-formed transaction hash', () => {
    assert.strictEqual(getZkVerifyExtrinsicUrl('testnet'), null)
    assert.strictEqual(getZkVerifyExtrinsicUrl('testnet', ''), null)
    assert.strictEqual(getZkVerifyExtrinsicUrl('testnet', TX_HASH.slice(0, 20)), null)
    assert.strictEqual(getZkVerifyExtrinsicUrl('testnet', `${TX_HASH}"><script>`), null)
  })
})
