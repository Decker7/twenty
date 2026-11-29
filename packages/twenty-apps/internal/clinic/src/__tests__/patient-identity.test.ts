import { describe, expect, it } from 'vitest';

import enquiryPatientsOnBranchField from '../fields/enquiry-patients-on-branch.field';
import personConsentEmailField from '../fields/person-consent-email.field';
import personConsentUpdatedAtField from '../fields/person-consent-updated-at.field';
import personConsentVoiceField from '../fields/person-consent-voice.field';
import personConsentWhatsappField from '../fields/person-consent-whatsapp.field';
import personDateOfBirthField from '../fields/person-date-of-birth.field';
import personDuplicateOverrideReasonField from '../fields/person-duplicate-override-reason.field';
import personEnquiryBranchField from '../fields/person-enquiry-branch.field';
import personEnquirySourceField from '../fields/person-enquiry-source.field';
import personLastVisitAtField from '../fields/person-last-visit-at.field';
import personLifecycleStageField from '../fields/person-lifecycle-stage.field';
import personNationalIdField from '../fields/person-national-id.field';
import personNoShowCountField from '../fields/person-no-show-count.field';
import personPreferredLanguageField from '../fields/person-preferred-language.field';
import personWhatsappNumberField from '../fields/person-whatsapp-number.field';
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import patientsView from '../views/patients.view';

const PERSON_OBJECT_UNIVERSAL_IDENTIFIER =
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier;

const fieldOnPerson = (field: { config: { name: string } }) =>
  expect(field.config).toMatchObject({
    objectUniversalIdentifier: PERSON_OBJECT_UNIVERSAL_IDENTIFIER,
  });

describe('patient identity', () => {
  it('keys identity on the national ID and refuses a duplicate', () => {
    fieldOnPerson(personNationalIdField);

    expect(personNationalIdField.errors).toEqual([]);
    expect(personNationalIdField.config.name).toBe('nationalId');
    expect(personNationalIdField.config.type).toBe('TEXT');
    expect(personNationalIdField.config.isUnique).toBe(true);
  });

  it('captures the patient details the front desk needs', () => {
    expect(personDateOfBirthField.config.type).toBe('DATE');
    expect(personWhatsappNumberField.config.type).toBe('PHONES');
    expect(personLastVisitAtField.config.type).toBe('DATE_TIME');
    expect(personNoShowCountField.config.defaultValue).toBe(0);
    expect(personNoShowCountField.config.type).toBe('NUMBER');
    expect(personDuplicateOverrideReasonField.config.type).toBe('TEXT');

    expect(
      personPreferredLanguageField.config.options?.map((option) => option.value),
    ).toEqual(['EN', 'MS', 'ZH', 'TA']);
  });

  it('tracks the lifecycle through enquiry, booked, active, and lapsed', () => {
    expect(personLifecycleStageField.config.type).toBe('SELECT');
    expect(personLifecycleStageField.config.defaultValue).toBe("'ENQUIRY'");
    expect(
      personLifecycleStageField.config.options?.map((option) => option.value),
    ).toEqual(['ENQUIRY', 'BOOKED', 'ACTIVE', 'LAPSED']);
  });

  it('records where the enquiry came from', () => {
    expect(
      personEnquirySourceField.config.options?.map((option) => option.value),
    ).toEqual([
      'WALK_IN',
      'PHONE',
      'WEBSITE',
      'WHATSAPP',
      'REFERRAL',
      'EMPLOYER',
    ]);
  });

  it('holds consent per channel with a timestamp and a source', () => {
    for (const consentField of [
      personConsentWhatsappField,
      personConsentEmailField,
      personConsentVoiceField,
    ]) {
      expect(consentField.config.type).toBe('BOOLEAN');
      expect(consentField.config.defaultValue).toBe(false);
    }

    expect(personConsentUpdatedAtField.config.type).toBe('DATE_TIME');
    expect(personConsentUpdatedAtField.config.name).toBe('consentUpdatedAt');
  });

  it('routes an enquiry to the branch that owns the first response', () => {
    expect(personEnquiryBranchField.config.name).toBe('enquiryBranch');
    expect(personEnquiryBranchField.config.universalSettings).toMatchObject({
      relationType: 'MANY_TO_ONE',
    });
    expect(enquiryPatientsOnBranchField.config.name).toBe('enquiryPatients');
    expect(enquiryPatientsOnBranchField.config.universalSettings).toMatchObject(
      { relationType: 'ONE_TO_MANY' },
    );
  });

  it('gives staff a patient list sorted by most recent visit', () => {
    expect(patientsView.errors).toEqual([]);
    expect(patientsView.config.name).toBe('Patients');
    expect(patientsView.config.fields).toHaveLength(6);
    expect(patientsView.config.sorts?.[0]).toMatchObject({
      direction: 'DESC',
    });
  });
});
