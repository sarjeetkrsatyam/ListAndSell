import React from "react";
import { View, Text, Switch } from "react-native";
import { styles } from "../styles";

export const ToggleOption = ({ label, value, onChange }: any) => (
  <View style={styles.toggleRow}>
    <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
      <Text style={styles.toggleTitle}>{label}</Text>
      {label === "Special Characters" && (
        <Text style={styles.specialCharLabel}>(!@#$%^&*())</Text>
      )}
    </View>
    <Switch value={value} onValueChange={onChange} />
  </View>
);
