import type { Key } from '../i18n/ui';
import type { CheckedSourceLink, LguConfig } from './lgu';

interface SourceLink extends CheckedSourceLink {
  label: Key;
}

interface SourceGroup {
  id: 'compass' | 'coa' | 'dilg' | 'philgeps';
  publisher: string;
  links: [SourceLink, ...SourceLink[]];
  buyer?: string;
}

// Agency destinations checked in docs/research/transparency-sources.md.
// Local snapshots and historical examples come from the LGU configuration.
export function transparencySources(transparency: LguConfig['transparency']) {
  const { compassSnapshot, procurement } = transparency ?? {};
  const compassPortal: SourceLink = {
    label: 'transparency.compass.portal',
    href: 'https://compass.gov.ph/',
    checked: '2026-12-08',
  };
  const groups: SourceGroup[] = [
    {
      id: 'compass',
      publisher: 'Department of Budget and Management',
      links: compassSnapshot
        ? [{ label: 'transparency.compass.snapshot', ...compassSnapshot }, compassPortal]
        : [compassPortal],
    },
    {
      id: 'coa',
      publisher: 'Commission on Audit',
      links: [
        {
          label: 'transparency.coa.archive',
          href: 'https://www.coa.gov.ph/reports/annual-audit-reports/',
          checked: '2026-12-08',
        },
      ],
    },
    {
      id: 'dilg',
      publisher: 'Department of the Interior and Local Government',
      links: [
        {
          label: 'transparency.dilg.program',
          href: 'https://sarangani.region12.dilg.gov.ph/program-and-projects/full-disclosure-policy/',
          checked: '2026-12-08',
        },
      ],
    },
    {
      id: 'philgeps',
      publisher: 'Procurement Service, Department of Budget and Management',
      buyer: procurement?.buyer,
      links: [
        {
          label: 'transparency.philgeps.opportunities',
          href: 'https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/SplashOpenOpportunitiesUI.aspx?ClickFrom=OpenOpp&menuIndex=3',
          checked: '2026-12-08',
        },
        {
          label: 'transparency.philgeps.awards',
          href: 'https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/RecentAwardNoticeUI.aspx?menuIndex=3',
          checked: '2026-12-08',
        },
        ...(procurement
          ? [{ label: 'transparency.philgeps.example' as const, ...procurement.example }]
          : []),
      ],
    },
  ];
  return groups.map((group) => ({
    ...group,
    // A group is only as recently checked as its oldest link.
    checked: group.links.reduce(
      (oldest, link) => (link.checked < oldest ? link.checked : oldest),
      group.links[0].checked,
    ),
  }));
}
