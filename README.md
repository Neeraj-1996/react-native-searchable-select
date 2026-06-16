# react-native-searchable-dropdown

A lightweight searchable dropdown for React Native.

## Installation

```bash
npm install react-native-searchable-dropdown
```

## Usage

```tsx
import {
  SearchableDropdown
} from "react-native-searchable-dropdown";

<SearchableDropdown
  value={country}
  data={[
    {
      label: "India",
      value: "india"
    },
    {
      label: "USA",
      value: "usa"
    }
  ]}
  onChange={setCountry}
/>
```