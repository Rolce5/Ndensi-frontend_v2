export type ActiveContext = {
  /**
   * A stable, unique identifier for this context.
   * Examples: "personal-customer", "org-123-water-provider".
   */
  id: string;

  /**
   * Exact role value returned by the backend.
   * Do not assume role names that the backend has not returned.
   */
  role: string;

  /**
   * Optional organization information.
   */
  organizationId?: string;
  organizationName?: string;

  /**
   * Display information for the context selector.
   */
  label: string;
  description?: string;
};