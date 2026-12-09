export const serviceCategories = [
  { key: 'certificates', icon: 'doc', charter: ['civil-registry'], offices: ['civil-registrar'] },
  { key: 'business', icon: 'store', charter: ['business-permits'], offices: ['business-permits'] },
  {
    key: 'property',
    icon: 'home',
    charter: ['assessor', 'treasurer'],
    offices: ['assessor', 'treasurer'],
  },
  {
    key: 'social',
    icon: 'users',
    charter: ['social-welfare', 'senior-citizens'],
    offices: ['social-welfare', 'osca'],
  },
  {
    key: 'health',
    icon: 'pulse',
    charter: ['health', 'health-shop'],
    offices: ['health', 'health-shop'],
  },
] as const;

type ServiceCategory = (typeof serviceCategories)[number]['key'];

/**
 * Resolve the Charter's office name against the verified directory. An absent
 * or ambiguous name keeps its guide visible without assigning a contact.
 */
export function serviceDirectory<
  Guide extends { office: string },
  Office extends { id: string; name: string },
>(services: Guide[], offices: Office[]) {
  const officesByName = new Map<string, Office | null>();
  for (const office of offices) {
    officesByName.set(office.name, officesByName.has(office.name) ? null : office);
  }

  const guidesByName = new Map<string, Guide[]>();
  for (const guide of services) {
    const group = guidesByName.get(guide.office);
    if (group) group.push(guide);
    else guidesByName.set(guide.office, [guide]);
  }

  const categoryByOffice = new Map<string, ServiceCategory>(
    serviceCategories.flatMap(({ key, offices }) =>
      offices.map((office) => [office, key] as const),
    ),
  );
  const groups = [...guidesByName]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([office, guides]) => {
      const match = officesByName.get(office);
      return { office, guides, category: match ? categoryByOffice.get(match.id) : undefined };
    });

  const categories = [
    ...serviceCategories.map(({ key }) => ({
      key,
      title: `home.tile.${key}` as const,
      offices: groups.filter((group) => group.category === key),
    })),
    {
      key: 'other',
      title: 'servicesDir.otherOffices' as const,
      offices: groups.filter((group) => group.category === undefined),
    },
  ].filter(({ offices }) => offices.length > 0);

  return {
    services,
    categories,
    offices: offices.map((office) => ({
      office,
      guides:
        officesByName.get(office.name) === office ? (guidesByName.get(office.name) ?? []) : [],
    })),
    officeFor: (guide: Guide) => officesByName.get(guide.office) ?? null,
  };
}
