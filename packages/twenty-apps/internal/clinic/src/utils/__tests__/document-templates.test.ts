import { describe, expect, it } from 'vitest';

import { renderDocumentTemplate } from '../document-templates.util';

describe('renderDocumentTemplate', () => {
  it('fills patient and appointment placeholders', () => {
    const rendered = renderDocumentTemplate({
      template: 'CONFIRMATION',
      variables: {
        clinicName: 'Klinik Sihat',
        patientName: 'Aisyah Rahman',
        appointmentTime: '2 Dec 2026, 10:00',
        branchName: 'Bangsar',
        practitionerName: 'Dr Lim Wei',
      },
    });

    expect(rendered).toContain('Aisyah Rahman');
    expect(rendered).toContain('Bangsar');
    expect(rendered).not.toContain('{{');
  });

  it('leaves unknown placeholders for a human to fill', () => {
    expect(
      renderDocumentTemplate({
        template: 'REFERRAL',
        variables: { clinicName: 'Klinik Sihat', reason: 'Cardiology review' },
      }),
    ).toContain('{{patientName}}');
  });
});
