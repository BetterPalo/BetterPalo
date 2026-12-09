import { expect, it } from 'vitest';
import { serviceDirectory } from '../../src/lib/service-directory';

it('uses the same verified office for contacts, guide backlinks and categories', () => {
  const office = { id: 'treasurer', name: 'Treasurer', phone: '12345' };
  const guides = [
    { name: 'Cedula', office: office.name },
    { name: 'Clearance', office: office.name },
  ];
  const directory = serviceDirectory(guides, [office]);

  expect(directory.officeFor(guides[0]!)).toBe(office);
  expect(directory.offices).toEqual([{ office, guides }]);
  expect(directory.categories).toMatchObject([{ key: 'property', offices: [{ guides }] }]);
});

it('keeps missing and ambiguous matches visible without assigning contacts or backlinks', () => {
  const offices = [
    { id: 'business-permits', name: 'Shared Office' },
    { id: 'engineering', name: 'Shared Office' },
  ];
  const ambiguous = { office: 'Shared Office' };
  const missing = { office: 'Missing Office' };
  const directory = serviceDirectory([ambiguous, missing], offices);

  expect(directory.officeFor(ambiguous)).toBeNull();
  expect(directory.officeFor(missing)).toBeNull();
  expect(directory.offices).toEqual(offices.map((office) => ({ office, guides: [] })));
  expect(directory.categories).toMatchObject([
    {
      key: 'other',
      offices: [
        { office: 'Missing Office', guides: [missing] },
        { office: 'Shared Office', guides: [ambiguous] },
      ],
    },
  ]);
});
