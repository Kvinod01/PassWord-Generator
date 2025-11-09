import type { Option } from "../types";

export const GENERATOR = {
    UPPER: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    LOWER: "abcdefghijklmnopqrstuvwxyz",
    NUMBERS: "0123456789",
    SYMBOLS: "!@#$%^&*()_+-=[]{}|;:,.<>?"
}

export const DEFAULT_PASSWORD_LENGTH = 8;
export const PASSWORD_OPTIONS: Option[] = [
    { label: "Include Uppercase Letters A-Z", value: GENERATOR.UPPER },
    { label: "Include Lowercase Letters a-z", value: GENERATOR.LOWER },
    { label: "Include Numbers 0-9", value: GENERATOR.NUMBERS },
    { label: "Include Symbols (!@#$)...", value: GENERATOR.SYMBOLS }]

export const STRENGTH_LEVELS = {
    WEAK: 'Weak',
    AVERAGE: 'Average',
    STRONG: 'Strong',
};



