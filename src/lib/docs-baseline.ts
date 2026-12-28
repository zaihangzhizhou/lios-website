/**
 * Review states for the technical documentation.
 * - verified: checked against the baseline commit.
 * - partial: only some pages or sections have been checked.
 * - unverified: not yet checked against the baseline.
 */
export type DocsReviewStatus = 'verified' | 'partial' | 'unverified';

/** Source baseline for the documentation published by this site. */
export const docsBaseline = {
  liosVersion: 'v0.2.0',
  tag: 'lios-v0.2.0',
  sourceCommit: 'afe930cc14153256b1842c614dd2de361e223187',
  releasedAt: '2026-12-26',
  reviewedAt: '2026-12-28',
  reviewStatus: 'verified' as DocsReviewStatus,
  sourceVisibility: 'private',
} as const;

export const docsReviewStatusLabels: Record<DocsReviewStatus, string> = {
  verified: '已核对',
  partial: '部分核对',
  unverified: '未核对',
};
