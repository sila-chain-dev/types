import { BitVectorType, ContainerType, ListBasicType, ListCompositeType, VectorCompositeType } from "@sila-chain/ssz";
export declare const SyncSubnets: BitVectorType;
export declare const FinalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const CurrentSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const NextSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const Metadata: ContainerType<{
    seqNumber: import("@sila-chain/ssz").UintBigintType;
    attnets: BitVectorType;
    syncnets: BitVectorType;
}>;
export declare const SyncCommittee: ContainerType<{
    pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SyncCommitteeMessage: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SyncCommitteeContribution: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    subcommitteeIndex: import("@sila-chain/ssz").UintNumberType;
    aggregationBits: BitVectorType;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const ContributionAndProof: ContainerType<{
    aggregatorIndex: import("@sila-chain/ssz").UintNumberType;
    contribution: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        subcommitteeIndex: import("@sila-chain/ssz").UintNumberType;
        aggregationBits: BitVectorType;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    selectionProof: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedContributionAndProof: ContainerType<{
    message: ContainerType<{
        aggregatorIndex: import("@sila-chain/ssz").UintNumberType;
        contribution: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            subcommitteeIndex: import("@sila-chain/ssz").UintNumberType;
            aggregationBits: BitVectorType;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        selectionProof: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SyncAggregatorSelectionData: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    subcommitteeIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const SyncCommitteeBits: BitVectorType;
export declare const SyncAggregate: ContainerType<{
    syncCommitteeBits: BitVectorType;
    syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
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
        aggregationBits: import("@sila-chain/ssz").BitListType;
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
    syncAggregate: ContainerType<{
        syncCommitteeBits: BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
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
            aggregationBits: import("@sila-chain/ssz").BitListType;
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
        syncAggregate: ContainerType<{
            syncCommitteeBits: BitVectorType;
            syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
        }>;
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
                aggregationBits: import("@sila-chain/ssz").BitListType;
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
            syncAggregate: ContainerType<{
                syncCommitteeBits: BitVectorType;
                syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const EpochParticipation: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
export declare const InactivityScores: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
    validators: ListCompositeType<import("../phase0/validator.ts").ValidatorNodeStructType>;
    balances: import("@sila-chain/ssz").ListUintNum64Type;
    randaoMixes: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    slashings: import("@sila-chain/ssz").VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
    previousEpochParticipation: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentEpochParticipation: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
    inactivityScores: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const LightClientHeader: ContainerType<{
    beacon: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
}>;
export declare const LightClientBootstrap: ContainerType<{
    header: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    currentSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    currentSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
}>;
export declare const LightClientUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    nextSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    finalizedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientFinalityUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    finalizedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientOptimisticUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
    }>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientUpdatesByRange: ContainerType<{
    startPeriod: import("@sila-chain/ssz").UintNumberType;
    count: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientStore: ContainerType<{
    snapshot: ContainerType<{
        header: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: import("@sila-chain/ssz").ByteVectorType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                bodyRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        currentSyncCommittee: ContainerType<{
            pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
            aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
        }>;
        currentSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    }>;
    validUpdates: ListCompositeType<ContainerType<{
        attestedHeader: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: import("@sila-chain/ssz").ByteVectorType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                bodyRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        nextSyncCommittee: ContainerType<{
            pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
            aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
        }>;
        nextSyncCommitteeBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        finalizedHeader: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: import("@sila-chain/ssz").ByteVectorType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                bodyRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
        }>;
        finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        syncAggregate: ContainerType<{
            syncCommitteeBits: BitVectorType;
            syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signatureSlot: import("@sila-chain/ssz").UintNumberType;
    }>>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map