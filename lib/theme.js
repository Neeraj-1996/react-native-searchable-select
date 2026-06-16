"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeTheme = exports.defaultTheme = void 0;
exports.defaultTheme = {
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
        regular: undefined,
        medium: undefined,
        bold: undefined,
    },
    fontSizes: {
        sm: 12,
        md: 14,
        lg: 16,
    },
};
const mergeTheme = (theme) => ({
    colors: Object.assign(Object.assign({}, exports.defaultTheme.colors), theme === null || theme === void 0 ? void 0 : theme.colors),
    fonts: Object.assign(Object.assign({}, exports.defaultTheme.fonts), theme === null || theme === void 0 ? void 0 : theme.fonts),
    fontSizes: Object.assign(Object.assign({}, exports.defaultTheme.fontSizes), theme === null || theme === void 0 ? void 0 : theme.fontSizes),
});
exports.mergeTheme = mergeTheme;
