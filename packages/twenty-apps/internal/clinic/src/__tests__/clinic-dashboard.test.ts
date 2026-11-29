import { describe, expect, it } from 'vitest';

import clinicDashboard from '../page-layouts/clinic-dashboard.page-layout';

describe('clinic dashboard', () => {
  it('is a standalone page with one overview tab', () => {
    expect(clinicDashboard.errors).toEqual([]);
    expect(clinicDashboard.config.type).toBe('STANDALONE_PAGE');
    expect(clinicDashboard.config.tabs).toHaveLength(1);
  });

  it('shows the four reports as cards and charts', () => {
    const widgets = clinicDashboard.config.tabs?.[0]?.widgets ?? [];

    expect(widgets.map((widget) => widget.title)).toEqual([
      'Enquiries',
      'Appointments',
      'Visits',
      'No-shows',
      'Average enquiry response (min)',
      'Patients by lifecycle',
      'Appointments by status',
      'Recalls by status',
      'Open recalls',
    ]);
  });

  it('charts appointments by status and recalls by status', () => {
    const widgets = clinicDashboard.config.tabs?.[0]?.widgets ?? [];
    const appointmentsByStatus = widgets.find(
      (widget) => widget.title === 'Appointments by status',
    );
    const recallsByStatus = widgets.find(
      (widget) => widget.title === 'Recalls by status',
    );

    expect(appointmentsByStatus?.configuration).toMatchObject({
      configurationType: 'PIE_CHART',
      groupByFieldMetadataUniversalIdentifier:
        '7d85df10-4f4c-4343-9c28-2fb25d318399',
    });
    expect(recallsByStatus?.configuration).toMatchObject({
      configurationType: 'BAR_CHART',
    });
  });
});
