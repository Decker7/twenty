import { describe, expect, it } from 'vitest';

import application from '../application.config';
import branchOnAssignmentField from '../fields/branch-on-assignment.field';
import staffMemberOnAssignmentField from '../fields/staff-member-on-assignment.field';
import oneAssignmentPerMemberPerBranchIndex from '../indexes/one-assignment-per-member-per-branch.index';
import branchMembershipObject from '../objects/branch-membership.object';
import branchObject, {
  BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER,
} from '../objects/branch.object';
import activeBranchesView from '../views/active-branches.view';

const fieldByName = (
  fields: {
    name: string;
    type?: string;
    isUnique?: boolean;
    options?: { value: string }[] | null;
  }[],
  name: string,
) => fields.find((field) => field.name === name);

describe('clinic application', () => {
  it('is installed as the Clinic app without validation errors', () => {
    expect(application.config.displayName).toBe('Clinic');
    expect(application.errors).toEqual([]);
  });

  it('records a branch with its operating details', () => {
    expect(branchObject.errors).toEqual([]);
    expect(branchObject.warnings).toEqual([]);
    expect(branchObject.config.nameSingular).toBe('branch');
    expect(branchObject.config.namePlural).toBe('branches');
    expect(branchObject.config.labelPlural).toBe('Branches');
    expect(
      branchObject.config.labelIdentifierFieldMetadataUniversalIdentifier,
    ).toBe(BRANCH_NAME_FIELD_UNIVERSAL_IDENTIFIER);

    const fields = branchObject.config.fields;

    expect(fieldByName(fields, 'name')?.type).toBe('TEXT');
    expect(fieldByName(fields, 'code')?.type).toBe('TEXT');
    expect(fieldByName(fields, 'code')?.isUnique).toBe(true);
    expect(fieldByName(fields, 'locationAddress')?.type).toBe('ADDRESS');
    expect(fieldByName(fields, 'phone')?.type).toBe('PHONES');
    expect(fieldByName(fields, 'timezone')?.type).toBe('TEXT');
    expect(fieldByName(fields, 'recallWindowMonths')?.type).toBe('NUMBER');
    expect(fieldByName(fields, 'isActive')?.type).toBe('BOOLEAN');
  });

  it('assigns a member to a branch with one of the five roles', () => {
    expect(branchMembershipObject.errors).toEqual([]);
    expect(branchMembershipObject.warnings).toEqual([]);
    expect(branchMembershipObject.config.nameSingular).toBe('branchMembership');
    expect(branchMembershipObject.config.namePlural).toBe('branchMemberships');

    const roleField = fieldByName(branchMembershipObject.config.fields, 'assignmentRole');

    expect(roleField?.type).toBe('SELECT');
    expect(roleField?.options?.map((option) => option.value)).toEqual([
      'HQ_ADMIN',
      'BRANCH_MANAGER',
      'FRONT_DESK',
      'PRACTITIONER',
      'MARKETING',
    ]);
  });

  it('lets one member hold a different role at each branch', () => {
    expect(branchOnAssignmentField.config.name).toBe('branch');
    expect(branchOnAssignmentField.config.universalSettings).toMatchObject({
      relationType: 'MANY_TO_ONE',
    });
    expect(staffMemberOnAssignmentField.config.name).toBe('staffMember');
    expect(
      staffMemberOnAssignmentField.config.universalSettings,
    ).toMatchObject({ relationType: 'MANY_TO_ONE' });

    expect(oneAssignmentPerMemberPerBranchIndex.config.isUnique).toBe(true);
    expect(
      oneAssignmentPerMemberPerBranchIndex.config.fields.map(
        (indexField) => indexField.fieldUniversalIdentifier,
      ),
    ).toEqual([
      staffMemberOnAssignmentField.config.universalIdentifier,
      branchOnAssignmentField.config.universalIdentifier,
    ]);
  });

  it('gives the branch list a view filtered to active branches', () => {
    expect(activeBranchesView.errors).toEqual([]);
    expect(activeBranchesView.config.name).toBe('Active branches');
    expect(activeBranchesView.config.filters).toHaveLength(1);
    expect(activeBranchesView.config.filters?.[0]).toMatchObject({
      fieldMetadataUniversalIdentifier:
        'f45f8a41-42d6-4159-9997-66c7a6bbbdc9',
      operand: 'IS',
      value: true,
    });
  });
});
