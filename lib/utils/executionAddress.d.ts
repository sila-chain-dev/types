import { ByteVectorType } from "@sila-chain/ssz";
export type ByteVector = Uint8Array;
export declare class ExecutionAddressType extends ByteVectorType {
    constructor();
    toJson(value: ByteVector): unknown;
}
/**
 * Formats an address according to [SRC55](https://sips.sila.org/SIPS/sip-55)
 */
export declare function toChecksumAddress(address: string): string;
//# sourceMappingURL=executionAddress.d.ts.map