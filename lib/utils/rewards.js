import { ContainerType } from "@sila-chain/ssz";
import { UintNum64, ValidatorIndex } from "../sszTypes.js";
import { ArrayOf } from "./array.js";
export const BlockRewardsType = new ContainerType({
    /** Proposer of the block, the proposer index who receives these rewards */
    proposerIndex: ValidatorIndex,
    /** Total block reward, equal to attestations + sync_aggregate + proposer_slashings + attester_slashings */
    total: UintNum64,
    /** Block reward component due to included attestations */
    attestations: UintNum64,
    /** Block reward component due to included sync_aggregate */
    syncAggregate: UintNum64,
    /** Block reward component due to included proposer_slashings */
    proposerSlashings: UintNum64,
    /** Block reward component due to included attester_slashings */
    attesterSlashings: UintNum64,
}, { jsonCase: "sil2" });
export const AttestationsRewardType = new ContainerType({
    /** Reward for head vote. Could be negative to indicate penalty */
    head: UintNum64,
    /** Reward for target vote. Could be negative to indicate penalty */
    target: UintNum64,
    /** Reward for source vote. Could be negative to indicate penalty */
    source: UintNum64,
    /** Inclusion delay reward (phase0 only) */
    inclusionDelay: UintNum64,
    /** Inactivity penalty. Should be a negative number to indicate penalty */
    inactivity: UintNum64,
}, { jsonCase: "sil2" });
export const IdealAttestationsRewardsType = new ContainerType({
    ...AttestationsRewardType.fields,
    effectiveBalance: UintNum64,
}, { jsonCase: "sil2" });
export const TotalAttestationsRewardsType = new ContainerType({
    ...AttestationsRewardType.fields,
    validatorIndex: ValidatorIndex,
}, { jsonCase: "sil2" });
export const AttestationsRewardsType = new ContainerType({
    idealRewards: ArrayOf(IdealAttestationsRewardsType),
    totalRewards: ArrayOf(TotalAttestationsRewardsType),
}, { jsonCase: "sil2" });
export const SyncCommitteeRewardsType = ArrayOf(new ContainerType({
    validatorIndex: ValidatorIndex,
    reward: UintNum64,
}, { jsonCase: "sil2" }));
//# sourceMappingURL=rewards.js.map