function failOnError(...args: unknown[]): never {
    throw new Error(args.map(String).join(' '));
}

// eslint-disable-next-line no-console
console.error = failOnError;
