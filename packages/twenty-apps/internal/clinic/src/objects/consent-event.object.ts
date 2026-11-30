import { defineObject, FieldType } from 'twenty-sdk/define';

export const CONSENT_EVENT_UNIVERSAL_IDENTIFIER =
  '5b50cbcf-ff9c-4f8a-a52b-b274dc4d4ac0';

export const CONSENT_EVENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER =
  '15464a4a-bf75-4182-9fce-01fb385c4903';

export default defineObject({
  universalIdentifier: CONSENT_EVENT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'consentEvent',
  namePlural: 'consentEvents',
  labelSingular: 'Consent change',
  labelPlural: 'Consent history',
  description: 'Every grant and revocation, per channel and purpose',
  icon: 'IconShieldCheck',
  labelIdentifierFieldMetadataUniversalIdentifier:
    CONSENT_EVENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: CONSENT_EVENT_LABEL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'label',
      label: 'Change',
      description: 'e.g. WhatsApp marketing granted',
      icon: 'IconAbc',
      isNullable: true,
    },
    {
      universalIdentifier: 'bce401a0-e88d-4adf-b2bb-f799798fb1ed',
      type: FieldType.SELECT,
      name: 'channel',
      label: 'Channel',
      icon: 'IconSend',
      options: [
        {
          id: '9b1a8cca-4a48-49f3-a3c2-f9b6aa116ba6',
          value: 'WHATSAPP',
          label: 'WhatsApp',
          position: 0,
          color: 'green',
        },
        {
          id: '9a5ccd2d-77f6-449f-bfdb-4f7086df6f6c',
          value: 'EMAIL',
          label: 'Email',
          position: 1,
          color: 'blue',
        },
        {
          id: '73530544-388e-4a96-9f0c-7a1a4cf8783b',
          value: 'VOICE',
          label: 'Voice',
          position: 2,
          color: 'purple',
        },
      ],
    },
    {
      universalIdentifier: '445bd174-a98d-4e5e-944d-4c27241f467a',
      type: FieldType.SELECT,
      name: 'purpose',
      label: 'Purpose',
      icon: 'IconTarget',
      options: [
        {
          id: '9c98037e-97a3-444a-a0eb-b6f939e90a53',
          value: 'SERVICE',
          label: 'Service',
          position: 0,
          color: 'blue',
        },
        {
          id: '0b40e496-9d46-4651-a644-784ca50c3f6a',
          value: 'MARKETING',
          label: 'Marketing',
          position: 1,
          color: 'orange',
        },
      ],
    },
    {
      universalIdentifier: 'eea6e4c6-16ea-48ef-a458-20192ca8d66d',
      type: FieldType.BOOLEAN,
      name: 'granted',
      label: 'Granted',
      icon: 'IconCheck',
      defaultValue: false,
    },
    {
      universalIdentifier: 'eea65865-b566-40f7-ac23-d6c9312af414',
      type: FieldType.DATE_TIME,
      name: 'changedAt',
      label: 'Changed at',
      icon: 'IconClock',
    },
    {
      universalIdentifier: '2cad84ed-19c2-41af-b575-256703bf2efc',
      type: FieldType.TEXT,
      name: 'source',
      label: 'Source',
      description: 'Where the change came from, e.g. record or form',
      icon: 'IconFileDescription',
      isNullable: true,
    },
  ],
});
