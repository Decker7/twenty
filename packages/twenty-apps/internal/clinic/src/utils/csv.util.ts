export type CsvRow = Record<string, string>;

export const parseCsv = (csv: string): CsvRow[] => {
  const lines = splitCsvLines(csv);
  const headerLine = lines.shift();

  if (!headerLine) {
    return [];
  }

  const headers = splitCsvLine(headerLine).map((header) => header.trim());

  return lines
    .filter((line) => line.trim().length > 0)
    .map((line) => {
      const values = splitCsvLine(line);

      return headers.reduce<CsvRow>((row, header, index) => {
        row[header] = (values[index] ?? '').trim();

        return row;
      }, {});
    });
};

const splitCsvLines = (csv: string): string[] => {
  const lines: string[] = [];
  let current = '';
  let insideQuotes = false;

  for (const character of csv.replace(/\r\n/g, '\n')) {
    if (character === '"') {
      insideQuotes = !insideQuotes;
      current += character;

      continue;
    }

    if (character === '\n' && !insideQuotes) {
      lines.push(current);
      current = '';

      continue;
    }

    current += character;
  }

  if (current.length > 0) {
    lines.push(current);
  }

  return lines;
};

const splitCsvLine = (line: string): string[] => {
  const values: string[] = [];
  let current = '';
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];

    if (character === '"') {
      if (insideQuotes && line[index + 1] === '"') {
        current += '"';
        index += 1;

        continue;
      }

      insideQuotes = !insideQuotes;

      continue;
    }

    if (character === ',' && !insideQuotes) {
      values.push(current);
      current = '';

      continue;
    }

    current += character;
  }

  values.push(current);

  return values;
};

export const escapeCsvValue = (value: string | null | undefined): string => {
  const text = value ?? '';

  return /[",\n]/.test(text) ? `"${text.split('"').join('""')}"` : text;
};

export const toCsv = ({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}): string =>
  [headers, ...rows]
    .map((row) => row.map((value) => escapeCsvValue(value)).join(','))
    .join('\n');
