"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const RequiredWrapper_1 = __importDefault(require("./RequiredWrapper"));
const theme_1 = require("./theme");
const styles_1 = require("./styles");
const SearchableDropdown = ({ label, required = false, value, data, placeholder = "Select", showError = false, searchable = true, allowAddNew = false, allowCustomValue = false, onChange, onAddNew, disabled = false, onBlur, leftIcon, rightIcon, arrowIcon, clearIcon, addIcon, theme, style, inputStyle, wrapperStyle }) => {
    const mergedTheme = (0, react_1.useMemo)(() => (0, theme_1.mergeTheme)(theme), [theme]);
    const styles = (0, react_1.useMemo)(() => (0, styles_1.createStyles)(mergedTheme), [mergedTheme]);
    const inputRef = (0, react_1.useRef)(null);
    const [open, setOpen] = (0, react_1.useState)(false);
    const [searchText, setSearchText] = (0, react_1.useState)("");
    const [isFirstOpen, setIsFirstOpen] = (0, react_1.useState)(true);
    const selectedItem = data.find(item => item.value === value);
    const selectedLabel = (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.label) || value || "";
    const filteredData = (0, react_1.useMemo)(() => {
        if (!searchable ||
            searchText.trim() === "") {
            return data;
        }
        return data.filter(item => item.label
            .toLowerCase()
            .includes(searchText.toLowerCase()));
    }, [data, searchText, searchable]);
    const isExisting = data.some(item => item.label.toLowerCase() ===
        searchText.toLowerCase());
    const openDropdown = () => {
        setOpen(true);
        if (isFirstOpen) {
            setSearchText("");
            setIsFirstOpen(false);
        }
        else {
            setSearchText(selectedLabel || "");
        }
        if (searchable) {
            setTimeout(() => {
                var _a;
                (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            }, 50);
        }
    };
    const closeDropdown = () => {
        if (searchable &&
            allowCustomValue &&
            searchText.trim()) {
            const matchedItem = data.find(item => item.label.toLowerCase() ===
                searchText.toLowerCase());
            if (!matchedItem) {
                onChange(searchText.trim());
            }
        }
        setOpen(false);
        setSearchText("");
        react_native_1.Keyboard.dismiss();
        onBlur === null || onBlur === void 0 ? void 0 : onBlur();
    };
    const toggleDropdown = () => {
        if (disabled)
            return;
        if (!open) {
            openDropdown();
        }
        else {
            closeDropdown();
        }
    };
    const handleSelect = (item) => {
        onChange(item.value);
        closeDropdown();
    };
    const handleClear = () => {
        onChange("");
        setSearchText("");
        setOpen(true);
        setTimeout(() => {
            var _a;
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        }, 50);
    };
    const showClearIcon = selectedLabel ||
        (open &&
            searchable &&
            searchText.trim().length > 0);
    // const ArrowDown = require("./assets/arrow-down.png");
    // const CloseIcon = require("./assets/CloseButton.png");
    // const SaveIcon = require("./assets/SaveIcon.png");
    return (react_1.default.createElement(react_native_1.View, { style: {
            position: "relative",
        } },
        react_1.default.createElement(RequiredWrapper_1.default, { label: label, required: required, value: value, showError: showError, disabled: disabled, styles: styles, style: style, inputStyle: inputStyle, onBlur: onBlur, wrapperStyle: wrapperStyle },
            react_1.default.createElement(react_native_1.TouchableOpacity, { activeOpacity: 0.8, onPress: toggleDropdown, style: styles.dropdown },
                leftIcon && (react_1.default.createElement(react_native_1.View, { style: styles.leftIconContainer }, leftIcon)),
                open && searchable ? (react_1.default.createElement(react_native_1.TextInput, { ref: inputRef, value: searchText, onChangeText: (text) => {
                        setSearchText(text);
                        onChange(text);
                    }, placeholder: placeholder, placeholderTextColor: mergedTheme.colors
                        .placeholder, style: styles.selectedText })) : (react_1.default.createElement(react_native_1.Text, { numberOfLines: 1, style: [
                        styles.selectedText,
                        !selectedLabel &&
                            styles.placeholder,
                    ] }, selectedLabel ||
                    placeholder)),
                react_1.default.createElement(react_native_1.View, { style: {
                        flexDirection: "row",
                        alignItems: "center",
                    } },
                    rightIcon,
                    react_1.default.createElement(react_native_1.View, { style: {
                            flexDirection: "row",
                            alignItems: "center",
                        } },
                        rightIcon,
                        showClearIcon ? (react_1.default.createElement(react_native_1.TouchableOpacity, { onPress: handleClear }, clearIcon !== null && clearIcon !== void 0 ? clearIcon : (react_1.default.createElement(react_native_1.Text, { style: {
                                fontSize: 18,
                                paddingHorizontal: 4,
                            } }, "\u2715")))) : (arrowIcon !== null && arrowIcon !== void 0 ? arrowIcon : (react_1.default.createElement(react_native_1.Text, { style: {
                                fontSize: 18,
                                paddingHorizontal: 4,
                                transform: [
                                    {
                                        rotate: open
                                            ? "180deg"
                                            : "0deg",
                                    },
                                ],
                            } }, "\u2304"))))))),
        open && (react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(react_native_1.TouchableOpacity, { activeOpacity: 1, onPress: closeDropdown, style: {
                    position: "absolute",
                    top: -1000,
                    bottom: -1000,
                    left: -1000,
                    right: -1000,
                    zIndex: 1,
                } }),
            react_1.default.createElement(react_native_1.View, { style: styles.dropdownContainer },
                react_1.default.createElement(react_native_1.FlatList, { data: filteredData, keyExtractor: (item) => item.value, keyboardShouldPersistTaps: "handled", nestedScrollEnabled: true, showsVerticalScrollIndicator: false, renderItem: ({ item, }) => (react_1.default.createElement(react_native_1.TouchableOpacity, { style: styles.item, onPress: () => handleSelect(item) },
                        react_1.default.createElement(react_native_1.Text, { style: styles.itemText }, item.label))), ListEmptyComponent: allowAddNew &&
                        searchText.trim() !==
                            "" &&
                        !isExisting &&
                        onAddNew ? (react_1.default.createElement(react_native_1.TouchableOpacity, { style: styles.addNewContainer, onPress: () => {
                            onAddNew(searchText.trim());
                            closeDropdown();
                        } },
                        react_1.default.createElement(react_native_1.View, { style: {
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                            } },
                            react_1.default.createElement(react_native_1.Text, { style: styles.addNewText },
                                "Create Option: \"",
                                searchText,
                                "\""), addIcon !== null && addIcon !== void 0 ? addIcon : (react_1.default.createElement(react_native_1.Text, { style: { fontSize: 18 } }, "\uFF0B"))))) : (react_1.default.createElement(react_native_1.View, { style: styles.emptyContainer },
                        react_1.default.createElement(react_native_1.Text, { style: styles.emptyText }, "No Data"))) }))))));
};
exports.default = SearchableDropdown;
