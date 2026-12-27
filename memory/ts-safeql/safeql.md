# What the reviewer learned

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- A query with more versions than `maxQueryVersions` is checked one fragment at a time. An error that only two fragments cause together can be missed (#858).
- When versions of a query differ, the result type is a union, and a looser version replaces a narrower one with the same columns (#849).
- `int[]` is typed with one dimension, although PostgreSQL allows more in the same column (#817).
- Two conditions with the same text, written inside the query, count as one. An error that two unrelated conditions cause together is reported, because SafeQL can't tell that they never happen together (#846).
- All public packages are released together, so a new plugin with an older core isn't a supported setup (#810).
- `any` is the type of a `jsonb` field without a schema (#820).
- A value of type `any` or `unknown` is treated as text, like a `string` (#895). In the `values` of a text query, its type isn't checked at all (#902).
- `overrides.types` uses PostgreSQL's own type names, such as `int8`. An alias such as `bigint` or `decimal` doesn't change the result type (#895).
- An override that makes a base type a `string` wins over one on a domain of that type (#895). One that makes an array type a `string` doesn't apply inside JSON (#896).
- Error positions are counted in UTF-16, so an emoji before the error can shift them (#895).
- Too rare to report: SQL text or a column name that looks like a placeholder with a cast (`'$1::text'`), a domain over an array type, and an array of a number domain passed as `string[]` (#895).
- With Kysely's `PostgresDialect`, an array of a domain or of a composite type is typed as a list, although `node-postgres` returns text. The docs say to set it in `overrides.types` (#896).
- A single `string` passed where a query needs an array is reported on purpose, although it could hold an array literal such as `"{a}"` (#896).
- With a plugin, the `transform` of a target that only skips a tag is for the tags it names. Other tags of the plugin don't inherit it. When several targets name the same tag, the first one wins (#897).
- With Slonik, `skipTypeAnnotations` doesn't turn off the Zod schema check of `sql.type`. Only report it when a text promises that (#897).
- When a plugin runs the migrations, each ESLint process builds the shadow database again, and two at once can break each other. The docs say to give each its own `databaseName` (#899).
- Two projects that share one shadow database name but have different `connectionUrl`s aren't kept apart (#899).
- Too rare to report about a migrations folder: it was empty when built and is then removed, it holds an unreadable file that isn't `.sql`, or a file is changed and changed back between two reads (#899).
- A text query of a plugin (`kind: "text"`) with several statements isn't checked at all (#900).
- Too rare to report about tuple types: aliases that double a tuple many times, and `[any]` as the type for a `[...{type}[]]` transform (#901).
- A generic type in a tuple `transform`, such as `[{type}[], Map<string, number>]`, only accepts the text the autofix writes, not an alias or named parts (#901).
- While `plugin-typeorm` is `private`, its docs and TypeORM migrations on PGlite are left for later PRs. The docs must say that a migration can't import an entity with untyped columns, a limit of `tsx`. Check both when it is published (#900, #904).
- Too rare to report about TypeORM migrations: `up` as a class field, classes nested in exported objects (`export * as x`), and a migration with its own `SET TRANSACTION`, a savepoint named `safeql`, or a rollback that removes an added extension (#904).
- The TypeORM plugin sets a savepoint before each statement and never releases it, on purpose (#904).
- When a plugin's `transform` is a function, a type it names isn't recognized in an alias. No plugin does this (#903).

## Worth checking

- A change to how result types are compared must still apply `transform`, and must still reject a type without `[]` (#858).
- Work that every query pays for shows in the PR's benchmark comment. Over about 15% is real (#858).
- Code that asks TypeScript whether a value can be null gives another answer without `strictNullChecks`. Try a nullable column written in the type argument, in a project without `strict` (#867, #901).
- PostgreSQL nests block comments (#858).
- PostgreSQL describes a parameter that is compared with a domain by its base type, so an override or a check on the domain can be skipped. An `INSERT` still names the domain (#895).
- A change that reads `overrides.types` must work for a plain type, `jsonb`, an array (`_uuid`), an enum and a domain, both for values passed in and for results (#895).
- A change that accepts more must still refuse what an override forbids. Run the same query on `base/` to see which errors disappeared (#895, #896).
- The `parameter` of an override is also matched with the TypeScript type of every value passed in, to pick its cast. A new default can catch values of unrelated queries, so try `string`, `string[]` and `string[][]` on a plain `text[]` column (#896).
- Compare a written list of PostgreSQL types with `pg_type` and with what the driver returns. Domains, composite types and `reg*` types are easily left out (#896).
- A change to `targets` must work for a tag that a target names, a tag of the plugin that none names (`tx`), and the project's own `sql` function. Try each with a right and a wrong type, and with no target, one and two (#897).
- A plugin brings its own default targets, such as `sql` with `{type}[]`. Merging them with the user's targets can check a query twice or undo a skip, so also try a target for `sql` itself, `@(sql|tx)` and `*` (#897).
- A target without a `transform` makes the autofix remove a correct `[]`, so test a user's short config (#897).
- A change to the shadow database must work with `.sql` migrations and with a plugin's, each with `eslint --concurrency 3` and with two ESLint processes that start up to a second apart (#899).
- A statement that waits for a lock also falls under `statement_timeout` and `lock_timeout`. Try `?statement_timeout=1000` in `connectionUrl` (#899).
- A plugin that runs a library's migrations must read what its CLI and loader accept: `module.exports = class`, an array in an `index` file, subfolders. An empty folder and one with only `.sql` files must keep working (#904).
- Run each migration with the library itself too, and compare: SQL in capitals or outside `up`, an extension the library adds, its own `CREATE EXTENSION`, `CREATE INDEX CONCURRENTLY`, and a new enum value used at once (#904).
- A retry of a migration without a transaction repeats what was already saved. Try one that fails at its second statement (#904).
- A `private` package must stay out of the `fixed` group in `.changeset/config.json`. Otherwise `scripts/github-release.ts` skips all releases (#900).
- When a plugin finds calls by a method's name, try every class of the library that has it. Its type argument can mean something else there, so run `tsc` on the autofix (#900).
- Apply the autofix and lint again: a correct type must not be reported with a fix that writes the same text (#901).
- A change to how an annotation is read must work for a target whose `transform` names a type (`[{type}[], Meta]`), a generic type (`Page<{type}>`) and a rest part, each written in place, in an alias, with named parts and in another column order. Try the `transform` of a target and of a plugin (#901, #903).
- What is read from one target must not change another. Try two targets, where the `transform` of one names the type that the other tag uses as its row (#901).
- A placeholder type such as `any` matches everything, so a wrong type can pass. Try a query without `RETURNING` with typed rows, and compare the errors with `base/` (#901).
- An override with a `return` also wins over the JSON Schema of a column, so a plugin's default for `jsonb` must leave it out (#902).
- What SafeQL checks as the sent query must be what the driver sends. `pg` sends a plain `$1`, so `date_trunc('day', $1)` with a `Date` fails and `SELECT $1` with a `boolean` returns text. Also try a fixed text, a value used twice and a skipped `$1` (#902, #903).
- A check of values must treat `string | undefined` like `string | null`, look at each member of a union (`string | (() => string)`), and know a variable typed `null` like a written `null` (#902, #903).
- A change to the shared result check must keep a statement without rows, typed `unknown`, for a plugin with and without a `transform` (#903).
- Code that finds `$1` in SQL text must know `E'it\'s'` strings. Try a `$1` inside the string and a real one after it, each with the right number of values (#902).
- A new conformance case can pass alone and still fail CI: a filtered run skips the gate. Run `corpus:verify`, and check that an array column also returns a filled array, not only `NULL` (#906).
- The same SQL written another way: quoted, qualified, aliased, cast, in parentheses, in a `const`, or renamed on import.
- One level deeper: a subquery, a CTE, a `UNION` arm, an array in an array, or a fragment in a fragment. Try a fix you suggest with one level more and one less too (#896).
- "Never null" without proof: an outer join, no rows, a missing `ELSE`, a domain, a user-defined cast, or a filter that only some versions of the query have.
- Lost shape: array dimensions, null elements, JSON fields, and overrides on any of them.
- Options: `transform`, `nullAsOptional`, `nullAsUndefined`, `inferLiterals`, `overrides`, and a project without `strict`.
- A template tag, a call or an `await` can return anything. Ask TypeScript instead of reading the syntax.
- To try a query on PostgreSQL: `docker compose up -d --wait postgres pg17` in `base/`, then ports 55432 and 55417.
