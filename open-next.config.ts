// OpenNext config for Cloudflare (created by @opennextjs/cloudflare).
// NOTE: `defineCloudflareConfig` only accepts CloudflareOverrides. The pnpm
// directory-copy gap in @opennextjs/aws's copyTracedFiles (nft traces can
// list package *directories* under the .pnpm virtual store, which the
// upstream copy silently skips, leaving sibling node_modules dirs empty and
// breaking esbuild resolution of @swc/helpers/styled-jsx/client-only) is
// fixed by the committed pnpm patch in patches/@opennextjs__aws@4.2.2.patch
// (applied via pnpm-workspace.yaml patchedDependencies). That keeps the
// full .pnpm sibling tree intact in .open-next, so OpenNext's install.packages
// mechanism is not needed.
import { defineCloudflareConfig, type OpenNextConfig } from "@opennextjs/cloudflare";
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

const config: OpenNextConfig = defineCloudflareConfig({
	// For best results consider enabling R2 caching
	// See https://opennext.js.org/cloudflare/caching for more details
	// incrementalCache: r2IncrementalCache
});

export default config;
