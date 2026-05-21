import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const contatos = [
  'Celular: (41) 99999-9999',
  'Email: Lucas.olivera.co@gmail.com',
  'LinkedIn: linkedin.com/in/lucas-gabriel-dev',
  'Instagram: @lucasTraer',
  'Curitiba - PR',
];

export default function Contato() {
  const mostrarAlerta = () => {
    if (Platform.OS === 'web') {
      alert('Sua mensagem foi enviada com sucesso.');
      return;
    }

    Alert.alert('Mensagem enviada', 'Sua mensagem foi enviada com sucesso.');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Entre em Contato</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informacoes de Contato</Text>
        {contatos.map((item) => (
          <Text key={item} style={styles.infoText}>
            {item}
          </Text>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Enviar Mensagem</Text>

      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="#6f7682"
        style={styles.input}
      />
      <TextInput
        placeholder="Digite sua mensagem"
        placeholderTextColor="#6f7682"
        multiline
        textAlignVertical="top"
        style={[styles.input, styles.messageInput]}
      />

      <TouchableOpacity style={styles.button} onPress={mostrarAlerta}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff0f0',
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7f1010',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1b1f24',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#30353b',
    lineHeight: 26,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#b71c1c',
    textAlign: 'center',
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d7dfe8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
  },
  messageInput: {
    height: 110,
  },
  button: {
    backgroundColor: '#c62828',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
