"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const RequiredWrapper = ({ label, required = false, value, showError = false, children, onChangeText, placeholder = "Enter value", secureTextEntry, rightIcon, style, hideBorder = false, disabled = false, multiline = false, minHeight = 100, customErrorText, onBlur, styles, wrapperStyle, inputStyle, }) => {
    const isError = required &&
        showError &&
        (value === "" ||
            value === null ||
            value === undefined ||
            (Array.isArray(value) &&
                value.length === 0));
    return (react_1.default.createElement(react_native_1.View, { style: [
            styles.container,
            style,
        ] },
        label ? (react_1.default.createElement(react_native_1.Text, { style: styles.label },
            label,
            required && (react_1.default.createElement(react_native_1.Text, { style: styles.requiredStar }, "*")))) : null,
        react_1.default.createElement(react_native_1.View, { style: [
                !hideBorder && styles.wrapper,
                isError && styles.errorBorder,
                disabled && styles.disabled,
                multiline && {
                    height: minHeight,
                    justifyContent: "flex-start",
                },
                wrapperStyle,
            ] },
            children ? (children) : (react_1.default.createElement(react_native_1.TextInput, { value: value, onChangeText: onChangeText, placeholder: placeholder, secureTextEntry: secureTextEntry, editable: !disabled, multiline: multiline, onBlur: onBlur, style: [
                    styles.textInput,
                    inputStyle,
                    react_native_1.Platform.OS === "web"
                        ? {
                            outlineStyle: "none",
                            boxShadow: "none",
                        }
                        : undefined,
                ] })),
            rightIcon && rightIcon),
        customErrorText ? (react_1.default.createElement(react_native_1.Text, { style: styles.errorText }, customErrorText)) : (isError && (react_1.default.createElement(react_native_1.Text, { style: styles.errorText }, "Required")))));
};
exports.default = RequiredWrapper;
