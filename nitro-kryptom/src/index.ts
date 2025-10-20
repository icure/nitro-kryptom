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

export * from './AesService'
export * from './DigestService'
export * from './HmacService'
export * from './RsaService'
export * from './StrongRandomService'