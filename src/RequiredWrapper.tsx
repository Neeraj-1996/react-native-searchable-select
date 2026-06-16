import React, { ReactNode } from "react";
import {
    View,
    Text,
    TextInput,
    ViewStyle,
    TextStyle,
    Platform,
} from "react-native";

interface Props {
    label?: string;
    required?: boolean;
    value?: any;
    showError?: boolean;

    children?: ReactNode;

    onChangeText?: (text: string) => void;

    placeholder?: string;

    secureTextEntry?: boolean;

    rightIcon?: ReactNode;

    style?: ViewStyle;

    hideBorder?: boolean;

    disabled?: boolean;

    multiline?: boolean;

    minHeight?: number;

    customErrorText?: string;

    onBlur?: () => void;

    styles: any;

    wrapperStyle?: ViewStyle;

    inputStyle?: TextStyle;
}

const RequiredWrapper: React.FC<Props> = ({
    label,
    required = false,
    value,
    showError = false,
    children,
    onChangeText,
    placeholder = "Enter value",
    secureTextEntry,
    rightIcon,
    style,
    hideBorder = false,
    disabled = false,
    multiline = false,
    minHeight = 100,
    customErrorText,
    onBlur,
    styles,
    wrapperStyle,
    inputStyle,
}) => {
    const isError =
        required &&
        showError &&
        (
            value === "" ||
            value === null ||
            value === undefined ||
            (Array.isArray(value) &&
                value.length === 0)
        );

    return (
        <View style={[
            styles.container,
            style,
        ]}>
            {label ? (
                <Text style={styles.label}>
                    {label}
                    {required && (
                        <Text style={styles.requiredStar}>
                            *
                        </Text>
                    )}
                </Text>
            ) : null}

            <View
                style={[
                    !hideBorder && styles.wrapper,
                    isError && styles.errorBorder,
                    disabled && styles.disabled,
                    multiline && {
                        height: minHeight,
                        justifyContent: "flex-start",
                    },
                    wrapperStyle,
                ]}
            >
                {children ? (
                    children
                ) : (
                    <TextInput
                        value={value}
                        onChangeText={onChangeText}
                        placeholder={placeholder}
                        secureTextEntry={secureTextEntry}
                        editable={!disabled}
                        multiline={multiline}
                        onBlur={onBlur}
                        style={[
                            styles.textInput,
                            inputStyle,
                            Platform.OS === "web"
                                ? ({
                                    outlineStyle: "none",
                                    boxShadow: "none",
                                } as any)
                                : undefined,
                        ]}
                    />
                )}

                {rightIcon && rightIcon}
            </View>

            {customErrorText ? (
                <Text style={styles.errorText}>
                    {customErrorText}
                </Text>
            ) : (
                isError && (
                    <Text style={styles.errorText}>
                        Required
                    </Text>
                )
            )}
        </View>
    );
};

export default RequiredWrapper;