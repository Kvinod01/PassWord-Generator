// Define the structure for a single checkbox option
export interface Option {
    label: string;
    value: string; // The unique value to be returned when checked
    // The visible label for the user
    // You can add more optional fields here if needed, e.g., disabled?: boolean;
}

// Define the props for the CheckboxGroup component
export interface Checkbox {
    options: Option[];
    // The onChange prop is a function that takes an array of strings (the selected values)
    // and returns nothing (void).
    onChange: (selectedValues: string[]) => void;
    defaultValues?: string[]; 
}