# What the reviewer learned

One rule per line, with its PR. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- Above `maxQueryVersions`, an error from two fragments together can be missed (#858).
- When versions of a query differ, the result is a union, and a looser version replaces a narrower one (#849).
- `int[]` is typed with one dimension, although PostgreSQL allows more (#817).
- Two conditions with the same text, written inside the query, count as one. An error that two unrelated ones cause is reported (#846).
- All packages are released together, so a new plugin with an older core isn't supported (#810).
- `any` is the type of a `jsonb` field without a schema (#820).
- A value of type `any` or `unknown` is treated as text, like a `string` (#895). In the `values` of a text query, its type isn't checked (#902).
- `overrides.types` uses PostgreSQL's own type names, not aliases such as `bigint` (#895).
- An override that makes a base type a `string` wins over one on a domain of that type (#895). One that makes an array type a `string` doesn't apply inside JSON (#896).
- Too rare: text that looks like a placeholder (`'$1::text'`), a domain over an array type, an array of a number domain as `string[]` (#895), and `[any]` for a `[...{type}[]]` transform (#901).
- With Kysely's `PostgresDialect`, an array of a domain or composite type is typed as a list, although it is text (#896).
- The `transform` of a plugin's target that only skips a tag applies only to the tags it names. Of several targets for one tag, the first wins (#897).
- With Slonik, `skipTypeAnnotations` doesn't turn off the Zod schema check of `sql.type` (#897).
- When a plugin runs the migrations, two ESLint processes or projects can break each other's shadow database (#899).
- A text query of a plugin (`kind: "text"`) with several statements isn't checked (#900).
- While `plugin-typeorm` is `private`, its docs and migrations on PGlite are left for later. Check both when it is published, and that the docs ask for `tsx` 4.22 (#900, #904, #912).
- Too rare in TypeORM migrations: `up` as a class field, classes nested in exported objects, `SET TRANSACTION`, a rollback that removes an added extension (#904), JSON first required inside `up()`, a changed `tsconfig.json` option other than the paths, and an entity in a hidden folder (#912).
- TypeORM's `stream()` isn't checked (#914). Too rare: a table name chosen at run time, `values({})`, a filter object with methods, and an `ltree` or `cube` column in an unknown row (#917).
- On purpose in `plugin-typeorm`: the savepoint before each statement is never released (#904), and `experimentalDecorators` is always on (#912).
- In `plugin-typeorm`, a built and a source entity with the same class and table name count as one, also from two databases. An `EntitySchema` isn't read. Too rare: a renamed built class, a `.js` file that re-exports source, and a JSON file that two data sources share (#919).
- When a plugin's `transform` is a function, a type it names isn't recognized in an alias (#903).
- A column of a system view keeps `| null` when the definition doesn't prove it non-null (#910).
- An error in a plugin's `resolveQuery` is shown on its call. In another hook, it stops ESLint (#911).

## Worth checking

- A change to how result types are compared must still apply `transform` and reject a type without `[]` (#858).
- In the PR's benchmark comment, over about 15% is real (#858).
- Without `strictNullChecks`, TypeScript doesn't say that a value can be null. Try a nullable column there (#867, #901).
- A change that reads `overrides.types` must work for a plain type, `jsonb`, an array (`_uuid`), an enum and a domain, for values and results (#895).
- A change that accepts more must still refuse what an override forbids. Compare the errors with `base/` (#895, #896).
- The `parameter` of an override is matched with the type of every value passed in. For a new default, try `string`, `string[]` and `string[][]` on a `text[]` column (#896).
- Compare a list of PostgreSQL types with `pg_type` and the driver, also domains, composite and `reg*` types (#896).
- A change to `targets`: try a tag that a target names, a plugin's tag that none names (`tx`), and the project's own `sql` function, with a right and a wrong type, none, one and two targets, and one without a `transform` (#897).
- A change to the shadow database: try `.sql` migrations and a plugin's, `eslint --concurrency 3`, two ESLint processes up to a second apart, and `?statement_timeout=1000` in `connectionUrl` (#899).
- A plugin that runs migrations must read what the library's CLI accepts: `module.exports = class`, an array in an `index` file, subfolders. Also try an empty folder and one with only `.sql` (#904).
- A plugin skips a chain that it can't read, so also try each form with a wrong column. Compare with the library's run: a page with a join reads ids first, `.cache()` reads its own table, and `getRawAndEntities` adds the key (#914).
- `plugin-typeorm` reads a variable as a placeholder, and a valid write must still pass: an entity alone, in a list and in `update(Entity, row)`, an embedded object two levels deep and with a relation, a relation next to its id column, a generated column, and a spread `Record`. Try the row before `into()`, a cast, a renamed `In`, and a wrong column in a table without an entity (#917).
- Arguments of a chain, inline and in a variable: a choice between two texts, a list that grows or starts empty, `as const`, an optional property, `{}`, a nested object, a spread, and options such as `setFindOptions`. A guess may never decide the columns or `| null` (#914).
- Entities a plugin loads: a relation by name, a broken entity next to good ones, a pattern that also matches `.js.map` and `.d.ts`, a built package, and a file that throws (#914). While ESLint runs, edit, add and remove one, also after a second package (#916).
- Try each start of a TypeORM chain as the first query: a manager, a data source, an entity class, `.extend()`, a generic base class, one of two repositories, and an entity's name (#916).
- A change to which data source checks an entity: try one and two, in one folder and in two, a listed source with a built import and the reverse, a file that exports a list, an entity as text, and one name in both. After an edit, run ESLint on a file with two queries on each: the test driver makes a new type checker for each query, which hides a wrong second one (#919).
- Compare each migration with the library's own run: SQL in capitals or outside `up`, an extension the library adds, its own `CREATE EXTENSION`, `CREATE INDEX CONCURRENTLY`, and a new enum value used at once. Without a transaction, let the second statement fail (#904).
- In one process, edit a migration, its JSON, a helper required inside `up()` and the paths in `tsconfig.json`. Report what stays old, also in `base/`. Try `paths` and `baseUrl` with `${configDir}` (#912).
- Load several packages in one run, each with its own `tsconfig.json`, an entity that imports `reflect-metadata`, and a shared one. Time 12 packages of 100 migrations (#915).
- A `private` package in the `fixed` group of `.changeset/config.json` stops all GitHub releases (#900).
- When a plugin finds calls by a method's name, try every class that has it (#900). Run `tsc` on the autofix and lint again (#900, #901).
- A change to how an annotation is read: try a `transform` of a target and of a plugin with a named type (`[{type}[], Meta]`), a generic one (`Page<{type}>`) and a rest part, each in place, in an alias, with named parts and in another column order (#901, #903).
- A placeholder type such as `any` hides a wrong type. The shared result check must keep a statement without `RETURNING` typed `unknown`, with and without a `transform` (#901, #903).
- An override with a `return` wins over the JSON Schema of a column, so a plugin's default for `jsonb` must leave it out. One in `overrides.types` must also win after an operator (#902, #907).
- When an `any` expression gets a type, a wrong `| null` can show. Try `t`, `t.*` and a missing row of a `LEFT JOIN` in it (#907).
- When a result needs a later read, let that fail once and run again: an unfinished result must not be cached (#910).
- A change that drops `| null` needs a case for each guard that keeps it. Take each out, and try a key that only one `CASE` branch has (#909).
- A JSON Schema without `"additionalProperties": false` allows keys that the type doesn't show. In a merge, try it on each side (#907).
- SafeQL must check the query that the driver sends. `pg` sends a plain `$1`, so `date_trunc('day', $1)` with a `Date` fails and `SELECT $1` with a `boolean` returns text. Also try a value used twice and a skipped `$1` (#902, #903).
- A check of values must treat `string | undefined` like `string | null`, look at each member of a union, and know a variable typed `null` (#902, #903).
- Code that finds `$1` in SQL must know nested block comments and `E'it\'s'` strings. Try one inside and a real one after it (#858, #902).
- A new conformance case can pass alone and fail CI. Run `corpus:verify`, and return a filled array for an array column (#906).
- The same SQL written another way: quoted, qualified, aliased, cast, in parentheses, in a `const`, or renamed on import.
- A cast with a length cuts a written key: `'abcd'::varchar(3)` reads `abc` (#909).
- One level deeper: a subquery, a CTE, a `UNION` arm, or an array or fragment in another. Try your own fix there too (#896).
- "Never null" without proof: an outer join, no rows, a missing `ELSE`, a domain, a user-defined cast, or a filter that only some versions have.
- Lost shape or options: array dimensions, null elements, JSON fields, `transform`, `nullAsOptional`, `nullAsUndefined`, `inferLiterals` and `overrides`.
- To try a query: `docker compose up -d --wait postgres pg17` in `base/`, ports 55432 and 55417. Only 55417 has `pg_jsonschema` (#907).
