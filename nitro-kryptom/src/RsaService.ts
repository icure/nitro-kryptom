import { NitroModules } from 'react-native-nitro-modules'
import { type Rsa, RsaEncryptionAlgorithmSpec } from './specs/Rsa.nitro'
import { bufferToInt8Array, int8ArrayToBuffer } from './utils/HybridInterop'

export declare enum RsaEncryptionAlgorithm {
  OaepWithSha1 = "OaepWithSha1",
  OaepWithSha256 = "OaepWithSha256",
}

export declare enum RsaSignatureAlgorithm {
  PssWithSha256 = "PssWithSha256",
}

export type RsaAlgorithm = RsaEncryptionAlgorithm | RsaSignatureAlgorithm

function validateAlgorithm(alg: RsaAlgorithm) {
  switch (alg) {
    case RsaEncryptionAlgorithm.OaepWithSha1:
    case RsaEncryptionAlgorithm.OaepWithSha256:
    case RsaSignatureAlgorithm.PssWithSha256:
      break
    default:
      throw new Error(`Unsupported/invalid RSA algorithm ${alg}`)
  }
}

function validateAndGetHybridEncryptionAlgorithmSpec(key: XPrivateRsaKey | XPublicRsaKey): RsaEncryptionAlgorithmSpec {
  switch (key.algorithm) {
    case RsaEncryptionAlgorithm.OaepWithSha1:
      return RsaEncryptionAlgorithmSpec.OaepWithSha1
    case RsaEncryptionAlgorithm.OaepWithSha256:
      return RsaEncryptionAlgorithmSpec.OaepWithSha256
    case RsaSignatureAlgorithm.PssWithSha256:
      throw new Error(`Invalid RSA key for encryption/decryption (key algorithm ${key.algorithm} is for signature/verification)`)
    default:
      throw new Error(`Unsupported/invalid RSA algorithm ${key.algorithm} in key`)
  }
}

function validateSignatureAlgorithm(key: XPrivateRsaKey | XPublicRsaKey) {
  switch (key.algorithm) {
    case RsaEncryptionAlgorithm.OaepWithSha1:
    case RsaEncryptionAlgorithm.OaepWithSha256:
      throw new Error(`Invalid RSA key for signature/verification (key algorithm ${key.algorithm} is for encryption/decryption)`)
    case RsaSignatureAlgorithm.PssWithSha256:
      break
    default:
      throw new Error(`Unsupported/invalid RSA algorithm ${key.algorithm} in key`)
  }
}

export declare enum RsaKeySize {
  Rsa2048 = 2048,
  Rsa4096 = 4096,
}

export interface XPrivateRsaKey {
  privateKey: Int8Array,
  algorithm: RsaAlgorithm
}
export interface XPublicRsaKey {
  publicKey: Int8Array,
  algorithm: RsaAlgorithm
}

export interface XRsaKeypair {
  readonly private: XPrivateRsaKey;
  readonly public: XPublicRsaKey;
}

export interface PartialXRsaService {
  generateKeyPair(algorithm: RsaAlgorithm, keySize?: RsaKeySize): Promise<XRsaKeypair>;
  exportPrivateKeyPkcs8(key: XPrivateRsaKey): Promise<Int8Array>;
  exportPublicKeySpki(key: XPublicRsaKey): Promise<Int8Array>;
  loadPrivateKeyPkcs8(algorithm: RsaAlgorithm, privateKeyPkcs8: Int8Array): Promise<XPrivateRsaKey>;
  loadPublicKeySpki(algorithm: RsaAlgorithm, publicKeySpki: Int8Array): Promise<XPublicRsaKey>;
  encrypt(data: Int8Array, publicKey: XPublicRsaKey): Promise<Int8Array>;
  decrypt(data: Int8Array, privateKey: XPrivateRsaKey): Promise<Int8Array>;
  sign(data: Int8Array, privateKey: XPrivateRsaKey): Promise<Int8Array>;
  verifySignature(signature: Int8Array, data: Int8Array, publicKey: XPublicRsaKey): Promise<boolean>;
}

const hybridRsa = NitroModules.createHybridObject<Rsa>('Rsa')

export const RsaService: PartialXRsaService = {
  async generateKeyPair(
    algorithm: RsaAlgorithm,
    keySize?: RsaKeySize
  ): Promise<XRsaKeypair> {
    validateAlgorithm(algorithm)
    if (
      keySize != undefined &&
      keySize !== RsaKeySize.Rsa4096 &&
      keySize !== RsaKeySize.Rsa2048
    )
      throw new Error(`Invalid/unsupported RSA key size ${keySize}`)
    const keypair = await hybridRsa.generateKeypair(
      keySize ?? RsaKeySize.Rsa2048
    )
    return {
      private: {
        privateKey: bufferToInt8Array(keypair.private),
        algorithm: algorithm,
      },
      public: {
        publicKey: bufferToInt8Array(keypair.public),
        algorithm: algorithm,
      },
    }
  },
  exportPrivateKeyPkcs8(key: XPrivateRsaKey): Promise<Int8Array> {
    return Promise.resolve(new Int8Array(key.privateKey))
  },
  exportPublicKeySpki(key: XPublicRsaKey): Promise<Int8Array> {
    return Promise.resolve(new Int8Array(key.publicKey))
  },
  loadPrivateKeyPkcs8(
    algorithm: RsaAlgorithm,
    privateKeyPkcs8: Int8Array
  ): Promise<XPrivateRsaKey> {
    validateAlgorithm(algorithm)
    return Promise.resolve({
      algorithm,
      privateKey: new Int8Array(privateKeyPkcs8),
    })
  },
  loadPublicKeySpki(
    algorithm: RsaAlgorithm,
    publicKeySpki: Int8Array
  ): Promise<XPublicRsaKey> {
    validateAlgorithm(algorithm)
    return Promise.resolve({
      algorithm,
      publicKey: new Int8Array(publicKeySpki),
    })
  },
  async sign(data: Int8Array, privateKey: XPrivateRsaKey): Promise<Int8Array> {
    validateSignatureAlgorithm(privateKey)
    const res = await hybridRsa.sign(
      int8ArrayToBuffer(data),
      int8ArrayToBuffer(privateKey.privateKey)
    )
    return bufferToInt8Array(res)
  },
  async verifySignature(
    signature: Int8Array,
    data: Int8Array,
    publicKey: XPublicRsaKey
  ): Promise<boolean> {
    validateSignatureAlgorithm(publicKey)
    return await hybridRsa.verify(
      int8ArrayToBuffer(signature),
      int8ArrayToBuffer(data),
      int8ArrayToBuffer(publicKey.publicKey)
    )
  },
  async decrypt(
    data: Int8Array,
    privateKey: XPrivateRsaKey
  ): Promise<Int8Array> {
    const res = await hybridRsa.decrypt(
      validateAndGetHybridEncryptionAlgorithmSpec(privateKey),
      int8ArrayToBuffer(data),
      int8ArrayToBuffer(privateKey.privateKey)
    )
    return bufferToInt8Array(res)
  },
  async encrypt(data: Int8Array, publicKey: XPublicRsaKey): Promise<Int8Array> {
    const res = await hybridRsa.encrypt(
      validateAndGetHybridEncryptionAlgorithmSpec(publicKey),
      int8ArrayToBuffer(data),
      int8ArrayToBuffer(publicKey.publicKey)
    )
    return bufferToInt8Array(res)
  },
}

