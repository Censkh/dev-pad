---
"dev-pad": patch
---

Each job's steps get at least a quarter of the machine's CPUs as `DEVPAD_JOB_CPUS` (`DEVPAD_MIN_JOB_CPUS` sets another minimum), rather than only the share idle when the job started, which left jobs that started together on one worker each for their whole run. `actions/setup-node` uses the Node already on the PATH, whatever its version, and downloads one only when there is none, so local runs no longer need nodejs.org.
