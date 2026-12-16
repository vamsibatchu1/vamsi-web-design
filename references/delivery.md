# 14 — Clean source code and professional handoff

## Review the delivery files

- Remove unnecessary generator branding.
- Check for stray tool branding, generated-by comments, prompt text, model identifiers and internal creation history. Review each match in context. Keep functional imports, legitimate product names, required disclosures and licenses.
- Remove hardcoded local filesystem paths.
- Remove unused components and abandoned experiments.
- Remove debugging statements.
- Exclude temporary assets, private working notes and unrelated development documentation from the delivery. Keep useful setup and maintenance guidance.
- Preserve required attribution and third-party licenses.
- Keep unrelated workspace projects out of the repository.
- Exclude credentials, environment secrets, dependencies, and generated build directories.
- Provide concise setup instructions.

Review the actual file list and staged changes. Scan the final delivery case-insensitively for requested exclusions across source, tests, comments, metadata, documentation and filenames. Check exported assets and shipped build output where relevant. Review matches individually and report required exceptions. Preserve functional integrations, dependency manifests, lockfiles, required disclosures and user-authored content. Do not discard unrelated work.

Run the production build where applicable. Exercise the primary path in the built version, including asset loading and the final action. Identify the preview, evidence, test coverage, remaining integration work and any checks that could not run.

## Verify an authorized repository handoff

Push only when the user has explicitly authorized repository delivery.

- Verify the account, destination, requested repository name and visibility before sending files. For a new repository, verify visibility after creation. Stop if the requested privacy setting cannot be verified.
- Follow the exact requested commit message. Check the complete subject and body after committing. Omit unsolicited descriptions, co-author trailers and attribution.
- Verify the remote branch, commit ID, message and visibility after pushing. If the result is unclear, inspect the remote before retrying.
- Keep source publication and website deployment as separate actions.
