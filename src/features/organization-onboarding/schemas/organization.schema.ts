import { z } from 'zod';

export const organizationDetailsSchema = z.object({
  name: z.string().trim().min(2, 'Organization name is required.'),
  registrationNumber: z.string().optional(),
  countryId: z.string().min(1, 'Select a country.'),
  locationId: z.string().optional(),
});

export const providerProfilesSchema = z.object({
  providers: z.array(
    z.object({
      providerType: z.enum([
        'WATER_PROVIDER',
        'WASTE_PRODUCER',
        'RECYCLER',
        'PROCESSOR',
        'TRANSPORTER',
      ]),
      displayName: z.string().trim().min(2),
    }),
  ).min(1),
});

export const serviceAreaSchema = z.object({
  name: z.string().trim().min(2),
  countryId: z.string().min(1),
  areaType: z.enum(['RADIUS', 'POLYGON']),
});