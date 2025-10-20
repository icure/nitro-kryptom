import { NitroModules } from 'react-native-nitro-modules'
import type { StrongRandom } from './specs/StrongRandom.nitro'
import { bufferToInt8Array } from './utils/HybridInterop'

export interface PartialXStrongRandom {
  randomBytes(length: number): Int8Array;
}

const hybridStrongRandom = NitroModules.createHybridObject<StrongRandom>("StrongRandom")

export const StrongRandomService: PartialXStrongRandom = {
  randomBytes(length: number): Int8Array {
    return bufferToInt8Array(hybridStrongRandom.randomBytes(length))
  }
}