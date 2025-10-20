import {
  AesService
} from './AesService'
import {
  DigestService
} from './DigestService'
import {
  HmacService
} from './HmacService'
import {
  RsaService
} from './RsaService'
import {
  StrongRandomService
} from './StrongRandomService'

export const nitroKryptomCryptoService = {
  aes: AesService,
  digest: DigestService,
  rsa: RsaService,
  strongRandom: StrongRandomService,
  hmac: HmacService,
}

export { AesService } from './AesService'
export type { XAesKey, XAesService, AesAlgorithm, AesKeySize } from './AesService'
export { DigestService } from './DigestService'
export type { XDigestService } from './DigestService'
export { HmacService } from './HmacService'
export type { XHmacKey, XHmacService, HmacAlgorithm } from './HmacService'
export { RsaService } from './RsaService'
export type { XPublicRsaKey, XPrivateRsaKey, XRsaKeypair, PartialXRsaService, RsaSignatureAlgorithm, RsaEncryptionAlgorithm, RsaAlgorithm, RsaKeySize } from './RsaService'
export { StrongRandomService } from './StrongRandomService'
export type { PartialNitroKryptomXStrongRandom } from './StrongRandomService'