import { NitroModules } from 'react-native-nitro-modules'
import type { Digest } from './specs/Digest.nitro'
import { bufferToInt8Array, int8ArrayToBuffer } from './utils/HybridInterop'

export interface XDigestService {
  sha256(data: Int8Array): Promise<Int8Array>;
  sha512(data: Int8Array): Promise<Int8Array>;
}

const hybridDigest = NitroModules.createHybridObject<Digest>("Digest")

export const DigestService: XDigestService = {
  sha256(data: Int8Array): Promise<Int8Array> {
    return hybridDigest.sha256(int8ArrayToBuffer(data)).then((r) =>  bufferToInt8Array(r))
  },
  sha512(data: Int8Array): Promise<Int8Array> {
    return hybridDigest.sha512(int8ArrayToBuffer(data)).then((r) =>  bufferToInt8Array(r))
  }
}