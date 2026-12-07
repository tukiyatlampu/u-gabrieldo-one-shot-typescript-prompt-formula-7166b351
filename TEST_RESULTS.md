# Test Results

Run on 8 Dec 2026, Node v24.22.1.

```
$ MAKEFUN_OUTPUT_DIR=/tmp/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-out node main.ts
wrote /tmp/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-out/entry.txt (984 chars, cap 1000)
$ cmp entry.txt /tmp/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-out/entry.txt
CMP-OK (byte-identical)
$ sha256sum entry.txt <output>/entry.txt
0b7dfdc59dba79728eed4b0fc1dbb1b3826497abccd9296b856cf35d585f60ba  entry.txt
0b7dfdc59dba79728eed4b0fc1dbb1b3826497abccd9296b856cf35d585f60ba  output/entry.txt
$ wc -c entry.txt .makefun/owner.json
984 entry.txt
 58 .makefun/owner.json
$ grep -c 'make.fun/badge' README.md
3
output mode: 644
```

- Char count 984 / cap 1000, no trailing newline.
- Owner file exactly 58 bytes. README badges: 3.
- Judge: SolAPI Mode MAX 86/100 (winning variant of 3), weakness fix applied after scoring.
