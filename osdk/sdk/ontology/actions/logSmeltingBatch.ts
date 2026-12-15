import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSmeltingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedMaterial: {
      displayName: 'FeedMaterial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedWeightKg: {
      displayName: 'FeedWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    impurityRatePct: {
      displayName: 'ImpurityRatePct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    purityGrade: {
      displayName: 'PurityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetMetal: {
      displayName: 'TargetMetal';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new smelting batch record with feed material details, weight, and initial purity assessment.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedMaterial: ActionParam.PrimitiveType<'string'>;

    readonly feedWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impurityRatePct?: ActionParam.PrimitiveType<'double'> | null;

    readonly purityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetMetal: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new smelting batch record with feed material details, weight, and initial purity assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSmeltingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSmeltingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new smelting batch record with feed material details, weight, and initial purity assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedMaterial
 * @param {ActionParam.PrimitiveType<"double">} [feedWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [impurityRatePct]
 * @param {ActionParam.PrimitiveType<"string">} [purityGrade]
 * @param {ActionParam.PrimitiveType<"string">} targetMetal
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSmeltingBatch extends ActionDefinition<logSmeltingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSmeltingBatch';
    description: 'Create a new smelting batch record with feed material details, weight, and initial purity assessment.';
    displayName: 'Log Smelting Batch';
    modifiedEntities: {
      SmeltingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logSmeltingBatch.ParamsDefinition;
    rid: 'ri.action.log-smelting-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-smelting-batch';

    signatures: logSmeltingBatch.Signatures;
  };
  apiName: 'logSmeltingBatch';
  type: 'action';
  unsanitizedApiName: 'log-smelting-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSmeltingBatch: logSmeltingBatch = {
  apiName: 'logSmeltingBatch',
  type: 'action',
  unsanitizedApiName: 'log-smelting-batch',
  osdkMetadata: $osdkMetadata,
};
