import React from "react";
import { View, Text } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { STRENGTH_CONFIG } from "../utils/strengthConfig";
import { styles } from "../styles";

export const StrengthIndicator = ({ strength }: any) => {
  const config = STRENGTH_CONFIG[strength];
  return (
    <View style={styles.strengthRow}>
      <Ionicons name={config.icon} size={18} color={config.color} />
      <Text style={[styles.strengthText, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
};
