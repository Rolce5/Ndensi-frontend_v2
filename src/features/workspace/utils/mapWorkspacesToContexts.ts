import type { ActiveContext } from '../types/active-context.types';

type WorkspaceLike = {
  id?: string | null;
  type?: string | null;
  organizationId?: string | null;
};

export function mapWorkspacesToContexts(
  workspaces?: readonly WorkspaceLike[] | null,
): ActiveContext[] {
  const contexts: ActiveContext[] = [];
  const seenIds = new Set<string>();

  for (const workspace of workspaces ?? []) {
    if (!workspace.id || !workspace.type) {
      continue;
    }

    if (seenIds.has(workspace.id)) {
      continue;
    }

    const role = workspace.type.trim().toUpperCase();

    if (!role) {
      continue;
    }

    const isCustomer = role === 'CUSTOMER';

    contexts.push({
      id: workspace.id,
      workspaceId: isCustomer ? undefined : workspace.id,
      role,
      label: role.replaceAll('_', ' '),
      organizationId: workspace.organizationId ?? undefined,
      isDefault: isCustomer && !contexts.some(
        (context) => context.role === 'CUSTOMER',
      ),
    });

    seenIds.add(workspace.id);
  }

  // Every authenticated user can access the default customer context.
  // This is a frontend fallback, not a workspace returned by the backend.
  if (!contexts.some((context) => context.role === 'CUSTOMER')) {
    contexts.push({
      id: 'customer:default',
      role: 'CUSTOMER',
      label: 'Customer',
      isDefault: true,
    });
  }

  return contexts;
}