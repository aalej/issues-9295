# Repro for issue 9295

## Versions

firebase-tools: firebase-tools@14.24.0(installed in dev deps)

## Steps to reproduce

1. Run `bash clean-install.sh` which runs:

```
rm -rf node_modules package-lock.json
npm i
```

2. Run `npm ls picomatch`

```
9295-1@0.1.0 /Users/PATH/issues/9295-1
├─┬ firebase-tools@14.24.0
│ ├─┬ chokidar@3.6.0
│ │ ├─┬ anymatch@3.1.3
│ │ │ └── picomatch@2.3.1 deduped
│ │ └─┬ readdirp@3.6.0
│ │   └── picomatch@2.3.1 deduped
│ └─┬ superstatic@9.2.0
│   └─┬ re2@1.22.1
│     └─┬ node-gyp@11.5.0
│       └─┬ tinyglobby@0.2.15
│         ├─┬ fdir@6.5.0
│         │ └── picomatch@4.0.3 deduped
│         └── picomatch@4.0.3
└─┬ tailwindcss@3.4.18
  └─┬ micromatch@4.0.8
    └── picomatch@2.3.1
```

3. Run `npm update`
4. Run `npm ls picomatch`

```
9295-1@0.1.0 /Users/PATH/issues/9295-1
├─┬ firebase-tools@14.24.0
│ ├─┬ chokidar@3.6.0
│ │ ├─┬ anymatch@3.1.3
│ │ │ └── picomatch@2.3.1 deduped
│ │ └─┬ readdirp@3.6.0
│ │   └── picomatch@2.3.1 deduped
│ └─┬ superstatic@9.2.0
│   └─┬ re2@1.22.1
│     └─┬ node-gyp@11.5.0
│       └─┬ tinyglobby@0.2.15
│         ├─┬ fdir@6.5.0
│         │ └── picomatch@4.0.3 deduped
│         └── picomatch@4.0.3
└─┬ tailwindcss@3.4.18
  └─┬ micromatch@4.0.8
    └── picomatch@2.3.1
```

## Notes

Tried `firebase deploy --only apphosting --project PROJECT_ID` - no issues raised as well
