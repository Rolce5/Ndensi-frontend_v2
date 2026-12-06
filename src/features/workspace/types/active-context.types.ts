export type ActiveContext = {
  /**
   * Stable, unique identifier for this selectable context.
   */
  id: string;

  /**
   * Workspace ID sent to the backend.
   * Undefined for contexts that do not require a workspace header.
   */
  workspaceId?: string;

  /**
   * Whether this context should be selected by default
   * when no valid saved selection exists.
   */
  isDefault?: boolean;

  /**
   * Exact role value supplied by the backend.
   */
  role: string;

  organizationId?: string;
  organizationName?: string;

  label: string;
  description?: string;
};