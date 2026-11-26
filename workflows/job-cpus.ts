// The CPUs a job combination's steps get as DEVPAD_JOB_CPUS, to size their own parallelism (test
// workers, containers, parts). Every combination starts as soon as its needs are met, as on GitHub,
// but on GitHub each job has a whole runner to itself, while here every job shares this machine:
// handing each the machine's CPU count would start that many workers per job at once (twenty
// jobs on a 16-CPU Mac, 320 test workers). So a combination gets the machine's CPUs shared with
// the run's other combinations running when it starts, itself and those starting with it included.
// A suite sizes its workers once, at its start, so a share of a crowded moment would keep it on one
// worker for its whole run even after the jobs beside it finished: the share is never below
// `minimum` (DEVPAD_MIN_JOB_CPUS, by default a quarter of the machine's). Test workers mostly wait
// on runtimes, browsers and containers, so the overlap that floor allows costs little.

/** The CPUs for a combination starting while `running` of its run's combinations run (itself included). */
export function jobCpus(cpus: number, running: number, minimum = minJobCpus(cpus)) {
  const share = Math.floor(cpus / Math.max(1, running));
  return Math.max(1, Math.min(cpus, Math.max(minimum, share)));
}

/** The fewest CPUs a combination gets: DEVPAD_MIN_JOB_CPUS, else a quarter of `cpus`. */
export function minJobCpus(cpus: number, env: Record<string, string | undefined> = process.env) {
  const value = env.DEVPAD_MIN_JOB_CPUS;
  if (value === undefined || value === "") return Math.max(1, Math.floor(cpus / 4));
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1)
    throw new Error("DEVPAD_MIN_JOB_CPUS must be a whole number of at least 1");
  return parsed;
}
