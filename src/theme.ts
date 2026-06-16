import { DropdownTheme } from "./types";

export const defaultTheme: Required<DropdownTheme> = {
    colors: {
        primary: "#1677ff",
        border: "#E4DFDF",
        text: "#1A1C1E",
        placeholder: "#ADADAD",
        background: "#FFFFFF",
        error: "#FF4D4E",
        disabled: "#F2F2F2",
    },

    fonts: {
        regular: undefined as any,
        medium: undefined as any,
        bold: undefined as any,
    },

    fontSizes: {
        sm: 12,
        md: 14,
        lg: 16,
    },
};

export const mergeTheme = (
    theme?: DropdownTheme
): Required<DropdownTheme> => ({
    colors: {
        ...defaultTheme.colors,
        ...theme?.colors,
    },
    fonts: {
        ...defaultTheme.fonts,
        ...theme?.fonts,
    },
    fontSizes: {
        ...defaultTheme.fontSizes,
        ...theme?.fontSizes,
    },
});