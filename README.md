# Nitro Kryptom

The purpose of this library is to provide a cryptographic service compatible with [kryptom](https://github.com/icure/kryptom) for use with react-native.

This is needed as react-native doesn't currently provide a `crypto.subtle` implementation, and there is no community package that provides all methods used by kryptom (although in future [react-native-quick-crypto](https://github.com/margelo/react-native-quick-crypto/tree/main) may become a complete enough implementation).

Nitro-kryptom is a react-native nitro module, therefore it [requires the additional dependency `react-native-nitro-modules` to function](https://nitro.margelo.com/docs/for-library-users).

## Troubleshooting

### mergeDebugNativeLibs android build errors

The react-native-quick-crypto documentation provides a [detailed explanation](https://github.com/margelo/react-native-quick-crypto/blob/main/docs/troubleshooting.md) on the cause of the issue and solutions.