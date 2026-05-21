import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.screen}>
      <View style={styles.phoneFrame}>
        <View style={styles.content}>
          <Text style={styles.title}>Pagina Home</Text>
          <Text style={styles.subtitle}>Bem-vindo(a)</Text>
          <Text style={styles.caption}>COMPONENTE</Text>
          <Text style={styles.highlight}>Tab Navigation</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Lucas Gabriel • 21/05/2026</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff0f0',
    padding: 18,
  },
  phoneFrame: {
    flex: 1,
    backgroundColor: '#8b1111',
    borderRadius: 28,
    padding: 10,
  },
  content: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: '#ffe0e0',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#7f1010',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 18,
    color: '#a63d3d',
    marginBottom: 18,
  },
  caption: {
    fontSize: 14,
    color: '#b75a5a',
    marginBottom: 4,
  },
  highlight: {
    fontSize: 18,
    fontWeight: '800',
    color: '#d32f2f',
  },
  footer: {
    marginTop: 8,
    borderRadius: 14,
    backgroundColor: '#a31515',
    paddingVertical: 10,
    alignItems: 'center',
  },
  footerText: {
    color: '#ffffff',
    fontSize: 12,
  },
});
