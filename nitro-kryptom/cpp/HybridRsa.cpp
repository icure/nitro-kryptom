#include "HybridRsa.hpp"
#include <NitroModules/ArrayBuffer.hpp>

#include <openssl/evp.h>

namespace margelo::nitro::nitrokryptom {

std::shared_ptr<Promise<HybridKeypair>> HybridRsa::generateKeypair(double keySize) {
    throw std::runtime_error("TODO");
}
std::shared_ptr<Promise<std::shared_ptr<ArrayBuffer>>> HybridRsa::sign(const std::shared_ptr<ArrayBuffer>& data, const std::shared_ptr<ArrayBuffer>& key) {
    throw std::runtime_error("TODO");
}
std::shared_ptr<Promise<bool>> HybridRsa::verify(const std::shared_ptr<ArrayBuffer>& signature, const std::shared_ptr<ArrayBuffer>& data, const std::shared_ptr<ArrayBuffer>& key) {
    throw std::runtime_error("TODO");
}
std::shared_ptr<Promise<std::shared_ptr<ArrayBuffer>>> HybridRsa::encrypt(RsaEncryptionAlgorithmSpec algorithm, const std::shared_ptr<ArrayBuffer>& data, const std::shared_ptr<ArrayBuffer>& publicKey) {
    throw std::runtime_error("TODO");
}
std::shared_ptr<Promise<std::shared_ptr<ArrayBuffer>>> HybridRsa::decrypt(RsaEncryptionAlgorithmSpec algorithm, const std::shared_ptr<ArrayBuffer>& data, const std::shared_ptr<ArrayBuffer>& privateKey) {
    throw std::runtime_error("TODO");
}

}
