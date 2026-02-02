import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles";

export const Tabs = ({ activeTab, setActiveTab }: any) => (
  <View style={styles.tabs}>
    {["random", "fill"].map((tab) => (
      <TouchableOpacity
        key={tab}
        style={[styles.tab, activeTab === tab && styles.activeTab]}
        onPress={() => setActiveTab(tab)}
      >
        <Text style={activeTab === tab ? styles.activeText : styles.text}>
          {tab === "random" ? "Random Password" : "Password"}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);
