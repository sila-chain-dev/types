import { ByteVectorType, ContainerType, ListBasicType, ListCompositeType, VectorBasicType, VectorCompositeType } from "@sila-chain/ssz";
export declare const KZGProof: ByteVectorType;
export declare const Blob: ByteVectorType;
export declare const Metadata: ContainerType<{
    seqNumber: import("@sila-chain/ssz").UintBigintType;
    attnets: import("@sila-chain/ssz").BitVectorType;
    syncnets: import("@sila-chain/ssz").BitVectorType;
    custodyGroupCount: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Status: ContainerType<{
    forkDigest: ByteVectorType;
    finalizedRoot: ByteVectorType;
    finalizedEpoch: import("@sila-chain/ssz").UintNumberType;
    headRoot: ByteVectorType;
    headSlot: import("@sila-chain/ssz").UintNumberType;
    earliestAvailableSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const Cell: ByteVectorType;
export declare const DataColumn: ListCompositeType<ByteVectorType>;
export declare const DataColumns: ListCompositeType<ListCompositeType<ByteVectorType>>;
export declare const ExtendedMatrix: ListCompositeType<ByteVectorType>;
export declare const KzgCommitmentsInclusionProof: VectorCompositeType<ByteVectorType>;
export declare const KZGProofs: ListCompositeType<ByteVectorType>;
export declare const ProposerLookahead: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
export declare const DataColumnSidecar: ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    column: ListCompositeType<ByteVectorType>;
    kzgCommitments: ListCompositeType<ByteVectorType>;
    kzgProofs: ListCompositeType<ByteVectorType>;
    signedBlockHeader: ContainerType<{
        message: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        signature: ByteVectorType;
    }>;
    kzgCommitmentsInclusionProof: VectorCompositeType<ByteVectorType>;
}>;
export declare const DataColumnSidecars: ListCompositeType<ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    column: ListCompositeType<ByteVectorType>;
    kzgCommitments: ListCompositeType<ByteVectorType>;
    kzgProofs: ListCompositeType<ByteVectorType>;
    signedBlockHeader: ContainerType<{
        message: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        signature: ByteVectorType;
    }>;
    kzgCommitmentsInclusionProof: VectorCompositeType<ByteVectorType>;
}>>;
export declare const MatrixEntry: ContainerType<{
    cell: ByteVectorType;
    kzgProof: ByteVectorType;
    columnIndex: import("@sila-chain/ssz").UintNumberType;
    rowIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const DataColumnsByRootIdentifier: ContainerType<{
    blockRoot: ByteVectorType;
    columns: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
}>;
export declare const DataColumnSidecarsByRangeRequest: ContainerType<{
    startSlot: import("@sila-chain/ssz").UintNumberType;
    count: import("@sila-chain/ssz").UintNumberType;
    columns: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
}>;
export declare const BeaconBlocksByHeadRequest: ContainerType<{
    beaconRoot: ByteVectorType;
    count: import("@sila-chain/ssz").UintNumberType;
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
                attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
            committeeBits: import("@sila-chain/ssz").BitVectorType;
        }>>;
        deposits: ListCompositeType<ContainerType<{
            proof: VectorCompositeType<ByteVectorType>;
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
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
            withdrawals: ListCompositeType<ContainerType<{
                index: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                address: import("../index.ts").ExecutionAddressType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
            blobGasUsed: import("@sila-chain/ssz").UintBigintType;
            excessBlobGas: import("@sila-chain/ssz").UintBigintType;
        }>;
        blsToExecutionChanges: ListCompositeType<ContainerType<{
            message: ContainerType<{
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                fromBlsPubkey: ByteVectorType;
                toExecutionAddress: import("../index.ts").ExecutionAddressType;
            }>;
            signature: ByteVectorType;
        }>>;
        blobKzgCommitments: ListCompositeType<ByteVectorType>;
        executionRequests: ContainerType<{
            deposits: ListCompositeType<ContainerType<{
                pubkey: ByteVectorType;
                withdrawalCredentials: ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: ByteVectorType;
                index: import("@sila-chain/ssz").UintBigintType;
            }>>;
            withdrawals: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                validatorPubkey: ByteVectorType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
            consolidations: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                sourcePubkey: ByteVectorType;
                targetPubkey: ByteVectorType;
            }>>;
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
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                committeeBits: import("@sila-chain/ssz").BitVectorType;
            }>>;
            deposits: ListCompositeType<ContainerType<{
                proof: VectorCompositeType<ByteVectorType>;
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
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: ByteVectorType;
                transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
                withdrawals: ListCompositeType<ContainerType<{
                    index: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    address: import("../index.ts").ExecutionAddressType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
                blobGasUsed: import("@sila-chain/ssz").UintBigintType;
                excessBlobGas: import("@sila-chain/ssz").UintBigintType;
            }>;
            blsToExecutionChanges: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    fromBlsPubkey: ByteVectorType;
                    toExecutionAddress: import("../index.ts").ExecutionAddressType;
                }>;
                signature: ByteVectorType;
            }>>;
            blobKzgCommitments: ListCompositeType<ByteVectorType>;
            executionRequests: ContainerType<{
                deposits: ListCompositeType<ContainerType<{
                    pubkey: ByteVectorType;
                    withdrawalCredentials: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: ByteVectorType;
                    index: import("@sila-chain/ssz").UintBigintType;
                }>>;
                withdrawals: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    validatorPubkey: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
                consolidations: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    sourcePubkey: ByteVectorType;
                    targetPubkey: ByteVectorType;
                }>>;
            }>;
        }>;
    }>;
    signature: ByteVectorType;
}>;
export declare const BlobsBundle: ContainerType<{
    commitments: ListCompositeType<ByteVectorType>;
    proofs: ListCompositeType<ByteVectorType>;
    blobs: ListCompositeType<ByteVectorType>;
}>;
export declare const ExecutionPayloadAndBlobsBundle: ContainerType<{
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
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
        withdrawals: ListCompositeType<ContainerType<{
            index: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            address: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
        blobGasUsed: import("@sila-chain/ssz").UintBigintType;
        excessBlobGas: import("@sila-chain/ssz").UintBigintType;
    }>;
    blobsBundle: ContainerType<{
        commitments: ListCompositeType<ByteVectorType>;
        proofs: ListCompositeType<ByteVectorType>;
        blobs: ListCompositeType<ByteVectorType>;
    }>;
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
    blockRoots: VectorCompositeType<ByteVectorType>;
    stateRoots: VectorCompositeType<ByteVectorType>;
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
    randaoMixes: VectorCompositeType<ByteVectorType>;
    slashings: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
    previousEpochParticipation: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentEpochParticipation: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
    inactivityScores: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<ByteVectorType>;
        aggregatePubkey: ByteVectorType;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<ByteVectorType>;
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
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
        withdrawalsRoot: ByteVectorType;
        blobGasUsed: import("@sila-chain/ssz").UintBigintType;
        excessBlobGas: import("@sila-chain/ssz").UintBigintType;
    }>;
    nextWithdrawalIndex: import("@sila-chain/ssz").UintNumberType;
    nextWithdrawalValidatorIndex: import("@sila-chain/ssz").UintNumberType;
    historicalSummaries: ListCompositeType<ContainerType<{
        blockSummaryRoot: ByteVectorType;
        stateSummaryRoot: ByteVectorType;
    }>>;
    depositRequestsStartIndex: import("@sila-chain/ssz").UintBigintType;
    depositBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    exitBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    earliestExitEpoch: import("@sila-chain/ssz").UintNumberType;
    consolidationBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    earliestConsolidationEpoch: import("@sila-chain/ssz").UintNumberType;
    pendingDeposits: ListCompositeType<ContainerType<{
        pubkey: ByteVectorType;
        withdrawalCredentials: ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: ByteVectorType;
        slot: import("@sila-chain/ssz").UintNumberType;
    }>>;
    pendingPartialWithdrawals: ListCompositeType<ContainerType<{
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        amount: import("@sila-chain/ssz").UintBigintType;
        withdrawableEpoch: import("@sila-chain/ssz").UintNumberType;
    }>>;
    pendingConsolidations: ListCompositeType<ContainerType<{
        sourceIndex: import("@sila-chain/ssz").UintNumberType;
        targetIndex: import("@sila-chain/ssz").UintNumberType;
    }>>;
    proposerLookahead: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
}>;
export declare const BlockContents: ContainerType<{
    block: ContainerType<{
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
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                committeeBits: import("@sila-chain/ssz").BitVectorType;
            }>>;
            deposits: ListCompositeType<ContainerType<{
                proof: VectorCompositeType<ByteVectorType>;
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
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: ByteVectorType;
                transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
                withdrawals: ListCompositeType<ContainerType<{
                    index: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    address: import("../index.ts").ExecutionAddressType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
                blobGasUsed: import("@sila-chain/ssz").UintBigintType;
                excessBlobGas: import("@sila-chain/ssz").UintBigintType;
            }>;
            blsToExecutionChanges: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    fromBlsPubkey: ByteVectorType;
                    toExecutionAddress: import("../index.ts").ExecutionAddressType;
                }>;
                signature: ByteVectorType;
            }>>;
            blobKzgCommitments: ListCompositeType<ByteVectorType>;
            executionRequests: ContainerType<{
                deposits: ListCompositeType<ContainerType<{
                    pubkey: ByteVectorType;
                    withdrawalCredentials: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: ByteVectorType;
                    index: import("@sila-chain/ssz").UintBigintType;
                }>>;
                withdrawals: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    validatorPubkey: ByteVectorType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
                consolidations: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    sourcePubkey: ByteVectorType;
                    targetPubkey: ByteVectorType;
                }>>;
            }>;
        }>;
    }>;
    kzgProofs: ListCompositeType<ByteVectorType>;
    blobs: ListCompositeType<ByteVectorType>;
}>;
export declare const SignedBlockContents: ContainerType<{
    signedBlock: ContainerType<{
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
                        attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                        attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                    committeeBits: import("@sila-chain/ssz").BitVectorType;
                }>>;
                deposits: ListCompositeType<ContainerType<{
                    proof: VectorCompositeType<ByteVectorType>;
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
                    extraData: import("@sila-chain/ssz").ByteListType;
                    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                    blockHash: ByteVectorType;
                    transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
                    withdrawals: ListCompositeType<ContainerType<{
                        index: import("@sila-chain/ssz").UintNumberType;
                        validatorIndex: import("@sila-chain/ssz").UintNumberType;
                        address: import("../index.ts").ExecutionAddressType;
                        amount: import("@sila-chain/ssz").UintBigintType;
                    }>>;
                    blobGasUsed: import("@sila-chain/ssz").UintBigintType;
                    excessBlobGas: import("@sila-chain/ssz").UintBigintType;
                }>;
                blsToExecutionChanges: ListCompositeType<ContainerType<{
                    message: ContainerType<{
                        validatorIndex: import("@sila-chain/ssz").UintNumberType;
                        fromBlsPubkey: ByteVectorType;
                        toExecutionAddress: import("../index.ts").ExecutionAddressType;
                    }>;
                    signature: ByteVectorType;
                }>>;
                blobKzgCommitments: ListCompositeType<ByteVectorType>;
                executionRequests: ContainerType<{
                    deposits: ListCompositeType<ContainerType<{
                        pubkey: ByteVectorType;
                        withdrawalCredentials: ByteVectorType;
                        amount: import("@sila-chain/ssz").UintNumberType;
                        signature: ByteVectorType;
                        index: import("@sila-chain/ssz").UintBigintType;
                    }>>;
                    withdrawals: ListCompositeType<ContainerType<{
                        sourceAddress: import("../index.ts").ExecutionAddressType;
                        validatorPubkey: ByteVectorType;
                        amount: import("@sila-chain/ssz").UintBigintType;
                    }>>;
                    consolidations: ListCompositeType<ContainerType<{
                        sourceAddress: import("../index.ts").ExecutionAddressType;
                        sourcePubkey: ByteVectorType;
                        targetPubkey: ByteVectorType;
                    }>>;
                }>;
            }>;
        }>;
        signature: ByteVectorType;
    }>;
    kzgProofs: ListCompositeType<ByteVectorType>;
    blobs: ListCompositeType<ByteVectorType>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map