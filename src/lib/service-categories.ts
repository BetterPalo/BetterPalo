import { groupByOffice } from './guide';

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

export function groupServices<T extends { office: string | null }>(
  services: T[],
  offices: { id: string; name: string }[],
) {
  const idByName = new Map(offices.map(({ name, id }) => [name, id]));
  const categoryByOffice = new Map<string, ServiceCategory>(
    serviceCategories.flatMap(({ key, offices }) =>
      offices.map((office) => [office, key] as const),
    ),
  );
  const groups = groupByOffice(services).map(([office, guides]) => ({
    office,
    guides,
    category: categoryByOffice.get(idByName.get(office) ?? ''),
  }));

  return [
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
}
