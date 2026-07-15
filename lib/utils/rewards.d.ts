import { ContainerType, ValueOf } from "@sila-chain/ssz";
export declare const BlockRewardsType: ContainerType<{
    /** Proposer of the block, the proposer index who receives these rewards */
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    /** Total block reward, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings */
    total: import("@sila-chain/ssz").UintNumberType;
    /** Block reward component due to included attestations */
    attestations: import("@sila-chain/ssz").UintNumberType;
    /** Block reward component due to included sync_aggregate */
    syncAggregate: import("@sila-chain/ssz").UintNumberType;
    /** Block reward component due to included proposer_slashings */
    proposerSlashings: import("@sila-chain/ssz").UintNumberType;
    /** Block reward component due to included attester_slashings */
    attesterSlashings: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const AttestationsRewardType: ContainerType<{
    /** Reward for head vote. Could be negative to indicate penalty */
    head: import("@sila-chain/ssz").UintNumberType;
    /** Reward for target vote. Could be negative to indicate penalty */
    target: import("@sila-chain/ssz").UintNumberType;
    /** Reward for source vote. Could be negative to indicate penalty */
    source: import("@sila-chain/ssz").UintNumberType;
    /** Inclusion delay reward (phase0 only) */
    inclusionDelay: import("@sila-chain/ssz").UintNumberType;
    /** Inactivity penalty. Should be a negative number to indicate penalty */
    inactivity: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const IdealAttestationsRewardsType: ContainerType<{
    /** Reward for head vote. Could be negative to indicate penalty */
    head: import("@sila-chain/ssz").UintNumberType;
    /** Reward for target vote. Could be negative to indicate penalty */
    target: import("@sila-chain/ssz").UintNumberType;
    /** Reward for source vote. Could be negative to indicate penalty */
    source: import("@sila-chain/ssz").UintNumberType;
    /** Inclusion delay reward (phase0 only) */
    inclusionDelay: import("@sila-chain/ssz").UintNumberType;
    /** Inactivity penalty. Should be a negative number to indicate penalty */
    inactivity: import("@sila-chain/ssz").UintNumberType;
    effectiveBalance: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const TotalAttestationsRewardsType: ContainerType<{
    /** Reward for head vote. Could be negative to indicate penalty */
    head: import("@sila-chain/ssz").UintNumberType;
    /** Reward for target vote. Could be negative to indicate penalty */
    target: import("@sila-chain/ssz").UintNumberType;
    /** Reward for source vote. Could be negative to indicate penalty */
    source: import("@sila-chain/ssz").UintNumberType;
    /** Inclusion delay reward (phase0 only) */
    inclusionDelay: import("@sila-chain/ssz").UintNumberType;
    /** Inactivity penalty. Should be a negative number to indicate penalty */
    inactivity: import("@sila-chain/ssz").UintNumberType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const AttestationsRewardsType: ContainerType<{
    idealRewards: import("@sila-chain/ssz").ArrayType<import("@sila-chain/ssz").Type<import("@sila-chain/ssz").ValueOfFields<{
        /** Reward for head vote. Could be negative to indicate penalty */
        head: import("@sila-chain/ssz").UintNumberType;
        /** Reward for target vote. Could be negative to indicate penalty */
        target: import("@sila-chain/ssz").UintNumberType;
        /** Reward for source vote. Could be negative to indicate penalty */
        source: import("@sila-chain/ssz").UintNumberType;
        /** Inclusion delay reward (phase0 only) */
        inclusionDelay: import("@sila-chain/ssz").UintNumberType;
        /** Inactivity penalty. Should be a negative number to indicate penalty */
        inactivity: import("@sila-chain/ssz").UintNumberType;
        effectiveBalance: import("@sila-chain/ssz").UintNumberType;
    }>>, unknown, unknown>;
    totalRewards: import("@sila-chain/ssz").ArrayType<import("@sila-chain/ssz").Type<import("@sila-chain/ssz").ValueOfFields<{
        /** Reward for head vote. Could be negative to indicate penalty */
        head: import("@sila-chain/ssz").UintNumberType;
        /** Reward for target vote. Could be negative to indicate penalty */
        target: import("@sila-chain/ssz").UintNumberType;
        /** Reward for source vote. Could be negative to indicate penalty */
        source: import("@sila-chain/ssz").UintNumberType;
        /** Inclusion delay reward (phase0 only) */
        inclusionDelay: import("@sila-chain/ssz").UintNumberType;
        /** Inactivity penalty. Should be a negative number to indicate penalty */
        inactivity: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
    }>>, unknown, unknown>;
}>;
export declare const SyncCommitteeRewardsType: import("@sila-chain/ssz").ArrayType<import("@sila-chain/ssz").Type<import("@sila-chain/ssz").ValueOfFields<{
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    reward: import("@sila-chain/ssz").UintNumberType;
}>>, unknown, unknown>;
/**
 * Rewards info for a single block. Every reward value is in Gwei.
 */
export type BlockRewards = ValueOf<typeof BlockRewardsType>;
/**
 * Rewards for a single set of (ideal or actual depending on usage) attestations. Reward value is in Gwei
 */
export type AttestationsReward = ValueOf<typeof AttestationsRewardType>;
/**
 * Rewards info for ideal attestations ie. Maximum rewards could be earned by making timely head, target and source vote.
 * `effectiveBalance` is in Gwei
 */
export type IdealAttestationsReward = ValueOf<typeof IdealAttestationsRewardsType>;
/**
 * Rewards info for actual attestations
 */
export type TotalAttestationsReward = ValueOf<typeof TotalAttestationsRewardsType>;
export type AttestationsRewards = ValueOf<typeof AttestationsRewardsType>;
/**
 * Rewards info for sync committee participation. Every reward value is in Gwei.
 * Note: In the case that block proposer is present in `SyncCommitteeRewards`, the reward value only reflects rewards for
 * participating in sync committee. Please refer to `BlockRewards.syncAggregate` for rewards of proposer including sync committee
 * outputs into their block
 */
export type SyncCommitteeRewards = ValueOf<typeof SyncCommitteeRewardsType>;
//# sourceMappingURL=rewards.d.ts.map