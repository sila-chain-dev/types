import { BitVectorType, ByteListType, ContainerType, ListBasicType, ListCompositeType, VectorBasicType, VectorCompositeType } from "@sila-chain/ssz";
export declare const Builder: ContainerType<{
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    version: import("@sila-chain/ssz").UintNumberType;
    executionAddress: import("../index.ts").ExecutionAddressType;
    balance: import("@sila-chain/ssz").UintNumberType;
    depositEpoch: import("@sila-chain/ssz").UintNumberType;
    withdrawableEpoch: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const BuilderPendingWithdrawal: ContainerType<{
    feeRecipient: import("../index.ts").ExecutionAddressType;
    amount: import("@sila-chain/ssz").UintNumberType;
    builderIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const BuilderPendingPayment: ContainerType<{
    weight: import("@sila-chain/ssz").UintNumberType;
    withdrawal: ContainerType<{
        feeRecipient: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintNumberType;
        builderIndex: import("@sila-chain/ssz").UintNumberType;
    }>;
    proposerIndex: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const BuilderDepositRequest: ContainerType<{
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
    amount: import("@sila-chain/ssz").UintNumberType;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BuilderDepositRequests: ListCompositeType<ContainerType<{
    pubkey: import("@sila-chain/ssz").ByteVectorType;
    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
    amount: import("@sila-chain/ssz").UintNumberType;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>>;
export declare const BuilderExitRequest: ContainerType<{
    sourceAddress: import("../index.ts").ExecutionAddressType;
    pubkey: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BuilderExitRequests: ListCompositeType<ContainerType<{
    sourceAddress: import("../index.ts").ExecutionAddressType;
    pubkey: import("@sila-chain/ssz").ByteVectorType;
}>>;
export declare const ExecutionRequests: ContainerType<{
    deposits: ListCompositeType<ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: import("@sila-chain/ssz").ByteVectorType;
        index: import("@sila-chain/ssz").UintBigintType;
    }>>;
    withdrawals: ListCompositeType<ContainerType<{
        sourceAddress: import("../index.ts").ExecutionAddressType;
        validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
    consolidations: ListCompositeType<ContainerType<{
        sourceAddress: import("../index.ts").ExecutionAddressType;
        sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
        targetPubkey: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    builderDeposits: ListCompositeType<ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    builderExits: ListCompositeType<ContainerType<{
        sourceAddress: import("../index.ts").ExecutionAddressType;
        pubkey: import("@sila-chain/ssz").ByteVectorType;
    }>>;
}>;
export declare const PayloadTimelinessCommittee: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
export declare const PtcWindow: VectorCompositeType<VectorBasicType<import("@sila-chain/ssz").UintNumberType>>;
export declare const PayloadAttestationData: ContainerType<{
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    slot: import("@sila-chain/ssz").UintNumberType;
    payloadPresent: import("@sila-chain/ssz").BooleanType;
    blobDataAvailable: import("@sila-chain/ssz").BooleanType;
}>;
export declare const PayloadAttestation: ContainerType<{
    aggregationBits: BitVectorType;
    data: ContainerType<{
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        slot: import("@sila-chain/ssz").UintNumberType;
        payloadPresent: import("@sila-chain/ssz").BooleanType;
        blobDataAvailable: import("@sila-chain/ssz").BooleanType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const PayloadAttestationMessage: ContainerType<{
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    data: ContainerType<{
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        slot: import("@sila-chain/ssz").UintNumberType;
        payloadPresent: import("@sila-chain/ssz").BooleanType;
        blobDataAvailable: import("@sila-chain/ssz").BooleanType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const IndexedPayloadAttestation: ContainerType<{
    attestingIndices: ListBasicType<import("@sila-chain/ssz").UintNumberType>;
    data: ContainerType<{
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        slot: import("@sila-chain/ssz").UintNumberType;
        payloadPresent: import("@sila-chain/ssz").BooleanType;
        blobDataAvailable: import("@sila-chain/ssz").BooleanType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const ProposerPreferences: ContainerType<{
    dependentRoot: import("@sila-chain/ssz").ByteVectorType;
    proposalSlot: import("@sila-chain/ssz").UintNumberType;
    validatorIndex: import("@sila-chain/ssz").UintNumberType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    targetGasLimit: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const SignedProposerPreferences: ContainerType<{
    message: ContainerType<{
        dependentRoot: import("@sila-chain/ssz").ByteVectorType;
        proposalSlot: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        targetGasLimit: import("@sila-chain/ssz").UintNumberType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const ExecutionPayloadBid: ContainerType<{
    parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
    parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
    prevRandao: import("@sila-chain/ssz").ByteVectorType;
    feeRecipient: import("../index.ts").ExecutionAddressType;
    gasLimit: import("@sila-chain/ssz").UintNumberType;
    builderIndex: import("@sila-chain/ssz").UintNumberType;
    slot: import("@sila-chain/ssz").UintNumberType;
    value: import("@sila-chain/ssz").UintNumberType;
    executionPayment: import("@sila-chain/ssz").UintNumberType;
    blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedExecutionPayloadBid: ContainerType<{
    message: ContainerType<{
        parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
        parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        builderIndex: import("@sila-chain/ssz").UintNumberType;
        slot: import("@sila-chain/ssz").UintNumberType;
        value: import("@sila-chain/ssz").UintNumberType;
        executionPayment: import("@sila-chain/ssz").UintNumberType;
        blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const BlockAccessList: ByteListType;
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
    extraData: ByteListType;
    baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
    blockHash: import("@sila-chain/ssz").ByteVectorType;
    transactions: ListCompositeType<ByteListType>;
    withdrawals: ListCompositeType<ContainerType<{
        index: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        address: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
    blobGasUsed: import("@sila-chain/ssz").UintBigintType;
    excessBlobGas: import("@sila-chain/ssz").UintBigintType;
    blockAccessList: ByteListType;
    slotNumber: import("@sila-chain/ssz").UintNumberType;
}>;
export declare const ExecutionPayloadEnvelope: ContainerType<{
    payload: ContainerType<{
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
        extraData: ByteListType;
        baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        transactions: ListCompositeType<ByteListType>;
        withdrawals: ListCompositeType<ContainerType<{
            index: import("@sila-chain/ssz").UintNumberType;
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            address: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
        blobGasUsed: import("@sila-chain/ssz").UintBigintType;
        excessBlobGas: import("@sila-chain/ssz").UintBigintType;
        blockAccessList: ByteListType;
        slotNumber: import("@sila-chain/ssz").UintNumberType;
    }>;
    executionRequests: ContainerType<{
        deposits: ListCompositeType<ContainerType<{
            pubkey: import("@sila-chain/ssz").ByteVectorType;
            withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: import("@sila-chain/ssz").ByteVectorType;
            index: import("@sila-chain/ssz").UintBigintType;
        }>>;
        withdrawals: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
        consolidations: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
            targetPubkey: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        builderDeposits: ListCompositeType<ContainerType<{
            pubkey: import("@sila-chain/ssz").ByteVectorType;
            withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        builderExits: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            pubkey: import("@sila-chain/ssz").ByteVectorType;
        }>>;
    }>;
    builderIndex: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    parentBeaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const SignedExecutionPayloadEnvelope: ContainerType<{
    message: ContainerType<{
        payload: ContainerType<{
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
            extraData: ByteListType;
            baseFeePerGas: import("@sila-chain/ssz").UintBigintType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            transactions: ListCompositeType<ByteListType>;
            withdrawals: ListCompositeType<ContainerType<{
                index: import("@sila-chain/ssz").UintNumberType;
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                address: import("../index.ts").ExecutionAddressType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
            blobGasUsed: import("@sila-chain/ssz").UintBigintType;
            excessBlobGas: import("@sila-chain/ssz").UintBigintType;
            blockAccessList: ByteListType;
            slotNumber: import("@sila-chain/ssz").UintNumberType;
        }>;
        executionRequests: ContainerType<{
            deposits: ListCompositeType<ContainerType<{
                pubkey: import("@sila-chain/ssz").ByteVectorType;
                withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: import("@sila-chain/ssz").ByteVectorType;
                index: import("@sila-chain/ssz").UintBigintType;
            }>>;
            withdrawals: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
            consolidations: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
                targetPubkey: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            builderDeposits: ListCompositeType<ContainerType<{
                pubkey: import("@sila-chain/ssz").ByteVectorType;
                withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            builderExits: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                pubkey: import("@sila-chain/ssz").ByteVectorType;
            }>>;
        }>;
        builderIndex: import("@sila-chain/ssz").UintNumberType;
        beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        parentBeaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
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
        committeeBits: BitVectorType;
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
    blsToExecutionChanges: ListCompositeType<ContainerType<{
        message: ContainerType<{
            validatorIndex: import("@sila-chain/ssz").UintNumberType;
            fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
            toExecutionAddress: import("../index.ts").ExecutionAddressType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    signedExecutionPayloadBid: ContainerType<{
        message: ContainerType<{
            parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
            parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            blockHash: import("@sila-chain/ssz").ByteVectorType;
            prevRandao: import("@sila-chain/ssz").ByteVectorType;
            feeRecipient: import("../index.ts").ExecutionAddressType;
            gasLimit: import("@sila-chain/ssz").UintNumberType;
            builderIndex: import("@sila-chain/ssz").UintNumberType;
            slot: import("@sila-chain/ssz").UintNumberType;
            value: import("@sila-chain/ssz").UintNumberType;
            executionPayment: import("@sila-chain/ssz").UintNumberType;
            blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
            executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>;
    payloadAttestations: ListCompositeType<ContainerType<{
        aggregationBits: BitVectorType;
        data: ContainerType<{
            beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
            slot: import("@sila-chain/ssz").UintNumberType;
            payloadPresent: import("@sila-chain/ssz").BooleanType;
            blobDataAvailable: import("@sila-chain/ssz").BooleanType;
        }>;
        signature: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    parentExecutionRequests: ContainerType<{
        deposits: ListCompositeType<ContainerType<{
            pubkey: import("@sila-chain/ssz").ByteVectorType;
            withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: import("@sila-chain/ssz").ByteVectorType;
            index: import("@sila-chain/ssz").UintBigintType;
        }>>;
        withdrawals: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintBigintType;
        }>>;
        consolidations: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
            targetPubkey: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        builderDeposits: ListCompositeType<ContainerType<{
            pubkey: import("@sila-chain/ssz").ByteVectorType;
            withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
            amount: import("@sila-chain/ssz").UintNumberType;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        builderExits: ListCompositeType<ContainerType<{
            sourceAddress: import("../index.ts").ExecutionAddressType;
            pubkey: import("@sila-chain/ssz").ByteVectorType;
        }>>;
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
            committeeBits: BitVectorType;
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
        blsToExecutionChanges: ListCompositeType<ContainerType<{
            message: ContainerType<{
                validatorIndex: import("@sila-chain/ssz").UintNumberType;
                fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                toExecutionAddress: import("../index.ts").ExecutionAddressType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        signedExecutionPayloadBid: ContainerType<{
            message: ContainerType<{
                parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
                parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                blockHash: import("@sila-chain/ssz").ByteVectorType;
                prevRandao: import("@sila-chain/ssz").ByteVectorType;
                feeRecipient: import("../index.ts").ExecutionAddressType;
                gasLimit: import("@sila-chain/ssz").UintNumberType;
                builderIndex: import("@sila-chain/ssz").UintNumberType;
                slot: import("@sila-chain/ssz").UintNumberType;
                value: import("@sila-chain/ssz").UintNumberType;
                executionPayment: import("@sila-chain/ssz").UintNumberType;
                blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
                executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>;
        payloadAttestations: ListCompositeType<ContainerType<{
            aggregationBits: BitVectorType;
            data: ContainerType<{
                beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                slot: import("@sila-chain/ssz").UintNumberType;
                payloadPresent: import("@sila-chain/ssz").BooleanType;
                blobDataAvailable: import("@sila-chain/ssz").BooleanType;
            }>;
            signature: import("@sila-chain/ssz").ByteVectorType;
        }>>;
        parentExecutionRequests: ContainerType<{
            deposits: ListCompositeType<ContainerType<{
                pubkey: import("@sila-chain/ssz").ByteVectorType;
                withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: import("@sila-chain/ssz").ByteVectorType;
                index: import("@sila-chain/ssz").UintBigintType;
            }>>;
            withdrawals: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintBigintType;
            }>>;
            consolidations: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
                targetPubkey: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            builderDeposits: ListCompositeType<ContainerType<{
                pubkey: import("@sila-chain/ssz").ByteVectorType;
                withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                amount: import("@sila-chain/ssz").UintNumberType;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            builderExits: ListCompositeType<ContainerType<{
                sourceAddress: import("../index.ts").ExecutionAddressType;
                pubkey: import("@sila-chain/ssz").ByteVectorType;
            }>>;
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
                committeeBits: BitVectorType;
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
            blsToExecutionChanges: ListCompositeType<ContainerType<{
                message: ContainerType<{
                    validatorIndex: import("@sila-chain/ssz").UintNumberType;
                    fromBlsPubkey: import("@sila-chain/ssz").ByteVectorType;
                    toExecutionAddress: import("../index.ts").ExecutionAddressType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            signedExecutionPayloadBid: ContainerType<{
                message: ContainerType<{
                    parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
                    parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                    blockHash: import("@sila-chain/ssz").ByteVectorType;
                    prevRandao: import("@sila-chain/ssz").ByteVectorType;
                    feeRecipient: import("../index.ts").ExecutionAddressType;
                    gasLimit: import("@sila-chain/ssz").UintNumberType;
                    builderIndex: import("@sila-chain/ssz").UintNumberType;
                    slot: import("@sila-chain/ssz").UintNumberType;
                    value: import("@sila-chain/ssz").UintNumberType;
                    executionPayment: import("@sila-chain/ssz").UintNumberType;
                    blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
                    executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>;
            payloadAttestations: ListCompositeType<ContainerType<{
                aggregationBits: BitVectorType;
                data: ContainerType<{
                    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
                    slot: import("@sila-chain/ssz").UintNumberType;
                    payloadPresent: import("@sila-chain/ssz").BooleanType;
                    blobDataAvailable: import("@sila-chain/ssz").BooleanType;
                }>;
                signature: import("@sila-chain/ssz").ByteVectorType;
            }>>;
            parentExecutionRequests: ContainerType<{
                deposits: ListCompositeType<ContainerType<{
                    pubkey: import("@sila-chain/ssz").ByteVectorType;
                    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                    index: import("@sila-chain/ssz").UintBigintType;
                }>>;
                withdrawals: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    validatorPubkey: import("@sila-chain/ssz").ByteVectorType;
                    amount: import("@sila-chain/ssz").UintBigintType;
                }>>;
                consolidations: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    sourcePubkey: import("@sila-chain/ssz").ByteVectorType;
                    targetPubkey: import("@sila-chain/ssz").ByteVectorType;
                }>>;
                builderDeposits: ListCompositeType<ContainerType<{
                    pubkey: import("@sila-chain/ssz").ByteVectorType;
                    withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
                    amount: import("@sila-chain/ssz").UintNumberType;
                    signature: import("@sila-chain/ssz").ByteVectorType;
                }>>;
                builderExits: ListCompositeType<ContainerType<{
                    sourceAddress: import("../index.ts").ExecutionAddressType;
                    pubkey: import("@sila-chain/ssz").ByteVectorType;
                }>>;
            }>;
        }>;
    }>;
    signature: import("@sila-chain/ssz").ByteVectorType;
}>;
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
    slashings: VectorBasicType<import("@sila-chain/ssz").UintNumberType>;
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
    latestBlockHash: import("@sila-chain/ssz").ByteVectorType;
    nextWithdrawalIndex: import("@sila-chain/ssz").UintNumberType;
    nextWithdrawalValidatorIndex: import("@sila-chain/ssz").UintNumberType;
    historicalSummaries: ListCompositeType<ContainerType<{
        blockSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
        stateSummaryRoot: import("@sila-chain/ssz").ByteVectorType;
    }>>;
    depositRequestsStartIndex: import("@sila-chain/ssz").UintBigintType;
    depositBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    exitBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    earliestExitEpoch: import("@sila-chain/ssz").UintNumberType;
    consolidationBalanceToConsume: import("@sila-chain/ssz").UintBigintType;
    earliestConsolidationEpoch: import("@sila-chain/ssz").UintNumberType;
    pendingDeposits: ListCompositeType<ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        withdrawalCredentials: import("@sila-chain/ssz").ByteVectorType;
        amount: import("@sila-chain/ssz").UintNumberType;
        signature: import("@sila-chain/ssz").ByteVectorType;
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
    builders: ListCompositeType<ContainerType<{
        pubkey: import("@sila-chain/ssz").ByteVectorType;
        version: import("@sila-chain/ssz").UintNumberType;
        executionAddress: import("../index.ts").ExecutionAddressType;
        balance: import("@sila-chain/ssz").UintNumberType;
        depositEpoch: import("@sila-chain/ssz").UintNumberType;
        withdrawableEpoch: import("@sila-chain/ssz").UintNumberType;
    }>>;
    nextWithdrawalBuilderIndex: import("@sila-chain/ssz").UintNumberType;
    executionPayloadAvailability: BitVectorType;
    builderPendingPayments: VectorCompositeType<ContainerType<{
        weight: import("@sila-chain/ssz").UintNumberType;
        withdrawal: ContainerType<{
            feeRecipient: import("../index.ts").ExecutionAddressType;
            amount: import("@sila-chain/ssz").UintNumberType;
            builderIndex: import("@sila-chain/ssz").UintNumberType;
        }>;
        proposerIndex: import("@sila-chain/ssz").UintNumberType;
    }>>;
    builderPendingWithdrawals: ListCompositeType<ContainerType<{
        feeRecipient: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintNumberType;
        builderIndex: import("@sila-chain/ssz").UintNumberType;
    }>>;
    latestExecutionPayloadBid: ContainerType<{
        parentBlockHash: import("@sila-chain/ssz").ByteVectorType;
        parentBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        blockHash: import("@sila-chain/ssz").ByteVectorType;
        prevRandao: import("@sila-chain/ssz").ByteVectorType;
        feeRecipient: import("../index.ts").ExecutionAddressType;
        gasLimit: import("@sila-chain/ssz").UintNumberType;
        builderIndex: import("@sila-chain/ssz").UintNumberType;
        slot: import("@sila-chain/ssz").UintNumberType;
        value: import("@sila-chain/ssz").UintNumberType;
        executionPayment: import("@sila-chain/ssz").UintNumberType;
        blobKzgCommitments: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
        executionRequestsRoot: import("@sila-chain/ssz").ByteVectorType;
    }>;
    payloadExpectedWithdrawals: ListCompositeType<ContainerType<{
        index: import("@sila-chain/ssz").UintNumberType;
        validatorIndex: import("@sila-chain/ssz").UintNumberType;
        address: import("../index.ts").ExecutionAddressType;
        amount: import("@sila-chain/ssz").UintBigintType;
    }>>;
    ptcWindow: VectorCompositeType<VectorBasicType<import("@sila-chain/ssz").UintNumberType>>;
}>;
export declare const DataColumnSidecar: ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    column: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    kzgProofs: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    slot: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
}>;
export declare const DataColumnSidecars: ListCompositeType<ContainerType<{
    index: import("@sila-chain/ssz").UintNumberType;
    column: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    kzgProofs: ListCompositeType<import("@sila-chain/ssz").ByteVectorType>;
    slot: import("@sila-chain/ssz").UintNumberType;
    beaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
}>>;
export declare const ExecutionPayloadEnvelopesByRangeRequest: ContainerType<{
    startSlot: import("@sila-chain/ssz").UintNumberType;
    count: import("@sila-chain/ssz").UintNumberType;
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
    parentBeaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
    slotNumber: import("@sila-chain/ssz").UintNumberType;
    targetGasLimit: import("@sila-chain/ssz").UintNumberType;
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
        parentBeaconBlockRoot: import("@sila-chain/ssz").ByteVectorType;
        slotNumber: import("@sila-chain/ssz").UintNumberType;
        targetGasLimit: import("@sila-chain/ssz").UintNumberType;
    }>;
}>;
//# sourceMappingURL=sszTypes.d.ts.map