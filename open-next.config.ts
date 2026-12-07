import { defineCloudflareConfig } from '@opennextjs/cloudflare';

/**
 * Cloudflare Workers adapter configuration.
 * No incremental cache, queue or tag cache is configured: COURSENO renders
 * every page from the JSON document store, so there is nothing to revalidate.
 */
export default defineCloudflareConfig({});
