import { ScrollView, StyleSheet, Text, View } from 'react-native';

const academicos = [
  {
    titulo: 'Analise e Desenvolvimento de Sistemas',
    instituicao: 'Unicesumar',
    data: '21/05/2026',
  },
];

const projetos = [
  'Projeto academico',
];

export default function Portfolio() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>LC</Text>
        </View>
        <Text style={styles.title}>Meu Portfolio</Text>
      </View>

      <Text style={styles.sectionTitle}>Academicos</Text>
      {academicos.map((item) => (
        <View key={item.titulo} style={styles.card}>
          <Text style={styles.cardTitle}>{item.titulo}</Text>
          <Text style={styles.cardText}>- {item.instituicao}</Text>
          <Text style={styles.cardText}>- {item.data}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Projetos Academicos</Text>
      <View style={styles.card}>
        {projetos.map((projeto) => (
          <Text key={projeto} style={styles.cardText}>
            - {projeto}
          </Text>
        ))}
      </View>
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
    paddingBottom: 28,
  },
  header: {
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#f6c3c3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: '800',
    color: '#b71c1c',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7f1010',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#c62828',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1b1f24',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#404040',
    lineHeight: 22,
  },
});
