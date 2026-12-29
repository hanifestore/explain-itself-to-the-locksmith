# Explain Itself to the Locksmith

One-sentence excuse spoken by a set of keys that locked themselves
inside, written for the make.fun bounty "Your Keys Locked Themselves
Inside - One-Sentence Excuse".

The keys overheard their owner pricing a smart lock at midnight and
decided the fingerprint replacing them can explain itself to the
locksmith.

Run with Node 22:

```sh
node main.ts
```

The program writes the sentence to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and
verifies it against the 1-200 character, one-sentence gate,
rejecting any link or handle so the keys' voice stays clean.
