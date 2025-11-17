import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 8,    
    marginBottom: 10,
    borderRadius: 10,
    width:250, 
    backgroundColor: 'white',
    fontSize: 16,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },

  eliminarButton: {
    backgroundColor: '#FF3B30',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  formContainer: {
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },

  tareaContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  tareaText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },

  tareaCompletada: {
    textDecorationLine: 'line-through',
    color: '#999',
  },

  botonesContainer: {
    flexDirection: 'row',
    gap: 10,
  },
});
   