// import React, { useEffect, useState } from "react";
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     Switch,
//     StyleSheet,
//     TextInput,
//     Clipboard,
//     Alert,
// } from "react-native";
// import Icon from 'react-native-vector-icons/dist/Feather';
// import Ionicons from 'react-native-vector-icons/dist/Ionicons';

// const LOWER = "abcdefghijklmnopqrstuvwxyz";
// const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// const NUMBER = "0123456789";
// const SPECIAL = "!@#$%^&*()_+-=[]{}<>?";

// const LENGTHS = [6, 8, 10, 12, 16];

// export default function PasswordGenerator() {
//     const [activeTab, setActiveTab] = useState<"random" | "fill">("random");
//     const STRENGTH_CONFIG = {
//         Weak: {
//             color: "#E53935",
//             label: "Weak",
//             icon: "alert-circle", // Ionicons
//         },
//         Medium: {
//             color: "#FB8C00",
//             label: "Medium",
//             icon: "warning", // Ionicons
//         },
//         Strong: {
//             color: "#43A047",
//             label: "Strong",
//             icon: "shield-checkmark", // Ionicons
//         },
//     };


//     const [length, setLength] = useState(8);
//     const [lower, setLower] = useState(true);
//     const [upper, setUpper] = useState(true);
//     const [number, setNumber] = useState(true);
//     const [special, setSpecial] = useState(false);

//     const [password, setPassword] = useState("");
//     const [strength, setStrength] = useState("Medium");

//     useEffect(() => {
//         calculateStrength();
//     }, [length, lower, upper, number, special]);


//     const generatePassword = () => {
//         let pool = "";
//         if (lower) pool += LOWER;
//         if (upper) pool += UPPER;
//         if (number) pool += NUMBER;
//         if (special) pool += SPECIAL;

//         if (!pool) {
//             setPassword("");
//             setStrength("Weak");
//             return;
//         }

//         let pwd = "";
//         for (let i = 0; i < length; i++) {
//             pwd += pool[Math.floor(Math.random() * pool.length)];
//         }

//         setPassword(pwd);
//         calculateStrength();
//     };
//       useEffect(() => {
//         generatePassword();
//     }, []);

//     const calculateStrength = () => {
//         let score = 0;
//         if (lower) score++;
//         if (upper) score++;
//         if (number) score++;
//         if (special) score++;
//         if (length >= 12) score++;

//         if (score <= 2) setStrength("Weak");
//         else if (score === 3) setStrength("Medium");
//         else setStrength("Strong");
//     };

//     const copyPassword = () => {
//         Alert.alert("Copied to Clipboard");
//         Clipboard.setString(password);
//     };

//     return (
//         <View style={styles.container}>
//             {/* TITLE */}
//             <Text style={styles.title}>Password Generator</Text>

//             {/* TABS */}
//             <View style={styles.tabs}>
//                 <Tab text="Random Password" active={activeTab === "random"} onPress={() => setActiveTab("random")} />
//                 <Tab text="Password" active={activeTab === "fill"} onPress={() => setActiveTab("fill")} />
//             </View>

//             {/* RANDOM PASSWORD */}
//             {activeTab === "random" && (
//                 <>
//                     <View style={styles.passwordBox}>
//                         <Text style={styles.passwordText}>{password}</Text>
//                         <View style={styles.iconRow}>
//                             <TouchableOpacity onPress={copyPassword}>
//                                 <Text style={styles.icon}> <Icon name="copy" size={22} /> </Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity onPress={generatePassword}>
//                                 <Text style={styles.icon}><Ionicons name="refresh" size={22} />  </Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>


//                     <View style={styles.strengthRow}>
//                         <Ionicons
//                             name={STRENGTH_CONFIG[strength].icon}
//                             size={18}
//                             color={STRENGTH_CONFIG[strength].color}
//                         />
//                         <Text
//                             style={[
//                                 styles.strengthText,
//                                 { color: STRENGTH_CONFIG[strength].color },
//                             ]}
//                         >
//                             {STRENGTH_CONFIG[strength].label}
//                         </Text>
//                     </View>

//                 </>
//             )}

//             {/* FILL PASSWORD */}
//             {activeTab === "fill" && (
//                 <TextInput
//                     placeholder="Enter password"
//                     style={styles.input}
//                     value={password}
//                     onChangeText={setPassword}
//                 />
//             )}

//             {/* LENGTH */}
//             <Text style={styles.section}>Number of Characters</Text>

