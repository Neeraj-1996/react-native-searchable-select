import React, { ReactNode } from "react";
import { ViewStyle, TextStyle } from "react-native";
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
declare const RequiredWrapper: React.FC<Props>;
export default RequiredWrapper;
//# sourceMappingURL=RequiredWrapper.d.ts.map