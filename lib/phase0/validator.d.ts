import { ByteViews, ContainerNodeStructType, ValueOfFields } from "@sila-chain/ssz";
export declare const ValidatorType: {
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
    effectiveBalance: import("@sila-chain/ssz").UintNumberType;
    slashed: import("@sila-chain/ssz").BooleanType;
    activationEligibilityEpoch: import("@sila-chain/ssz").UintNumberType;
    activationEpoch: import("@sila-chain/ssz").UintNumberType;
    exitEpoch: import("@sila-chain/ssz").UintNumberType;
    withdrawableEpoch: import("@sila-chain/ssz").UintNumberType;
};
/**
 * Improve serialization performance for state.validators.serialize();
 */
export declare class ValidatorNodeStructType extends ContainerNodeStructType<typeof ValidatorType> {
    constructor();
    value_serializeToBytes({ uint8Array: output, dataView }: ByteViews, offset: number, validator: ValueOfFields<typeof ValidatorType>): number;
}
export declare const ValidatorNodeStruct: ValidatorNodeStructType;
//# sourceMappingURL=validator.d.ts.map