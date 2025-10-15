# prisma-issue-repro-long-model-names

This repository demonstrates an issue with Prisma when loading many-to-many relations between two modules with long names. The issue happens with PostgreSQL when using the new Rust-free Prisma client (`engineType = "client"`).

To reproduce:

```sh
git checkout https://github.com/stephenwade/prisma-issue-repro-long-model-names.git
cd prisma-issue-repro-long-model-names
npm ci
docker compose up -d  # Start PostgreSQL
npx prisma db push
npx tsx script.ts
```

Output:

```
❯ npx tsx script.ts
loaded with Prisma: { id: 1, verys: [] }
          expected: { id: 1, verys: [ { id: 1 }, { id: 2 } ] }
```
