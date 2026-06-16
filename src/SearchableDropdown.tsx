
import React, {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    FlatList,
    Keyboard,
    Image,
} from "react-native";

import RequiredWrapper from "./RequiredWrapper";

import {
    DropdownOption,
    SearchableDropdownProps,
} from "./types";

import { mergeTheme } from "./theme";
import { createStyles } from "./styles";

const SearchableDropdown: React.FC<
    SearchableDropdownProps
> = ({
    label,
    required = false,
    value,
    data,
    placeholder = "Select",
    showError = false,
    searchable = true,

    allowAddNew = false,
    allowCustomValue = false,

    onChange,
    onAddNew,

    disabled = false,

    onBlur,

    leftIcon,
    rightIcon,

    arrowIcon,
    clearIcon,
    addIcon,
    theme,
    style,
    inputStyle,
    wrapperStyle
}) => {
        const mergedTheme = useMemo(
            () => mergeTheme(theme),
            [theme]
        );

        const styles = useMemo(
            () => createStyles(mergedTheme),
            [mergedTheme]
        );

        const inputRef = useRef<TextInput>(null);

        const [open, setOpen] = useState(false);

        const [searchText, setSearchText] =
            useState("");

        const [isFirstOpen, setIsFirstOpen] =
            useState(true);

        const selectedItem = data.find(
            item => item.value === value
        );

        const selectedLabel =
            selectedItem?.label || value || "";

        const filteredData = useMemo(() => {
            if (
                !searchable ||
                searchText.trim() === ""
            ) {
                return data;
            }

            return data.filter(item =>
                item.label
                    .toLowerCase()
                    .includes(
                        searchText.toLowerCase()
                    )
            );
        }, [data, searchText, searchable]);

        const isExisting = data.some(
            item =>
                item.label.toLowerCase() ===
                searchText.toLowerCase()
        );

        const openDropdown = () => {
            setOpen(true);

            if (isFirstOpen) {
                setSearchText("");
                setIsFirstOpen(false);
            } else {
                setSearchText(selectedLabel || "");
            }

            if (searchable) {
                setTimeout(() => {
                    inputRef.current?.focus();
                }, 50);
            }
        };

        const closeDropdown = () => {
            if (
                searchable &&
                allowCustomValue &&
                searchText.trim()
            ) {
                const matchedItem = data.find(
                    item =>
                        item.label.toLowerCase() ===
                        searchText.toLowerCase()
                );

                if (!matchedItem) {
                    onChange(searchText.trim());
                }
            }

            setOpen(false);

            setSearchText("");

            Keyboard.dismiss();

            onBlur?.();
        };

        const toggleDropdown = () => {
            if (disabled) return;

            if (!open) {
                openDropdown();
            } else {
                closeDropdown();
            }
        };

        const handleSelect = (
            item: DropdownOption
        ) => {
            onChange(item.value);

            closeDropdown();
        };

        const handleClear = () => {
            onChange("");

            setSearchText("");

            setOpen(true);

            setTimeout(() => {
                inputRef.current?.focus();
            }, 50);
        };

        const showClearIcon =
            selectedLabel ||
            (open &&
                searchable &&
                searchText.trim().length > 0);

        // const ArrowDown = require("./assets/arrow-down.png");
        // const CloseIcon = require("./assets/CloseButton.png");
        // const SaveIcon = require("./assets/SaveIcon.png");




        return (
            <View
                style={{
                    position: "relative",
                }}
            >
                <RequiredWrapper
                    label={label}
                    required={required}
                    value={value}
                    showError={showError}
                    disabled={disabled}
                    styles={styles}
                    style={style}
                    inputStyle={inputStyle}
                    onBlur={onBlur}
                    wrapperStyle={wrapperStyle}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={toggleDropdown}
                        style={styles.dropdown}
                    >
                        {leftIcon && (
                            <View
                                style={
                                    styles.leftIconContainer
                                }
                            >
                                {leftIcon}
                            </View>
                        )}

                        {open && searchable ? (
                            <TextInput
                                ref={inputRef as any}
                                value={searchText}
                                onChangeText={(text: string) => {
                                    setSearchText(text);
                                    onChange(text);
                                }}
                                placeholder={placeholder}
                                placeholderTextColor={
                                    mergedTheme.colors
                                        .placeholder
                                }
                                style={
                                    styles.selectedText
                                }
                            />
                        ) : (
                            <Text
                                numberOfLines={1}
                                style={[
                                    styles.selectedText,
                                    !selectedLabel &&
                                    styles.placeholder,
                                ]}
                            >
                                {selectedLabel ||
                                    placeholder}
                            </Text>
                        )}

                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                            }}
                        >
                            {rightIcon}

                            <View
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                }}
                            >
                                {rightIcon}

                                {showClearIcon ? (
                                    <TouchableOpacity onPress={handleClear}>
                                        {clearIcon ?? (
                                            <Text
                                                style={{
                                                    fontSize: 18,
                                                    paddingHorizontal: 4,
                                                }}
                                            >
                                                ✕
                                            </Text>
                                        )}
                                    </TouchableOpacity>
                                ) : (
                                    arrowIcon ?? (
                                        <Text
                                            style={{
                                                fontSize: 18,
                                                paddingHorizontal: 4,
                                                transform: [
                                                    {
                                                        rotate: open
                                                            ? "180deg"
                                                            : "0deg",
                                                    },
                                                ],
                                            }}
                                        >
                                            ⌄
                                        </Text>
                                    )
                                )}

                            </View>
                        </View>
                    </TouchableOpacity>
                </RequiredWrapper>

                {open && (
                    <>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPress={closeDropdown}
                            style={{
                                position: "absolute",
                                top: -1000,
                                bottom: -1000,
                                left: -1000,
                                right: -1000,
                                zIndex: 1,
                            }}
                        />

                        <View
                            style={
                                styles.dropdownContainer
                            }
                        >
                            <FlatList
                                data={filteredData}
                                keyExtractor={(item: DropdownOption) =>
                                    item.value
                                }
                                keyboardShouldPersistTaps="handled"
                                nestedScrollEnabled={true as any}
                                showsVerticalScrollIndicator={
                                    false
                                }
                                renderItem={({
                                    item,
                                }: {
                                    item: DropdownOption;
                                }) => (
                                    <TouchableOpacity
                                        style={styles.item}
                                        onPress={() =>
                                            handleSelect(item)
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.itemText
                                            }
                                        >
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                                ListEmptyComponent={
                                    allowAddNew &&
                                        searchText.trim() !==
                                        "" &&
                                        !isExisting &&
                                        onAddNew ? (
                                        <TouchableOpacity
                                            style={
                                                styles.addNewContainer
                                            }
                                            onPress={() => {
                                                onAddNew(
                                                    searchText.trim()
                                                );

                                                closeDropdown();
                                            }}
                                        >
                                            <View
                                                style={{
                                                    flexDirection: "row",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                }}
                                            >
                                                <Text style={styles.addNewText}>
                                                    Create Option: "{searchText}"
                                                </Text>

                                                {addIcon ?? (
                                                    <Text style={{ fontSize: 18 }}>
                                                        ＋
                                                    </Text>
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    ) : (
                                        <View
                                            style={
                                                styles.emptyContainer
                                            }
                                        >
                                            <Text
                                                style={
                                                    styles.emptyText
                                                }
                                            >
                                                No Data
                                            </Text>
                                        </View>
                                    )
                                }
                            />
                        </View>
                    </>
                )}
            </View>
        );
    };

export default SearchableDropdown;

