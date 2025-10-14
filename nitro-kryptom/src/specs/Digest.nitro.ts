import type { HybridObject } from 'react-native-nitro-modules'

export interface Digest extends HybridObject<{ ios: 'c++', android: 'c++' }> {
  sha256(data: ArrayBuffer): ArrayBuffer
}