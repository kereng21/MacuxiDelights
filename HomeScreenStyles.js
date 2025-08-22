import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fbdabb',
    padding: 20,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
    borderRadius: 5,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  hero: {
    backgroundColor: '#ffe8ccff',
    padding: 20,
  },
  heroText: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  },
  categories: {
    paddingHorizontal: 10,
    paddingTop: 20,
    flexDirection: 'row',
  },
  category: {
    backgroundColor: '#ffd699',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 10,
    fontWeight: 'bold',
    color: '#444',
    fontSize: 14,
  },
  activeCategory: {
    backgroundColor: '#fbbf24',
    color: '#000',
  },
  menu: {
    padding: 20,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderColor: '#ccccccff',
  },
  menuImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    justifyContent: 'center',
  },
  dishName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dishPrice: {
    color: '#666',
  },
  heroContainer: {
    backgroundColor: '#99460fff',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTextContainer: {
    flex: 1,
    marginRight: 10,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f4ce14',
  },
  heroLocation: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1b1717ff',
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 14,
    color: '#1b1717ff',
  },
  heroImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  searchContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#f0f0f0',
    color: '#333',
  },
  profileButton: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fbbf24',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  profileButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
