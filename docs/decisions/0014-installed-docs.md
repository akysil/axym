# Restore missing docs by installing dependencies

Accepted 2026-12-26. Supersedes the tag fallback in [ADR 0004](0004-consumption.md).

The fallback made each agent read the locked version and build a GitHub link, and each upgrade verify it. `npm ci` restores the same version from the lockfile in one step, so [agent instructions](../consumption.md#agent-instructions) rely on the installed docs alone. The link also failed for an agent whose sandbox blocked network access. An agent that cannot install dependencies cannot run the checks either.
