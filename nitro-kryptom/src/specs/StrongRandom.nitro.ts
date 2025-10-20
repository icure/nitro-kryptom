import type { HybridObject } from 'react-native-nitro-modules'

export interface StrongRandom extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  randomBytes(length: number): ArrayBuffer
}
