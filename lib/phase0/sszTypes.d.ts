import { BitListType, BitVectorType, ContainerType, ListBasicType, ListCompositeType, ListUintNum64Type, VectorBasicType, VectorCompositeType } from "@sila-chain/ssz";
export declare const AttestationSubnets: BitVectorType;
/** BeaconBlockHeader where slot is bounded by the clock, and values above it are invalid */
export declare const BeaconBlockHeader: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    parentRoot: import("@sila-chain/ssz").ByteVectorType;
    stateRoot: import("@sila-chain/ssz").ByteVectorType;
    bodyRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
/** BeaconBlockHeader where slot is NOT bounded by the clock, i.e. slashings. So slot is a bigint. */
export declare const BeaconBlockHeaderBigint: ContainerType<{
    slot: import("@sila-chain/ssz").UintBigintType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    parentRoot: import("@sila-chain/ssz").ByteVectorType;
    stateRoot: import("@sila-chain/ssz").ByteVectorType;
    bodyRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedBeaconBlockHeader: ContainerType<{
    message: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
/** Same as `SignedBeaconBlockHeader` but slot is not bounded by the clock and must be a bigint */
export declare const SignedBeaconBlockHeaderBigint: ContainerType<{
    message: ContainerType<{
        slot: import("@sila-chain/ssz").UintBigintType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
/** Checkpoint where epoch is bounded by the clock, and values above it are invalid */
export declare const Checkpoint: ContainerType<{
    epoch: import("@sila-chain/ssz").UintNumberType;
    root: import("@sila-chain/ssz").ByteVectorType;
}>;
/** Checkpoint where epoch is NOT bounded by the clock, so must be a bigint */
export declare const CheckpointBigint: ContainerType<{
    epoch: import("@sila-chain/ssz").UintBigintType;
    root: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const CommitteeBits: BitListType;
export declare const CommitteeIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
export declare const DepositMessage: ContainerType<{
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
    amount: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const DepositData: ContainerType<{
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
    amount: import("@sila-chain/ssz").UintNumberType;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const DepositDataRootList: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const DepositEvent: ContainerType<{
    depositData: ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    index: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Sil1Data: ContainerType<{
    depositRoot: import("@sila-chain/ssz").ByteVectorType;
    depositCount: import("@sila-chain/ssz").UintNumberType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const Sil1DataVotes: ListCompositeType<ContainerType<{
    depositRoot: import("@sila-chain/ssz").ByteVectorType;
    depositCount: import("@sila-chain/ssz").UintNumberType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
}>>;
export declare const Sil1DataOrdered: ContainerType<{
    depositRoot: import("@sila-chain/ssz").ByteVectorType;
    depositCount: import("@sila-chain/ssz").UintNumberType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
}>;
/** Spec'ed but only used in sila as a type */
export declare const Sil1Block: ContainerType<{
    timestamp: import("@sila-chain/ssz").UintNumberType;
    depositRoot: import("@sila-chain/ssz").ByteVectorType;
    depositCount: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Fork: ContainerType<{
    previousVersion: import("@sila-chain/ssz").ByteVectorType;
    currentVersion: import("@sila-chain/ssz").ByteVectorType;
    epoch: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const ForkData: ContainerType<{
    currentVersion: import("@sila-chain/ssz").ByteVectorType;
    genesisValidatorsRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const ENRForkID: ContainerType<{
    forkDigest: import("@sila-chain/ssz").ByteVectorType;
    nextForkVersion: import("@sila-chain/ssz").ByteVectorType;
    nextForkEpoch: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const HistoricalBlockRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const HistoricalStateRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const HistoricalBatch: ContainerType<{
    blockRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    stateRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
}>;
/**
 * Non-spec'ed helper type to allow efficient hashing in epoch transition.
 * This type is like a 'Header' of HistoricalBatch where its fields are hashed.
 */
export declare const HistoricalBatchRoots: ContainerType<{
    blockRoots: import("@sila-chain/ssz").ByteVectorType;
    stateRoots: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const Validator: import("./validator.js").ValidatorNodeStructType;
export declare const Validators: ListCompositeType<import("./validator.js").ValidatorNodeStructType>;
export declare const Balances: ListUintNum64Type;
export declare const RandaoMixes: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
/**
 * This is initially a Gwei (BigInt) vector, however since Nov 2023 it's converted to UintNum64 (number) vector in the state transition because:
 * - state.slashings[nextEpoch % EPOCHS_PER_SLASHINGS_VECTOR] is reset per epoch in processSlashingsReset()
 * - max slashed validators per epoch is SLOTS_PER_EPOCH * MAX_ATTESTER_SLASHINGS * MAX_VALIDATORS_PER_COMMITTEE which is 32 * 2 * 2048 = 131072 on sila-mainnet
 * - with that and 32_000_000_000 MAX_EFFECTIVE_BALANCE or 2048_000_000_000 MAX_EFFECTIVE_BALANCE_ELECTRA, it still fits in a number given that Math.floor(Number.MAX_SAFE_INTEGER / 32_000_000_000) = 281474
 * - we don't need to compute the total slashings from state.slashings, it's handled by totalSlashingsByIncrement in EpochCache
 */
export declare const Slashings: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
export declare const JustificationBits: BitVectorType;
export declare const AttestationData: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    index: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    source: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
    target: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
/** Same as `AttestationData` but epoch, slot and index are not bounded and must be a bigint */
export declare const AttestationDataBigint: ContainerType<{
    slot: import("@sila-chain/ssz").UintBigintType;
    index: import("@sila-chain/ssz").UintBigintType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    source: ContainerType<{
        epoch: import("@sila-chain/ssz").UintBigintType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
    target: ContainerType<{
        epoch: import("@sila-chain/ssz").UintBigintType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const IndexedAttestation: ContainerType<{
    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        index: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
/** Same as `IndexedAttestation` but epoch, slot and index are not bounded and must be a bigint */
export declare const IndexedAttestationBigint: ContainerType<{
    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintBigintType;
        index: import("@sila-chain/ssz").UintBigintType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintBigintType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintBigintType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const PendingAttestation: ContainerType<{
    aggregationBits: BitListType;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        index: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    inclusionDelay: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const SigningData: ContainerType<{
    objectRoot: import("@sila-chain/ssz").ByteVectorType;
    domain: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const Attestation: ContainerType<{
    aggregationBits: BitListType;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        index: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SingleAttestation: ContainerType<{
    aggregationBits: BitListType;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        index: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const AttesterSlashing: ContainerType<{
    attestation1: ContainerType<{
        attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintBigintType;
            index: import("@sila-chain/ssz").UintBigintType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintBigintType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintBigintType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    attestation2: ContainerType<{
        attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintBigintType;
            index: import("@sila-chain/ssz").UintBigintType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintBigintType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintBigintType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const Deposit: ContainerType<{
    proof: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    data: ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const ProposerSlashing: ContainerType<{
    signedHeader1: ContainerType<{
        message: ContainerType<{
            slot: import("@sila-chain/ssz").UintBigintType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signedHeader2: ContainerType<{
        message: ContainerType<{
            slot: import("@sila-chain/ssz").UintBigintType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const VoluntaryExit: ContainerType<{
    epoch: import("@sila-chain/ssz").UintNumberType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const SignedVoluntaryExit: ContainerType<{
    message: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BeaconBlockBody: ContainerType<{
    randaoReveal: import("@sila-chain/ssz").ByteVectorType;
    sil1Data: ContainerType<{
        depositRoot: import("@sila-chain/ssz").ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
    }>;
    graffiti: import("@sila-chain/ssz").ByteVectorType;
    proposerSlashings: ListCompositeType<ContainerType<{
        signedHeader1: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: import("@sila-chain/ssz").ByteVectorType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                bodyRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signedHeader2: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: import("@sila-chain/ssz").ByteVectorType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                bodyRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>>;
    attesterSlashings: ListCompositeType<ContainerType<{
        attestation1: ContainerType<{
            attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        attestation2: ContainerType<{
            attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>>;
    attestations: ListCompositeType<ContainerType<{
        aggregationBits: BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    deposits: ListCompositeType<ContainerType<{
        proof: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        data: ContainerType<{
            pubkey: import("@sila-chain/ssz").ByteVectorType;
            withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>>;
    voluntaryExits: ListCompositeType<ContainerType<{
        message: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
}>;
export declare const BeaconBlock: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    parentRoot: import("@sila-chain/ssz").ByteVectorType;
    stateRoot: import("@sila-chain/ssz").ByteVectorType;
    body: ContainerType<{
        randaoReveal: import("@sila-chain/ssz").ByteVectorType;
        sil1Data: ContainerType<{
            depositRoot: import("@sila-chain/ssz").ByteVectorType;
            depositCount: import("@sila-chain/ssz").UintNumberType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
        }>;
        graffiti: import("@sila-chain/ssz").ByteVectorType;
        proposerSlashings: ListCompositeType<ContainerType<{
            signedHeader1: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: import("@sila-chain/ssz").ByteVectorType;
                    stateRoot: import("@sila-chain/ssz").ByteVectorType;
                    bodyRoot: import("@sila-chain/ssz").ByteVectorType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
            signedHeader2: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: import("@sila-chain/ssz").ByteVectorType;
                    stateRoot: import("@sila-chain/ssz").ByteVectorType;
                    bodyRoot: import("@sila-chain/ssz").ByteVectorType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>>;
        attesterSlashings: ListCompositeType<ContainerType<{
            attestation1: ContainerType<{
                attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
            attestation2: ContainerType<{
                attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>>;
        attestations: ListCompositeType<ContainerType<{
            aggregationBits: BitListType;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                index: import("@sila-chain/ssz").UintNumberType;
                beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        deposits: ListCompositeType<ContainerType<{
            proof: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
            data: ContainerType<{
                pubkey: import("@sila-chain/ssz").ByteVectorType;
                withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>>;
        voluntaryExits: ListCompositeType<ContainerType<{
            message: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
    }>;
}>;
export declare const SignedBeaconBlock: ContainerType<{
    message: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        body: ContainerType<{
            randaoReveal: import("@sila-chain/ssz").ByteVectorType;
            sil1Data: ContainerType<{
                depositRoot: import("@sila-chain/ssz").ByteVectorType;
                depositCount: import("@sila-chain/ssz").UintNumberType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
            }>;
            graffiti: import("@sila-chain/ssz").ByteVectorType;
            proposerSlashings: ListCompositeType<ContainerType<{
                signedHeader1: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: import("@sila-chain/ssz").ByteVectorType;
                        stateRoot: import("@sila-chain/ssz").ByteVectorType;
                        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>;
                signedHeader2: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: import("@sila-chain/ssz").ByteVectorType;
                        stateRoot: import("@sila-chain/ssz").ByteVectorType;
                        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>>;
            attesterSlashings: ListCompositeType<ContainerType<{
                attestation1: ContainerType<{
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: import("@sila-chain/ssz").ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: import("@sila-chain/ssz").ByteVectorType;
                        }>;
                    }>;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>;
                attestation2: ContainerType<{
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: import("@sila-chain/ssz").ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: import("@sila-chain/ssz").ByteVectorType;
                        }>;
                    }>;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>>;
            attestations: ListCompositeType<ContainerType<{
                aggregationBits: BitListType;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintNumberType;
                    index: import("@sila-chain/ssz").UintNumberType;
                    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: import("@sila-chain/ssz").ByteVectorType;
                    }>;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            deposits: ListCompositeType<ContainerType<{
                proof: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
                data: ContainerType<{
                    pubkey: import("@sila-chain/ssz").ByteVectorType;
                    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>>;
            voluntaryExits: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const EpochAttestations: ListCompositeType<ContainerType<{
    aggregationBits: BitListType;
    data: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        index: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        source: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
        target: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            root: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    inclusionDelay: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
}>>;
export declare const BeaconState: ContainerType<{
    genesisTime: import("@sila-chain/ssz").UintNumberType;
    genesisValidatorsRoot: import("@sila-chain/ssz").ByteVectorType;
    slot: import("@sila-chain/ssz").UintNumberType;
    fork: ContainerType<{
        previousVersion: import("@sila-chain/ssz").ByteVectorType;
        currentVersion: import("@sila-chain/ssz").ByteVectorType;
        epoch: import("@sila-chain/ssz").UintNumberType;
    }>;
    latestBlockHeader: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    blockRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    stateRoots: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    historicalRoots: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    sil1Data: ContainerType<{
        depositRoot: import("@sila-chain/ssz").ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
    }>;
    sil1DataVotes: ListCompositeType<ContainerType<{
        depositRoot: import("@sila-chain/ssz").ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    sil1DepositIndex: import("@sila-chain/ssz").UintNumberType;
    validators: ListCompositeType<import("./validator.js").ValidatorNodeStructType>;
    balances: ListUintNum64Type;
    randaoMixes: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    slashings: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
    previousEpochAttestations: ListCompositeType<ContainerType<{
        aggregationBits: BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        inclusionDelay: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
    }>>;
    currentEpochAttestations: ListCompositeType<ContainerType<{
        aggregationBits: BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        inclusionDelay: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
    }>>;
    justificationBits: BitVectorType;
    previousJustifiedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
    currentJustifiedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
    finalizedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const CommitteeAssignment: ContainerType<{
    validators: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    committeeIndex: import("@sila-chain/ssz").UintNumberType;
    slot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const AggregateAndProof: ContainerType<{
    aggregatorIndex: import("@sila-chain/ssz").UintNumberType;
    aggregate: ContainerType<{
        aggregationBits: BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    selectionProof: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedAggregateAndProof: ContainerType<{
    message: ContainerType<{
        aggregatorIndex: import("@sila-chain/ssz").UintNumberType;
        aggregate: ContainerType<{
            aggregationBits: BitListType;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                index: import("@sila-chain/ssz").UintNumberType;
                beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: import("@sila-chain/ssz").ByteVectorType;
                }>;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        selectionProof: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const Status: ContainerType<{
    forkDigest: import("@sila-chain/ssz").ByteVectorType;
    finalizedRoot: import("@sila-chain/ssz").ByteVectorType;
    finalizedEpoch: import("@sila-chain/ssz").UintNumberType;
    headRoot: import("@sila-chain/ssz").ByteVectorType;
    headSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Goodbye: import("@sila-chain/ssz").UintBigintType;
export declare const Ping: import("@sila-chain/ssz").UintBigintType;
export declare const Metadata: ContainerType<{
    seqNumber: import("@sila-chain/ssz").UintBigintType;
    attnets: BitVectorType;
}>;
export declare const BeaconBlocksByRangeRequest: ContainerType<{
    startSlot: import("@sila-chain/ssz").UintNumberType;
    count: import("@sila-chain/ssz").UintNumberType;
    step: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Genesis: ContainerType<{
    genesisValidatorsRoot: import("@sila-chain/ssz").ByteVectorType;
    genesisTime: import("@sila-chain/ssz").UintNumberType;
    genesisForkVersion: import("@sila-chain/ssz").ByteVectorType;
}>;
//# sourceMappingURL=sszTypes.d.ts.map