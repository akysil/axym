# Rely on the installed docs

Accepted 2026-12-26. Supersedes the tag fallback in [ADR 0004](0004-consumption.md).

The fallback made agents build a GitHub link from the locked version or follow a release link that each upgrade had to update. That link also failed for an agent that could not resolve github.com. Installing dependencies restores the locked docs, as for any missing package, so [agent instructions](../consumption.md#agent-instructions) need no fallback.

Copies of the docs in projects stay ruled out because they can drift from the installed version.
