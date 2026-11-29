---
title: "initdb refuses root; distro socket dir is not writable"
date: 2026-11-28
type: lesson
tags: [postgresql, ci, linux, tests]
---

# initdb refuses root; distro socket dir is not writable

**Topics:** [[postgresql]] · [[ci]] · [[linux]] · [[tests]]

## Symptom
`pg_ctl failed: null`; server log shows `could not create lock file "/var/run/postgresql/.s.PGSQL.<port>.lock": Permission denied`.

## Cause
test clusters started as a normal user with the Ubuntu default Unix-socket directory.

## Fix (verified)
start test clusters with `-k <cluster folder>`; run them as a non-root user. Verified on a fresh clone.

## Avoid
never rely on system socket directories or root for throwaway clusters.
