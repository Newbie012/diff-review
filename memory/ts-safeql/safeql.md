# What the reviewer learned

One rule per line, with its PR.

## Decided, so don't report

- Above `maxQueryVersions`, an error from two fragments together can be missed (#858).
- Versions of a query give a union, and a looser type replaces a narrower one (#849).
- `int[]` is typed with one dimension (#817).
- Two conditions with the same text count as one. An error that two unrelated ones cause is reported (#846).
- A new plugin with an older core isn't supported (#810).
- A `jsonb` field without a schema is `any` (#820).
- An `any` or `unknown` value is treated as text (#895). In the `values` of a text query, its type isn't checked (#902).
- `overrides.types` uses PostgreSQL's own type names, not aliases such as `bigint` (#895).
- An override that makes a base type a `string` wins over one on a domain of that type (#895). One that makes an array type a `string` doesn't apply inside JSON (#896).
- Too rare: text that looks like a placeholder (`'$1::text'`), a domain over an array type, an array of a number domain as `string[]` (#895), and `[any]` for a `[...{type}[]]` transform (#901).
- With Kysely's `PostgresDialect`, an array of a domain or composite type is typed as a list, not text (#896).
- A target's `transform` that only skips a tag applies only to the tags it names. Of several targets for one tag, the first wins (#897).
- With Slonik, `skipTypeAnnotations` doesn't turn off the Zod schema check of `sql.type` (#897).
- With a plugin's migrations, two ESLint runs can break each other's shadow database (#899).
- A text query of a plugin (`kind: "text"`) with several statements isn't checked (#900).
- Documented limits of `plugin-typeorm`: migrations on PGlite, and values of a chain or a variable in `query()` (#905).
- Too rare in TypeORM migrations: `up` as a class field, nested classes, `SET TRANSACTION`, a rollback that removes an added extension (#904), JSON first required inside `up()`, a changed `tsconfig.json` option other than the paths, and a hidden folder (#912).
- TypeORM's `stream()` isn't checked (#914). Too rare: a table name chosen at run time, `values({})`, a filter object with methods, and an `ltree` or `cube` column in an unknown row (#917).
- On purpose in `plugin-typeorm`: the savepoint before each statement is never released (#904), and `experimentalDecorators` is always on (#912).
- In `plugin-typeorm`, a built and a source class or `EntitySchema` with the same name and table count as one, also from two databases or schemas (#923). Too rare: a renamed built class, a `.js` file that re-exports source, and a JSON file that two data sources share (#919).
- Two `EntitySchema`s that share a type can be mixed up. Too rare: a relation from one to a decorated class, a repository that is reassigned or destructured, a schema through a local `const`, a class with `@Entity` and a schema, and a class whose schema in another file is listed as built (#923).
- A TypeORM condition function that reads a `WITH` query from elsewhere is reported as a missing table, to show a renamed one (#928).
- A type that a plugin's `transform` function names isn't recognized in an alias (#903).
- A system view's column keeps `| null` unless its definition proves it non-null (#910).
- An error in a plugin's `resolveQuery` is shown on its call. In another hook, it stops ESLint (#911).

## Worth checking

- Comparing result types must still apply `transform` and reject one without `[]` (#858).
- In the benchmark comment, over 15% is real (#858).
- Try a nullable column without `strictNullChecks`, which hides the null (#867, #901).
- What reads `overrides.types` or accepts more must work for a plain type, `jsonb`, an array, an enum and a domain, for values and results, and still refuse what an override forbids (#895, #896).
- An override's `parameter` is matched with the type of every value. For a new default, try `string`, `string[]` and `string[][]` on a `text[]` column (#896).
- Compare a list of types with `pg_type`, also domains, composite and `reg*` types (#896).
- `targets`: try a tag that one names, a plugin's tag that none names (`tx`), and the project's own `sql`, with a right and a wrong type, and none, one and two targets (#897).
- Shadow database: try `.sql` and a plugin's migrations, `eslint --concurrency 3`, two processes, and `?statement_timeout=1000` in `connectionUrl` (#899).
- Try each form of a chain with a wrong column too, as an unread one is skipped. In the library, a page with a join reads ids first, `.cache()` reads its own table, and `getRawAndEntities` adds the key (#914).
- `plugin-typeorm` reads a variable as a placeholder, and a valid write must still pass: an entity alone, in a list and in `update(Entity, row)`, an embedded object two levels deep and with a relation, a relation next to its id column, a generated column, and a spread `Record` (#917).
- Where a plugin follows a name, try an import, an object, a method, a class field, and a `let` or field without `readonly` that changes later (#927).
- Where it fills in a helper's arguments, try a number, `+` on two, a rest parameter, a spread after a known argument, `undefined`, a default that names another parameter, a join's condition, and a subquery with the outer `qb.alias` (#929, #931).
- Arguments of a chain, inline and in a variable: one of two texts, a list that grows or starts empty, `as const`, an optional property, `{}`, a nested object, and a spread. A guess may never decide the columns or `| null` (#914).
- Entities a plugin loads: a relation by name, a broken entity next to good ones, a pattern that also matches `.js.map` and `.d.ts`, a built package, a file that throws (#914), one thing exported by name and as default, and, with an empty `entities`, an `envalid` object (#923). While ESLint runs, edit, add and remove one (#916).
- Try each start of a TypeORM chain as the first query: a manager, a data source, an entity class, `.extend()`, a repository in a class field, a generic base class, one of two repositories, and an entity's name (#916, #923).
- Which data source checks an entity: try one and two, in one folder and two, a listed source with a built import and the reverse, a file that exports a list, an entity as text, and one name in both. After an edit, lint a file with two queries on each: the test driver hides a wrong second one (#919).
- A part of a query checked alone: try a joined column without its table, values in the second argument, and parentheses around the chain (#928).
- With two connections on one folder, a `kind: "text"` query is checked only in the first, and a tag in both (#905).
- Docs must name what a plugin skips silently. Run a wrong query without `projectService` and with values in a variable (#905).
- Compare each migration with the library's run: `module.exports = class`, an array in `index`, subfolders, an empty folder, only `.sql`, SQL in capitals or outside `up`, an extension, its own `CREATE EXTENSION`, `CREATE INDEX CONCURRENTLY`, and a new enum value used at once (#904).
- In one process, edit a migration, its JSON, a helper required in `up()` and the paths in `tsconfig.json`: nothing may stay old. Try `paths` and `baseUrl` with `${configDir}` (#912).
- Load several packages in one run, each with a `tsconfig.json`, and a shared entity. Time many migrations (#915).
- A `private` package in the `fixed` group of `.changeset/config.json` stops all GitHub releases (#900). A fix in a `minor` changeset is listed under Features (#921).
- No text may promise that a `null` in Kysely's `.values()` or `.set()` is reported (#921).
- When calls are found by a method's name, try every class with it. Run `tsc` on the autofix (#900, #901).
- How annotations are read: try a `transform` of a target and a plugin with a named type (`[{type}[], Meta]`), a generic one (`Page<{type}>`) and a rest part, each in place, in an alias, with named parts and in another column order (#901, #903).
- A placeholder type such as `any` hides a wrong one. A statement without `RETURNING` must stay `unknown`, with and without a `transform` (#901, #903).
- An override with a `return` wins over a column's JSON Schema, so a plugin's default for `jsonb` must leave it out. One in `overrides.types` must also win after an operator (#902, #907).
- When an `any` expression gets a type, try `| null` with `t`, `t.*` and a missing row of a `LEFT JOIN` in it (#907).
- When a result needs a later read, let that fail once: it must not be cached (#910).
- Dropping `| null`: take out each guard that keeps it, and try a key in only one `CASE` branch (#909).
- A JSON Schema without `"additionalProperties": false` allows keys that the type doesn't show. In a merge, try it on each side (#907).
- Check the query that the driver sends. `pg` sends a plain `$1`, so `date_trunc('day', $1)` with a `Date` fails and `SELECT $1` with a `boolean` returns text. Also try a value used twice and a skipped `$1` (#902, #903).
- A check of values must treat `string | undefined` like `string | null`, look at each member of a union, and know a variable typed `null` (#902, #903).
- Code that finds `$1` or `:name` in SQL must know nested comments and strings such as `E'it\'s'` and `'HH24:MI'` (#858, #902, #928).
- For a new conformance case, run `corpus:verify`, and return a filled array for an array column (#906).
- The same SQL another way: quoted, qualified, aliased, cast (also `::varchar(3)`, #909), in parentheses, in a `const`, or renamed on import.
- One level deeper: a subquery, a CTE, a `UNION` arm, or an array or fragment in another.
- "Never null" without proof: an outer join, no rows, a missing `ELSE`, a domain, a user-defined cast, or a filter that only some versions have.
- Lost shape or options: array dimensions, null elements, JSON fields, `transform`, `nullAsOptional`, `nullAsUndefined`, `inferLiterals` and `overrides`.
- To try a query: `docker compose up -d --wait postgres pg17` in `base/`, ports 55432 and 55417. Only 55417 has `pg_jsonschema` (#907).
