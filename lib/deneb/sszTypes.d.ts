import { ByteVectorType, ContainerType, ListCompositeType, VectorCompositeType } from "@sila-chain/ssz";
export declare const G1Point: ByteVectorType;
export declare const G2Point: ByteVectorType;
export declare const BLSFieldElement: ByteVectorType;
export declare const KZGCommitment: ByteVectorType;
export declare const KZGProof: ByteVectorType;
export declare const Blob: ByteVectorType;
export declare const Blobs: ListCompositeType<ByteVectorType>;
export declare const BlindedBlob: ByteVectorType;
export declare const BlindedBlobs: ListCompositeType<ByteVectorType>;
export declare const VersionedHash: ByteVectorType;
export declare const BlobKzgCommitments: ListCompositeType<ByteVectorType>;
export declare const KZGProofs: ListCompositeType<ByteVectorType>;
export declare const BlobSidecarsByRangeRequest: ContainerType<{
    startSlot: import("@sila-chain/ssz").UintNumberType;
    count: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const BlobIdentifier: ContainerType<{
    blockRoot: ByteVectorType;
    index: import("@sila-chain/ssz").UintNumberType;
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
    extraData: import("@sila-chain/ssz").ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: ByteVectorType;
    transactionsRoot: ByteVectorType;
    withdrawalsRoot: ByteVectorType;
    blobGasUsed: import("@sila-chain/ssz").UintBigintType;
    excessBlobGas: import("@sila-chain/ssz").UintBigintType;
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
        }>;
    }>;
    signature: ByteVectorType;
}>;
export declare const KzgCommitmentInclusionProof: VectorCompositeType<ByteVectorType>;
export declare const BlobSidecar: ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    blob: ByteVectorType;
    kzgCommitment: ByteVectorType;
    kzgProof: ByteVectorType;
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
    kzgCommitmentInclusionProof: VectorCompositeType<ByteVectorType>;
}>;
export declare const BlobSidecars: ListCompositeType<ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    blob: ByteVectorType;
    kzgCommitment: ByteVectorType;
    kzgProof: ByteVectorType;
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
    kzgCommitmentInclusionProof: VectorCompositeType<ByteVectorType>;
}>>;
export declare const BlobsBundle: ContainerType<{
    commitments: ListCompositeType<ByteVectorType>;
    proofs: ListCompositeType<ByteVectorType>;
    blobs: ListCompositeType<ByteVectorType>;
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
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
        withdrawalsRoot: ByteVectorType;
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
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactionsRoot: ByteVectorType;
            withdrawalsRoot: ByteVectorType;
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
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: ByteVectorType;
                transactionsRoot: ByteVectorType;
                withdrawalsRoot: ByteVectorType;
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
        }>;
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
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: ByteVectorType;
        transactionsRoot: ByteVectorType;
        withdrawalsRoot: ByteVectorType;
        blobGasUsed: import("@sila-chain/ssz").UintBigintType;
        excessBlobGas: import("@sila-chain/ssz").UintBigintType;
    }>;
    blobKzgCommitments: ListCompositeType<ByteVectorType>;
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
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: ByteVectorType;
            transactionsRoot: ByteVectorType;
            withdrawalsRoot: ByteVectorType;
            blobGasUsed: import("@sila-chain/ssz").UintBigintType;
            excessBlobGas: import("@sila-chain/ssz").UintBigintType;
        }>;
        blobKzgCommitments: ListCompositeType<ByteVectorType>;
        value: import("@sila-chain/ssz").UintBigintType;
        pubkey: ByteVectorType;
    }>;
    signature: ByteVectorType;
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
}>;
export declare const LightClientHeader: ContainerType<{
    beacon: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: ByteVectorType;
        stateRoot: ByteVectorType;
        bodyRoot: ByteVectorType;
    }>;
    execution: ContainerType<{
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
    executionBranch: VectorCompositeType<ByteVectorType>;
}>;
export declare const LightClientBootstrap: ContainerType<{
    header: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    currentSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<ByteVectorType>;
        aggregatePubkey: ByteVectorType;
    }>;
    currentSyncCommitteeBranch: VectorCompositeType<ByteVectorType>;
}>;
export declare const LightClientUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<ByteVectorType>;
        aggregatePubkey: ByteVectorType;
    }>;
    nextSyncCommitteeBranch: VectorCompositeType<ByteVectorType>;
    finalizedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    finalityBranch: VectorCompositeType<ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientFinalityUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    finalizedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    finalityBranch: VectorCompositeType<ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientOptimisticUpdate: ContainerType<{
    attestedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: ByteVectorType;
            stateRoot: ByteVectorType;
            bodyRoot: ByteVectorType;
        }>;
        execution: ContainerType<{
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
        executionBranch: VectorCompositeType<ByteVectorType>;
    }>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const LightClientStore: ContainerType<{
    snapshot: ContainerType<{
        header: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            execution: ContainerType<{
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
            executionBranch: VectorCompositeType<ByteVectorType>;
        }>;
        currentSyncCommittee: ContainerType<{
            pubkeys: VectorCompositeType<ByteVectorType>;
            aggregatePubkey: ByteVectorType;
        }>;
        currentSyncCommitteeBranch: VectorCompositeType<ByteVectorType>;
    }>;
    validUpdates: ListCompositeType<ContainerType<{
        attestedHeader: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            execution: ContainerType<{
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
            executionBranch: VectorCompositeType<ByteVectorType>;
        }>;
        nextSyncCommittee: ContainerType<{
            pubkeys: VectorCompositeType<ByteVectorType>;
            aggregatePubkey: ByteVectorType;
        }>;
        nextSyncCommitteeBranch: VectorCompositeType<ByteVectorType>;
        finalizedHeader: ContainerType<{
            beacon: ContainerType<{
                slot: import("@sila-chain/ssz").UintNumberType;
                proposerIndex: import("@sila-chain/ssz").UintNumberType;
                parentRoot: ByteVectorType;
                stateRoot: ByteVectorType;
                bodyRoot: ByteVectorType;
            }>;
            execution: ContainerType<{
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
            executionBranch: VectorCompositeType<ByteVectorType>;
        }>;
        finalityBranch: VectorCompositeType<ByteVectorType>;
        syncAggregate: ContainerType<{
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: ByteVectorType;
        }>;
        signatureSlot: import("@sila-chain/ssz").UintNumberType;
    }>>;
}>;
export declare const PayloadAttributes: ContainerType<{
    timestamp: import("@sila-chain/ssz").UintNumberType;
    prevRandao: ByteVectorType;
    suggestedFeeRecipient: import("../index.ts").StringType<string>;
    withdrawals: ListCompositeType<ContainerType<{
        index: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        address: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
    parentBeaconBlockRoot: ByteVectorType;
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
        suggestedFeeRecipient: import("../index.ts").StringType<string>;
        withdrawals: ListCompositeType<ContainerType<{
            index: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            address: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
        parentBeaconBlockRoot: ByteVectorType;
    }>;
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
            }>;
        }>;
        signature: ByteVectorType;
    }>;
    kzgProofs: ListCompositeType<ByteVectorType>;
    blobs: ListCompositeType<ByteVectorType>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map