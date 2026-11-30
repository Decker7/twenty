export type DocumentTemplateKey = 'CONFIRMATION' | 'REFERRAL' | 'CONSENT';

const TEMPLATES: Record<DocumentTemplateKey, string> = {
  CONFIRMATION: `# {{clinicName}}

**Appointment confirmation**

Patient: {{patientName}}
Date and time: {{appointmentTime}}
Branch: {{branchName}}
Practitioner: {{practitionerName}}

Please arrive 10 minutes early. To reschedule, reply to our WhatsApp message.`,
  REFERRAL: `# {{clinicName}}

**Referral letter**

Date: {{date}}

To whom it may concern,

{{patientName}} (ID {{nationalId}}) was seen at {{branchName}} on {{lastVisit}}.

Reason for referral: {{reason}}

Yours sincerely,
{{practitionerName}}`,
  CONSENT: `# {{clinicName}}

**Consent form**

Patient: {{patientName}}
National ID: {{nationalId}}

I consent to examination and treatment at {{branchName}}.

Signature: ______________________    Date: {{date}}`,
};

export const renderDocumentTemplate = ({
  template,
  variables,
}: {
  template: DocumentTemplateKey;
  variables: Record<string, string>;
}): string =>
  Object.entries(variables).reduce(
    (rendered, [name, value]) =>
      rendered.split(`{{${name}}}`).join(value),
    TEMPLATES[template],
  );
