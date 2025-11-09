import { STRENGTH_LEVELS } from "./password/password.constants";

export const generateSecurePassword = (length: number, charSet: string) => {
    if (length <= 0 || !charSet || charSet.length === 0) {
        return "";
    }

    const charSetLength = charSet.length;
    let password = '';

    // Create a TypedArray for the secure random numbers
    const randomValues = new Uint32Array(length);

    // Fill the array with cryptographically secure random values
    window.crypto.getRandomValues(randomValues);

    // Build the password string
    for (let i = 0; i < length; i++) {
        const secureRandomNumber = randomValues[i];
        const randomIndex = secureRandomNumber % charSetLength;
        password += charSet[randomIndex];
    }

    // ACCEPTANCE CRITERION: Ensure guaranteed inclusion of selected types (Advanced, not included here for simplicity)

    return password;
}



/**
* Determines the strength of a given password based on length and complexity.
* @param {string} password - The password string to check.
* @returns {string} 'Weak', 'Average', or 'Strong'
*/
export const determinePasswordStrength = (password: string) => {
    if (!password) {
        return STRENGTH_LEVELS.WEAK;
    }

    const length = password.length;
    let complexityScore = 0;

    // 1. Check for different character types
    if (/[a-z]/.test(password)) {
        complexityScore++; // Has lowercase
    }
    if (/[A-Z]/.test(password)) {
        complexityScore++; // Has uppercase
    }
    if (/[0-9]/.test(password)) {
        complexityScore++; // Has number
    }
    if (/[^a-zA-Z0-9]/.test(password)) {
        complexityScore++; // Has symbol
    }

    // 2. Apply rules based on length and complexity

    // STRONG: 12+ characters AND 3+ complexity types
    // (e.g., "StrongP@ss1" or "very-long-and-complex-123")
    if (length >= 15 && complexityScore >= 3) {
        return STRENGTH_LEVELS.STRONG;
    }

    // AVERAGE: 8+ characters AND 2+ complexity types
    // (e.g., "GoodPass1" or "abcdef12")
    if (length >= 8 && complexityScore >= 2) {
        return STRENGTH_LEVELS.AVERAGE;
    }

    // WEAK: Anything else
    // (e.g., "password", "12345", "aaaaaa", "Short1")
    return STRENGTH_LEVELS.WEAK;
};


export const getStrengthColor = (strength: string) => {
    switch (strength) {
        case STRENGTH_LEVELS.STRONG:
            return 'text-green-600 border-green-600 bg-green-100'; // Strong = Green
        case STRENGTH_LEVELS.AVERAGE:
            return 'text-yellow-600 border-yellow-600 bg-yellow-100'; // Average = Yellow
        case STRENGTH_LEVELS.WEAK:
        default:
            return 'text-red-600 border-red-600 bg-red-100'; // Weak = Red
    }
};
export const getStrengthColorBadge = (strength: string) => {
    switch (strength) {
        case STRENGTH_LEVELS.STRONG:
            return ' bg-green-600'; // Strong = Green
        case STRENGTH_LEVELS.AVERAGE:
            return 'bg-yellow-600'; // Average = Yellow
        case STRENGTH_LEVELS.WEAK:
        default:
            return ' bg-red-600'; // Weak = Red
    }
};