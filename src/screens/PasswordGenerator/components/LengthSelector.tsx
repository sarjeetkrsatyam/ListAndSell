import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles";

export const LengthSelector = ({ length, setLength }: any) => (
  <View style={styles.lengthContainer}>
    <Text style={styles.lengthLabel}>Number of characters</Text>

    <View style={styles.lengthControl}>
      <Text style={styles.lengthValue}>{length}</Text>
      <View>
        <TouchableOpacity onPress={() => setLength((p: number) => Math.min(p + 1, 20))}>
          <Text style={styles.arrow}>▲</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setLength((p: number) => Math.max(p - 1, 4))}>
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);
