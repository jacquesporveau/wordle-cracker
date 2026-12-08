# Wordle Cracker

A command-line Wordle solver written in TypeScript. It suggests guesses based on the feedback from each round, and includes a benchmark mode that runs the solver against every answer in the word list.

## Requirements

- Node.js
- Yarn

## Getting started

```bash
yarn install
yarn dev
```

## Usage

`yarn dev` offers two modes:

- **Play Wordle (interactive):** the solver suggests a guess, you enter it in Wordle, then report the result.
- **Test against all words:** runs the solver against the full answer list and reports the average number of guesses, success rate and guess distribution.

### Entering feedback

The solver opens with `CRANE`. After each guess, enter one character per tile:

| Key | Meaning                                |
| --- | -------------------------------------- |
| `g` | Green: correct letter, correct spot    |
| `y` | Yellow: correct letter, wrong spot     |
| `b` | Blank: letter is not in the word       |

For example, if the first letter is green, the second is yellow and the rest are blank, enter `gybbb`.

## Scripts

| Command      | Description                           |
| ------------ | ------------------------------------- |
| `yarn dev`   | Run the TypeScript source directly    |
| `yarn build` | Compile `src/` to `dist/`             |
| `yarn start` | Run the compiled build from `dist/`   |
