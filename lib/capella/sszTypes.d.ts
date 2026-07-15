import { ContainerType, ListCompositeType, VectorCompositeType } from "@sila-chain/ssz";
export declare const ExecutionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
export declare const Withdrawal: ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    address: import("../index.ts").ExecutionAddressType;
    amount: import("@sila-chain/ssz").UintBigintType;
}>;
export declare const BLSToExecutionChange: ContainerType<{
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
    toExecutionAddress: import("../index.ts").ExecutionAddressType;
}>;
export declare const SignedBLSToExecutionChange: ContainerType<{
    message: ContainerType<{
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
        toExecutionAddress: import("../index.ts").ExecutionAddressType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const Withdrawals: ListCompositeType<ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    address: import("../index.ts").ExecutionAddressType;
    amount: import("@sila-chain/ssz").UintBigintType;
}>>;
export declare const ExecutionPayload: ContainerType<{
    parentHash: import("@sila-chain/ssz").ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    stateRoot: import("@sila-chain/ssz").ByteVectorType;
    recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
    logsBloom: import("@sila-chain/ssz").ByteVectorType;
    prevRandao: import("@sila-chain/ssz").ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    gasUsed: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    extraData: import("@sila-chain/ssz").ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
    transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
    withdrawals: ListCompositeType<ContainerType<{
        index: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        address: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
}>;
export declare const ExecutionPayloadHeader: ContainerType<{
    parentHash: import("@sila-chain/ssz").ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    stateRoot: import("@sila-chain/ssz").ByteVectorType;
    recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
    logsBloom: import("@sila-chain/ssz").ByteVectorType;
    prevRandao: import("@sila-chain/ssz").ByteVectorType;
    blockNumber: import("@sila-chain/ssz").UintNumberType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    gasUsed: import("@sila-chain/ssz").UintNumberType;
    timestamp: import("@sila-chain/ssz").UintNumberType;
    extraData: import("@sila-chain/ssz").ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
    transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
    withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BLSToExecutionChanges: ListCompositeType<ContainerType<{
    message: ContainerType<{
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
        toExecutionAddress: import("../index.ts").ExecutionAddressType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>>;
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
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    executionPayload: ContainerType<{
        parentHash: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
        logsBloom: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
        withdrawals: ListCompositeType<ContainerType<{
            index: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            address: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
    }>;
    blsToExecutionChanges: ListCompositeType<ContainerType<{
        message: ContainerType<{
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
            toExecutionAddress: import("../index.ts").ExecutionAddressType;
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
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionPayload: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
            withdrawals: ListCompositeType<ContainerType<{
                index: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                address: import("../index.ts").ExecutionAddressType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
        }>;
        blsToExecutionChanges: ListCompositeType<ContainerType<{
            message: ContainerType<{
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                toExecutionAddress: import("../index.ts").ExecutionAddressType;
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
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
                syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
            }>;
            executionPayload: ContainerType<{
                parentHash: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
                logsBloom: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                transactions: ListCompositeType<import("@sila-chain/ssz").ByteListType>;
                withdrawals: ListCompositeType<ContainerType<{
                    index: import("@sila-chain/ssz").UintNumberType;
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    address: import("../index.ts").ExecutionAddressType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
            }>;
            blsToExecutionChanges: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                    toExecutionAddress: import("../index.ts").ExecutionAddressType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BuilderBid: ContainerType<{
    header: ContainerType<{
        parentHash: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
        logsBloom: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
        withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    value: import("@sila-chain/ssz").UintBigintType;
    pubkey: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedBuilderBid: ContainerType<{
    message: ContainerType<{
        header: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        value: import("@sila-chain/ssz").UintBigintType;
        pubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const HistoricalSummary: ContainerType<{
    blockSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
    stateSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const HistoricalSummaries: ListCompositeType<ContainerType<{
    blockSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
    stateSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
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
    validators: ListCompositeType<import("../phase0/validator.ts").ValidatorNodeStructType>;
    balances: import("@sila-chain/ssz").ListUintNum64Type;
    randaoMixes: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    slashings: import("@sila-chain/ssz").VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
    previousEpochParticipation: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentEpochParticipation: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    justificationBits: import("@sila-chain/ssz").BitVectorType;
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
    inactivityScores: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    currentSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    nextSyncCommittee: ContainerType<{
        pubkeys: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        aggregatePubkey: import("@sila-chain/ssz").ByteVectorType;
    }>;
    latestExecutionPayloadHeader: ContainerType<{
        parentHash: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
        logsBloom: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
        withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    nextWithdrawalIndex: import("@sila-chain/ssz").UintNumberType;
    nextWithdrawalValidatorIndex: import("@sila-chain/ssz").UintNumberType;
    historicalSummaries: ListCompositeType<ContainerType<{
        blockSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
        stateSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
    }>>;
}>;
export declare const BlindedBeaconBlockBody: ContainerType<{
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
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
            attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    executionPayloadHeader: ContainerType<{
        parentHash: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
        logsBloom: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
        withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    blsToExecutionChanges: ListCompositeType<ContainerType<{
        message: ContainerType<{
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
            toExecutionAddress: import("../index.ts").ExecutionAddressType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
}>;
export declare const BlindedBeaconBlock: ContainerType<{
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
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionPayloadHeader: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        blsToExecutionChanges: ListCompositeType<ContainerType<{
            message: ContainerType<{
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                toExecutionAddress: import("../index.ts").ExecutionAddressType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
    }>;
}>;
export declare const SignedBlindedBeaconBlock: ContainerType<{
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
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                    attestingIndices: import("@sila-chain/ssz").ListBasicType<import("@sila-chain/ssz").UintNumberType>;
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
                syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
                syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
            }>;
            executionPayloadHeader: ContainerType<{
                parentHash: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
                logsBloom: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
                withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            blsToExecutionChanges: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                    toExecutionAddress: import("../index.ts").ExecutionAddressType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const LightClientHeader: ContainerType<{
    beacon: ContainerType<{
        slot: import("@sila-chain/ssz").UintNumberType;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
        parentRoot: import("@sila-chain/ssz").ByteVectorType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        bodyRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    execution: ContainerType<{
        parentHash: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        stateRoot: import("@sila-chain/ssz").ByteVectorType;
        recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
        logsBloom: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        blockNumber: import("@sila-chain/ssz").UintNumberType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        gasUsed: import("@sila-chain/ssz").UintNumberType;
        timestamp: import("@sila-chain/ssz").UintNumberType;
        extraData: import("@sila-chain/ssz").ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
        withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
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
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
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
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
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
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    }>;
    finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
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
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    }>;
    finalizedHeader: ContainerType<{
        beacon: ContainerType<{
            slot: import("@sila-chain/ssz").UintNumberType;
            proposerIndex: import("@sila-chain/ssz").UintNumberType;
            parentRoot: import("@sila-chain/ssz").ByteVectorType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            bodyRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    }>;
    finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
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
        execution: ContainerType<{
            parentHash: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            stateRoot: import("@sila-chain/ssz").ByteVectorType;
            recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
            logsBloom: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            blockNumber: import("@sila-chain/ssz").UintNumberType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            gasUsed: import("@sila-chain/ssz").UintNumberType;
            timestamp: import("@sila-chain/ssz").UintNumberType;
            extraData: import("@sila-chain/ssz").ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
            withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    }>;
    syncAggregate: ContainerType<{
        syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
        syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signatureSlot: import("@sila-chain/ssz").UintNumberType;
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
            execution: ContainerType<{
                parentHash: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
                logsBloom: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
                withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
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
            execution: ContainerType<{
                parentHash: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
                logsBloom: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
                withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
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
            execution: ContainerType<{
                parentHash: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                stateRoot: import("@sila-chain/ssz").ByteVectorType;
                recsiptsRoot: import("@sila-chain/ssz").ByteVectorType;
                logsBloom: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                blockNumber: import("@sila-chain/ssz").UintNumberType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                gasUsed: import("@sila-chain/ssz").UintNumberType;
                timestamp: import("@sila-chain/ssz").UintNumberType;
                extraData: import("@sila-chain/ssz").ByteListType;
                baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                transactionsRoot: import("@sila-chain/ssz").ByteVectorType;
                withdrawalsRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            executionBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        }>;
        finalityBranch: VectorCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        syncAggregate: ContainerType<{
            syncCommitteeBits: import("@sila-chain/ssz").BitVectorType;
            syncCommitteeSignature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signatureSlot: import("@sila-chain/ssz").UintNumberType;
    }>>;
}>;
export declare const PayloadAttributes: ContainerType<{
    timestamp: import("@sila-chain/ssz").UintNumberType;
    prevRandao: import("@sila-chain/ssz").ByteVectorType;
    suggestedFeeRecipient: import("../index.ts").StringType<string>;
    withdrawals: ListCompositeType<ContainerType<{
        index: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        address: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
}>;
export declare const SSEPayloadAttributes: ContainerType<{
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
    proposalSlot: import("@sila-chain/ssz").UintNumberType;
    parentBlockNumber: import("@sila-chain/ssz").UintNumberType;
    parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
    payloadAttributes: ContainerType<{
        timestamp: import("@sila-chain/ssz").UintNumberType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        suggestedFeeRecipient: import("../index.ts").StringType<string>;
        withdrawals: ListCompositeType<ContainerType<{
            index: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            address: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
    }>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map