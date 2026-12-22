// ── Scorpious187's Custom Items ───────────────────────────────────────────────
// Scorpious187's Module Library (scorpious187s-lib), a required dependency.
//
// Everything this module takes from the library comes through this one file,
// so the cross-module path lives in a single place. The path is relative on
// purpose: an absolute "/modules/..." import breaks under a route prefix.
//
// The library being active is also what puts this module on the family update
// board: its notifier finds every active module by author and reads
// {moduleId}-update.json from the scorpious187-updates repo. There is nothing
// to register for that.

export * from "../../../scorpious187s-lib/scripts/api.js";
