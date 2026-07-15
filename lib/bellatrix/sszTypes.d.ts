import { ByteListType, ByteVectorType, ContainerType, ListCompositeType } from "@sila-chain/ssz";
/**
 * ByteList[MAX_BYTES_PER_TRANSACTION]
 *
 * Spec v1.0.1
 */
export declare const Transaction: ByteListType;
/**
 * Union[OpaqueTransaction]
 *
 * Spec v1.0.1
 */
export declare const Transactions: ListCompositeType<ByteListType>;
export declare const CommonExecutionPayloadType: ContainerType<{
    parentHash: ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    stateRoot: ByteVectorType;
    recsiptsRoot: ByteVectorType;
    logsBloom: ByteVectorType;
    prevRandao: ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    gasUsed: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    extraData: ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: ByteVectorType;
}>;
export declare const ExecutionPayload: ContainerType<{
    parentHash: ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    stateRoot: ByteVectorType;
    recsiptsRoot: ByteVectorType;
    logsBloom: ByteVectorType;
    prevRandao: ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    gasUsed: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    extraData: ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: ByteVectorType;
    transactions: ListCompositeType<ByteListType>;
}>;
export declare const ExecutionPayloadHeader: ContainerType<{
    parentHash: ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    stateRoot: ByteVectorType;
    recsiptsRoot: ByteVectorType;
    logsBloom: ByteVectorType;
    prevRandao: ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    gasUsed: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    extraData: ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: ByteVectorType;
    transactionsRoot: ByteVectorType;
}>;
export declare const BeaconBlockBody: ContainerType<{
    randaoReveal: ByteVectorType;
    sil1Data: ContainerType<{
        depositRoot: ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: ByteVectorType;
    }>;
    graffiti: ByteVectorType;
    proposerSlashings: ListCompositeType<ContainerType<{
        signedHeader1: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            signature: ByteVectorType;
        }>;
        signedHeader2: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            signature: ByteVectorType;
        }>;
    }>>;
    attesterSlashings: ListCompositeType<ContainerType<{
        attestation1: ContainerType<{
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>;
        attestation2: ContainerType<{
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>;
    }>>;
    attestations: ListCompositeType<ContainerType<{
        aggregationBits: import("@sila-chain/ssz").BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: ByteVectorType;
            }>;
        }>;
        signature: ByteVectorType;
    }>>;
    deposits: ListCompositeType<ContainerType<{
        proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
        data: ContainerType<{
            pubkey: ByteVectorType;
            withdrawalCredentials: ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: ByteVectorType;
        }>;
    }>>;
    voluntaryExits: ListCompositeType<ContainerType<{
        message: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
        }>;
        signature: ByteVectorType;
    }>>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: ByteVectorType;
    }>;
    executionPayload: ContainerType<{
        parentHash: ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: ByteVectorType;
        recsiptsRoot: ByteVectorType;
        logsBloom: ByteVectorType;
        prevRandao: ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactions: ListCompositeType<ByteListType>;
    }>;
}>;
export declare const BeaconBlock: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    parentRoot: ByteVectorType;
    stateRoot: ByteVectorType;
    body: ContainerType<{
        randaoReveal: ByteVectorType;
        sil1Data: ContainerType<{
            depositRoot: ByteVectorType;
            depositCount: import("@sila-chain/ssz").UintNumberType;
            blockHash: ByteVectorType;
        }>;
        graffiti: ByteVectorType;
        proposerSlashings: ListCompositeType<ContainerType<{
            signedHeader1: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: ByteVectorType;
                    stateRoot: ByteVectorType;
                    bodyRoot: ByteVectorType;
                }>;
                signature: ByteVectorType;
            }>;
            signedHeader2: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: ByteVectorType;
                    stateRoot: ByteVectorType;
                    bodyRoot: ByteVectorType;
                }>;
                signature: ByteVectorType;
            }>;
        }>>;
        attesterSlashings: ListCompositeType<ContainerType<{
            attestation1: ContainerType<{
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>;
            attestation2: ContainerType<{
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>;
        }>>;
        attestations: ListCompositeType<ContainerType<{
            aggregationBits: import("@sila-chain/ssz").BitListType;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                index: import("@sila-chain/ssz").UintNumberType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>>;
        deposits: ListCompositeType<ContainerType<{
            proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
            data: ContainerType<{
                pubkey: ByteVectorType;
                withdrawalCredentials: ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: ByteVectorType;
            }>;
        }>>;
        voluntaryExits: ListCompositeType<ContainerType<{
            message: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
            }>;
            signature: ByteVectorType;
        }>>;
        syncAggregate: ContainerType<{
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: ByteVectorType;
        }>;
        executionPayload: ContainerType<{
            parentHash: ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: ByteVectorType;
            recsiptsRoot: ByteVectorType;
            logsBloom: ByteVectorType;
            prevRandao: ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactions: ListCompositeType<ByteListType>;
        }>;
    }>;
}>;
export declare const SignedBeaconBlock: ContainerType<{
    message: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: ByteVectorType;
        stateRoot: ByteVectorType;
        body: ContainerType<{
            randaoReveal: ByteVectorType;
            sil1Data: ContainerType<{
                depositRoot: ByteVectorType;
                depositCount: import("@sila-chain/ssz").UintNumberType;
                blockHash: ByteVectorType;
            }>;
            graffiti: ByteVectorType;
            proposerSlashings: ListCompositeType<ContainerType<{
                signedHeader1: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: ByteVectorType;
                        stateRoot: ByteVectorType;
                        bodyRoot: ByteVectorType;
                    }>;
                    signature: ByteVectorType;
                }>;
                signedHeader2: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: ByteVectorType;
                        stateRoot: ByteVectorType;
                        bodyRoot: ByteVectorType;
                    }>;
                    signature: ByteVectorType;
                }>;
            }>>;
            attesterSlashings: ListCompositeType<ContainerType<{
                attestation1: ContainerType<{
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                    }>;
                    signature: ByteVectorType;
                }>;
                attestation2: ContainerType<{
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                    }>;
                    signature: ByteVectorType;
                }>;
            }>>;
            attestations: ListCompositeType<ContainerType<{
                aggregationBits: import("@sila-chain/ssz").BitListType;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintNumberType;
                    index: import("@sila-chain/ssz").UintNumberType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>>;
            deposits: ListCompositeType<ContainerType<{
                proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
                data: ContainerType<{
                    pubkey: ByteVectorType;
                    withdrawalCredentials: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: ByteVectorType;
                }>;
            }>>;
            voluntaryExits: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                }>;
                signature: ByteVectorType;
            }>>;
            syncAggregate: ContainerType<{
                syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
                syncCommitteeSignature: ByteVectorType;
            }>;
            executionPayload: ContainerType<{
                parentHash: ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: ByteVectorType;
                recsiptsRoot: ByteVectorType;
                logsBloom: ByteVectorType;
                prevRandao: ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: ByteVectorType;
                transactions: ListCompositeType<ByteListType>;
            }>;
        }>;
    }>;
    signature: ByteVectorType;
}>;
export declare const PowBlock: ContainerType<{
    blockHash: ByteVectorType;
    parentHash: ByteVectorType;
    totalDifficulty: import("@sila-chain/ssz").UintBigintType;
}>;
export declare const BeaconState: ContainerType<{
    genesisTime: import("@sila-chain/ssz").UintNumberType;
    genesisValidatorsRoot: ByteVectorType;
    slot: import("@sila-chain/ssz").UintNumberType;
    fork: ContainerType<{
        previousVersion: ByteVectorType;
        currentVersion: ByteVectorType;
        epoch: import("@sila-chain/ssz").UintNumberType;
    }>;
    latestBlockHeader: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: ByteVectorType;
        stateRoot: ByteVectorType;
        bodyRoot: ByteVectorType;
    }>;
    blockRoots: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
    stateRoots: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
    historicalRoots: ListCompositeType<ByteVectorType>;
    sil1Data: ContainerType<{
        depositRoot: ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: ByteVectorType;
    }>;
    sil1DataVotes: ListCompositeType<ContainerType<{
        depositRoot: ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: ByteVectorType;
    }>>;
    sil1DepositIndex: import("@sila-chain/ssz").UintNumberType;
    validators: ListCompositeType<import("../phase0/validator.ts").ValidatorNodeStructType>;
    balances: import("@sila-chain/ssz").ListUintNum64Type;
    randaoMixes: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
    slashings: import("@sila-chain/ssz").VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
    previousEpochParticipation: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentEpochParticipation: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    justificationBits: import("@sila-chain/ssz").BitVectorType;
    previousJustifiedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: ByteVectorType;
    }>;
    currentJustifiedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: ByteVectorType;
    }>;
    finalizedCheckpoint: ContainerType<{
        epoch: import("@sila-chain/ssz").UintNumberType;
        root: ByteVectorType;
    }>;
    inactivityScores: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentSyncCommittee: ContainerType<{
        pubkeys: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
        aggregatePubkey: ByteVectorType;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
        aggregatePubkey: ByteVectorType;
    }>;
    latestExecutionPayloadHeader: ContainerType<{
        parentHash: ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: ByteVectorType;
        recsiptsRoot: ByteVectorType;
        logsBloom: ByteVectorType;
        prevRandao: ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
    }>;
}>;
export declare const BlindedBeaconBlockBody: ContainerType<{
    randaoReveal: ByteVectorType;
    sil1Data: ContainerType<{
        depositRoot: ByteVectorType;
        depositCount: import("@sila-chain/ssz").UintNumberType;
        blockHash: ByteVectorType;
    }>;
    graffiti: ByteVectorType;
    proposerSlashings: ListCompositeType<ContainerType<{
        signedHeader1: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            signature: ByteVectorType;
        }>;
        signedHeader2: ContainerType<{
            message: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            signature: ByteVectorType;
        }>;
    }>>;
    attesterSlashings: ListCompositeType<ContainerType<{
        attestation1: ContainerType<{
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>;
        attestation2: ContainerType<{
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintBigintType;
                index: import("@sila-chain/ssz").UintBigintType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintBigintType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>;
    }>>;
    attestations: ListCompositeType<ContainerType<{
        aggregationBits: import("@sila-chain/ssz").BitListType;
        data: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            index: import("@sila-chain/ssz").UintNumberType;
            beaconBlockRoot: ByteVectorType;
            source: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: ByteVectorType;
            }>;
            target: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                root: ByteVectorType;
            }>;
        }>;
        signature: ByteVectorType;
    }>>;
    deposits: ListCompositeType<ContainerType<{
        proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
        data: ContainerType<{
            pubkey: ByteVectorType;
            withdrawalCredentials: ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: ByteVectorType;
        }>;
    }>>;
    voluntaryExits: ListCompositeType<ContainerType<{
        message: ContainerType<{
            epoch: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
        }>;
        signature: ByteVectorType;
    }>>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: ByteVectorType;
    }>;
    executionPayloadHeader: ContainerType<{
        parentHash: ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: ByteVectorType;
        recsiptsRoot: ByteVectorType;
        logsBloom: ByteVectorType;
        prevRandao: ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
    }>;
}>;
export declare const BlindedBeaconBlock: ContainerType<{
    slot: import("@sila-chain/ssz").UintNumberType;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    parentRoot: ByteVectorType;
    stateRoot: ByteVectorType;
    body: ContainerType<{
        randaoReveal: ByteVectorType;
        sil1Data: ContainerType<{
            depositRoot: ByteVectorType;
            depositCount: import("@sila-chain/ssz").UintNumberType;
            blockHash: ByteVectorType;
        }>;
        graffiti: ByteVectorType;
        proposerSlashings: ListCompositeType<ContainerType<{
            signedHeader1: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: ByteVectorType;
                    stateRoot: ByteVectorType;
                    bodyRoot: ByteVectorType;
                }>;
                signature: ByteVectorType;
            }>;
            signedHeader2: ContainerType<{
                message: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    proposerIndex: import("@sila-chain/ssz").UintNumberType;
                    parentRoot: ByteVectorType;
                    stateRoot: ByteVectorType;
                    bodyRoot: ByteVectorType;
                }>;
                signature: ByteVectorType;
            }>;
        }>>;
        attesterSlashings: ListCompositeType<ContainerType<{
            attestation1: ContainerType<{
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>;
            attestation2: ContainerType<{
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintBigintType;
                    index: import("@sila-chain/ssz").UintBigintType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintBigintType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>;
        }>>;
        attestations: ListCompositeType<ContainerType<{
            aggregationBits: import("@sila-chain/ssz").BitListType;
            data: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                index: import("@sila-chain/ssz").UintNumberType;
                beaconBlockRoot: ByteVectorType;
                source: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: ByteVectorType;
                }>;
                target: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    root: ByteVectorType;
                }>;
            }>;
            signature: ByteVectorType;
        }>>;
        deposits: ListCompositeType<ContainerType<{
            proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
            data: ContainerType<{
                pubkey: ByteVectorType;
                withdrawalCredentials: ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: ByteVectorType;
            }>;
        }>>;
        voluntaryExits: ListCompositeType<ContainerType<{
            message: ContainerType<{
                epoch: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
            }>;
            signature: ByteVectorType;
        }>>;
        syncAggregate: ContainerType<{
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: ByteVectorType;
        }>;
        executionPayloadHeader: ContainerType<{
            parentHash: ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: ByteVectorType;
            recsiptsRoot: ByteVectorType;
            logsBloom: ByteVectorType;
            prevRandao: ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactionsRoot: ByteVectorType;
        }>;
    }>;
}>;
export declare const SignedBlindedBeaconBlock: ContainerType<{
    message: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: ByteVectorType;
        stateRoot: ByteVectorType;
        body: ContainerType<{
            randaoReveal: ByteVectorType;
            sil1Data: ContainerType<{
                depositRoot: ByteVectorType;
                depositCount: import("@sila-chain/ssz").UintNumberType;
                blockHash: ByteVectorType;
            }>;
            graffiti: ByteVectorType;
            proposerSlashings: ListCompositeType<ContainerType<{
                signedHeader1: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: ByteVectorType;
                        stateRoot: ByteVectorType;
                        bodyRoot: ByteVectorType;
                    }>;
                    signature: ByteVectorType;
                }>;
                signedHeader2: ContainerType<{
                    message: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        proposerIndex: import("@sila-chain/ssz").UintNumberType;
                        parentRoot: ByteVectorType;
                        stateRoot: ByteVectorType;
                        bodyRoot: ByteVectorType;
                    }>;
                    signature: ByteVectorType;
                }>;
            }>>;
            attesterSlashings: ListCompositeType<ContainerType<{
                attestation1: ContainerType<{
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                    }>;
                    signature: ByteVectorType;
                }>;
                attestation2: ContainerType<{
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
                    data: ContainerType<{
                        slot: import("@sila-chain/ssz").UintBigintType;
                        index: import("@sila-chain/ssz").UintBigintType;
                        beaconBlockRoot: ByteVectorType;
                        source: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                        target: ContainerType<{
                            epoch: import("@sila-chain/ssz").UintBigintType;
                            root: ByteVectorType;
                        }>;
                    }>;
                    signature: ByteVectorType;
                }>;
            }>>;
            attestations: ListCompositeType<ContainerType<{
                aggregationBits: import("@sila-chain/ssz").BitListType;
                data: ContainerType<{
                    slot: import("@sila-chain/ssz").UintNumberType;
                    index: import("@sila-chain/ssz").UintNumberType;
                    beaconBlockRoot: ByteVectorType;
                    source: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: ByteVectorType;
                    }>;
                    target: ContainerType<{
                        epoch: import("@sila-chain/ssz").UintNumberType;
                        root: ByteVectorType;
                    }>;
                }>;
                signature: ByteVectorType;
            }>>;
            deposits: ListCompositeType<ContainerType<{
                proof: import("@sila-chain/ssz").VectorCompositeType<ByteVectorType>;
                data: ContainerType<{
                    pubkey: ByteVectorType;
                    withdrawalCredentials: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: ByteVectorType;
                }>;
            }>>;
            voluntaryExits: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    epoch: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                }>;
                signature: ByteVectorType;
            }>>;
            syncAggregate: ContainerType<{
                syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
                syncCommitteeSignature: ByteVectorType;
            }>;
            executionPayloadHeader: ContainerType<{
                parentHash: ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: ByteVectorType;
                recsiptsRoot: ByteVectorType;
                logsBloom: ByteVectorType;
                prevRandao: ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: ByteVectorType;
                transactionsRoot: ByteVectorType;
            }>;
        }>;
    }>;
    signature: ByteVectorType;
}>;
export declare const ValidatorRegistrationV1: ContainerType<{
    feeRecipient: import("../index.ts").ExecutionAddressType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    pubkey: ByteVectorType;
}>;
export declare const SignedValidatorRegistrationV1: ContainerType<{
    message: ContainerType<{
        feeRecipient: import("../index.ts").ExecutionAddressType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        pubkey: ByteVectorType;
    }>;
    signature: ByteVectorType;
}>;
export declare const BuilderBid: ContainerType<{
    header: ContainerType<{
        parentHash: ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: ByteVectorType;
        recsiptsRoot: ByteVectorType;
        logsBloom: ByteVectorType;
        prevRandao: ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
    }>;
    value: import("@sila-chain/ssz").UintBigintType;
    pubkey: ByteVectorType;
}>;
export declare const SignedBuilderBid: ContainerType<{
    message: ContainerType<{
        header: ContainerType<{
            parentHash: ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: ByteVectorType;
            recsiptsRoot: ByteVectorType;
            logsBloom: ByteVectorType;
            prevRandao: ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactionsRoot: ByteVectorType;
        }>;
        value: import("@sila-chain/ssz").UintBigintType;
        pubkey: ByteVectorType;
    }>;
    signature: ByteVectorType;
}>;
export declare const PayloadAttributes: ContainerType<{
    timestamp: import("@sila-chain/ssz").UintNumberType;
    prevRandao: ByteVectorType;
    suggestedFeeRecipient: import("../utils/stringType.js").StringType<string>;
}>;
export declare const SSEPayloadAttributesCommon: ContainerType<{
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    proposalSlot: import("@sila-chain/ssz").UintNumberType;
    parentBlockNumber: import("@sila-chain/ssz").UintNumberType;
    parentBlockRoot: ByteVectorType;
    parentBlockHash: ByteVectorType;
}>;
export declare const SSEPayloadAttributes: ContainerType<{
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    proposalSlot: import("@sila-chain/ssz").UintNumberType;
    parentBlockNumber: import("@sila-chain/ssz").UintNumberType;
    parentBlockRoot: ByteVectorType;
    parentBlockHash: ByteVectorType;
    payloadAttributes: ContainerType<{
        timestamp: import("@sila-chain/ssz").UintNumberType;
        prevRandao: ByteVectorType;
        suggestedFeeRecipient: import("../utils/stringType.js").StringType<string>;
    }>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map