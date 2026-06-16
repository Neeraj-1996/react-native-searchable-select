import type React from "react";
import type { ViewStyle, TextStyle } from "react-native";
export interface DropdownOption {
    label: string;
    value: string;
}
export interface DropdownTheme {
    colors?: {
        primary?: string;
        border?: string;
        text?: string;
        placeholder?: string;
        background?: string;
        error?: string;
        disabled?: string;
    };
    fonts?: {
        regular?: string;
        medium?: string;
        bold?: string;
    };
    fontSizes?: {
        sm?: number;
        md?: number;
        lg?: number;
    };
}
export interface SearchableDropdownProps {
    label?: string;
    required?: boolean;
    value: string;
    data: DropdownOption[];
    placeholder?: string;
    showError?: boolean;
    searchable?: boolean;
    disabled?: boolean;
    theme?: DropdownTheme;
    onChange: (value: string) => void;
    onBlur?: () => void;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    arrowIcon?: React.ReactNode;
    clearIcon?: React.ReactNode;
    addIcon?: React.ReactNode;
    allowCustomValue?: boolean;
    allowAddNew?: boolean;
    onAddNew?: (value: string) => void;
    style?: ViewStyle;
    inputStyle?: TextStyle;
    wrapperStyle?: ViewStyle;
}
//# sourceMappingURL=types.d.ts.map