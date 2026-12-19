export function sign({ value }: { value: number }): number {
    return value < 0 ? -1 : 1;
}
