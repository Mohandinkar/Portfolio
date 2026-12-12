import { hiddenCommands } from './terminalHiddenCommands.js'

export const welcomeMessage = "Welcome, traveler.\n\nYou've entered my little digital world.\nThere's more to me than just code.\n\nType 'help' to explore.\nDiscover hidden abilities using the SECRET command."

export const secretDirectory = {
  title: 'FORBIDDEN COMMANDS DISCOVERED',
  intro: "You've discovered a secret collection of shinobi techniques.",
  commands: Object.entries(hiddenCommands).map(([name, { achievement, description }]) => ({ name, achievement, description })),
  outro: 'Execute each command to unlock its unique animation and achievement.',
}

const unknownCommand = { response: "Command not found. Type 'help' to see the available commands." }

const quickRegistry = {
  help: {},
  profile: {
    description: 'Meet the developer',
    response: 'PLAYER: MOHAN DINKAR\nCLASS: SOFTWARE DEVELOPER\nORIGIN: PUNE, INDIA\n\nMain quest: Learn. Build. Evolve.',
  },
  nindo: {
    label: 'Nindō',
    description: 'Discover my mindset',
    response: 'MY NINJA WAY / 忍道\n\nStay curious.\nLearn from setbacks.\nFollow through on commitments.\n\nGrowth is not a speedrun.',
  },
  hobbies: {
    description: 'Life beyond coding',
    response: "LIFE BEYOND THE CODE\n\n[01] Watching anime\n[02] Sketching\n[03] Exploring technology\n\nCreativity isn't limited to a screen.",
  },
  secret: {
    description: 'Find a hidden message',
    response: secretDirectory.title,
    showDirectory: true,
  },
  clear: { description: 'Reset the terminal', response: welcomeMessage, reset: true },
}

export const quickCommands = Object.entries(quickRegistry).map(([name, entry]) => ({
  name,
  label: entry.label ?? name,
  description: entry.description,
}))

quickRegistry.help.response = [
  'AVAILABLE COMMANDS\n',
  ...quickCommands.filter(({ description }) => description).map(({ name, label, description }) => {
    const command = name === label ? name : `${label.toUpperCase()} (${name})`
    return `${command} — ${description}`
  }),
  '\nSome commands are yet to be discovered...',
].join('\n')

const commandRegistry = {
  ...quickRegistry,
  ...hiddenCommands,
  'nindō': quickRegistry.nindo,
  philosophy: quickRegistry.nindo,
}

export function getTerminalCommand(command) {
  return Object.hasOwn(commandRegistry, command) ? commandRegistry[command] : unknownCommand
}

export const terminalResponses = [...new Set([
  ...Object.values(commandRegistry).map(({ response }) => response),
  [
    secretDirectory.title,
    secretDirectory.intro,
    secretDirectory.commands.map(({ name, description }) => `${name}\u00a0✓ — ${description}`).join('\n'),
    secretDirectory.outro,
  ].join('\n\n'),
  unknownCommand.response,
])]
