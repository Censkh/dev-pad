import { expect, test } from "bun:test";
import { jobCpus, minJobCpus } from "../job-cpus";

test("a combination's CPUs are the machine's, shared with its run's combinations running when it starts, and at least the minimum", () => {
  expect(jobCpus(16, 1, 1)).toBe(16);
  expect(jobCpus(16, 4, 1)).toBe(4);
  expect(jobCpus(16, 3, 1)).toBe(5);
  // Twenty starting together still get the minimum each, and never more than the machine has.
  expect(jobCpus(16, 20, 4)).toBe(4);
  expect(jobCpus(16, 20, 1)).toBe(1);
  expect(jobCpus(16, 1, 32)).toBe(16);
});

test("the minimum is a quarter of the machine's CPUs unless DEVPAD_MIN_JOB_CPUS sets it", () => {
  expect(minJobCpus(16, {})).toBe(4);
  expect(minJobCpus(2, {})).toBe(1);
  expect(minJobCpus(16, { DEVPAD_MIN_JOB_CPUS: "2" })).toBe(2);
  expect(() => minJobCpus(16, { DEVPAD_MIN_JOB_CPUS: "0" })).toThrow("DEVPAD_MIN_JOB_CPUS");
});
