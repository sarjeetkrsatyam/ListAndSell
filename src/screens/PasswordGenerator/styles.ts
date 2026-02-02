import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1, padding: 20,
        backgroundColor: "#eeeded",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: 'center'
    },

    tabs: {
        flexDirection: "row",
        marginBottom: 15
    },
    tab: {
        flex: 1,
        padding: 10,
        alignItems: "center",
    },
    activeTab: {
        borderBottomColor: "#007AFF",
        borderBottomWidth: 3,
    },
    text: {
        color: "#000"
    },
    activeText: {
        color: "#007AFF",
        fontWeight: "bold"
    },

    passwordBox: {
        padding: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#ffffff",
        borderRadius: 10,

    },
    passwordText: {
        fontSize: 16,
        letterSpacing: 1
    },
    iconRow: {
        flexDirection: "row",
        gap: 10
    },
    icon: {
        fontSize: 18
    },

    strength: {
        marginVertical: 10
    },

    input: {
        borderWidth: 1,
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
    },

    section: {
        fontWeight: "bold",
        marginVertical: 10
    },

    lengthRow: {
        flexDirection: "row"
    },
    lengthBtn: {
        borderWidth: 1,
        padding: 8,
        marginRight: 8,
        borderRadius: 4,
    },
    activeBtn: {
        backgroundColor: "#007AFF"
    },

    toggleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 8,
    },

    lengthContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 12,
    },

    lengthLabel: {
        fontSize: 16,
    },

    lengthControl: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 10,
        width: 90,
        height: 35,
        paddingHorizontal: 8,
        borderColor: "#ccc",
    },


    arrowBtn: {
        width: "100%",
        alignItems: "center",
        paddingVertical: 1,
    },

    arrow: {
        fontSize: 14,
        fontWeight: "bold",
    },

    lengthValue: {
        fontSize: 16,
        fontWeight: "bold",
        paddingVertical: 4,
    },
    specialCharLabel: {
        color: 'gray',
        fontStyle: 'italic',
        borderWidth: 1,
        paddingHorizontal: 5,
        paddingVertical: 2,
        borderRadius: 4,
        alignSelf: 'center',
        textAlign: 'left'
    },
    strengthRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginVertical: 10,
    },

    strengthText: {
        fontSize: 14,
        fontWeight: "600",
    },
    toggleTitle: {
        fontSize: 14,
        fontWeight: '600'
    },
    fillPassBox: {
        padding: 12,
        borderRadius: 5,
        marginBottom: 15,
        alignItems: "center",
        width: "100%",
        backgroundColor: "#ffffff",
    },
    optionsContainer: {
        backgroundColor: "#ffffff",
        padding: 15,
        borderRadius: 12,
    },

});