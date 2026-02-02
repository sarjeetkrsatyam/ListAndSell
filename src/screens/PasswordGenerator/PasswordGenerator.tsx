import React, { useEffect, useState } from "react";
import { View, Text, TextInput } from "react-native";
import { Tabs } from "./components/Tabs";
import { PasswordBox } from "./components/PasswordBox";
import { StrengthIndicator } from "./components/StrengthIndicator";
import { LengthSelector } from "./components/LengthSelector";
import { ToggleOption } from "./components/ToggleOption";
import { generatePasswordUtil, calculateStrengthUtil } from "./utils/passwordUtils";
import { styles } from "./styles";

const PasswordGenerator =()=> {
  const [activeTab, setActiveTab] = useState("random");
  const [length, setLength] = useState(8);
  const [lower, setLower] = useState(true);
  const [upper, setUpper] = useState(true);
  const [number, setNumber] = useState(true);
  const [special, setSpecial] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("Medium");

  const refreshPassword = () => {
    const pwd = generatePasswordUtil({ length, lower, upper, number, special });
    setPassword(pwd);
    setStrength(calculateStrengthUtil({ length, lower, upper, number, special }));
  };

  useEffect(() => {
    refreshPassword();
  }, []);

  useEffect(() => {
    setStrength(calculateStrengthUtil({ length, lower, upper, number, special }));
  }, [length, lower, upper, number, special]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Password Generator</Text>

      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "random" && (
        <>
          <PasswordBox password={password} onRefresh={refreshPassword} />
          <StrengthIndicator strength={strength} />
        </>
      )}

      {activeTab === "fill" && (
        <TextInput style={styles.input} value={password} onChangeText={setPassword} />
      )}
       <View style={styles.fillPassBox}><Text>Fill Password</Text></View>
      <View style={styles.optionsContainer}>
        <LengthSelector length={length} setLength={setLength} />
      
      <ToggleOption label="0–9" value={number} onChange={setNumber} />
      <ToggleOption label="A–Z" value={upper} onChange={setUpper} />
      <ToggleOption label="a–z" value={lower} onChange={setLower} />
      <ToggleOption label="Special Characters" value={special} onChange={setSpecial} />
      </View>
    </View>
  );
}

export default PasswordGenerator;