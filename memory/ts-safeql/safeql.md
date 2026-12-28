# What the reviewer learned

One rule per line, with its PR. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- Above `maxQueryVersions`, fragments are checked one at a time, so an error from two together can be missed (#858).
- When versions of a query differ, the result type is a union, and a looser version replaces a narrower one (#849).
- `int[]` is typed with one dimension, although PostgreSQL allows more (#817).
- Two conditions with the same text, written inside the query, count as one. An error that two unrelated ones cause is reported (#846).
- All public packages are released together, so a new plugin with an older core isn't supported (#810).
- `any` is the type of a `jsonb` field without a schema (#820).
- A value of type `any` or `unknown` is treated as text, like a `string` (#895). In the `values` of a text query, its type isn't checked (#902).
- `overrides.types` uses PostgreSQL's own type names, such as `int8`, not aliases such as `bigint` (#895).
- An override that makes a base type a `string` wins over one on a domain of that type (#895). One that makes an array type a `string` doesn't apply inside JSON (#896).
- Too rare to report: an error position shifted by an emoji, SQL text or a column name that looks like a placeholder (`'$1::text'`), a domain over an array type, and an array of a number domain as `string[]` (#895).
- With Kysely's `PostgresDialect`, an array of a domain or composite type is typed as a list, although the driver returns text (#896).
- A `string` passed as an array is reported on purpose, although it could be `"{a}"` (#896).
- The `transform` of a plugin's target that only skips a tag applies only to the tags it names. Of several targets for one tag, the first wins (#897).
- With Slonik, `skipTypeAnnotations` doesn't turn off the Zod schema check of `sql.type`. Only report it when a text promises that (#897).
- When a plugin runs the migrations, two ESLint processes, or two projects with one name, can break each other's shadow database. The docs give each its own `databaseName` (#899).
- Too rare to report about a migrations folder: an empty one that is removed, an unreadable file that isn't `.sql`, or a file changed back between two reads (#899).
- A text query of a plugin (`kind: "text"`) with several statements isn't checked (#900).
- Too rare to report about tuple types: aliases that double a tuple many times, and `[any]` for a `[...{type}[]]` transform. A generic type in a tuple only accepts the text the autofix writes (#901).
- While `plugin-typeorm` is `private`, its docs and TypeORM migrations on PGlite are left for later PRs. Check both when it is published, and that the docs ask for `tsx` 4.22 (#900, #904, #912).
- Too rare to report about TypeORM migrations: `up` as a class field, classes nested in exported objects, and a migration with its own `SET TRANSACTION`, a savepoint named `safeql`, or a rollback that removes an added extension (#904). Also JSON first required inside `up()`, a `tsconfig.json` option other than the paths that changes while ESLint runs, and an entity in a hidden folder (#912).
- On purpose in `plugin-typeorm`: the savepoint before each statement is never released (#904), and `experimentalDecorators` is always on (#912).
- When a plugin's `transform` is a function, a type it names isn't recognized in an alias (#903).
- A column of PostgreSQL's own views keeps `| null` when the definition doesn't prove it non-null. Only report a text that promises more (#910).
- An error thrown in a plugin's `resolveQuery` is shown on its call. In another hook, it still stops ESLint. Only report a text that promises more (#911).

## Worth checking

- A change to how result types are compared must still apply `transform` and reject a type without `[]` (#858).
- In the PR's benchmark comment, over about 15% is real (#858).
- TypeScript doesn't say that a value can be null without `strictNullChecks`. Try a nullable column in the type argument there (#867, #901).
- A change that reads `overrides.types` must work for a plain type, `jsonb`, an array (`_uuid`), an enum and a domain, for values passed in and for results. PostgreSQL describes a parameter compared with a domain by its base type, so an override or a check on the domain can be skipped (#895).
- A change that accepts more must still refuse what an override forbids. Compare the errors with `base/` (#895, #896).
- The `parameter` of an override is matched with the TypeScript type of every value passed in. For a new default, try `string`, `string[]` and `string[][]` on a plain `text[]` column (#896).
- Compare a list of PostgreSQL types with `pg_type` and the driver's results. Try domains, composite and `reg*` types (#896).
- A change to `targets` must work for a tag that a target names, a plugin's tag that none names (`tx`), and the project's own `sql` function. A plugin's own default targets can check a query twice or undo a skip. Try a right and a wrong type with no target, one and two, for `sql`, `@(sql|tx)` and `*`, and one without a `transform` (#897).
- A change to the shadow database must work with `.sql` migrations and a plugin's, `eslint --concurrency 3`, two ESLint processes up to a second apart, and `?statement_timeout=1000` in `connectionUrl` (#899).
- A plugin that runs a library's migrations must read what its CLI and loader accept: `module.exports = class`, an array in an `index` file, subfolders. An empty folder and one with only `.sql` must keep working (#904).
- Compare each migration with the library's own run: SQL in capitals or outside `up`, an extension the library adds, its own `CREATE EXTENSION`, `CREATE INDEX CONCURRENTLY`, and a new enum value used at once. Without a transaction, let the second statement fail (#904).
- Project files are loaded again in one process. Edit a migration, its JSON, a helper required inside `up()` and the paths in `tsconfig.json`. Report what stays old, also when `base/` has it. Try `paths` and `baseUrl` with `${configDir}`, and a folder without `typeorm` and with `NODE_PATH` unset (#912).
- Load several packages in one run, each with its own `tsconfig.json`, an entity that imports `reflect-metadata`, and one that two share. Time 12 packages of 100 migrations against `base/` (#915).
- A `private` package in the `fixed` group of `.changeset/config.json` makes `scripts/github-release.ts` skip all releases (#900).
- When a plugin finds calls by a method's name, try every class of the library that has it, and run `tsc` on the autofix (#900).
- Apply the autofix and lint again: it must not report its own text (#901).
- A change to how an annotation is read must work for a target whose `transform` names a type (`[{type}[], Meta]`), a generic type (`Page<{type}>`) and a rest part, each written in place, in an alias, with named parts and in another column order. Try the `transform` of a target and of a plugin, and two targets where the `transform` of one names the row type of the other (#901, #903).
- A placeholder type such as `any` hides a wrong type. A change to the shared result check must keep a statement without `RETURNING` typed `unknown`. Try it with typed rows, for a plugin with and without a `transform` (#901, #903).
- An override with a `return` also wins over the JSON Schema of a column, so a plugin's default for `jsonb` must leave it out. One in `overrides.types` must also win after an operator on that column (#902, #907).
- When an expression that was `any` gets a type, a wrong `| null` can show. Try `t`, `t.*` and a missing row of a `LEFT JOIN` as its operand (#907).
- When a result needs a later read, let that read fail once and run again: an unfinished result must not be cached (#910).
- A change that drops `| null` needs a case for each guard that keeps it. Take each out, and try a key that only one `CASE` branch has, and a nested object that is null after a `LEFT JOIN` (#909).
- A JSON Schema without `"additionalProperties": false` allows keys that the type doesn't show. In a merge, try it on each side, with a required and an optional key on the other. A schema without `properties` is `any`, so it tests nothing (#907).
- What SafeQL checks as the sent query must be what the driver sends. `pg` sends a plain `$1`, so `date_trunc('day', $1)` with a `Date` fails and `SELECT $1` with a `boolean` returns text. Also try a fixed text, a value used twice and a skipped `$1` (#902, #903).
- A check of values must treat `string | undefined` like `string | null`, look at each member of a union, and know a variable typed `null` like a written `null` (#902, #903).
- Code that finds `$1` in SQL text must know nested block comments and `E'it\'s'` strings. Try a `$1` inside and a real one after it (#858, #902).
- A new conformance case can pass alone and fail CI. Run `corpus:verify`, and check that an array column also returns a filled array (#906).
- New tests follow `coding-guidelines.md`, unlike some older ones: "should …" names, and `dedent`, not `normalizeIndent` (#911).
- The same SQL written another way: quoted, qualified, aliased, cast, in parentheses, in a `const`, or renamed on import.
- A cast with a length cuts a written key: `'abcd'::varchar(3)` reads `abc`. A lookup of the key must refuse it (#909).
- One level deeper: a subquery, a CTE, a `UNION` arm, an array in an array, or a fragment in a fragment. Try a fix you suggest with one level more and one less (#896).
- "Never null" without proof: an outer join, no rows, a missing `ELSE`, a domain, a user-defined cast, or a filter that only some versions of the query have.
- Lost shape or options: array dimensions, null elements, JSON fields, `transform`, `nullAsOptional`, `nullAsUndefined`, `inferLiterals` and `overrides`.
- A template tag, a call or an `await` can return anything. Ask TypeScript, not the syntax.
- To try a query: `docker compose up -d --wait postgres pg17` in `base/`, ports 55432 and 55417. Only 55417 has `pg_jsonschema` (#907).
