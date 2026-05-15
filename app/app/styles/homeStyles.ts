import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff8f0",
  },

  voteContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff8f0",
  },

  resultContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff8f0",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "white",
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#ff7a00",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  foodCard: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 18,
    padding: 12,
    alignItems: "center",
    elevation: 4,
    marginVertical: 10,
  },

  foodImage: {
    width: "100%",
    height: 180,
    borderRadius: 14,
  },

  resultImage: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginBottom: 12,
  },

  foodName: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 8,
  },

  vsText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff7a00",
  },

  winnerCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
    marginVertical: 16,
  },

  winnerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  historyItem: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },

  historyText: {
    fontWeight: "bold",
    marginBottom: 4,
  },
});