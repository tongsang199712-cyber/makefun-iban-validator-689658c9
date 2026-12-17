# makefun-iban-validator-689658c9

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/tongsang199712-cyber/makefun-iban-validator-689658c9/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/tongsang199712-cyber/makefun-iban-validator-689658c9/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Bulk IBAN checksum validator in Node 22 (Node standard library only). For each
input line it removes spaces, upper-cases, and checks the IBAN format
(`^[A-Z]{2}\d{2}[A-Z0-9]+$`, length 15–34) plus the ISO 13616 mod-97 rule
(first four characters moved to the end, letters mapped to 10–35, result ≡ 1
mod 97). Every line gets exactly one answer: `CC VALID`, `CC INVALID`, or
`XX INVALID` when the first two cleaned characters are not both ASCII letters.

In graded runs it reads the single `/input/<id>.in` file and writes
`/output/<id>.out`. With no `.in` file in `/input` it falls back to reading
stdin and writing stdout, which is how the local sample check works.

The hot loop is a single buffered scan with early exits (bad country code or
over-length lines are decided without scanning the rest), and the charset
check is merged into the incremental mod-97 pass — no regex, no BigInt, one
read and one write per test.

## Run

```sh
node main.ts
```

Sample:

```text
$ printf 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n' | node main.ts
GB VALID
DE INVALID
XX INVALID
```

## License

MIT — see [LICENSE](LICENSE).
