import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmMaintenanceSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDowntimeHours: {
      displayName: 'EstimatedDowntimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeDescription: {
      displayName: 'ScopeDescription';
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
   * Confirm a proposed maintenance schedule, locking the window and updating the target equipment asset's maintenance status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDowntimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly scopeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm a proposed maintenance schedule, locking the window and updating the target equipment asset's maintenance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmMaintenanceSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmMaintenanceSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm a proposed maintenance schedule, locking the window and updating the target equipment asset's maintenance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedDowntimeHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"string">} scopeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmMaintenanceSchedule extends ActionDefinition<confirmMaintenanceSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmMaintenanceSchedule';
    description: "Confirm a proposed maintenance schedule, locking the window and updating the target equipment asset's maintenance status.";
    displayName: 'Confirm Maintenance Schedule';
    modifiedEntities: {
      MaintenanceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmMaintenanceSchedule.ParamsDefinition;
    rid: 'ri.action.confirm-maintenance-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-maintenance-schedule';

    signatures: confirmMaintenanceSchedule.Signatures;
  };
  apiName: 'confirmMaintenanceSchedule';
  type: 'action';
  unsanitizedApiName: 'confirm-maintenance-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmMaintenanceSchedule: confirmMaintenanceSchedule = {
  apiName: 'confirmMaintenanceSchedule',
  type: 'action',
  unsanitizedApiName: 'confirm-maintenance-schedule',
  osdkMetadata: $osdkMetadata,
};