//             <View style={styles.lengthContainer}>
//                 <Text style={styles.lengthLabel}>Number of characters</Text>

//                 <View style={styles.lengthControl}>
//                     <Text style={styles.lengthValue}>{length}</Text>
//                     <View>
//                         <TouchableOpacity
//                             style={styles.arrowBtn}
//                             onPress={() => setLength((prev) => Math.min(prev + 1, 20))}
//                         >
//                             <Text style={styles.arrow}>▲</Text>
//                         </TouchableOpacity>



//                         <TouchableOpacity
//                             style={styles.arrowBtn}
//                             onPress={() => setLength((prev) => Math.max(prev - 1, 4))}
//                         >
//                             <Text style={styles.arrow}>▼</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>


//             {/* TOGGLES */}
//             <Toggle label="0–9" value={number} onChange={setNumber} />
//             <Toggle label="A–Z" value={upper} onChange={setUpper} />
//             <Toggle label="a–z" value={lower} onChange={setLower} />
//             <Toggle label="Special Characters" value={special} onChange={setSpecial} />
//         </View>
//     );
// }

// /* ---------------- COMPONENTS ---------------- */

// const Tab = ({ text, active, onPress }: any) => (
//     <TouchableOpacity
//         style={[styles.tab, active && styles.activeTab]}
//         onPress={onPress}
//     >
//         <Text style={active ? styles.activeText : styles.text}>{text}</Text>
//     </TouchableOpacity>
// );

// const Toggle = ({ label, value, onChange }: any) => (
//     <View style={styles.toggleRow}>
//         <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
//             <Text>{label}</Text>
//             {label === "Special Characters" &&
//                 <Text style={styles.specialCharLabel}>(!@#$%^&*())</Text>}
//         </View>
//         <Switch value={value} onValueChange={onChange} />
//     </View>
// );

// /* ---------------- STYLES ---------------- */

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20 },
//     title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: 'center' },

//     tabs: { flexDirection: "row", marginBottom: 15 },
//     tab: {
//         flex: 1,
//         padding: 10,
//         alignItems: "center",
//     },
//     activeTab: {
//         borderBottomColor: "#007AFF",
//         borderBottomWidth: 3,
//     },
//     text: { color: "#000" },
//     activeText: { color: "#007AFF", fontWeight: "bold" },

//     passwordBox: {
//         // borderWidth: 1,
//         padding: 12,
//         flexDirection: "row",
//         justifyContent: "space-between",
//         backgroundColor: "#f0f0f0",
//         borderRadius: 10,

//     },
//     passwordText: { fontSize: 16, letterSpacing: 1 },
//     iconRow: { flexDirection: "row", gap: 10 },
//     icon: { fontSize: 18 },

//     strength: { marginVertical: 10 },

//     input: {
//         borderWidth: 1,
//         padding: 10,
//         borderRadius: 5,
//         marginBottom: 15,
//     },

//     section: { fontWeight: "bold", marginVertical: 10 },

//     lengthRow: { flexDirection: "row" },
//     lengthBtn: {
//         borderWidth: 1,
//         padding: 8,
//         marginRight: 8,
//         borderRadius: 4,
//     },
//     activeBtn: { backgroundColor: "#007AFF" },

//     toggleRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         marginVertical: 8,
//     },

//     lengthContainer: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginVertical: 12,
//     },

//     lengthLabel: {
//         fontSize: 16,
//     },

//     lengthControl: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         borderWidth: 1,
//         borderRadius: 10,
//         width: 70,
//         height: 40,
//         paddingHorizontal: 8,
//     },


//     arrowBtn: {
//         width: "100%",
//         alignItems: "center",
//         paddingVertical: 1,
//     },

//     arrow: {
//         fontSize: 14,
//         fontWeight: "bold",
//     },

//     lengthValue: {
//         fontSize: 16,
//         fontWeight: "bold",
//         paddingVertical: 4,
//     },
//     specialCharLabel: {
//         color: 'gray',
//         fontStyle: 'italic',
//         borderWidth: 1,
//         paddingHorizontal: 5,
//         paddingVertical: 2,
//         borderRadius: 4,
//         // marginLeft: -100
//         alignSelf: 'flex-start',
//         textAlign: 'left'
//     },
//     strengthRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 6,
//         marginVertical: 10,
//     },

//     strengthText: {
//         fontSize: 14,
//         fontWeight: "600",
//     },


// });
