import { NitroModules } from "react-native-nitro-modules";
import type { Digest } from "./specs/Digest.nitro";

export namespace NitroKryptom {
    const hybridDigest = NitroModules.createHybridObject<Digest>("Digest")

    export function sha256(data: Uint8Array): Uint8Array {
        const hybridRes = hybridDigest.sha256(
            data.buffer instanceof ArrayBuffer
                ? data.buffer
                : new Uint8Array(data).buffer
        )
        const copy = new Uint8Array(new ArrayBuffer(hybridRes.byteLength))
        copy.set(new Uint8Array(hybridRes))
        return copy
    }

    export function rawSha256(data: ArrayBuffer): ArrayBuffer {
        return hybridDigest.sha256(data)
    }
}
