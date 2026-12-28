import * as fs from 'node:fs';
import * as path from 'node:path';

const rootDirectory = path.resolve(__dirname, '../../..');

const summaryPath = path.join(
  rootDirectory,
  'coverage',
  'coverage-summary.json',
);

const badgePath = path.join(rootDirectory, 'coverage-badge.svg');
const outputPath = process.argv[2] ?? badgePath;

interface CoverageSummary {
  total?: {
    lines?: {
      pct?: unknown;
    };
  };
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Read and validate Vitest's total line coverage percentage.
 *
 * @returns {number} Coverage percentage in the range 0–100.
 */
function readCoveragePercentage(): number {
  const summary: CoverageSummary = JSON.parse(
    fs.readFileSync(summaryPath, 'utf8'),
  );
  const percentage = summary.total?.lines?.pct;

  if (
    typeof percentage !== 'number' ||
    !Number.isFinite(percentage) ||
    percentage < 0 ||
    percentage > 100
  ) {
    throw new Error(`Invalid total line coverage percentage in ${summaryPath}`);
  }

  return percentage;
}

function getCoverageColor(percentage: number): string {
  if (percentage >= 80) {
    return '#4c1';
  }

  if (percentage >= 50) {
    return '#dfb317';
  }

  return '#e05d44';
}

const percentage = readCoveragePercentage();
const label = 'coverage';
const value = `${percentage}%`;
const labelWidth = 56;
const valueWidth = Math.max(32, value.length * 7 + 12);
const width = labelWidth + valueWidth;

const svg = `
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="${width}"
  height="20"
  role="img"
  aria-label="${escapeXml(`${label}: ${value}`)}"
  style="fill:transparent;"
>
  <title>${escapeXml(`${label}: ${value}`)}</title>
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <clipPath id="r">
    <rect width="${width}" height="20" rx="3"/>
  </clipPath>
  <g clip-path="url(#r)">
    <rect width="${labelWidth}" height="20" fill="#555"/>
    <rect x="${labelWidth}" width="${valueWidth}" height="20" fill="${getCoverageColor(percentage)}"/>
    <rect width="${width}" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
    <text x="${labelWidth / 2}" y="14">${escapeXml(label)}</text>
    <text x="${labelWidth + valueWidth / 2}" y="14">${escapeXml(value)}</text>
  </g>
</svg>\n
`;

fs.writeFileSync(outputPath, svg);
