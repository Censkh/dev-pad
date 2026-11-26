---
"dev-pad": minor
---

Workflow runs start every job and matrix combination as soon as its `needs` are met, as GitHub Actions does, instead of by the machine's load. The CPU and memory gate, the spacing between starts and the start order by expected duration are gone, with `DEVPAD_MAX_CPU_BUSY`, `DEVPAD_MIN_FREE_MEMORY_GIB`, `DEVPAD_LOAD_SETTLE_SECONDS` and the processors module's `startFirst` export. Exclusive groups, `step.openPorts` reservations and `--jobs` (now only an explicit cap) still hold, and a strategy's `max-parallel` is now honoured. `DEVPAD_JOB_CPUS` is the machine's CPUs shared with the run's combinations running when a combination starts, at least `DEVPAD_MIN_JOB_CPUS`. Starting everything at once loads the machine more, so timing-sensitive suites may need `--jobs` or an exclusive group.
