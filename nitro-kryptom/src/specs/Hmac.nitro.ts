import type { HybridObject } from 'react-native-nitro-modules'

export enum HmacAlgorithmHybridSpec {
  HmacSha256,
  HmacSha512,
}

export interface Hmac extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  sign(
    algorithm: HmacAlgorithmHybridSpec,
    data: ArrayBuffer,
    key: ArrayBuffer
  ): Promise<ArrayBuffer>
}
