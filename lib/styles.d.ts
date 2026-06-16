import { DropdownTheme } from "./types";
export declare const createStyles: (theme: Required<DropdownTheme>) => {
    container: {
        marginBottom: number;
    };
    label: {
        marginBottom: number;
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    requiredStar: {
        color: string | undefined;
    };
    wrapper: {
        borderWidth: number;
        borderColor: string | undefined;
        borderRadius: number;
        justifyContent: "center";
        backgroundColor: string | undefined;
    };
    disabled: {
        backgroundColor: string | undefined;
    };
    errorBorder: {
        borderColor: string | undefined;
    };
    errorText: {
        color: string | undefined;
        marginTop: number;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    dropdown: {
        flexDirection: "row";
        alignItems: "center";
        justifyContent: "space-between";
        minHeight: number;
        paddingHorizontal: number;
    };
    leftIconContainer: {
        marginRight: number;
        justifyContent: "center";
        alignItems: "center";
    };
    selectedText: {
        flex: number;
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    placeholder: {
        color: string | undefined;
    };
    textInput: {
        flex: number;
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
        paddingVertical: number;
        minHeight: number;
        borderWidth: number;
        borderColor: string;
    };
    dropdownContainer: {
        position: "absolute";
        top: "100%";
        left: number;
        right: number;
        backgroundColor: string | undefined;
        borderWidth: number;
        borderColor: string | undefined;
        borderRadius: number;
        maxHeight: number;
        zIndex: number;
        marginTop: number;
        shadowColor: string;
        shadowOffset: {
            width: number;
            height: number;
        };
        shadowOpacity: number;
        shadowRadius: number;
        elevation: number;
    };
    item: {
        paddingHorizontal: number;
        paddingVertical: number;
    };
    itemText: {
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    emptyContainer: {
        paddingVertical: number;
        alignItems: "center";
        justifyContent: "center";
    };
    emptyText: {
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    addNewContainer: {
        paddingHorizontal: number;
        paddingVertical: number;
    };
    addNewText: {
        color: string | undefined;
        fontSize: number | undefined;
        fontFamily: string | undefined;
    };
    icon: {
        width: number;
        height: number;
        resizeMode: "contain";
    };
};
//# sourceMappingURL=styles.d.ts.map