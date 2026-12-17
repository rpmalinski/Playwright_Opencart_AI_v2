import dotenv from 'dotenv';

dotenv.config();

export type AppVersion = 'v1' | 'v2';

// Add new versions here; the AppVersion union above must be widened to match.
const APP_VERSIONS: readonly AppVersion[] = ['v1', 'v2'];

const DEFAULT_APP_VERSION: AppVersion = 'v2';

/**
 * Resolves the OpenCart version under test from APP_VERSION.
 * Matching is case-insensitive and trimmed; unknown or unset values fall back to v2.
 * @param value - Raw version string; defaults to process.env.APP_VERSION
 * @returns The resolved application version
 */
export function resolveAppVersion(value: string | undefined = process.env.APP_VERSION): AppVersion {
    const normalized = value?.trim().toLowerCase();
    return APP_VERSIONS.find((version) => version === normalized) ?? DEFAULT_APP_VERSION;
}

export const APP_VERSION: AppVersion = resolveAppVersion();
