import { StyleSheet } from "react-native";
import { DropdownTheme } from "./types";

export const createStyles = (
    theme: Required<DropdownTheme>
) =>
    StyleSheet.create({
        container: {
            marginBottom: 12,
        },

        label: {
            marginBottom: 6,
            color: theme.colors.text,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.medium,
        },

        requiredStar: {
            color: theme.colors.error,
        },

        wrapper: {
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 8,
            // minHeight: 46,
            justifyContent: "center",
            backgroundColor: theme.colors.background,
        },

        disabled: {
            backgroundColor: theme.colors.disabled,
        },

        errorBorder: {
            borderColor: theme.colors.error,
        },

        errorText: {
            color: theme.colors.error,
            marginTop: 4,
            fontSize: theme.fontSizes.sm,
            fontFamily: theme.fonts.medium,
        },

        dropdown: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 46,
            paddingHorizontal: 12,
        },

        leftIconContainer: {
            marginRight: 10,
            justifyContent: "center",
            alignItems: "center",
        },

        selectedText: {
            flex: 1,
            color: theme.colors.text,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.medium,
        },

        placeholder: {
            color: theme.colors.placeholder,
        },

        textInput: {
            flex: 1,
            color: theme.colors.text,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.medium,
            paddingVertical: 0,
            minHeight: 46,
            borderWidth: 0,
            borderColor: "transparent",
        },

        dropdownContainer: {
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: theme.colors.background,
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 8,
            maxHeight: 220,
            zIndex: 999,
            marginTop: 4,

            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 4,

            elevation: 4,
        },

        item: {
            paddingHorizontal: 12,
            paddingVertical: 12,
        },

        itemText: {
            color: theme.colors.text,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.regular,
        },

        emptyContainer: {
            paddingVertical: 20,
            alignItems: "center",
            justifyContent: "center",
        },

        emptyText: {
            color: theme.colors.placeholder,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.regular,
        },

        addNewContainer: {
            paddingHorizontal: 12,
            paddingVertical: 14,
        },

        addNewText: {
            color: theme.colors.primary,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fonts.medium,
        },
        icon: {
            width: 18,
            height: 18,
            resizeMode: "contain",
        },
    });