<!-- Template. Delete every section, line and comment that has nothing proven to say. -->
# <Project>

<What it is and for whom, in one sentence.>

## Before finishing

```sh
<command that checks everything, as CI does>
<command for a single test or package>
```

<What must run first, if it is not obvious: code generation, containers, environment.>

## Never

- <Irreversible or forbidden action>: <consequence>.

## Ask first

- <Action that commits the team: dependency, migration, public contract.>

## Read before touching

- Before <what the agent is about to do>, read `<skill or document>`.

## Rules that nothing enforces

### <Area>

- When you change `<A>`, also change `<B>`: <what breaks otherwise>.
- <Invariant that a new entry point, route or module must respect>: call `<symbol>`.

## Known traps

- <Error message or misleading name>: <what it really means, what to do>.

## Conventions

- <Only what departs from the ecosystem's habits. Commit language, naming.>

## Keeping this file

- When a change makes a line here false, fix the line in the same commit.
- Add a line only after a real mistake, next to the code it concerns, and remove one that a check now covers.
