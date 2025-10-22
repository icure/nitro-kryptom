import type { HybridObject } from 'react-native-nitro-modules'

export enum RsaEncryptionAlgorithmSpec {
  OaepWithSha1,
  OaepWithSha256,
}

export interface HybridKeypair {
  privateKey: ArrayBuffer,
  publicKey: ArrayBuffer
}

export interface Rsa extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  generateKeypair(keySize: number): Promise<HybridKeypair>
  sign(
    // algorithm: RsaSignatureAlgorithmSpec,
    data: ArrayBuffer,
    key: ArrayBuffer
  ): Promise<ArrayBuffer>
  verify(
    // algorithm: RsaSignatureAlgorithmSpec,
    signature: ArrayBuffer,
    data: ArrayBuffer,
    key: ArrayBuffer
  ): Promise<boolean>
  encrypt(
    algorithm: RsaEncryptionAlgorithmSpec,
    data: ArrayBuffer,
    publicKey: ArrayBuffer
  ): Promise<ArrayBuffer>
  decrypt(
    algorithm: RsaEncryptionAlgorithmSpec,
    data: ArrayBuffer,
    privateKey: ArrayBuffer
  ): Promise<ArrayBuffer>
  checkValidPublic(publicKey: ArrayBuffer): void
  checkValidPrivate(privateKey: ArrayBuffer): void
}
