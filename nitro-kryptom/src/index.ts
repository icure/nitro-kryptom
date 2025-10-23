import { AesService } from './AesService'
import { DigestService } from './DigestService'
import { HmacService } from './HmacService'
import { RsaService } from './RsaService'
import { StrongRandomService } from './StrongRandomService'

export const nitroKryptomCryptoService = {
  aes: AesService,
  digest: DigestService,
  rsa: RsaService,
  strongRandom: StrongRandomService,
  hmac: HmacService,
}

export { AesService, AesAlgorithm, AesKeySize } from './AesService'
export type { XAesKey, XAesService } from './AesService'
export { DigestService } from './DigestService'
export type { XDigestService } from './DigestService'
export { HmacService } from './HmacService'
export type { XHmacKey, XHmacService, HmacAlgorithm } from './HmacService'
export {
  RsaService,
  RsaSignatureAlgorithm,
  RsaEncryptionAlgorithm,
  RsaKeySize,
} from './RsaService'
export type {
  XPublicRsaKey,
  XPrivateRsaKey,
  XRsaKeypair,
  PartialXRsaService,
  RsaAlgorithm,
} from './RsaService'
export { StrongRandomService } from './StrongRandomService'
export type { PartialNitroKryptomXStrongRandom } from './StrongRandomService'
