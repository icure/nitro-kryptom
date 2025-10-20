import type { HybridObject } from 'react-native-nitro-modules'

export interface Digest extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  sha512(data: ArrayBuffer): Promise<ArrayBuffer>
  sha256(data: ArrayBuffer): Promise<ArrayBuffer>
}
