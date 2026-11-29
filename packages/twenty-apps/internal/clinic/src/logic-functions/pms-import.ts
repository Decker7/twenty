import { defineLogicFunction, HTTPMethod } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { parseCsv, type CsvRow } from 'src/utils/csv.util';
import { toAppointmentRow, toPatientRow } from 'src/utils/pms.util';
import { type MessageClient } from 'src/utils/send-whatsapp-message.util';

export const PMS_IMPORT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER =
  'ae47d266-77d3-4a42-9b95-6403066b8c08';

type ImportBody = {
  patientsCsv?: string;
  appointmentsCsv?: string;
  defaultBranchId?: string;
};

type PersonMatch = {
  people?: { edges?: { node: { id: string } }[] };
};

const findPerson = async (
  client: MessageClient,
  row: {
    nationalId?: string;
    phone?: string;
    firstName: string;
    lastName: string;
    dateOfBirth?: string;
  },
): Promise<string | undefined> => {
  if (row.nationalId) {
    const byNationalId = (await client.query({
      people: {
        __args: { filter: { nationalId: { eq: row.nationalId } }, first: 1 },
        edges: { node: { id: true } },
      },
    })) as PersonMatch;

    if (byNationalId.people?.edges?.[0]) {
      return byNationalId.people.edges[0].node.id;
    }
  }

  if (row.phone) {
    const byPhone = (await client.query({
      people: {
        __args: {
          filter: { phones: { primaryPhoneNumber: { eq: row.phone } } },
          first: 1,
        },
        edges: { node: { id: true } },
      },
    })) as PersonMatch;

    if (byPhone.people?.edges?.[0]) {
      return byPhone.people.edges[0].node.id;
    }
  }

  if (row.dateOfBirth) {
    const byNameAndDob = (await client.query({
      people: {
        __args: {
          filter: {
            name: {
              firstName: { eq: row.firstName },
              lastName: { eq: row.lastName },
            },
            dateOfBirth: { eq: row.dateOfBirth },
          },
          first: 1,
        },
        edges: { node: { id: true } },
      },
    })) as PersonMatch;

    if (byNameAndDob.people?.edges?.[0]) {
      return byNameAndDob.people.edges[0].node.id;
    }
  }

  return undefined;
};

const handler = async (event: RoutePayload) => {
  const { patientsCsv, appointmentsCsv, defaultBranchId } = (event.body ??
    {}) as ImportBody;

  const client = new CoreApiClient() as unknown as MessageClient;

  const patients = {
    created: 0,
    matched: 0,
    failed: [] as { row: number; reason: string }[],
  };
  const appointments = {
    created: 0,
    matched: 0,
    failed: [] as { row: number; reason: string }[],
  };
  const pmsPatientsMissingInCrm: string[] = [];

  const patientRows = patientsCsv ? parseCsv(patientsCsv) : [];

  for (const [index, rawRow] of patientRows.entries()) {
    const parsed = toPatientRow(rawRow as CsvRow);

    if (!parsed.ok) {
      patients.failed.push({ row: index + 2, reason: parsed.reason });
      continue;
    }

    const row = parsed.value;
    const existingId = await findPerson(client, row);

    if (existingId) {
      if (row.lastVisitAt) {
        await client.mutation({
          updatePerson: {
            __args: { id: existingId, data: { lastVisitAt: row.lastVisitAt } },
            id: true,
          },
        });
      }

      patients.matched += 1;
      continue;
    }

    await client.mutation({
      createPerson: {
        __args: {
          data: {
            name: { firstName: row.firstName, lastName: row.lastName },
            ...(row.nationalId ? { nationalId: row.nationalId } : {}),
            ...(row.phone
              ? {
                  phones: {
                    primaryPhoneNumber: row.phone,
                    primaryPhoneCountryCode: 'MY',
                    primaryPhoneCallingCode: '+60',
                  },
                }
              : {}),
            ...(row.dateOfBirth ? { dateOfBirth: row.dateOfBirth } : {}),
            ...(row.lastVisitAt
              ? { lastVisitAt: row.lastVisitAt, lifecycleStage: 'ACTIVE' }
              : {}),
            ...(row.source ? { enquirySource: row.source } : {}),
          },
        },
        id: true,
      },
    });

    patients.created += 1;
  }

  const appointmentRows = appointmentsCsv ? parseCsv(appointmentsCsv) : [];

  for (const [index, rawRow] of appointmentRows.entries()) {
    const parsed = toAppointmentRow(rawRow as CsvRow);

    if (!parsed.ok) {
      appointments.failed.push({ row: index + 2, reason: parsed.reason });
      continue;
    }

    const row = parsed.value;
    const patientLookup = (await client.query({
      people: {
        __args: { filter: { nationalId: { eq: row.nationalId } }, first: 1 },
        edges: { node: { id: true } },
      },
    })) as PersonMatch;

    const patientId = patientLookup.people?.edges?.[0]?.node.id;

    if (!patientId) {
      pmsPatientsMissingInCrm.push(row.nationalId);
      appointments.failed.push({
        row: index + 2,
        reason: 'patient not found by nationalId',
      });
      continue;
    }

    const branchId = row.branchCode
      ? ((
          (await client.query({
            branches: {
              __args: { filter: { code: { eq: row.branchCode } }, first: 1 },
              edges: { node: { id: true } },
            },
          })) as { branches?: { edges?: { node: { id: string } }[] } }
        ).branches?.edges?.[0]?.node.id ?? defaultBranchId)
      : defaultBranchId;

    if (!branchId) {
      appointments.failed.push({
        row: index + 2,
        reason: 'branch not found and no defaultBranchId given',
      });
      continue;
    }

    const existingAppointment = (await client.query({
      appointments: {
        __args: {
          filter: {
            patientId: { eq: patientId },
            startsAt: { eq: row.startsAt },
          },
          first: 1,
        },
        edges: { node: { id: true } },
      },
    })) as { appointments?: { edges?: { node: { id: string } }[] } };

    if ((existingAppointment.appointments?.edges?.length ?? 0) > 0) {
      appointments.matched += 1;
      continue;
    }

    await client.mutation({
      createAppointment: {
        __args: {
          data: {
            patientId,
            branchId,
            startsAt: row.startsAt,
            status: 'BOOKED',
          },
        },
        id: true,
      },
    });

    appointments.created += 1;
  }

  return {
    patients,
    appointments,
    diff: { pmsPatientsMissingInCrm },
  };
};

export default defineLogicFunction({
  universalIdentifier: PMS_IMPORT_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'pms-import',
  description:
    'Imports patient and appointment CSV exports from the PMS, matching national ID, then phone, then name and date of birth.',
  timeoutSeconds: 120,
  httpRouteTriggerSettings: {
    path: '/pms-import',
    httpMethod: HTTPMethod.POST,
    isAuthRequired: true,
  },
  handler,
});
