import type { HybridObject } from 'react-native-nitro-modules'

export interface StrongRandom
  extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  fill(buffer: ArrayBuffer): void
  fillPrivate(buffer: ArrayBuffer): void
}
