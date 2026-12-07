import { KURIER_APP_URLS, ZKVERIFY_EXPLORER_URLS } from '../constants'
import { KurierNetwork } from '../types'

const TX_HASH_PATTERN = /^0x[0-9a-fA-F]{64}$/

/**
 * Kurier has no page per job, so this is the jobs list of the account that submitted it.
 */
export function getKurierJobsUrl(network: KurierNetwork): string {
  return `${KURIER_APP_URLS[network]}/jobs`
}

/**
 * Returns the Subscan page of a zkVerify extrinsic, or null when the hash is missing or malformed.
 */
export function getZkVerifyExtrinsicUrl(network: KurierNetwork, txHash?: string): string | null {
  if (!txHash || !TX_HASH_PATTERN.test(txHash)) return null
  return `${ZKVERIFY_EXPLORER_URLS[network]}/extrinsic/${txHash}`
}
