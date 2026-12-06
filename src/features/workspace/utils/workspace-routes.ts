export const WORKSPACE_ROUTES: Record<string, string> = {
  CUSTOMER: '/(app)/(customer)/(tabs)',
  WATER_PROVIDER: '/(app)/(water-provider)',
  WASTE_PRODUCER: '/(app)/(waste-producer)',
  RECYCLER: '/(app)/(recycler)/(tabs)',
  PROCESSOR: '/(app)/(processor)',
  TRANSPORTER: '/(app)/(transporter)',
  ORGANIZATION: '/(app)/organization',
};

export function getWorkspaceRoute(
  role: string,
): string | undefined {
  return WORKSPACE_ROUTES[role.trim().toUpperCase()];
}